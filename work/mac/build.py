"""Build a native, self-contained Apple silicon application from work/."""
import argparse
from contextlib import contextmanager
import fcntl
import hashlib
import json
import os
from pathlib import Path
import plistlib
import re
import shutil
import struct
import subprocess
import sys
import tempfile

from build_cache import Steps, run

WORK = Path(__file__).resolve().parent.parent
BUILD = Path('build')
READY = BUILD / 'ready'
MAC = Path('mac')
MODELS = BUILD / 'models'
ASSETS = Path('assets')
WORLD = Path('geo/world.json')
CAMPUS = Path('geo/stanford')
NAME = 'Palo Alto in Autumn'
VERSION = '0.55.26'


@contextmanager
def workspace():
    os.chdir(WORK)
    READY.mkdir(parents=True, exist_ok=True)
    # A preview must never pick up another process's half-written atlas.
    with (BUILD / '.build.lock').open('w') as lock:
        try:
            fcntl.flock(lock, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            print('Waiting for the current asset build to finish', flush=True)
            fcntl.flock(lock, fcntl.LOCK_EX)
        os.environ['AUTUMN_READY'] = str(READY)
        yield


def esbuild():
    binary = (os.environ.get('ESBUILD_BINARY_PATH') or
              next((p for p in (Path('vendor/package/bin/esbuild'), Path('node_modules/.bin/esbuild'))
                    if p.is_file()), None) or shutil.which('esbuild'))
    if not binary:
        raise SystemExit('Run npm ci first.')
    return Path(binary)


def javascript(steps):
    # Use the same resolver as the game. A nested shop import can affect
    # signs, lamps, the printed map, or all three. Track each root separately.
    entries = ['print', 'doors', 'vista', 'media', 'furnish', 'coaches', 'retailLight']
    roots = [MAC / 'host.js', MAC / 'poseWorker.js', *(MAC / (name + '.mjs') for name in entries)]
    graph = steps.cache / 'modules.json'
    inputs = [esbuild(), Path('package.json'), Path('package-lock.json'),
              *Path('src').rglob('*.js'), *Path('src').rglob('*.mjs'),
              *MAC.glob('*.mjs'), *MAC.glob('*.js')]
    steps.step('imports', inputs, [graph],
               [esbuild(), *roots, '--bundle', '--platform=node', '--packages=external',
                '--format=esm', '--splitting', '--tree-shaking=false', '--log-level=error',
                '--outdir=' + str(steps.cache / 'modules'), '--metafile=' + str(graph)])
    edges = json.loads(graph.read_text())['inputs']

    def sources(entry):
        deps = {Path('package-lock.json'), esbuild()}
        pending = [str(entry)]
        while pending:
            name = pending.pop()
            if Path(name) in deps:
                continue
            deps.add(Path(name))
            pending.extend(link['path'] for link in edges[name]['imports'] if not link.get('external'))
        return list(deps)
    return {entry.stem: sources(entry) for entry in roots}


def campus(steps, js):
    inputs = [*CAMPUS.glob('*.py'), *CAMPUS.glob('*.cjs'), *CAMPUS.glob('*seats.json'),
              CAMPUS / 'bing-tables.json', CAMPUS / 'memorial-plan.json', CAMPUS / 'tresidder.json',
              CAMPUS / 'requirements.txt', Path('src/campusBoundary.js'),
              *(ASSETS / 'stanford').rglob('*.jpg'), *(ASSETS / 'stanford').glob('*.glb')]
    model = READY / 'campus.bin'
    parking = READY / 'oval.json'
    plants = READY / 'grove.bin'
    nursery = BUILD / 'nursery'
    fixtures = READY / 'furnishing.json'
    notices = [READY / ('Stanford-' + n) for n in
               ('NOTICE.txt', 'ATTRIBUTION.txt', 'LICENCE.txt', 'sources.tsv')]

    def survey():
        run(sys.executable, CAMPUS / 'source.py')
        run(sys.executable, CAMPUS / 'bake.py', '--dest', READY)
        run(sys.executable, CAMPUS / 'grove.py', '--dest', nursery)

    steps.step('survey', inputs, [model, parking, *notices, nursery / 'grove.bin'], survey)
    root = steps.native('rooted', MAC / 'rooted.mm')
    steps.step('planting', [root, model, nursery / 'grove.bin'], [plants], [root, READY, nursery])
    steps.step('furnishing', js['furnish'], [fixtures], ['node', MAC / 'furnish.mjs', fixtures])
    ground = [model, plants, parking, fixtures]
    paths = steps.native('paths', MAC / 'paths.mm')
    steps.step('campus-paths', [paths, *ground], [READY / 'paths.bin', BUILD / 'campus.ink'],
               [paths, READY, BUILD])
    circulation = steps.native('circulation', MAC / 'circulation.mm')
    plan = CAMPUS / 'circuits.json'
    steps.step('pedestrians', [circulation, plan, *ground], [READY / 'circulation.json'],
               [circulation, READY, plan])
    coaches = steps.native('coaches', MAC / 'coaches.mm')
    trace = BUILD / 'shuttles.json'
    steps.step('shuttles', js['coaches'], [trace], ['node', MAC / 'coaches.mjs', trace])
    steps.step('grades', [coaches, trace, *ground], [READY / 'grades.json'], [coaches, READY, trace])


def atlas(ready=READY):
    # The number of atlas pages changes as new storefronts are added.
    pages = int((ready / 'sign-pages.txt').read_text())
    if not 0 < pages <= 2048:
        raise ValueError('Invalid atlas page count')
    manifest = ready / 'light-bands.txt'
    layout = tuple(map(int, manifest.read_text().split())) if manifest.is_file() else (4,)
    if layout not in ((4,), (6,), (4, 5), (7, 5), (4, 7), (7, 7)):
        raise ValueError('Invalid illumination band count or columns')
    bands, columns = layout if len(layout) == 2 else (layout[0], 4)
    return [ready / p for p in ('sign-pages.txt', 'signs.json', 'ambient.png', 'windows.bin',
                                'hot.bin', 'tabletops.json',
                                *(['light-bands.txt'] if manifest.is_file() else []),
                                *(f'sign-{i}.png' for i in range(pages)),
                                *(f'field{i}.lzfse' for i in range(columns * bands)))]


def scene(steps, js, prepare=None):
    steps.step('scene', js['host'], [READY / 'scene.js'],
               [esbuild(), MAC / 'host.js', '--bundle', '--target=es2021', '--minify',
                '--legal-comments=none', '--outfile=build/ready/scene.js', '--log-level=warning'])
    steps.step('poseWorker', js['poseWorker'], [READY / 'pose.js'],
               [esbuild(), MAC / 'poseWorker.js', '--bundle', '--target=es2021', '--minify',
                '--legal-comments=none', '--outfile=build/ready/pose.js', '--log-level=warning'])
    fonts = list(Path('vendor').rglob('*.woff2'))

    def printing(group):
        light = group.native('bounce', MAC / 'bounce.cpp',
                             ['xcrun', 'clang++', '-std=c++20', '-ffast-math', '-O3', '-fblocks', '-lcompression'])
        group.step('print', [*js['print'], WORLD, light, *fonts, ASSETS / 'orchids.webp'],
                   atlas, ['node', MAC / 'print.mjs'])

    def navigation(group):
        group.step('walks', [*js['doors'], WORLD], [READY / 'doors.json', READY / 'walks.bin'],
                   ['node', MAC / 'doors.mjs'])
        group.step('vista', [*js['vista'], WORLD, ASSETS / 'outlook.json'],
                   [READY / 'vista.mesh'], ['node', MAC / 'vista.mjs'])
        group.step('map', [*js['media'], WORLD, *fonts, BUILD / 'campus.ink'],
                   [READY / 'paper.png', READY / 'guide.json', READY / 'Autumn.icns', BUILD / 'icon.png'],
                   ['node', MAC / 'media.mjs'])
        group.step('lights', js['retailLight'], [READY / 'fixtures.bin'], ['node', MAC / 'retailLight.mjs'])

    # Neither consumes the other's outputs. Keep the smaller tasks serial
    # since the light solver already uses several CPU cores at once.
    jobs = [printing, navigation]
    if prepare and ('scene' in steps.ran or not pack_matches(READY)):
        jobs.append(prepare)
    steps.parallel(*jobs)


def shader(file, chain=()):
    # The driver compiles this source without an include search path.
    file = file.resolve()
    if file in chain:
        raise ValueError(f'Circular shader include at {file}')

    def inline(match):
        return shader(file.parent / match[1], (*chain, file))
    return re.sub(r'^[ \t]*#include\s+"([^"]+)"', inline, file.read_text(), flags=re.M)


def materials():
    return [WORLD, ASSETS / 'peninsula.dem', ASSETS / 'trees.mp3', ASSETS / 'restaurant.aif',
            MAC / 'Uniform.inc', *(ASSETS / f'rustle/leaf{i}.aif' for i in range(8)),
            *(ASSETS / f'cars/{k:02d}.car' for k in range(12)),
            *ASSETS.glob('m??.webp'), *(ASSETS / 'pbr').glob('ph??.jpg'),
            *(ASSETS / 'blades').glob('ac??.webp')]


def pack_matches(ready):
    file = ready / 'streets.pack'
    if not file.is_file() or not (ready / 'mesh-key').is_file():
        return False
    # MeshArchive::Header and Item. A truncated archive can have a valid
    # key but no final page. Inspect the directory without reading 360 MB.
    size = file.stat().st_size
    with file.open('rb') as data:
        header = data.read(40)
        if (len(header) != 40 or header[:4] not in (b'PAG1', b'PAG2')
                or header[8:] != (ready / 'mesh-key').read_bytes()):
            return False
        count = int.from_bytes(header[4:8], 'little')
        if not count or size <= 40 + count * 40:
            return False
        data.seek(40 + (count - 1) * 40 + 24)
        offset, length = struct.unpack('<QQ', data.read(16))
        return offset >= 40 + 40 * count and offset + length == size


def model_inputs(ready=READY):
    """Inputs shared by unprinted preview models and packed streets, in key order."""
    files = [ready / n for n in ('scene.js', 'world.json', 'paths.bin')]
    return files + [MAC / n for n in ('SceneTypes.hh', 'City.hh', 'MeshArchive.hh', 'MeshPlanes.hh', 'district.mm')]


def mesh_digest(files):
    state = hashlib.sha256()
    for path in files:
        state.update(path.read_bytes())
    return state.digest()


def mesh_key(steps, name, folder, files):
    key = folder / 'mesh-key'

    def identify():
        value = mesh_digest(files)
        # A material change can recopy an identical world.json. Preserve
        # the key's timestamp if the geometry inputs still match.
        if not key.is_file() or key.read_bytes() != value:
            key.write_bytes(value)

    steps.step(name, files, [key], identify)
    return key


def stage(steps, pack=None, *, preview=False):
    js = javascript(steps)
    campus(steps, js)
    sources = materials()

    def copy_materials():
        for src in sources:
            shutil.copyfile(src, READY / src.name)

    steps.step('materials', sources, [READY / p.name for p in sources], copy_materials)
    metal = READY / 'autumn.metal'
    steps.step('shader', list(MAC.rglob('*.metal')), [metal],
               lambda: metal.write_text(shader(MAC / 'autumn.metal')))

    # Only models independent of printed artwork can be compiled before
    # layout is complete. The compiler defers every model that requests it.
    base = model_inputs()

    def prepare(group):
        MODELS.mkdir(exist_ok=True)
        key = mesh_key(group, 'model-key', MODELS, base)
        tool = group.native('district', MAC / 'district.mm')
        group.step('models', [key, tool], [MODELS / 'streets.pack'], [tool, '--models'])

    scene(steps, js, prepare if preview and not pack else None)
    # Include the atlas and table layout when compiling actual streets.
    key = mesh_key(steps, 'mesh-key', READY, base + [READY / 'signs.json', READY / 'tabletops.json'])
    if pack:
        tool = steps.native('district', MAC / 'district.mm')
        steps.step('streets', [key, tool], [READY / 'streets.pack'],
                   [tool, *(['--all'] if pack == 'full' else [])])
        if not pack_matches(READY):
            raise ValueError('Street archive does not match the scene')
    elif pack_matches(READY):
        steps.resources.add(READY / 'streets.pack')
    elif preview:
        if MODELS / 'streets.pack' not in steps.resources:
            prepare(steps)
        if not pack_matches(MODELS):
            raise ValueError('Shared models do not match the preview')
        # Select a single matching key and archive. Never overwrite a
        # release archive while preparing a local preview.
        files = [p for p in steps.resources if p.parent == READY and p != key]
        return sorted([*files, MODELS / 'mesh-key', MODELS / 'streets.pack'])
    return sorted(p for p in steps.resources if p.parent == READY)


def playtest_revision():
    """Distinguish a local iteration from the numbered public preview."""
    head = subprocess.check_output(['git', 'rev-parse', '--short=10', 'HEAD'], text=True).strip()
    pending = subprocess.check_output(['git', 'status', '--porcelain', '--', '.'])
    return head + (' + edits' if pending else '')


def plist():
    _, minor, point = map(int, VERSION.split('.'))
    return dict(CFBundleName=NAME, CFBundleDisplayName=NAME, CFBundleDevelopmentRegion='en',
                CFBundleIdentifier='garden.paloalto.autumn', CFBundleExecutable='Autumn',
                CFBundleIconFile='Autumn.icns', CFBundlePackageType='APPL',
                CFBundleInfoDictionaryVersion='6.0', CFBundleShortVersionString=VERSION,
                CFBundleVersion=str(minor * 100 + point), LSMinimumSystemVersion='14.0',
                NSPrincipalClass='NSApplication', NSHighResolutionCapable=True,
                LSApplicationCategoryType='public.app-category.adventure-games',
                NSHumanReadableCopyright='City of Palo Alto Open GIS  •  USGS 3DEP  •  '
                                         'Stanford Open Campus Map  •  © OpenStreetMap contributors')


def credits():
    notices = ['Palo Alto in Autumn', 'City of Palo Alto Open GIS · USGS 3DEP\n'
               'Contains data from the Stanford Open Campus Map and © OpenStreetMap contributors, ODbL 1.0.\n'
               'https://www.openstreetmap.org/copyright', Path('CREDITS.md').read_text()]
    for folder in ('package', 'press/fraunces', 'yellowtail', 'unifrakturmaguntia', 'press/dm-sans', 'press/oswald'):
        notices.append((Path('vendor') / folder / 'LICENSE').read_text())
    return '\n\n'.join(notices)


def copy_resource(path, target):
    """Share large build outputs on APFS without linking their lifetimes."""
    # Both files must stay independently writable. A hard link would let
    # the next asset bake alter an existing signed game. The Mac copy
    # utility falls back to a regular copy on volumes without cloning.
    if sys.platform == 'darwin' and path.stat().st_size >= 1024 * 1024:
        run('/bin/cp', '-c', path, target)
    else:
        shutil.copyfile(path, target)


def package(directory, files, binary, *, survey_tool=None, playtest=None):
    """Build in a fresh bundle. A failed build leaves the playable copy in place."""
    directory.mkdir(parents=True, exist_ok=True)
    app = directory / (NAME + '.app')
    if app.is_symlink() or (app.exists() and not (app / 'Contents/MacOS/Autumn').is_file()):
        raise ValueError(f'Unexpected app destination {app}')
    with tempfile.TemporaryDirectory(dir=directory) as parent:
        new = Path(parent) / app.name
        root = new / 'Contents'
        resources = root / 'Resources'
        resources.mkdir(parents=True)
        (root / 'MacOS').mkdir()
        info = plist()
        if playtest:
            info['AutumnPlaytest'] = playtest
            info['CFBundleDisplayName'] = f'{NAME} · Playtest {playtest}'
        (root / 'Info.plist').write_bytes(plistlib.dumps(info))
        # Only declared outputs belong in a build, even when the working
        # directory has obsolete pages, an old street pack or test captures.
        for path in files:
            target = resources / path.name
            if survey_tool and path.name == 'campus.bin':
                run(survey_tool, path, target)
            else:
                copy_resource(path, target)
        (resources / 'Credits.txt').write_text(credits())
        shutil.copy(binary, root / 'MacOS/Autumn')
        run('codesign', '--sign', '-', '--force', '--timestamp=none', new)
        run('codesign', '--verify', '--deep', '--strict', new)
        previous = Path(parent) / 'previous.app'
        if app.exists():
            app.rename(previous)
        try:
            new.rename(app)
        except OSError:
            if previous.exists():
                previous.rename(app)
            raise
    print('Built', app.resolve(), flush=True)
    return app


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--quick', action='store_true', help='Reuse verified build steps')
    parser.add_argument('--assets', action='store_true', help='Stop before building the Mac app')
    packs = parser.add_mutually_exclusive_group()
    packs.add_argument('--full', action='store_true', help='Precompile every street and detail level')
    packs.add_argument('--pack', action='store_true', help='Precompile arrival areas and distant views')
    parser.add_argument('--download', action='store_true',
                        help='Make campus geometry compress better in a ZIP with no loss of detail')
    parser.add_argument('--release', action='store_true', help='Write to ../outputs')
    parser.add_argument('--output', type=Path, help='Parent folder for the app, relative to work/')
    parser.add_argument('--skip-compile', action='store_true', help='Use the existing build/Autumn binary')
    parser.add_argument('--zip', action='store_true', help='Also create a ZIP beside the app')
    parser.add_argument('--playtest', action='store_true',
                        help='Refresh ../outputs/Playtest with the current Git revision')
    args = parser.parse_args()
    if args.playtest:
        if args.assets or args.download or args.zip or args.release or args.skip_compile:
            parser.error('A playtest builds the app locally from current sources')
        args.quick = True
        args.output = args.output or Path('../outputs/Playtest')
    pack = 'compact' if args.pack else None
    if args.full or not (args.assets or args.pack or args.quick):
        pack = 'full'
    with workspace():
        playtest = playtest_revision() if args.playtest else None
        steps = Steps(args.quick)
        files = stage(steps, pack, preview=args.quick and not args.assets)
        if not args.assets:
            binary = BUILD / 'Autumn' if args.skip_compile else steps.native('Autumn', MAC / 'Main.mm')
            directory = args.output or (Path('../outputs') if args.release else BUILD)
            survey_tool = None
            if args.download or args.zip:
                survey_tool = steps.native('zipSurvey', MAC / 'zipSurvey.mm')
            if playtest and playtest != playtest_revision():
                raise ValueError('Git revision changed during the build. Rebuild the playtest.')
            app = package(directory, files, binary, survey_tool=survey_tool, playtest=playtest)
            if args.zip:
                run('ditto', '-c', '-k', '--keepParent', '--norsrc', app, app.with_suffix('.zip'))
        steps.summary()


if __name__ == '__main__':
    main()
