"""Create the shareable Mac ZIP from a signed game, typically a --pack build.

Use --zip-only for release downloads. The optional site manifest can also
reproduce the ZIP from content-addressed files independently of GitHub.
"""
from collections import defaultdict
from pathlib import Path
from hashlib import sha256
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED, ZIP_STORED
import argparse
import json
import plistlib
import re
import shutil
import struct
import subprocess
import tempfile

# Store completed artwork and compressed game files verbatim. This lets
# Git and the HTTP cache reuse resources unchanged between releases.
STORED = {'.pack', '.lzfse', '.car', '.webp', '.png', '.jpg', '.mp3', '.icns'}
PACK_HEADER = struct.Struct('<II32s')
ITEM = struct.Struct('<6I2Q')
LOCAL_HEADER = struct.Struct('<4s5H3I2H')
ZIP_NAME = 'Palo-Alto-in-Autumn.zip'
MAX_ASSET = 48_000_000


def zip_bundle(app, dst):
    paths = [app] + sorted(app.rglob('*'))
    with ZipFile(dst, 'x', allowZip64=False) as output:
        for file in paths:
            if file.is_symlink() or not (file.is_dir() or file.is_file()):
                raise ValueError('Unexpected bundle entry ' + str(file))
            name = file.relative_to(app.parent).as_posix()
            is_dir = file.is_dir()
            entry = ZipInfo(name + ('/' if is_dir else ''), (2024, 1, 1, 0, 0, 0))
            entry.create_system = 3
            entry.external_attr = file.stat().st_mode << 16
            if is_dir:
                entry.external_attr |= 0x10
                output.writestr(entry, b'')
                continue
            entry.compress_type = ZIP_STORED if file.suffix in STORED else ZIP_DEFLATED
            entry.file_size = file.stat().st_size
            with file.open('rb') as source, output.open(entry, 'w') as target:
                shutil.copyfileobj(source, target, length=1024 * 1024)


def mesh_assets(pack):
    """Map mesh records to independent groups without cutting a page."""
    magic, count, _ = PACK_HEADER.unpack_from(pack)
    if magic not in (0x31474150, 0x32474150) or not 0 < count < 60000:
        raise ValueError('Unknown streets.pack')
    pos = PACK_HEADER.size + count * ITEM.size
    yield 'index', pack[:pos]
    models = {1: 'gardens', 2: 'townspeople', 3: 'trees', 5: 'survey'}
    layers = ['distance', 'streets', 'buildings']
    for i in range(count):
        offset = PACK_HEADER.size + ITEM.size * i
        family, key, lod, _, _, _, start, size = ITEM.unpack_from(pack, offset)
        if start != pos or start + size > len(pack):
            raise ValueError('Invalid scene index')
        pos += size
        if not size:
            continue
        if family == 4:
            # The compiler numbers cells in insertion order. Each district
            # file holds complete pages of one level in a fixed key range.
            group = f'{layers[lod]}-{key // 128:02}'
        else:
            group = models[family]
        yield group, pack[start:pos]
    if pos != len(pack):
        raise ValueError('Unexpected data after the last page')


def zip_assets(archive, data):
    """Keep ZIP offsets in the index so the final download is reproducible."""
    pos = 0
    for f in archive.infolist():
        fields = LOCAL_HEADER.unpack_from(data, f.header_offset)
        if fields[0] != b'PK\x03\x04' or f.flag_bits & 8:
            raise ValueError('Unsupported ZIP header')
        start = f.header_offset + LOCAL_HEADER.size + sum(fields[-2:])
        yield 'bundle', data[pos:start]
        pos = start + f.compress_size
        if not f.compress_size:
            continue
        body = data[start:pos]
        file = Path(f.filename)
        if file.name == 'streets.pack':
            if f.compress_type != ZIP_STORED:
                raise ValueError('Scenes need uncompressed ZIP records')
            yield from mesh_assets(body)
        elif len(body) >= 200_000 and re.fullmatch('[A-Za-z0-9_.-]+', file.name):
            yield file.name, body
        else:
            yield 'bundle', body
    yield 'bundle', data[pos:]


def limited_assets(pieces, limit=MAX_ASSET):
    """Bound both individual compressed records and groups of small ones."""
    used = defaultdict(int)
    for key, piece in pieces:
        while piece:
            part, offset = divmod(used[key], limit)
            length = min(limit - offset, len(piece))
            # A separate name for subsequent pieces keeps the first one's
            # URL stable while a large survey grows.
            yield (f'{key}.part{part}' if part else key), piece[:length]
            used[key] += length
            piece = piece[length:]


def verify_zip(archive):
    bad = archive.testzip()
    if bad:
        raise ValueError('Corrupt record ' + bad)


def publish(zip_path, folder, version):
    folder.mkdir()
    groups = defaultdict(bytearray)
    layout = []
    indexes = {}
    raw = zip_path.read_bytes()
    with ZipFile(zip_path) as source:
        verify_zip(source)
        for key, part in limited_assets(zip_assets(source, memoryview(raw))):
            if not part:
                continue
            if key not in indexes:
                indexes[key] = len(indexes)
            index = indexes[key]
            blob = groups[key]
            if layout and layout[-1][0] == index:
                layout[-1][2] += len(part)
            else:
                layout.append([index, len(blob), len(part)])
            blob.extend(part)
    if sum(len(a) for a in groups.values()) != len(raw):
        raise ValueError('Archive size mismatch')
    manifest = {
        'format': 1, 'version': version, 'name': ZIP_NAME, 'bytes': len(raw),
        'sha256': sha256(raw).hexdigest(), 'files': [], 'order': layout
    }
    for key, blob in groups.items():
        if not re.fullmatch('[A-Za-z0-9_.-]+', key) or len(blob) > MAX_ASSET:
            raise ValueError(f'Unexpected asset {key} ({len(blob)} bytes)')
        digest = sha256(blob).hexdigest()
        name = digest[:24] + '-' + key + ('' if '.' in key else '.bin')
        (folder / name).write_bytes(blob)
        manifest['files'].append({'name': name, 'bytes': len(blob), 'sha256': digest})
    # Reconstruct the exact archive using only what will go on the site.
    del raw, groups
    files = [memoryview((folder / v['name']).read_bytes()) for v in manifest['files']]
    combined = sha256()
    for i, start, n in manifest['order']:
        combined.update(files[i][start:start + n])
    if combined.hexdigest() != manifest['sha256']:
        raise ValueError('Reassembled archive differs')
    index = (json.dumps(manifest, separators=(',', ':')) + '\n').encode()
    (folder / 'edition.json').write_bytes(index)
    print(f"Manifest SHA-256 {sha256(index).hexdigest()}")
    print(f"{len(files)} files · {manifest['bytes']} bytes · SHA-256 {manifest['sha256']}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output', type=Path, help='New folder, e.g. build/distribution')
    parser.add_argument('--zip-only', action='store_true', help='Make a single verified release download')
    parser.add_argument('--app', type=Path, default=Path('build/Palo Alto in Autumn.app'))
    args = parser.parse_args()
    if args.output.exists():
        raise ValueError('Choose a new staging directory')
    app = args.app.resolve(strict=True)
    subprocess.run(['codesign', '--verify', '--deep', '--strict', app], check=True)
    info = plistlib.loads((app / 'Contents/Info.plist').read_bytes())
    if info['CFBundleIdentifier'] != 'garden.paloalto.autumn':
        raise ValueError('Expected the Palo Alto game')
    if 'AutumnPlaytest' in info:
        raise ValueError('Use a public preview for the shareable ZIP')
    args.output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=args.output.parent) as tmp:
        stage = Path(tmp) / 'edition'
        stage.mkdir()
        archive = stage / ZIP_NAME
        zip_bundle(app, archive)
        if args.zip_only:
            with ZipFile(archive) as source:
                verify_zip(source)
            digest = sha256()
            with archive.open('rb') as data:
                for chunk in iter(lambda: data.read(1024 * 1024), b''):
                    digest.update(chunk)
            print(f'{archive.stat().st_size} bytes · SHA-256 {digest.hexdigest()}')
        else:
            publish(archive, stage / 'game', info['CFBundleShortVersionString'])
        stage.rename(args.output)


if __name__ == '__main__':
    main()
