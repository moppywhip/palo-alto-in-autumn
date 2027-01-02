"""A release must match its own app, notes and source. No network needed."""
import json
from pathlib import Path
import plistlib
import sys
import tempfile
import unittest
from unittest.mock import patch
from zipfile import ZipFile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'mac'))
import check_release as release


class ReleaseTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.folder = Path(temp.name)
        zip_path = self.folder / release.ZIP_NAME
        with ZipFile(zip_path, 'x') as z:
            z.writestr(release.INFO, plistlib.dumps({
                'CFBundleIdentifier': 'garden.paloalto.autumn',
                'CFBundleShortVersionString': '0.55.22'}))
        self.zip = zip_path.read_bytes()
        self.commit = 'a' * 40
        self.url = release.RELEASES + '/download/preview-55.22/' + release.ZIP_NAME
        self.sha = release.digest(zip_path)
        self.body = f'[Download the game]({self.url})\n\n{self.sha}'
        (self.folder / 'title.txt').write_text('Preview 55.22\n')
        (self.folder / 'release.md').write_text(self.body)
        self.asset = dict(name=release.ZIP_NAME, state='uploaded', size=len(self.zip),
                          digest='sha256:' + self.sha, browser_download_url=self.url)
        self.latest = dict(name='Preview 55.22', body=self.body.replace('\n', '\r\n'),
                           tag_name='preview-55.22', published_at='2027-01-02T00:00:00Z',
                           draft=False, prerelease=False, assets=[self.asset])
        log = patch('check_release.print')
        log.start()
        self.addCleanup(log.stop)
        get = patch.object(release, 'fetch', side_effect=self.fetch)
        self.mock = get.start()
        self.addCleanup(get.stop)

    def fetch(self, url, start=None):
        if start is not None:
            return self.zip[start:start+128]
        if url.startswith(release.API + '/releases/latest?'):
            return json.dumps(self.latest)
        self.assertEqual(url, release.API + '/git/ref/tags/preview-55.22')
        return json.dumps({'object': {'type': 'commit', 'sha': self.commit}})

    def test_local_is_offline_and_requires_matching_version(self):
        release.check(self.folder)
        (self.folder / 'title.txt').write_text('Preview 55.221')
        with self.assertRaisesRegex(ValueError, 'Title'):
            release.check(self.folder)
        self.mock.assert_not_called()

    def test_playtest_cannot_pass_as_public_preview(self):
        with ZipFile(self.folder / release.ZIP_NAME, 'w') as z:
            z.writestr(release.INFO, plistlib.dumps({
                'CFBundleIdentifier': 'garden.paloalto.autumn',
                'CFBundleShortVersionString': '0.55.22',
                'AutumnPlaytest': 'c0ffee12ab'}))
        with self.assertRaisesRegex(ValueError, 'playtest'):
            release.check(self.folder, self.commit)
        self.mock.assert_not_called()

    def test_both_public_download_links(self):
        release.check(self.folder, self.commit)
        self.assertEqual([c.args for c in self.mock.call_args_list[2:]], [
            (self.url, 0), (release.RELEASES + '/latest/download/' + release.ZIP_NAME,
                             len(self.zip)//2), (self.url, len(self.zip)-128)])

    def test_wrong_revision_and_incomplete_assets(self):
        with self.assertRaisesRegex(ValueError, 'commit'):
            release.check(self.folder, 'b' * 40)
        for prop, value in [('state', 'starter'), ('size', 0), ('digest', None)]:
            with self.subTest(prop=prop), patch.dict(self.asset, {prop: value}):
                with self.assertRaisesRegex(ValueError, 'incomplete'):
                    release.check(self.folder, self.commit)

    def test_stale_latest_link(self):
        self.mock.side_effect = lambda url, start=None: (
            bytes(128) if '/latest/download/' in url else self.fetch(url, start))
        with self.assertRaisesRegex(ValueError, 'Download differs'):
            release.check(self.folder, self.commit)

    def test_update_download_page_only_after_verification(self):
        page = self.folder / 'index.html'
        previous = self.url.replace('55.22', '55')
        notes = f'href="{release.RELEASES}/tag/preview-55"'
        movie = f'href="{release.RELEASES}/download/preview-54.2/film.mp4"'
        html = f'Preview 55 <b>·</b> 2.06&nbsp;GB href="{previous}" {notes} {movie} {notes}'
        page.write_text(html)
        with self.assertRaisesRegex(ValueError, 'public'):
            release.check(self.folder, page=page)
        with self.assertRaisesRegex(ValueError, 'incomplete'), patch.dict(self.asset, state='new'):
            release.check(self.folder, self.commit, page=page)
        self.assertEqual(page.read_text(), html)
        release.check(self.folder, self.commit, page=page)
        updated = page.read_text()
        self.assertIn(self.url, updated)
        self.assertEqual(updated.count('/tag/preview-55.22"'), 2)
        self.assertIn(movie, updated)
        self.assertIn('Preview 55.22 <b>·</b> 0.00&nbsp;GB', updated)
        self.assertEqual(release.page_text(updated, '55.22', len(self.zip)), updated)
        self.assertIn('1.60&nbsp;GB', release.page_text(html, '55.22', 1_597_501_836))
        for stale in (html.replace(previous, '#'), html.replace(notes, ''), html * 2):
            with self.assertRaises(ValueError):
                release.page_text(stale, '55.22', len(self.zip))
