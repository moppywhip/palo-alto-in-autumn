"""Fit the PALY Churchill driveway, two-way cycle track and student lot.

Run from work after refreshing quad.js. Preserve the original polygon indices
used by the separate pedestrian underpass and bike path corrections.
"""
from pathlib import Path
import json
import subprocess

import shapely as sh
from shapely import affinity
from shapely.geometry.polygon import orient

root = Path(__file__).resolve().parent
source = """import {quad} from './geo/quad.js'
import {stadiumFrame} from './src/schoolFrame.js'
const {x,z,u,v} = stadiumFrame(null)
console.log(JSON.stringify([quad.s,x,z,u,v]))"""


def ring(values):
    return list(zip(values[::2],values[1::2]))


def packed(outline):
    return [round(d,3) for p in list(outline.coords)[:-1] for d in p]


def pieces(shape):
    if shape.is_empty or shape.area < .012:
        return
    if shape.geom_type == 'Polygon':
        p = orient(shape, -1)
        yield [packed(p.exterior), *[packed(r) for r in p.interiors if sh.Polygon(r).area > .01]]
    else:
        for part in shape.geoms:
            yield from pieces(part)


def generate():
    surfaces, x, z, c, s = json.loads(subprocess.check_output(
        ['node','--input-type=module','-e',source], cwd=root.parent))
    def city(g):
        return affinity.affine_transform(g, [c,-s,s,c,x,z])

    # The campus overlay meets the head of the city's flared curb returns.
    # Use those vertices rather than extending across the Churchill sidewalk.
    back, front = (103.739,59.521), (104.022,70.361)
    start = -53.48
    # North lip, double yellow, parking-side edge. The lane widens
    # slightly towards Churchill. The drive meets the original bend at Hansen.
    west = [start,69.39,73.367,77.421]
    east = [back[0],back[1],64.934,front[1]]

    # Longitudinal walk in front of the stalls. Keep the two drive-through
    # gaps and land the path at the existing curve towards the school offices.
    foot = sh.Polygon([(start,83.386),(80.024,76.312),(84.132,73.216),
                       (104.06,71.798),(104.11,73.722),(84.672,75.122),
                       (80.619,78.291),(start,85.356)])
    foot = foot.difference(sh.union_all([sh.box(-11.36,76,-7.17,90),sh.box(69.16,74,72.86,81)]))
    # Blacktop for bicycles is separated from the pedestrian strip by
    # painted diagonals. The two raised ends belong to the sidewalk.
    multi = sh.Polygon([(start,62.895),(96.8,54.773),(103.612,54.43),back,
                        (start,west[1])])
    apron = sh.Polygon([(start,west[1]),back,front,(84.02,71.388),
                        (79.736,76.709),(start,84.167)])
    # This lower edge is planted between the two rows of nose-in parking.
    # Recess the corners at each of the branches into the lot.
    south = sh.Polygon([(start,84.03),(-11.8,81.84),(-10.465,83.433),
                        (-8.146,83.342),(-7.27,81.636),(65.829,77.739),
                        (67.589,78.63),(68.947,81.074),(72.722,81.074),
                        (74.466,79.054),(80.81,78.72),(82.461,80.352),
                        (84.884,82.771),(85.884,86.58),(92.606,92.54),
                        (94.016,111.24),(start,111.24)])
    south = south.buffer(-.88,quad_segs=5).buffer(.88,quad_segs=5)
    # Replace only the old projection of the two paths and car park.
    # Leave the track, stands, gates and the public crossing intact.
    patch = sh.Polygon([(start,55.712),(69,55.712),(86,53.118),(103.51,53.118),
                        (104.165,80.019),(94,81.48),(94,87.974),(start,87.974)])
    old = city(patch)
    result = dict(axis=[west,east],mouth=[back,front],cut=[],s=[])
    def add(geom, kind):
        result['s'].extend([kind,*parts] for parts in pieces(geom))

    for i,(kind,outer,*holes) in enumerate(surfaces):
        if kind not in (2,5):
            continue
        shape = sh.Polygon(ring(outer),[ring(r) for r in holes])
        if i == 66:
            # The two paths meet the Churchill sidewalk. Fill up to the
            # surveyed curb as one slab, including the little triangle on
            # the outside of the turn. Two coplanar layers shimmer here.
            turn = sh.Polygon([(-315.291,1391.297),(-315.049,1394.327),
                               (-314.97,1394.58),(-316.388,1394.816),
                               (-317.13,1394.763),(-318.868,1395.337),
                               (-318.98,1394.83),(-319.077,1391.291)])
            corner = shape.union(turn)
            if kind != 2 or corner.geom_type != 'Polygon' or not corner.is_valid:
                raise ValueError('Check the curb return at Churchill')
            result['cut'].append(i)
            add(corner,kind)
            continue
        if not shape.intersects(old):
            continue
        area = sh.make_valid(shape)
        if area.intersection(old).area < .01:
            continue
        result['cut'].append(i)
        add(area.difference(old),kind)
    if result['cut'] != [66,194,195,197,282,283,284]:
        raise ValueError('Check the stadium overlay and path grades after refreshing the campus survey')

    # The crossing on the south end of the stands is a straight extension
    # of the walkway to the island. Keep both gaps in the bicycle separator.
    landing = sh.Polygon([(start,62.13),(start,68.96),(-51.34,68.803),(-51.94,62.866)])
    walk = sh.union_all([foot,landing])
    # Match the west edge of the existing sidewalk near Churchill.
    spur = sh.Polygon([(94.771,55.119),(103.65,56.166),(103.703,58.097),(99.948,58.419)])
    walk = walk.union(spur)
    paving = sh.union_all([multi,apron,south.intersection(patch)]).difference(walk)
    for shape,kind in [(paving,5),(walk,2)]:
        for x0,x1 in zip([start,-18,24,68],[-18,24,68,105]):
            add(city(shape.intersection(sh.box(x0,45,x1,90))),kind)
    return result


if __name__ == '__main__':
    data = generate()
    (root / 'stadiumDrive.js').write_text(
        '// Churchill gate to Hansen. Generated by geo/stadium_drive.py.\n'
        'export const stadiumDrive='+json.dumps(data,separators=(',',':'))+'\n')
