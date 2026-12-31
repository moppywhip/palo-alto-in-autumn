"""Run a viewer on a private snapshot of an existing AUTUMN_READY stage.

Use --warm once scene.js, world.json and paths.bin are ready. Printing can
run at the same time. Finish writing all viewer inputs before a capture.
"""
import argparse
from contextlib import contextmanager, redirect_stdout
import fcntl
import hashlib
import os
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile

from build import (BUILD, MAC, MODELS, READY, WORK, mesh_digest, model_inputs,
                   pack_matches)
from build_cache import Steps, digest, run, stamp


def snapshot(source, ready, warm):
    # Unprinted models need only the survey inputs and the campus flag.
    # Never read partially generated atlas pages while warming the cache.
    def files():
        if warm:
            paths = [p for p in model_inputs(source) if p.parent == source]
            if (source / 'campus.bin').is_file():
                paths.append(source / 'campus.bin')
        else:
            paths = list(source.iterdir())
        return {p: stamp(p) for p in paths}

    before = files()
    ready.mkdir(parents=True)
    run('cp', '-cRL', *before, ready)
    if files() != before:
        raise ValueError('Ready inputs changed during the snapshot. Finish writing them first.')


def matches(folder, key):
    return pack_matches(folder) and (folder / 'mesh-key').read_bytes() == key


def install(folder, ready, key):
    # Replace only the cloned pair. The original may be a release archive.
    names = ('mesh-key', 'streets.pack')
    for name in names:
        (ready / name).unlink(missing_ok=True)
    run('cp', '-c', *(folder / n for n in names), ready)
    if not matches(ready, key):
        raise ValueError('Preview archive changed during the snapshot')


def staged(source, ready, base, key, warm):
    # A copied key and archive may still agree after an edit. Verify the
    # actual scene and, for printed streets, the current artwork as well.
    stage = source if warm else ready
    ink = [stage / 'signs.json', stage / 'tabletops.json']
    printed = None
    for folder in (stage, READY, source.parent / 'models', MODELS):
        if not pack_matches(folder):
            continue
        stored = (folder / 'mesh-key').read_bytes()
        if stored != key:
            if not all(p.is_file() for p in ink):
                continue
            if printed is None:
                printed = mesh_digest(base + ink)
            if stored != printed:
                continue
        if not warm and folder != ready:
            install(folder, ready, stored)
        print('Reusing the staged archive', file=sys.stderr)
        return True
    return False


def prune(packs, keep, active):
    entries = [p for p in packs.iterdir() if re.fullmatch('[0-9a-f]{64}', p.name)
               and p.is_dir() and not p.is_symlink()]
    entries.sort(key=lambda p: (p == active, p.stat().st_mtime_ns), reverse=True)
    for old in entries[keep:]:
        shutil.rmtree(old)


def models(cache, ready, key, keep, warm):
    # Serialize publication and eviction. A viewer gets its own clone and
    # holds no lock while rendering, even if a second scene is compiling.
    with (cache / '.lock').open('a') as lock, redirect_stdout(sys.stderr):
        fcntl.flock(lock, fcntl.LOCK_EX)
        tool = Steps(True, cache).native('district', MAC / 'district.mm')
        if mesh_digest(model_inputs(ready)) != key:
            raise ValueError('The scene compiler changed during preparation')
        # Include the compiler itself for transitive header changes, and
        # the campus presence flag that City::make passes to JavaScriptCore.
        campus = (ready / 'campus.bin').is_file()
        token = hashlib.sha256(key + bytes([campus]) + tool.read_bytes()).hexdigest()
        packs = cache / 'packs'
        packs.mkdir(exist_ok=True)
        entry = packs / token
        receipt = entry / 'digest'
        if (not entry.is_symlink() and matches(entry, key) and receipt.is_file()
                and receipt.read_bytes() == digest(entry / 'streets.pack').encode()):
            print('Reusing cached preview models')
        else:
            folder = ready.parent / 'models'
            folder.mkdir()
            (folder / 'mesh-key').write_bytes(key)
            subprocess.run([tool, '--models'], cwd=ready.parent.parent, check=True,
                           stdout=sys.stderr, env=dict(os.environ, AUTUMN_READY=str(ready)))
            if not matches(folder, key):
                raise ValueError('Incomplete preview archive')
            (folder / 'digest').write_text(digest(folder / 'streets.pack'))
            if entry.exists() or entry.is_symlink():
                entry.rename(ready.parent / 'invalid')
            folder.rename(entry)
        if not warm:
            install(entry, ready, key)
        os.utime(entry, None)
        prune(packs, keep, entry)


@contextmanager
def rehearse(source, *, warm=False, keep=3, cache=BUILD / 'rehearsal'):
    if keep < 1:
        raise ValueError('Keep at least one preview archive')
    source = source.resolve()
    cache = cache.resolve()
    if cache.is_relative_to(source) or not (source / 'scene.js').is_file():
        raise ValueError('Set AUTUMN_READY to a staged game resource directory')
    cache.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=cache) as root:
        ready = Path(root) / 'build' / 'ready'
        snapshot(source, ready, warm)
        base = model_inputs(ready)
        key = mesh_digest(base)
        if not staged(source, ready, base, key, warm):
            models(cache, ready, key, keep, warm)
        yield ready


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--warm', action='store_true', help='Prepare models without running a viewer')
    parser.add_argument('--keep', type=int, default=3, help='Cached model archives to retain (default 3)')
    parser.add_argument('command', nargs=argparse.REMAINDER, help='Viewer command and its arguments')
    args = parser.parse_args()
    command = args.command
    if command[:1] == ['--']:
        command = command[1:]
    if bool(command) == args.warm:
        parser.error('Pass --warm or a viewer command')
    source = Path(os.environ.get('AUTUMN_READY', WORK / READY)).resolve()
    cwd = Path.cwd()
    os.chdir(WORK)
    with rehearse(source, warm=args.warm, keep=args.keep) as ready:
        if command:
            return subprocess.call(command, cwd=cwd, env=dict(os.environ, AUTUMN_READY=str(ready)))
    return 0


if __name__ == '__main__':
    try:
        sys.exit(main())
    except (OSError, ValueError, subprocess.CalledProcessError) as exc:
        sys.exit(f'Preview failed. {exc}')
