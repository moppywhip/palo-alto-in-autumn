"""Measure College Terrace west of Wellesley in the street coordinate frame.

Use the same tile cache as the southern survey. The extra margin retains
trees, yard approaches and overhanging eaves on both sides of each tie-in.
"""
from pathlib import Path
from shapely import box
import southscan

domain = box(-2075,2090,-1120,2850)
west, north, east, south = map(int, domain.bounds)
folder = Path('build/collegeTerrace')


def sample(bounds, absolute=False):
    return southscan.sample(bounds, absolute, folder=folder, west=west, north=north)


def map_layers():
    from southgrid import survey_layers
    return survey_layers(folder/'neighborhood.json',
                         lambda x,z:west < x < east and north < z < south)


if __name__ == '__main__':
    southscan.command(domain,folder,__doc__)
