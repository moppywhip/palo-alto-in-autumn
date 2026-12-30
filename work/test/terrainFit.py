"""Check the soil-to-road fit used when baking campus.bin."""
import struct
import sys
import unittest
from pathlib import Path
from types import SimpleNamespace as Scene

import numpy as np
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'geo' / 'stanford'))
from underlay import clearance, fit


def at(points, y):
    return np.array([[x, y, z] for x, z in points], dtype=np.float32)


class TerrainFit(unittest.TestCase):
    def setUp(self):
        self.seam = at([(0, 1), (4, 1), (2, 1.5)], .015)
        self.road = at([(1, 0), (3, 0), (2, 4)], 0.)

    def test_crossing_without_common_vertices(self):
        # No pavement vertex lies in this narrow strip of terrain.
        self.seam[2, 1] += .017
        down = clearance(self.seam[None], self.road[None])
        np.testing.assert_allclose(down, [.055], atol=1.e-6)
        self.seam[:, 1] -= down
        np.testing.assert_array_equal(clearance(self.seam[None], self.road[None]), [0.])

    def test_grades_and_overpasses(self):
        seam = self.seam.copy()
        road = self.road.copy()
        for strip in [seam, road]:
            strip[:, 1] += strip[:, 0]*.087 - strip[:, 2]*.019
        road = np.stack([road, road+[0., 3., 0.], road-[0., 2., 0.]])
        wall = at([(1, 1), (2, 1), (3, 1)], 0.)
        down = clearance(np.stack([seam, wall, seam+[0, .4, 0]]), road)
        np.testing.assert_allclose(down, [.038, 0., 0.], atol=1.e-6)
        self.assertEqual(len(clearance(np.empty((0, 3, 3)), road)), 0)
        self.assertEqual(clearance(seam[None], np.empty((0, 3, 3)))[0], 0.)

    def test_shared_vertex(self):
        # The neighboring tile does not itself intersect the road.
        def tile(points, material):
            data = np.zeros(3, [('p', 'f4', 3), ('c', 'u1', 4), ('n', 'i1', 4)])
            data['p'] = points
            data['c'][:, 3] = material
            data['n'][:, 3] = -64
            return data, np.array([[0, 1, 2]])

        soil = tile(self.seam, 0)
        other = tile(at([(0, 1), (-1, 0), (-1, 1)], .015), 0)
        paving = tile(self.road, 1)
        materials = {struct.pack('<4i4f', 0, 0, kind, 0, 0., 0., 0., surface): j
                     for j, (kind, surface) in enumerate([(4, 1), (2, 2)])}
        fit(Scene(library=Scene(lines=materials), cells={1: [soil, paving], 2: [other]}))
        self.assertEqual(soil[0]['p'][0, 1], other[0]['p'][0, 1])
        np.testing.assert_allclose(other[0]['p'][:, 1], [-.023, .015, .015], atol=1.e-6)
        np.testing.assert_array_equal(paving[0]['p'], self.road)


if __name__ == '__main__':
    unittest.main()
