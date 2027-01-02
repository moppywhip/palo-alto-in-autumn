"""Verify that the public Mac download serves the exact archive we tested.

The folder must contain the ZIP, title.txt and release.md. Local checks are
offline. After publishing, add --public REVISION with the full source commit.
This command uses public metadata only and never changes a release.
"""
import argparse
import json
from pathlib import Path
import plistlib
import re
import subprocess
import time
from zipfile import ZipFile

from build_cache import digest
from edition import ZIP_NAME

REPO = 'moppywhip/palo-alto-in-autumn'
RELEASES = 'https://github.com/' + REPO + '/releases'
API = 'https://api.github.com/repos/' + REPO
INFO = 'Palo Alto in Autumn.app/Contents/Info.plist'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def fetch(url, start=None):
    flags = ['--max-filesize', '1200000'] if start is None else [
        '--range', f'{start}-{start + 127}', '--max-filesize', '128']
    return subprocess.check_output([
        'curl', '--proto', '=https', '--proto-redir', '=https',
        '--fail', '--silent', '--show-error', '--location',
        '--max-time', '35', '--retry', '2', *flags, url])


def page_text(html, number, size):
    """Keep the download, both checksum/notes links and the size in sync.

    Only update the Mac release. The trailer is hosted on an older tag.
    Refuse an unfamiliar page instead of partially updating its links.
    """
    label = r'Preview (\d+(?:\.\d+)?) <b>·</b> \d+\.\d+&nbsp;GB'
    matches = list(re.finditer(label, html))
    require(len(matches) == 1, 'Expected one Mac download label')
    old = matches[0].group(1)
    html = re.sub(label, f'Preview {number} <b>·</b> {size/1e9:.2f}&nbsp;GB', html)
    for suffix, count in (('download/preview-{}/' + ZIP_NAME, 1), ('tag/preview-{}', 2)):
        link = 'href="' + RELEASES + '/' + suffix + '"'
        require(html.count(link.format(old)) == count, 'Check the Mac release links on the site')
        html = html.replace(link.format(old), link.format(number))
    return html


def check(folder, revision=None, *, page=None):
    require(not page or revision, 'Verify the public release before changing the game page')
    path = folder / ZIP_NAME
    with ZipFile(path) as z:
        infos = [name for name in z.namelist() if name.endswith('.app/Contents/Info.plist')]
        require(infos == [INFO], 'Expected a single app bundle')
        info = plistlib.loads(z.read(INFO))
    require(info['CFBundleIdentifier'] == 'garden.paloalto.autumn', 'Wrong app')
    require('AutumnPlaytest' not in info, 'Build a public preview before sharing a playtest')
    version = info['CFBundleShortVersionString']
    require(re.fullmatch(r'0\.\d+\.\d+', version), 'Invalid game version')
    number = version[2:].removesuffix('.0')
    tag = 'preview-' + number
    url = f'{RELEASES}/download/{tag}/{ZIP_NAME}'
    size = path.stat().st_size
    require(0 < size < 2**31, 'ZIP does not fit a single GitHub release asset')
    sha = digest(path)
    title = (folder / 'title.txt').read_text(encoding='utf-8').strip()
    body = (folder / 'release.md').read_text(encoding='utf-8').strip()
    require(re.search(r'Preview ' + re.escape(number) + r'(?![.\d])', title), 'Title version mismatch')
    require(f']({url})' in body, 'Download link mismatch')
    require(sha in body.splitlines(), 'Missing or old ZIP checksum')
    print(tag, size, 'bytes', sha, flush=True)
    if revision is None:
        return

    require(re.fullmatch('[0-9a-f]{40}', revision), 'Expected the full source commit')
    # Bypass cached "latest" responses after a new release goes live.
    release = json.loads(fetch(f'{API}/releases/latest?check={time.time_ns()}'))
    require(release['tag_name'] == tag and release['published_at'] and
            not release['draft'] and not release['prerelease'], 'Not the latest public release')
    ref = json.loads(fetch(f'{API}/git/ref/tags/{tag}'))['object']
    require(ref['type'] == 'commit' and ref['sha'] == revision, 'Tag points to another commit')
    require(release['name'] == title and release['body'].replace('\r\n', '\n').strip() == body,
            'Public release notes differ from the local copy')
    assets = [a for a in release['assets'] if a['name'] == ZIP_NAME]
    require(len(assets) == 1, 'Expected one Mac download')
    asset = assets[0]
    require(asset['state'] == 'uploaded' and asset['browser_download_url'] == url and
            asset['size'] == size and asset.get('digest') == 'sha256:' + sha,
            'Public upload is incomplete or differs from the tested ZIP')
    # Check the pinned link in the notes and the stable one in the README.
    with path.open('rb') as f:
        for link, start in ((url, 0), (f'{RELEASES}/latest/download/{ZIP_NAME}', size // 2),
                            (url, size - 128)):
            f.seek(start)
            require(fetch(link, start) == f.read(128), f'Download differs at byte {start}')
    print('Verified', revision, url)
    if page:
        original = page.read_text(encoding='utf-8')
        refreshed = page_text(original, number, size)
        if refreshed != original:
            page.write_text(refreshed, encoding='utf-8')
            print('Updated', page, 'for review')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('--public', metavar='REVISION', help='Check the latest GitHub release')
    parser.add_argument('--page', type=Path, metavar='INDEX',
                        help='After verification, update a local gh-pages index.html for review')
    args = parser.parse_args()
    check(args.folder, args.public, page=args.page)
