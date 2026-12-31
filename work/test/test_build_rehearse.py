"""Exercise preview archive selection without starting Metal or JavaScriptCore."""
import contextlib
import io
import os
from pathlib import Path
import struct
import subprocess
import sys
import tempfile
import unittest
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'mac'))
import rehearse
from build import mesh_digest, model_inputs, pack_matches


def archive(folder, key):
    folder.mkdir(exist_ok=True)
    (folder / 'mesh-key').write_bytes(key)
    header = struct.pack('<4sI32s24xQQ', b'PAG1', 1, key, 80, 5)
    (folder / 'streets.pack').write_bytes(header + b'pages')


class Rehearsal(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name).resolve()
        self.addCleanup(os.chdir, Path.cwd())
        os.chdir(self.root)
        self.source = self.root / 'stage/ready'
        self.source.mkdir(parents=True)
        self.base = model_inputs(self.source)
        self.ink = [self.source / n for n in ('signs.json', 'tabletops.json')]
        for path in self.base + self.ink:
            path.parent.mkdir(exist_ok=True)
            path.write_text(path.name)
        self.key = mesh_digest(self.base)
        self.packs = Path('build/rehearsal/packs')
        self.compiler = self.root / 'district'
        self.compiler.write_text('compiler')
        self.native = patch.object(rehearse.Steps, 'native', return_value=self.compiler)
        self.tool = self.native.start()
        self.addCleanup(self.native.stop)
        self.jobs = 0
        run = subprocess.run

        def compile_models(args, **kwargs):
            if args[0] != self.compiler:
                return run(args, **kwargs)
            self.assertEqual(args[1:], ['--models'])
            ready = kwargs['cwd'] / 'build/ready'
            self.assertEqual(kwargs['env']['AUTUMN_READY'], str(ready))
            folder = ready.parent / 'models'
            key = mesh_digest(model_inputs(ready))
            self.assertEqual((folder / 'mesh-key').read_bytes(), key)
            self.jobs += 1
            if self.compiler.read_text() == 'fail':
                (folder / 'streets.pack').write_bytes(b'partial')
                raise subprocess.CalledProcessError(1, args)
            archive(folder, key)

        for mock in (patch.object(subprocess, 'run', side_effect=compile_models),
                     patch.object(rehearse, 'WORK', self.root)):
            mock.start()
            self.addCleanup(mock.stop)
        quiet = contextlib.redirect_stderr(io.StringIO())
        quiet.__enter__()
        self.addCleanup(quiet.__exit__, None, None, None)

    def warm(self, **kwargs):
        with rehearse.rehearse(self.source, warm=True, **kwargs) as ready:
            self.assertFalse((ready / 'signs.json').exists())

    def test_staged_archive_before_build_and_stale_pair_after_edit(self):
        full = mesh_digest(self.base + self.ink)
        archive(self.source, full)
        self.warm()
        with rehearse.rehearse(self.source) as ready:
            self.assertEqual((ready / 'mesh-key').read_bytes(), full)
        self.tool.assert_not_called()
        self.base[0].write_text('new code')
        self.assertTrue(pack_matches(self.source))
        with rehearse.rehearse(self.source) as ready:
            self.assertEqual((ready / 'mesh-key').read_bytes(), mesh_digest(self.base))
        self.assertEqual(self.jobs, 1)
        self.assertEqual((self.source / 'mesh-key').read_bytes(), full)

    def test_staged_models_can_replace_a_stale_printed_archive(self):
        archive(self.source, mesh_digest(self.base + self.ink))
        self.ink[0].write_text('new layout')
        archive(self.source.parent / 'models', self.key)
        with rehearse.rehearse(self.source) as ready:
            self.assertEqual((ready / 'mesh-key').read_bytes(), self.key)
            self.assertEqual((ready / 'signs.json').read_text(), 'new layout')
        self.tool.assert_not_called()

    def test_matching_shared_streets_win_before_unprinted_models(self):
        shared = Path('build/ready')
        shared.mkdir(parents=True)
        full = mesh_digest(self.base + self.ink)
        archive(shared, full)
        archive(self.source.parent / 'models', self.key)
        with rehearse.rehearse(self.source) as ready:
            self.assertEqual((ready / 'mesh-key').read_bytes(), full)
        self.tool.assert_not_called()

    def test_incomplete_or_changing_inputs_do_not_launch_a_viewer(self):
        with self.assertRaises(ValueError):
            with rehearse.rehearse(self.root):
                self.fail('A parent of the cache is not a resource stage')
        copy = rehearse.run

        def editing(*args):
            copy(*args)
            self.ink[0].write_text('edited while cloning')

        with patch.object(rehearse, 'run', editing), self.assertRaisesRegex(ValueError, 'changed'):
            with rehearse.rehearse(self.source):
                self.fail('Expected an inconsistent snapshot to be rejected')
        self.tool.assert_not_called()

    def test_warm_while_printing_then_reuse_with_new_artwork(self):
        for path in self.ink:
            path.unlink()
        self.warm()
        for art in ('first', 'second'):
            for path in self.ink:
                path.write_text(art)
            with rehearse.rehearse(self.source) as ready:
                self.assertTrue(pack_matches(ready))
                self.assertEqual((ready / 'signs.json').read_text(), art)
                (ready / 'signs.json').write_text('private')
            self.assertEqual(self.ink[0].read_text(), art)
            self.assertFalse(ready.exists())
        self.assertFalse((self.source / 'streets.pack').exists())
        self.assertEqual(self.jobs, 1)

    def test_failed_bake_bad_payload_and_truncation(self):
        self.compiler.write_text('fail')
        with self.assertRaises(subprocess.CalledProcessError):
            self.warm()
        self.assertFalse(list(self.packs.iterdir()))
        self.compiler.write_text('compiler')
        self.warm()
        pack = next(self.packs.iterdir()) / 'streets.pack'
        pack.write_bytes(pack.read_bytes()[:-5] + b'wrong')
        self.assertTrue(pack_matches(pack.parent))
        self.warm()
        self.assertTrue(pack.read_bytes().endswith(b'pages'))
        pack.write_bytes(b'partial')
        self.warm()
        self.assertEqual(self.jobs, 4)

    def test_survey_compiler_and_campus_flag_invalidate_models(self):
        self.warm()
        for path in [*self.base, self.compiler, self.source / 'campus.bin']:
            path.write_text('changed')
            self.warm()
        self.assertEqual(self.jobs, len(self.base) + 3)
        self.assertEqual(len(list(self.packs.iterdir())), 3)

    def test_eviction_during_capture_preserves_active_view(self):
        with rehearse.rehearse(self.source) as active:
            sentinel = self.packs / 'unrelated'
            sentinel.mkdir()
            self.base[0].write_text('next')
            self.warm(keep=1)
            self.assertTrue(sentinel.exists())
            self.assertEqual(len(list(self.packs.iterdir())), 2)
            self.assertTrue(pack_matches(active))
            self.assertEqual((active / 'mesh-key').read_bytes(), self.key)
        with self.assertRaises(ValueError):
            self.warm(keep=0)

    def test_forward_command_in_original_directory_and_clean_up_after_failure(self):
        archive(self.source, self.key)
        os.chdir(self.source.parent)
        command = ['rehearse.py', '--', sys.executable, '-c',
                   'import os,sys; from pathlib import Path; '
                   'assert sys.argv[1:] == ["-frames","2"]; '
                   'assert os.environ["AUTUMN_SCREENSHOTS"] == "out"; '
                   'Path("seen").write_text(os.environ["AUTUMN_READY"]); sys.exit(7)',
                   '-frames', '2']
        with patch.dict(os.environ, AUTUMN_READY='ready', AUTUMN_SCREENSHOTS='out'), \
                patch.object(sys, 'argv', command):
            self.assertEqual(rehearse.main(), 7)
            self.assertEqual(os.environ['AUTUMN_READY'], 'ready')
        viewed = Path((self.source.parent / 'seen').read_text())
        self.assertNotEqual(viewed, self.source)
        self.assertFalse(viewed.exists())
        self.assertTrue(pack_matches(self.source))
