"""Extend the surveyed town from Guinda Street to Seneca and Boyce.

Build from work/ after preparing geo/senecascan.py. The main game reads
only geo/world.json. Keep individual lidar returns, parcels and aerial
photography out of the distribution.
"""
from argparse import ArgumentParser
import json
from pathlib import Path
from subprocess import check_output

import numpy as np
import shapely as sh
from shapely import Polygon, Point, box
from shapely.geometry.polygon import orient

from base import read
from northhomes import tree_of, parts, present, fit_houses, yard_plots, plant
from roofsurvey import Survey
import canopy
import parkcircle
import southgate
import approach_fit
import senecastreets as streets
from senecascan import folder, west, north
from south import save
from southhomes import meet_sidewalk
import southtrees as trees

region, bounds = streets.region, streets.lots
snapshot = 'e2bd0b1f6606ea8c7e8e6de1d0a8951a007f44ea:work/geo/world.json'


def shapes(data, geoms):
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


def crowns(data, geoms):
    raw = trees.read_surface(folder, west, north)
    i,j = np.indices(raw.shape, sparse=True)
    x,z = canopy.xy(i,j)
    canopy.cover &= sh.contains_xy(region.buffer(14), x,z)
    # Preserve Guinda trees. The city and private-tree fit will use
    # them as neighbours when assigning canopy returns at the join.
    rows = canopy.Orchard()
    for t in data['t']:
        if t[0] > 1018 and -204 < t[1] < 578:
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
    print('Seneca trees',city,'public',len(result)-city,'other crowns')
    data['t'].extend(result)


def build(data):
    if not data.get('oldPaloAlto') or data.get('seneca'):
        raise ValueError('Start with the southern extension before the Seneca fit')
    geoms = streets.ground(data)
    junctions = streets.junctions(data,streets.streets(data))
    survey = Survey(folder/'ridge.npy')
    houses = fit_houses(data,survey,shapes(data,geoms),lambda x,z:False,'Seneca')
    crowns(data,geoms)
    plots,index,trunks = yard_plots(data,houses,geoms,region,bounds)
    plant(data,houses,plots,geoms,index,trunks)
    meet_sidewalk(data,geoms,region)
    streets.ramps(data,junctions)
    southgate.fit(data)
    parkcircle.fit(data)
    approach_fit.fit(data)
    data['seneca'] = True
    return data


if __name__=='__main__':
    cli = ArgumentParser(description=__doc__)
    cli.add_argument('--input',type=Path,help='A world built with geo/south.py')
    cli.add_argument('--output',type=Path,default=folder/'world.json')
    args = cli.parse_args()
    base = args.input.read_bytes() if args.input else check_output(
        ['git','show',snapshot],cwd=Path(__file__).parent)
    save(args.output,build(json.loads(base)))
