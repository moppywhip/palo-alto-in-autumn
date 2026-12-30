"""Local build receipts. Only a successfully completed job can be reused."""
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import shlex
import subprocess
import time


def run(*args):
    subprocess.run(list(map(str, args)), check=True)


def stamp(path):
    """Catch in-place writes, replacement, truncation and missing outputs."""
    info = path.stat()
    return info.st_size, info.st_mtime_ns, info.st_ctime_ns, info.st_ino


def digest(path):
    state = hashlib.sha256()
    with path.open('rb') as data:
        for block in iter(lambda: data.read(1024 * 1024), b''):
            state.update(block)
    return state.hexdigest()


def includes(depfile):
    """User headers recorded by clang -MMD, including nested #includes."""
    if not depfile.is_file():
        return []
    rule = depfile.read_text().replace('\\\n', ' ').partition(':')[2]
    if not rule.strip():
        raise ValueError(f'No dependencies in {depfile}')
    return [Path(p) for p in shlex.split(rule)]


class Steps:
    def __init__(self, quick, root=Path('build')):
        self.quick = quick
        self.root = root
        self.cache = root / '.steps'
        self.cache.mkdir(parents=True, exist_ok=True)
        self.digests = {}
        self.ran = []
        self.resources = set()
        self.started = time.monotonic()

    def key(self, inputs, arguments):
        # Hash project sources, even on a branch switch that preserves mtimes.
        # For generated inputs (including the 1.3 GB survey), the writing step
        # has already checked the original sources. Track the output identity.
        entries = []
        for path in sorted(set(map(Path, inputs))):
            version = stamp(path)
            if not path.is_relative_to(self.root):
                key = path, version
                if key not in self.digests:
                    self.digests[key] = digest(path)
                version = self.digests[key]
            entries.append((str(path), version))
        data = json.dumps([entries, list(map(str, arguments))])
        return hashlib.sha256(data.encode()).hexdigest()

    def products(self, outputs):
        result = {}
        for path in outputs() if callable(outputs) else outputs:
            size, *meta = stamp(path)
            minimum = 32 if path.suffix == '.lzfse' else 1
            if size < minimum or not path.is_file():
                raise ValueError(f'Incomplete build product {path}')
            result[str(path)] = [size, *meta]
        return result

    def step(self, name, inputs, outputs, command):
        """Use a callable for products whose names are set by the job itself."""
        receipt = self.cache / (name + '.json')
        args = [] if callable(command) else command
        if self.quick and receipt.exists():
            try:
                files = inputs() if callable(inputs) else inputs
                old = json.loads(receipt.read_text())
                if (old['key'] == self.key(files, args)
                        and old['files'] == self.products(outputs)):
                    self.resources.update(map(Path, old['files']))
                    return
            except (KeyError, OSError, ValueError, TypeError):
                pass  # Missing dependency, invalid receipt or incomplete output.
        receipt.unlink(missing_ok=True)
        print(f'Building {name}', flush=True)
        start = time.monotonic()
        # Fingerprint before running. An edit made during a long bake must
        # invalidate the next build, even if this invocation still succeeds.
        key = None if callable(inputs) else self.key(inputs, args)
        if callable(command):
            command()
        else:
            run(*command)
        if key is None:
            key = self.key(inputs(), args)
        products = self.products(outputs)
        temp = receipt.with_suffix('.tmp')
        temp.write_text(json.dumps(dict(key=key, files=products)))
        temp.replace(receipt)
        self.resources.update(map(Path, products))
        self.ran.append(name)
        print(f'Finished {name} in {time.monotonic() - start:.2f}s', flush=True)

    def parallel(self, *jobs):
        """Run independent groups with separate receipts and output lists."""
        def execute(job):
            group = Steps(self.quick, self.root)
            job(group)
            return group

        # All tasks finish before we leave the workspace lock, even on error.
        with ThreadPoolExecutor(max_workers=len(jobs)) as workers:
            # map() cancels queued jobs when the first result raises.
            # Finish every independent job so its receipts remain usable.
            tasks = [workers.submit(execute, job) for job in jobs]
            groups = [task.result() for task in tasks]
        for group in groups:
            self.resources.update(group.resources)
            self.ran.extend(group.ran)

    def native(self, name, source, compiler=('sh', 'mac/compile')):
        tool = self.root / name
        depfile = self.cache / (name + '.d')
        fixed = [Path(source)]
        if compiler[0] == 'sh':
            fixed.append(Path(compiler[1]))
        self.step(name, lambda: fixed + includes(depfile), [tool, depfile],
                  [*compiler, '-MMD', '-MF', depfile, source, '-o', tool])
        return tool

    def summary(self):
        print(f'{len(self.ran)} steps rebuilt in {time.monotonic() - self.started:.2f}s',
              flush=True)
