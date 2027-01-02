"""Fit the Seneca Street survey to the same grid as the rest of town.

Use a separate cache for the overlap at Guinda. The city centre's roof
and foliage samples remain unchanged when adding the next cross street.
"""
from pathlib import Path

from shapely.geometry import box
import southscan

domain = box(942,-205,1392,645)
west, north, east, south = map(int, domain.bounds)
folder = Path('build/seneca')


def sample(bounds, absolute=False):
    return southscan.sample(bounds, absolute, folder=folder, west=west, north=north)


if __name__ == '__main__':
    southscan.command(domain, folder, __doc__)
