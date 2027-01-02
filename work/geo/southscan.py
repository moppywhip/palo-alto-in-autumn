"""Collect public survey samples from Churchill to the California Avenue district.

All intermediate data stays under build/. Ordinary game builds use the fitted
geometry in geo/world.json. Run from work/ with GIS and SURVEY set as for
geo/scan.py. Southgate and Evergreen Park connect the Churchill and California
Avenue surveys between the railway and the Stanford side of El Camino.
"""
from pathlib import Path
from argparse import ArgumentParser
from concurrent.futures import ThreadPoolExecutor
from collections import Counter
import json
import math

import numpy as np
from shapely.geometry import box
from base import co, si, unit, x0, y0
import fetch_points as fetch

folder = Path('build/oldPaloAlto')
# Allow for canopy radii, facades and views beyond the playable sidewalks.
domain = box(-431, 1360, 540, 2948).union(box(-962, 2100, -431, 2948))
# The city side of the Stanford boundary reaches x=-809 just north of
# Oxford. Retain the LiDAR halo west of the cycleway and across Serra.
evergreen_west = -860
domain = domain.union(box(evergreen_west,1360,-431,2100))
# One full block behind Yale, keeping the 2.5 m grade cells aligned.
domain = domain.union(box(-1172, 2117, -962, 2825))
# Survey the east end of Lowell and the next full block south. The
# 2.5 m grid origin is unchanged, so prior fits retain their alignment.
lowell_east, lowell_south = 990, 1990
domain = domain.union(box(540,1360,lowell_east,lowell_south))
west, north, east, south = map(int, domain.bounds)


def feet_bounds(geom):
    lo, top, hi, bottom = geom.bounds
    corners = [(x0+(co*x+si*z)/unit, y0+(si*x-co*z)/unit)
               for x in (lo, hi) for z in (top, bottom)]
    xs, ys = zip(*corners)
    return min(xs), min(ys), max(xs), max(ys)


extent = feet_bounds(domain)


def lidar_keys(estimate=False, area=domain):
    fetch.extra.mkdir(parents=True, exist_ok=True)
    fetch.estimate = estimate
    tiles = fetch.selected(area=area)
    return sorted(tiles, key=lambda name: tuple(map(int, name.split('-'))))


def download(tiles, jobs):
    def retrieve(name):
        return fetch.read_tile(name+'.laz', 'ept-data/')

    with ThreadPoolExecutor(jobs) as pool:
        paths = []
        for n, path in enumerate(pool.map(retrieve, tiles), 1):
            paths.append(path)
            if n % 100 == 0:
                print(n, 'of', len(tiles), 'tiles', flush=True)
    print(len(paths), 'tiles,', round(sum(p.stat().st_size for p in paths)/1e6, 1),
          'MB cached', flush=True)
    return paths


def bake(paths, jobs=5, *, area=domain, folder=folder):
    import scan

    west, north, east, south = map(int, area.bounds)

    folder.mkdir(parents=True, exist_ok=True)
    scan.ox, scan.oz = west, north
    scan.w, scan.h = (east-west)*2, (south-north)*2
    scan.gx = math.ceil(scan.w/2/scan.pitch)
    scan.gy = math.ceil(scan.h/2/scan.pitch)
    scan.cache = folder/'lidar'
    # The common scan module normalizes ASPRS class 2 samples in 2.5 m
    # cells. Keep the raw grade so that the station's ramps can also be
    # measured independently of that smoothed surface.
    grid = scan.surface(paths, jobs)
    np.save(folder/'grade.npy', grid)
    sky = np.zeros((scan.h, scan.w), 'f')
    stats = Counter()
    roofs, bright, index = [], [], []
    files = [scan.cache/(p.stem+'.npy') for p in paths]
    for path in files:
        if not path.exists():
            continue
        p = np.load(path)
        x, z = p['x'], p['z']
        # The coarsest EPT levels extend beyond the survey extent.
        # Leave those out of all spatial queries, including tree peaks.
        if area is domain:
            p = p[((x >= evergreen_west) | (z >= 2100)) & ((x <= 540) | (z <= lowell_south))]
        if not len(p):
            continue
        x, z = p['x'], p['z']
        index.append([path.name, float(x.min()), float(z.min()), float(x.max()), float(z.max())])
        stats.update(dict(enumerate(np.bincount(p['kind']))))
        paint = p[(p['kind'] == 2) & (p['value'] > 1500)]
        if len(paint):
            bright.append(np.stack([paint[k] for k in ('x', 'z', 'value')], 1))
        y = relative(p, grid, west, north)
        roof = (p['kind'] == 6) & (y > 1.6) & (y < 80)
        if roof.any():
            roofs.append(np.stack([x[roof], z[roof], y[roof]], 1))
        green = ((p['kind'] == 4) | (p['kind'] == 5)) & (y > 0) & (y < 51.)
        ix = np.minimum(((x[green]-west)*2).astype(int), scan.w-1)
        iz = np.minimum(((z[green]-north)*2).astype(int), scan.h-1)
        np.maximum.at(sky, (iz, ix), y[green])
    if not roofs or not bright or not sky.any():
        raise ValueError(f'Incomplete 3DEP samples for {folder}')
    np.save(folder/'ridge.npy', np.concatenate(roofs))
    np.save(folder/'paint.npy', np.concatenate(bright))
    np.save(folder/'canopy.npy', sky)
    (folder/'index.json').write_text(json.dumps(index))
    print('Returns by class', {int(k): int(v) for k, v in sorted(stats.items()) if v})


def relative(points, grade, west=west, north=north):
    from scipy import ndimage as nd
    from scan import pitch
    u = (points['x']-west)/pitch-.5
    v = (points['z']-north)/pitch-.5
    return points['y']-nd.map_coordinates(grade, [v, u], order=1, mode='nearest')


def sample(bounds, absolute=False, *, folder=folder, west=west, north=north):
    """Small arrays for landmark surveys, columns x, z, height, class, intensity."""
    l, t, r, b = bounds
    subset = []
    for name, x, z, X, Z in json.loads((folder/'index.json').read_text()):
        if x > r or z > b or X < l or Z < t:
            continue
        p = np.load(folder/'lidar'/name, mmap_mode='r')
        use = (p['x'] >= l) & (p['z'] >= t) & (p['x'] <= r) & (p['z'] <= b)
        if use.any():
            subset.append(p[use])
    if not subset:
        return np.empty((0, 5), 'f')
    points = np.concatenate(subset)
    y = points['y'] if absolute else relative(points, np.load(folder/'grade.npy', mmap_mode='r'), west, north)
    return np.stack([points['x'], points['z'], y, points['kind'], points['value']], 1)


def command(area, folder, description):
    cli = ArgumentParser(description=description)
    cli.add_argument('--estimate', action='store_true', help='Check local files without downloading')
    cli.add_argument('--fetch-only', action='store_true')
    cli.add_argument('--jobs', type=int, choices=range(1, 9), default=5)
    args = cli.parse_args()
    keys = lidar_keys(args.estimate, area)
    if args.estimate:
        missing = [k for k in keys if not any((p/(k+'.laz')).exists() for p in (fetch.extra, fetch.original))]
        print(len(missing), 'uncached tiles from the available hierarchy')
    else:
        files = download(keys, args.jobs)
        if not args.fetch_only:
            bake(files, args.jobs, area=area, folder=folder)


if __name__ == '__main__':
    command(domain, folder, __doc__)
