"""Inspect the packed canopy and its fit beside the stairs at Varian."""
from pathlib import Path
import sys

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'geo' / 'stanford'))
import coda
import grove
import varian as v
from varian_walks import approach, bank


def check_materials(samples):
    count = 0
    for name, _, _, levels in samples:
        for vertices, _ in levels:
            flags = vertices['n'][:, 3].view('u1')
            if name.startswith('hedge_'):
                count += 1
                # High nibble = pigment, bit 3 = cutout, low 3 = atlas.
                assert set(np.unique(flags >> 4)) == {8}, name
                assert set(np.unique(flags & 8)) == {0, 8}, name
                assert (flags & 7).max() < 6
            else:
                assert not np.any((flags >> 4) == 8), name
    assert count == 6


def check_stair(samples):
    keys = {s[0]: i for i, s in enumerate(samples)}
    rows = grove.locations(keys, (-2061, 362, -1889, 531), samples)
    hedge = np.isin(rows[:, 7], [i for k, i in keys.items() if k.startswith('hedge_')])
    x, _, z = coda.local(rows[:, :3]).T
    select = hedge & (x >= v.lip) & (x < v.toe) & (z > v.start - .8) & (z < v.finish + .8)
    x, z = x[select], z[select]
    plants = rows[select]
    radius = np.hypot(plants[:, 4], plants[:, 5]) * .46
    assert ((z + radius <= v.start) | (z - radius >= v.finish)).all()
    assert (z < v.start).sum() >= 3 and (z > v.finish).sum() >= 3
    # Both runs are outside the steps. The lower bed is flat and the
    # opposite bed follows the slope of the stairs.
    soil = np.where(z < v.start, approach(z), bank(x, z))
    assert np.allclose(plants[:, 1], soil, atol=.05)
    for i, (a, b) in enumerate(zip(x, z)):
        assert np.all(np.hypot(x[:i]-a, z[:i]-b) > .4)
    return len(plants)


if __name__ == '__main__':
    samples = grove.models(grove.Model(grove.geometry), grove.atlas()[1])
    check_materials(samples)
    print('Six hedge meshes and', check_stair(samples), 'clear planting positions at Varian')
