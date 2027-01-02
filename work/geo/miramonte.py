"""Miramonte's north walk between Escobita and Castilleja.

Southgate orthophoto control in metres along Escobita and west of its
east frontage. This walk bends behind a broad planting strip. Retain
the original survey's two join lines and the surface / kerb indices
used for navigation and the ramp meshes.
"""
from math import atan2, cos, sin

import shapely as sh

from parkcircle import line, surface
from ramps import flatten, parts, ring


def world(s, d):
    return (-382.737157-.16424294*s-.98641992*d,
            1534.007633+.98641992*s-.16424294*d)


def return_walk(row):
    p = list(zip(row[1][::2], row[1][1::2]))
    if len(p) != 48 or p[21] != (-328.68,1600):
        raise ValueError('Recheck the two Miramonte sidewalk joins')
    # The street edge flares to meet the concrete behind the ramp.
    # Both sides follow the bearing of Miramonte past the camphor.
    street = [
        (77.321,-13.29), (78.65,-13.89), (79.86,-14.69),
        (81.96,-17.102), (82.189,-17.571), (81.319,-17.605), (80.67,-17.86),
        (80.247,-18.39), (79.989,-19.13), (79.945,-20.34),
        (80.955,-40.85), (81.678,-60.531), (81.875,-61.74),
        (82.313,-62.817), (82.919,-63.638), (83.488,-64.295),
        (83.05,-65.11), (82.241,-65.938), (81.25,-66.671),
        (80.131,-67.181), (78.964,-67.5), (77.731,-67.62)
    ]
    garden = [
        (76.6,-66.08), (77.49,-66.057), (78.246,-65.811),
        (78.936,-65.397), (79.51,-64.783), (79.934,-64.016),
        (80.169,-63.129), (80.227,-60.586), (79.462,-40.918),
        (78.435,-20.437), (78.284,-17.698), (78.159,-16.539),
        (77.897,-15.852), (77.517,-15.293), (77.021,-14.862),
        (76.481,-14.532), (75.642,-14.331)
    ]
    return sh.Polygon([p[0], *(world(*q) for q in street), *p[20:23],
                       *(world(*q) for q in garden), *p[44:]])


def ramp_mask(ramp):
    x, z, a, d = ramp[:4]
    return ring(x,z,cos(a),sin(a),1.574,1.574,-1.17,d)


def landing(curb):
    """The Castilleja flare is in the aerial, just past the tree in the verge."""
    x,z = curb.interpolate(6.89).coords[0]
    back = curb.interpolate(5.339)
    fore = curb.interpolate(8.441)
    angle = atan2(fore.y-back.y,fore.x-back.x)
    u,v = cos(angle),sin(angle)

    def rise(offset):
        a,b = x+u*offset,z+v*offset
        hit = curb.intersection(sh.LineString([(a+v,b-u),(a-v,b+u)]))
        return round((hit.y-b)*u-(hit.x-a)*v,4)

    ramp = [round(x,4),round(z,4),round(angle,6),1.926,rise(-1.574),rise(1.574)]
    return ramp,ring(x,z,u,v,1.574,1.574,-1.17,1.23)


def fit(data):
    i = next(i for i,row in enumerate(data['s'])
             if row[0] == 2 and row[1][:2] == [-382.461,1611])
    j = next(j for j,row in enumerate(data['k']) if row[:2] == [-327.432,1620.55])
    if str(j) in data['cutcurb']:
        raise ValueError('Recheck Castilleja ramp')
    walk = return_walk(data['s'][i])
    escobita, = [r for r in data['diagonal'] if -383<r[0]<-380 and 1616<r[1]<1619]
    curb = line(data['k'][j])
    castilleja,opening = landing(curb)
    for x,z,a,d,*_ in [escobita,castilleja]:
        u,v = cos(a),sin(a)
        if not walk.contains(ring(x,z,u,v,1.574,1.574,d,d+.11)):
            raise ValueError('Ramp misses walk')
    slab = walk.difference(sh.union_all([ramp_mask(escobita),ramp_mask(castilleja)]))
    data['s'][i] = surface(2,walk)
    data['cutwalk'][str(i)] = [surface(2,slab)]
    data['cutcurb'][str(j)] = [flatten(p.coords) for p in
                               parts(curb.difference(opening),'LineString')]
    data['diagonal'].append(castilleja)
