"""Offline regression checks for survey imports. Run in the map Python environment."""
from io import BytesIO
from pathlib import Path
import sys
import tempfile
import unittest
from unittest.mock import patch
from zipfile import ZipFile, ZIP_DEFLATED

import shapefile

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'geo'))
from citylayers import city_layer


class SurveyArchive(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.scratch = Path(temp.name)
        self.path = self.scratch/'parcels.zip'
        parts = {ext: BytesIO() for ext in ('dbf', 'shx', 'shp')}
        with shapefile.Writer(**parts, shapeType=shapefile.POINT) as out:
            out.field('STREET', 'C', size=28)
            out.field('YEARBUILT', 'N', size=4)
            for x, street in enumerate(('College', 'El Camino Réal')):
                out.point(x, 4)
                out.record(street, 1955+x)
        with ZipFile(self.path, 'w', ZIP_DEFLATED) as archive:
            for ext, stream in parts.items():
                archive.writestr('AssessorParcels/lots.'+ext.upper(), stream.getvalue())
                stream.close()
            archive.writestr('AssessorParcels/lots.cpg', 'UTF-8')
            archive.writestr('AssessorParcels/lots.shp.xml', '<metadata/>')
        override = patch.object(tempfile, 'tempdir', temp.name)
        override.start()
        self.addCleanup(override.stop)

    def test_filter_without_disk_extraction(self):
        before = set(self.scratch.iterdir())
        for _ in range(3):
            with city_layer(self.path) as layer:
                rows = list(layer.iterShapeRecords(fields=['STREET'], bbox=(.5, 3, 1.5, 5)))
                self.assertEqual([row.record.STREET for row in rows], ['El Camino Réal'])
                self.assertEqual(list(rows[0].shape.points[0]), [1, 4])
                self.assertEqual(before, set(self.scratch.iterdir()))
            self.assertEqual(before, set(self.scratch.iterdir()))

    def test_partial_read_closes_every_buffer(self):
        used = []

        def capture(data):
            used.append(BytesIO(data))
            return used[-1]

        with patch('citylayers.BytesIO', side_effect=capture):
            with self.assertRaises(InterruptedError):
                with city_layer(self.path) as layer:
                    self.assertEqual(next(layer.iterShapeRecords()).record.YEARBUILT, 1955)
                    raise InterruptedError
        self.assertEqual(len(used), 4)
        self.assertTrue(all(stream.closed for stream in used))

    def test_rejects_unrelated_layer_in_same_zip(self):
        with ZipFile(self.path, 'a') as archive:
            archive.writestr('other/lots.shp', b'')
        with self.assertRaisesRegex(ValueError, 'one shapefile'):
            with city_layer(self.path):
                self.fail('multiple layers must never be mixed')


if __name__ == '__main__':
    unittest.main()
