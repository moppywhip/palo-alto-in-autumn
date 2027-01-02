"""Fit municipal roof outlines and tree crowns at the edge of an existing survey.

These passes only append to the world tables. The tree fitter still needs
the nearby rows from the earlier district as neighbours at the seam.
"""
import numpy as np
import shapely as sh
from shapely import Polygon
from shapely.geometry.polygon import orient

from base import read
from northhomes import tree_of, parts, present
import canopy
import southtrees as trees


def shapes(data, geoms, region, bounds):
    known = tree_of(data['b'])
    used = {b[0] for b in data['b']}
    road = geoms['streets']
    sh.prepare(road)
    candidates = []
    for path, row in read('BuildingRoof', ['GID'], bounds):
        if row.GID in used or len(path)<4:
            continue
        g = max(parts(Polygon(path).buffer(0)),key=lambda p:p.area,default=None)
        if g is None or g.area<10 or not region.contains(g.centroid) or present(g,known):
            continue
        if road.intersects(g) and road.intersection(g).area > min(4.9,g.area*.086):
            raise ValueError(f'Road and roof {row.GID} overlap near {g.centroid}')
        candidates.append((row.GID,g))
    candidates.sort(key=lambda q:(-q[1].area,q[0]))
    index = sh.STRtree([g for _,g in candidates])
    keep = set()
    result = []
    for i,(key,g) in enumerate(candidates):
        if key in used or any(j in keep and g.intersection(index.geometries[j]).area>
                              min(9,g.area*.21) for j in index.query(g)):
            continue
        used.add(key)
        keep.add(i)
        result.append((key,orient(g.simplify(.113),-1),'city'))
    return sorted(result,key=lambda r:r[0])


def crowns(data, geoms, region, bounds, scan, neighbor, district):
    raw = trees.read_surface(scan.folder, scan.west, scan.north)
    i,j = np.indices(raw.shape, sparse=True)
    x,z = canopy.xy(i,j)
    canopy.cover &= sh.contains_xy(region.buffer(14), x,z)
    rows = canopy.Orchard()
    for t in data['t']:
        if neighbor(t[0],t[1]):
            rows.add(t,t[8][0] if len(t)>8 and t[8] else 0,'')
    head = len(rows.rows)
    ok = trees.growing_room(data,geoms,region)
    plantings = sorted(trees.inventory(region,bounds),reverse=True)
    trees.anchor(rows,ok,geoms,plantings)
    city = len(rows.rows)-head
    trees.inferred(rows,ok,region)
    result = canopy.fit(rows,workers=1)[head:]
    for row, (_,_,sp) in zip(result,rows.rows[head:]):
        if sp:
            row.append(sp)
    print(district,'trees',city,'public',len(result)-city,'other crowns')
    data['t'].extend(result)
