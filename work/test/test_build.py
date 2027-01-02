"""Exercise the incremental build with temporary files."""
import contextlib
import io
import os
import plistlib
from pathlib import Path
import struct
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'mac'))
import build
import check
import edition
import native_tools
import view
from build_cache import Steps, includes


class Incremental(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.base = Path(temp.name)
        self.source = self.base / 'corner.js'
        self.source.write_text('morning')
        self.out = self.base / 'build'
        self.product = self.out / 'lamps'
        self.silence = contextlib.redirect_stdout(io.StringIO())
        self.silence.__enter__()
        self.addCleanup(self.silence.__exit__, None, None, None)

    def compile(self, quick=True, action=None):
        steps = Steps(quick, self.out)
        steps.step('shop', [self.source], [self.product],
                   action or (lambda: self.product.write_bytes(self.source.read_bytes())))
        return steps.ran

    def test_source_content_even_if_same_length_and_time(self):
        self.assertEqual(self.compile(), ['shop'])
        self.assertEqual(self.compile(), [])
        old = self.source.stat().st_mtime_ns
        self.source.write_text('evening')
        os.utime(self.source, ns=(old, old))
        self.assertEqual(self.compile(), ['shop'])
        self.assertEqual(self.product.read_text(), 'evening')
        self.source.touch()
        self.assertEqual(self.compile(), [])
        self.assertEqual(self.compile(quick=False), ['shop'])

    def test_missing_truncated_and_corrupt_receipt(self):
        self.compile()
        self.product.unlink()
        self.assertTrue(self.compile())
        self.product.write_bytes(b'')
        self.assertTrue(self.compile())
        (self.out / '.steps/shop.json').write_text('{')
        self.assertTrue(self.compile())

    def test_failed_step_and_edit_during_build(self):
        self.compile()

        def fail():
            self.product.write_bytes(b'partial')
            raise RuntimeError('interrupted')

        with self.assertRaises(RuntimeError):
            self.compile(quick=False, action=fail)
        self.assertTrue(self.compile())
        self.source.write_text('before')

        def edit():
            self.product.write_bytes(self.source.read_bytes())
            self.source.write_text('after')

        self.compile(action=edit)
        self.assertTrue(self.compile())
        self.assertEqual(self.product.read_text(), 'after')

    def test_dependencies_and_removing_a_file(self):
        child = self.base / 'shared.js'
        child.write_text('old')
        finish = self.out / 'map'

        def bake():
            steps = Steps(True, self.out)
            steps.step('scene', list(self.base.glob('*.js')), [self.product],
                       lambda: self.product.write_text('scene'))
            steps.step('map', [self.product], [finish], lambda: finish.write_text('map'))
            return steps.ran

        self.assertEqual(bake(), ['scene', 'map'])
        self.assertEqual(bake(), [])
        child.write_text('new')
        self.assertEqual(bake(), ['scene', 'map'])
        child.unlink()
        self.assertEqual(bake(), ['scene', 'map'])

    def test_missing_page_and_incomplete_light_data(self):
        def print_all():
            (self.out / 'sign-pages.txt').write_text('2')
            for path in build.atlas(self.out):
                if path.name != 'sign-pages.txt':
                    path.write_bytes(b'x' * 40)

        def bake():
            steps = Steps(True, self.out)
            steps.step('print', [self.source], lambda: build.atlas(self.out), print_all)
            return steps.ran

        self.assertTrue(bake())
        self.assertFalse(bake())
        (self.out / 'sign-1.png').unlink()
        self.assertTrue(bake())
        (self.out / 'field13.lzfse').write_bytes(b'x')
        self.assertTrue(bake())
        (self.out / 'sign-pages.txt').write_text('0')
        self.assertTrue(bake())

    def test_shader_modules_and_implicit_headers(self):
        outer = self.base / 'a.metal'
        inner = self.base / 'b.metal'
        outer.write_text('#include <metal_stdlib>\n#include "b.metal"\n')
        with self.assertRaises(FileNotFoundError):
            build.shader(outer)
        inner.write_text('ok')
        self.assertEqual(build.shader(outer), '#include <metal_stdlib>\nok\n')
        inner.write_text('#include "a.metal"')
        with self.assertRaisesRegex(ValueError, 'Circular'):
            build.shader(outer)
        depfile = self.base / 'tool.d'
        depfile.write_text('tool: source.mm \\\n sub/Shared\\ File.hh\n')
        self.assertEqual(includes(depfile), [Path('source.mm'), Path('sub/Shared File.hh')])

    def test_independent_groups_keep_receipts_and_propagate_errors(self):
        def job(name):
            file = self.out / name
            return lambda group: group.step(name, [self.source], [file], lambda: file.write_bytes(b'data'))

        for run in (['lights', 'walks'], []):
            build_steps = Steps(True, self.out)
            build_steps.parallel(job('lights'), job('walks'))
            self.assertEqual(build_steps.ran, run)
            self.assertEqual(build_steps.resources, {self.out / 'lights', self.out / 'walks'})

        def broken(group):
            raise ValueError('failed to bake')

        with self.assertRaisesRegex(ValueError, 'failed to bake'):
            build_steps.parallel(broken, job('vista'))
        self.assertTrue((self.out / 'vista').is_file())

    def test_tower_trips_and_rooms(self):
        self.assertEqual(check.select(['tower'], []), ['hooverTower'])
        for key in ('rotunda', 'radio', 'car'):
            self.assertAlmostEqual(view.STUDIES['hoover'][key][4], 7.68, delta=.04)
        self.assertGreater(view.STUDIES['bells']['chime'][4], 67)
        for key in ('entrancew', 'entrancee', 'paper', 'lange', 'capital'):
            self.assertAlmostEqual(view.STUDIES['cases'][key][4], 7.65, delta=.075)

    def test_native_routes_and_camera_work(self):
        self.assertEqual(check.select(['campus', 'formats'], ['museum']),
                         ['surveyData', 'campusRoots', 'campusField', 'stanfordWalk'])
        records = []
        routes = [self.base / p for p in ['galvez-cross.walk', 'museum.walk', 'university.walk']]
        for file in routes:
            file.write_bytes(file.stem.encode())
        check.travel(lambda name, **args: records.append((name, args)), routes)
        self.assertEqual(records, [
            ('stanfordWalk', dict(input_data=b'museum\nuniversity', AUTUMN_TRAVEL_PEOPLE='1')),
            ('stanfordWalk', dict(input_data=b'galvez-cross', AUTUMN_TRAVEL_PEOPLE='1',
                                  AUTUMN_CONTINUOUS_TRAFFIC='1')),
        ])
        args = type('Options', (), dict(quality=3, light=1, size=(1080, 688), pan=90, third=True,
                                        benchmark=True, fov=64, time=75))
        flags = view.arguments({'theatre': (1, 2, 3, 4)}, args)
        self.assertEqual(flags[flags.index('-frames') + 1], 102)
        for flag in ('-pan', '-benchmark', '-third'):
            self.assertIn(flag, flags)
        with self.assertRaises(ValueError):
            view.arguments({'../../outside': (1, 2, 3, 4)}, args)

    def test_focused_trips_preserve_bytes_order_and_continuous_crossings(self):
        campus = self.base / 'museum.walk'
        town = self.base / 'university.walk'
        cross = self.base / 'galvez-cross.walk'
        first = 'up 0 30 "entry:Phở Hà Nội" 1 2\r\n'.encode()
        last = b'down 1 60 "theatre" 3 4'
        campus.write_bytes(b'# up\n\n' + first + b'other 0 30 "quad" 5 6\n' + last)
        town.write_bytes(b'west 1 30 "theatre" 7 8\n')
        prefix = (b'left 0 30 -1 1 2 3 4\nright 0 30 -1 3 4 1 2\n'
                  b'left 1 30 -1 1 2 3 4\n')
        cross.write_bytes(prefix + b'right 1 30 -1 3 4 1 2\n')
        routes = [cross, campus, town]
        selected = check.pick_trips(routes, ['down', 'left', 'up', 'up'])
        records = []
        check.travel(lambda name, **args: records.append((name, args)), routes, selected)
        self.assertEqual(records, [
            ('stanfordWalk', dict(input_data=first + last, AUTUMN_TRAVEL_PEOPLE='1')),
            ('stanfordWalk', dict(input_data=prefix, AUTUMN_TRAVEL_PEOPLE='1',
                                  AUTUMN_CONTINUOUS_TRAFFIC='1')),
        ])
        with self.assertRaisesRegex(ValueError, 'west'):
            check.pick_trips([campus], ['west', 'up'])

    def test_frontage_shares_one_survey_and_uses_the_player_height_in_third_person(self):
        data = '{"b17-walk": [1, 2, 3, 0.1, 1.76], "b51-street": [5, 6, 7, 0, 1.63]}'
        with patch('view.subprocess.check_output', return_value=data) as run:
            views = view.frontages([17, 17, 51], Path('local views'))
            run.assert_called_once_with(['node', 'mac/frontage.mjs', 'local views', '17', '51'], text=True)
            self.assertEqual(views['b17-walk'], [1, 2, 3, 0.1, 1.76])
            view.frontages([17], Path('plan'), neighbors=42)
            run.assert_called_with(['node', 'mac/frontage.mjs', 'plan', '--neighbors', '42', '17'], text=True)
            third = view.frontages([17], Path('test'), third=True)
            self.assertEqual(third['b17-walk'], [1, 2, 3, 0.1])
            view.frontages([51, 17], Path('plan'), heights=Path('grid file.json'))
            run.assert_called_with(['node', 'mac/frontage.mjs', 'plan', '--heights',
                                    'grid file.json', '51', '17'], text=True)

    def test_journal_replay_uses_the_camera_and_keeps_overrides(self):
        path = self.base / 'Saved photo.plist'
        item = dict(x=8, z=7, a=0.125, b=-.3, fov=57, focus=[.3, .8], time='Golden hour')
        flags = []
        def take(name, *args, **kwargs):
            flags.append(args)
        def replay(*extra):
            path.write_bytes(plistlib.dumps(item))
            with patch.object(view, 'WORK', Path.cwd()), patch.object(
                    sys, 'argv', ['view.py', '--photo', str(path.with_suffix('.jpg')),
                                  '--out', str(self.base), *extra]), patch.object(
                    view, 'snapshot', return_value=contextlib.nullcontext(take)), contextlib.redirect_stdout(io.StringIO()):
                view.main()
            return flags[-1]
        old = replay()
        self.assertNotIn('-eye', old)
        self.assertEqual(old[old.index('-mode')+1], 2)
        item['view'] = dict(eye=[3.75, 2.75, 9], light=1, wind=True, exposure=1, clock=21.4,
                            width=1792, height=1120, aperture=2, quality=3)
        current = replay('--light', '0', '--size', '896', '560')
        for name, expected in [('-view', (8, 7, .125, -.3)), ('-eye', (3.75, 2.75, 9)),
                               ('-look', (.125, -.3, 57)), ('-size', (896, 560)), ('-mode', (0,)),
                               ('-time', (21.4,)), ('-focus', (.3, .8))]:
            start = current.index(name)+1
            self.assertEqual(current[start:start+len(expected)], expected)
        self.assertLess(current.index('-view'), current.index('-eye'))
        self.assertEqual(current[-1], 'journal')
        item['view']['eye'][0] = float('nan')
        with contextlib.redirect_stderr(io.StringIO()), self.assertRaises(SystemExit):
            replay()
        self.assertEqual(len(flags), 2)

    def test_observation_height_is_local_to_one_camera(self):
        args = type('Options', (), dict(quality=3, light=1, size=(1600, 1000), pan=0, third=False,
                                        benchmark=False, fov=64, time=93))
        cameras = {'quad': view.STUDIES['skyline']['quad'], 'foot': (1, 2, 3, 4)}
        flags = view.arguments(cameras, args)
        self.assertEqual(flags.count('-y'), 1)
        self.assertEqual(flags[flags.index('-y') + 1], cameras['quad'][4])
        self.assertLess(flags.index('-y'), flags.index('quad'))
        with self.assertRaises(ValueError):
            view.arguments({'infinite': (1, 2, 3, 4, float('inf'))}, args)
        args.third = True
        with self.assertRaises(ValueError):
            view.arguments(cameras, args)

    @unittest.skipUnless(sys.platform == 'darwin', 'Uses APFS copy-on-write')
    def test_native_checks_run_on_private_copies(self):
        app = self.base / 'Local app.app'
        scene = app / 'Contents/Resources/scene.js'
        scene.parent.mkdir(parents=True)
        scene.write_text('original')
        probe = self.base / 'probe'
        probe.write_text('#!/bin/sh\nset -e\ntest "$(cat build/ready/scene.js)" = original\n'
                         'echo "local" > "$AUTUMN_READY/scene.js"\n')
        probe.chmod(0o755)
        self.addCleanup(os.chdir, Path.cwd())
        with patch('native_tools.WORK', self.base), patch('native_tools.workspace', contextlib.nullcontext), \
                patch.object(Steps, 'native', return_value=probe):
            with native_tools.snapshot(['probe'], app) as run:
                run('probe')
            self.assertEqual(scene.read_text(), 'original')
            with self.assertRaisesRegex(SystemExit, 'streets.pack'):
                with native_tools.snapshot(['probe'], app, packed=True):
                    self.fail('Missing pack was accepted')

    def test_edition_parts_are_bounded_and_keep_order(self):
        pieces = [('a', b'ab'), ('b', b'one'), ('a', b'cdefghijkl'), ('b', b'!')]
        self.assertEqual(list(edition.limited_assets(pieces, limit=4)), [
            ('a', b'ab'), ('b', b'one'), ('a', b'cd'), ('a.part1', b'efgh'),
            ('a.part2', b'ijkl'), ('b', b'!'),
        ])

    def test_mac_zip_preserves_files_and_executable_bit(self):
        app = self.base / 'Test app.app'
        app.mkdir()
        program = app / 'Autumn'
        program.write_bytes(b'Mac test')
        program.chmod(0o755)
        survey = app / 'campus.bin'
        survey.write_bytes(os.urandom(220_000))
        output = self.base / 'download.zip'
        edition.zip_bundle(app, output)
        with edition.ZipFile(output) as archive:
            edition.verify_zip(archive)
            self.assertEqual(archive.read('Test app.app/campus.bin'), survey.read_bytes())
            self.assertEqual((archive.getinfo('Test app.app/Autumn').external_attr >> 16) & 0o777, 0o755)
            raw = output.read_bytes()
            assets = list(edition.zip_assets(archive, memoryview(raw)))
            self.assertIn('campus.bin', [key for key, _ in assets])
            self.assertEqual(b''.join(data for _, data in assets), raw)

    def test_archive_must_match_key_and_final_size(self):
        key = self.base / 'mesh-key'
        key.write_bytes(b'k' * 32)
        pack = self.base / 'streets.pack'
        blob = struct.pack('<4sI32sI20xQQ', b'PAG1', 1, key.read_bytes(), 5, 80, 5) + b'pages'
        for tag in (b'PAG1', b'PAG2'):
            data = tag + blob[4:]
            pack.write_bytes(data)
            self.assertTrue(build.pack_matches(self.base))
            self.assertEqual(b''.join(chunk for _, chunk in edition.mesh_assets(data)), data)
        for bad in (blob[:39], blob[:-1], blob + b'extra', b'NOPE' + blob[4:]):
            pack.write_bytes(bad)
            self.assertFalse(build.pack_matches(self.base))
        pack.write_bytes(blob)
        key.write_bytes(b'x' * 32)
        self.assertFalse(build.pack_matches(self.base))
        key.unlink()
        self.assertFalse(build.pack_matches(self.base))

    def test_recopied_world_reuses_the_same_key(self):
        world = self.out / 'world.json'
        world.parent.mkdir(exist_ok=True)
        world.write_bytes(b'[]')

        def key():
            steps = Steps(True, self.out)
            return build.mesh_key(steps, 'mesh-key', self.out, [world])

        file = key()
        os.utime(file, ns=(1_000_000, 1_000_000))
        before = file.stat().st_mtime_ns
        world.write_bytes(b'[]')
        self.assertEqual(key().stat().st_mtime_ns, before)
        world.write_bytes(b'[1]')
        self.assertNotEqual(key().stat().st_mtime_ns, before)

    def test_large_resource_is_independent_of_the_next_bake(self):
        self.out.mkdir()
        staged = self.base / 'streets.pack'
        installed = self.out / staged.name
        mesh = b'blocks' * 200000
        staged.write_bytes(mesh)
        build.copy_resource(staged, installed)
        self.assertFalse(installed.samefile(staged))
        self.assertEqual(installed.read_bytes(), mesh)
        with staged.open('r+b') as f:
            f.write(b'new')
        self.assertEqual(installed.read_bytes(), mesh)

    @patch('build.subprocess.check_output')
    def test_playtest_identifies_uncommitted_work(self, invoke):
        invoke.side_effect = ['c0ffee12ab\n', b'', 'c0ffee12ab\n', b'?? src/new.js\n']
        self.assertEqual(build.playtest_revision(), 'c0ffee12ab')
        self.assertEqual(build.playtest_revision(), 'c0ffee12ab + edits')

    @patch('build.credits', return_value='Credits')
    @patch('build.run')
    def test_playtest_keeps_saves_and_preview_version(self, *_):
        app = build.package(self.out, [], self.source, playtest='c0ffee12ab')
        info = plistlib.loads((app / 'Contents/Info.plist').read_bytes())
        self.assertEqual(info['AutumnPlaytest'], 'c0ffee12ab')
        self.assertIn('Playtest c0ffee12ab', info['CFBundleDisplayName'])
        public = build.plist()
        self.assertNotIn('AutumnPlaytest', public)
        for key in ('CFBundleVersion','CFBundleShortVersionString','CFBundleIdentifier','CFBundleName'):
            self.assertEqual(info[key], public[key])

    @patch('build.credits', return_value='Credits')
    @patch('build.run')
    def test_package_excludes_old_files_and_preserves_last_good_app(self, invoke, _):
        old = self.base / 'streets.pack'
        old.write_bytes(b'old')
        app = build.package(self.out, [old], self.source)
        resources = app / 'Contents/Resources'
        self.assertTrue((resources / old.name).exists())
        invoke.side_effect = RuntimeError('signing error')
        with self.assertRaises(RuntimeError):
            build.package(self.out, [self.source], self.source)
        self.assertTrue((resources / old.name).exists())
        invoke.side_effect = None
        build.package(self.out, [self.source], self.source)
        self.assertFalse((resources / old.name).exists())
        self.assertTrue((resources / self.source.name).is_file())


if __name__ == '__main__':
    unittest.main()
