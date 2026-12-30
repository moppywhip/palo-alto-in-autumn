"""Offline tests for simultaneous surveys. Run with the geo Python environment."""
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from threading import Barrier
from unittest.mock import patch
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'geo'))
import fetch_points as points


class Cache(unittest.TestCase):
    name = '11-184-1619-1009.laz'

    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        override = patch.multiple(points, original=self.root/'offline', extra=self.root, estimate=False)
        override.start()
        self.addCleanup(override.stop)

    def test_neighbouring_surveys_read_same_tile(self):
        started = Barrier(2, timeout=5)
        file = self.root/self.name

        def download(args, check):
            part = Path(args[-1])
            part.write_bytes(b'LASFtest')
            started.wait()
            self.assertNotEqual(file, part)

        with patch.object(points.subprocess, 'run', side_effect=download), ThreadPoolExecutor(2) as pool:
            paths = list(pool.map(lambda _: points.read_tile(self.name, 'ept-data/'), range(2)))
        self.assertEqual(paths, [file, file])
        self.assertEqual(file.read_bytes(), b'LASFtest')
        self.assertEqual(list(self.root.iterdir()), [file])
        with patch.object(points.subprocess, 'run') as network:
            self.assertEqual(points.read_tile(self.name, 'ept-data/'), file)
            network.assert_not_called()

    def test_bad_responses_never_become_cache_hits(self):
        def bad(args, check):
            Path(args[-1]).write_bytes(b'<html>')

        with patch.object(points.subprocess, 'run', side_effect=bad):
            for name in [self.name, 'ept.json']:
                with self.assertRaises(ValueError):
                    points.read_tile(name, '')
        self.assertEqual(list(self.root.iterdir()), [])

    def test_interruption_cleans_only_the_failed_download(self):
        other = self.root/'in-progress.partial'
        other.write_bytes(b'123')
        with patch.object(points.subprocess, 'run', side_effect=OSError):
            with self.assertRaises(OSError):
                points.read_tile(self.name, '')
        self.assertEqual(list(self.root.iterdir()), [other])


if __name__ == '__main__':
    unittest.main()
