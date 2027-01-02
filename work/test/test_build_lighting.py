"""Test old and extended illumination manifests without running the solver."""
from pathlib import Path
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'mac'))
from build import atlas
from build_cache import Steps


class LightFields(unittest.TestCase):
    def test_atlas_tracks_the_complete_light_grid(self):
        with tempfile.TemporaryDirectory() as folder:
            ready = Path(folder)
            (ready / 'sign-pages.txt').write_text('1')
            manifest = ready / 'light-bands.txt'
            self.assertEqual(sum(p.suffix == '.lzfse' for p in atlas(ready)), 16)
            self.assertNotIn(manifest, atlas(ready))
            manifest.write_text('6')
            files = atlas(ready)
            self.assertIn(manifest, files)
            self.assertEqual([p.name for p in files if p.suffix == '.lzfse'],
                             [f'field{i}.lzfse' for i in range(24)])
            for path in files:
                if not path.exists():
                    path.write_bytes(b'x' * 40)
            last = ready / 'field23.lzfse'
            last.write_bytes(b'x')
            with self.assertRaisesRegex(ValueError, 'field23'):
                Steps(True, ready).products(files)
            manifest.write_text('4')
            self.assertNotIn(last, atlas(ready))
            manifest.write_text('7 5')
            self.assertEqual([p.name for p in atlas(ready) if p.suffix == '.lzfse'],
                             [f'field{i}.lzfse' for i in range(35)])
            manifest.write_text('7 7')
            self.assertEqual([p.name for p in atlas(ready) if p.suffix == '.lzfse'],
                             [f'field{i}.lzfse' for i in range(49)])
            for bad in ('7', '7 6', '7 8', '7 4', '6 5', '6 4 5', '4 0', ''):
                manifest.write_text(bad)
                with self.assertRaisesRegex(ValueError, 'band count'):
                    atlas(ready)
            manifest.write_text('5')
            with self.assertRaisesRegex(ValueError, 'band count'):
                atlas(ready)
