"""Get and verify the pinned Stanford Open Campus Map, release 1.0.

Only the assets we read are fetched. Redirects for LFS files must use HTTPS.
An interrupted download can be resumed by running this script again.
"""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from hashlib import sha256
import json
import os
import subprocess
import time

work = Path(__file__).resolve().parents[2]
cache = Path(os.environ.get('STANFORD_SOURCE', work / 'build/stanford/source')).resolve()
release = '436aedfdac84ad1a3b6ef06c12fac89e17221985'
url = f'https://huggingface.co/datasets/Alexanderyue/stanford-open-campus-map/resolve/{release}'
manifest = {
    'metadata/layers.json': '5b1063c7cc13108a6b17f5c72dfe8e58679458b039ea9af8a79d391c7f3e6d65',
    'metadata/buildings.json': 'b1456d9945240e66f7e58f20eb64a355ba56023d47145bb77636b3b43d0afc13',
    'metadata/frame.json': 'df9590d5d119fa4d3300a22f2eb70434ce8c0115c423a032d7d4f97934f76edb',
    'ATTRIBUTION.txt': '5b01d3b544fed7bf0b3ebb48baf1317d349454367ac035e01400125c7b231037',
    'LICENCE.txt': '0f7f5cfb18b56736a6b603203669286d51c542b80d7c16bd8e84e697b232fc4b',
    'NOTICE.txt': '2f10406ef0eb1c96af66673fdece6593513196b034e28dd2329d8c6ae132719f',
    'sources/sources.tsv': 'e76ce9feb6b950296d22a725407a71a3004309c43b6bbd8db5f9bc8c51e1f993',
}


def correct(path, digest):
    if not path.is_file():
        return False
    value = sha256()
    with path.open('rb') as data:
        for part in iter(lambda: data.read(2**20), b''):
            value.update(part)
    return value.hexdigest() == digest


def fetch(item, direct=None):
    name, digest, size = item
    file = cache / name
    if correct(file, digest):
        return
    print(name, flush=True)
    file.parent.mkdir(parents=True, exist_ok=True)
    tmp = file.with_name(file.name+'.partial')
    for delay in (0, 5, 25):
        time.sleep(delay)
        result = subprocess.run([
            'curl', '-qfsSL', '--proto', '=https', '--connect-timeout', '24',
            '--max-time', str(max(90, size//100000)), '--max-filesize', str(size),
            '-o', tmp, '-w', '%{http_code}', direct or f'{url}/{name}'
        ], stdout=subprocess.PIPE)
        if result.returncode == 0 and correct(tmp, digest):
            tmp.replace(file)
            return
        if result.stdout == b'429':
            time.sleep(300)
    raise OSError(f'Could not verify {file}')


def inputs():
    for name, digest in manifest.items():
        if not correct(cache / name, digest):
            raise ValueError('Missing or mismatched source file '+name+'. Run geo/stanford/source.py first.')
    for kind in ('layers', 'buildings'):
        for row in json.loads((cache / f'metadata/{kind}.json').read_text()):
            # Web-only and duplicate encodings. Use standard UVs, PNGs and CSV.
            if row['file'] not in {
                'ground/ground-bundle.glb', 'vegetation/trees-instanced.glb',
                'vegetation/trees-prototypes.glb', 'vegetation/lawn-field.glb'
            }:
                yield row


def prepare_basis(download=True):
    # The transcoder is a build tool only. Use the same pinned Three.js
    # archive as the web preview, and unpack just the two required files.
    import tarfile
    package = work/'vendor/three.tgz'
    digest = '492c32ad1815b8ff261d398e0641e97df1f85fbc78cbc0a2d77bcf45de6e5cb0'
    if not correct(package,digest):
        package = cache/'tools/three-0.181.2.tgz'
        if download:
            fetch(('tools/'+package.name,digest,16*2**20),'https://registry.npmjs.org/three/-/three-0.181.2.tgz')
        if not correct(package,digest):
            raise OSError('Run geo/stanford/source.py to get the Basis Universal transcoder')
    lib = cache/'tools'
    lib.mkdir(exist_ok=True,parents=True)
    with tarfile.open(package,'r:gz') as archive:
        for suffix in ('js','wasm'):
            name = 'basis_transcoder.'+suffix
            stream = archive.extractfile('package/examples/jsm/libs/basis/'+name)
            (lib/name.replace('.js','.cjs')).write_bytes(stream.read())
    return lib


if __name__ == '__main__':
    for pair in manifest.items():
        fetch((*pair, 2**20))
    prepare_basis()
    jobs = [(r['file'], r['sha256'], r['bytes']) for r in inputs()]
    with ThreadPoolExecutor(3) as workers:
        list(workers.map(fetch, jobs))
    print('Verified', len(jobs), 'campus files in', cache)
