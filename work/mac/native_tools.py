"""Give native tests an isolated snapshot of the game, with no window."""
from contextlib import contextmanager
import os
from pathlib import Path
import subprocess
import tempfile

from build import BUILD, WORK, pack_matches, stage, workspace
from build_cache import Steps, run


@contextmanager
def snapshot(programs, app=None, *, assets=True, packed=False):
    """Compile only the requested tools. Reuse verified binaries and headers."""
    os.chdir(WORK)
    BUILD.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=BUILD) as folder:
        root = Path(folder).resolve()
        ready = root / 'build/ready'
        ready.parent.mkdir()
        with workspace():
            steps = Steps(True)
            # APFS clones keep long captures and route tests consistent.
            # Release the lock as soon as the tools have their own inputs.
            if app:
                resources = app / 'Contents/Resources'
                if not (resources / 'scene.js').is_file():
                    raise SystemExit('Expected a Palo Alto in Autumn .app')
                if packed and not pack_matches(resources):
                    raise SystemExit('These checks need an app with a compatible streets.pack')
                run('cp', '-cR', resources, ready)
            elif assets:
                ready.mkdir()
                resources = stage(steps, preview='render' in programs and not packed)
                # Keep an existing full archive when available.
                if packed and not any(p.name == 'streets.pack' for p in resources):
                    resources = stage(steps, 'compact')
                run('cp', '-c', *resources, ready)
            for name in dict.fromkeys(programs):
                target = 'view' if name == 'render' else 'check-' + name
                tool = steps.native(target, Path('test') / (name + '.mm'))
                run('cp', '-c', tool, root / name)

        def execute(name, *args, input_data=None, **env):
            # Native checks use build/ready relative to their working folder.
            environment = dict(os.environ, AUTUMN_READY=str(ready), **env)
            result = subprocess.run([root / name, *map(str, args)], cwd=root, env=environment,
                                    input=input_data,
                                    stdin=subprocess.DEVNULL if input_data is None else None)
            if result.returncode:
                raise SystemExit(f'{name} failed with status {result.returncode}')

        yield execute
