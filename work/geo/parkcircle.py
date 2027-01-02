"""Fit Park at Park from the westward extension of the road survey.

The road follows an arc, made of three center lines. Keep them for
directions but remove the two automatic T intersections on the curve.
The small triangular refuge changed shape after the road-edge survey.
Use the crossing nodes and County aerials to recover its footprint.
"""
from math import atan2

import numpy as np
import shapely as sh
from shapely.geometry.polygon import orient

from ramps import flatten, parts


def line(row):
    return sh.LineString(np.asarray(row).reshape(-1,2))


def area(row):
    rings = [np.asarray(p).reshape(-1,2) for p in row[1:]]
    return sh.Polygon(rings[0],rings[1:])


def surface(k,p):
    p = orient(p,-1)
    shape = [k,flatten(list(p.exterior.coords)[:-1])]
    shape.extend(flatten(list(h.coords)[:-1]) for h in p.interiors)
    assert p.is_valid and area(shape).is_valid
    return shape


def locate(data):
    # Preserve indices into cutwalk and cutcurb. The southern extension
    # and the joined map can have different surface and curb indices.
    def rows(k,points):
        known = {tuple((r if k=='k' else r[1])[:2]):i for i,r in enumerate(data[k])}
        return [known[point] for point in points]
    return (rows('s',[(-516.383,1850.583),(-486.206,1859.855),
                      (-507.736,1861.612),(-485.295,1858.646),
                      (-576,1816.31),(-512,1841.071)]),
            rows('k',[(-516.992,1850.07),(-521.613,1855.798),
                      (-494.864,1846.821),(-609.382,1886.123)]))


def refuge(data,patches,curb):
    old,nose,ring,tip,left,right = patches
    ground = data['s']
    assert ground[old][0]==ground[nose][0]==0
    assert ground[ring][0]==ground[tip][0]==2
    # This formerly followed the generic sidewalk setback around
    # every traffic island. In the photographs the redwoods have an
    # uninterrupted bed, with just a concrete cap on the east divider.
    low = area(ground[nose])
    cap = low.buffer(-.108,join_style='round').intersection(
        sh.box(-487,1856,-484.209,1862))
    ground[ring] = surface(2,cap)
    # Round the acute corners, then tile the asphalt on the existing
    # 64 m boundary. Do not let a median run under the painted ladder.
    corners = [(-513.037,1847.659),(-509.944,1848.751),
               (-511.987,1850.821),(-513.984,1850.006)]
    island = sh.Polygon(corners).buffer(-.171).buffer(.171,quad_segs=4)
    island = area(surface(0,island))
    road = sh.union_all([area(ground[k]) for k in [left,right,old]],grid_size=.001)
    assert road.geom_type=='Polygon'
    road = road.difference(island)
    for i,x in ((left,-576),(right,-512)):
        p = road.intersection(sh.box(x,1792,x+64,1856))
        assert p.geom_type=='Polygon'
        ground[i] = surface(1,p)
    ground[old] = surface(0,island)
    # Narrow concrete rim with a planted centre.
    ground[tip] = surface(2,island.buffer(-.074).difference(island.buffer(-.261)))
    data['k'][curb] = flatten(island.exterior.coords)


def landings(data,curve,north,south):
    # Perpendicular flares at the two long curbs. A single diagonal
    # fan meets the turned sidewalk at the outer edge of the painted
    # refuge. Fit its leading edge along the actual curb chords.
    cuts,openings = [],[]
    for i,pos in ((north,(-512.971,1840.78)),(curve,(-520.282,1859.69)),
                  (south,(-519.162,1875.64))):
        edge = line(data['k'][i])
        dist = edge.project(sh.Point(pos))
        mid = np.array(edge.interpolate(dist).coords[0])
        def at(dist):
            return np.array(edge.interpolate(dist).coords[0])
        u = at(dist+1.07)-at(dist-1.07)
        u /= np.linalg.norm(u)
        v = np.array([-u[1],u[0]])
        w,depth = 1.574,2.033
        # Every ramp must top out fully on the existing walk.
        ends = sh.LineString([mid+v*depth-w*u,mid+v*depth+w*u])
        walks = [area(r) for r in data['s'] if r[0]==2 and
                 min(r[1][::2])<mid[0]+5 and max(r[1][::2])>mid[0]-5 and
                 min(r[1][1::2])<mid[1]+5 and max(r[1][1::2])>mid[1]-5]
        assert sh.union_all(walks).buffer(.001).covers(ends)
        def pt(x,d):
            return mid+u*x+v*d
        front = []
        for x in (-w,w):
            test = sh.LineString([pt(x,-.85),pt(x,.85)])
            contact = np.array(test.intersection(edge).coords[0])
            front.append(round(float((contact-mid)@v),5))
        assert all(abs(d)<.39 for d in front)
        data['diagonal'].append([*np.round(mid,5),round(atan2(*u[::-1]),7),depth,*front])
        cuts.append(sh.Polygon([pt(-w,-.67),pt(w,-.67),pt(w,depth),pt(-w,depth)]))
        openings.append(sh.Polygon([pt(-w,-.68),pt(w,-.68),pt(w,.67),pt(-w,.67)]))
    mask = sh.union_all(cuts)
    edge_mask = sh.union_all(openings)
    vicinity = sh.box(-530,1835,-507,1882)
    for j,k in enumerate(data['k']):
        if j not in (curve,north,south):
            continue
        prev = data['cutcurb'].get(str(j),[k])
        data['cutcurb'][str(j)] = [flatten(part.coords) for q in prev
            for part in parts(line(q).difference(edge_mask),'LineString') if part.length>.008]
    for j,row in enumerate(data['s']):
        if row[0] not in (0,2) or not vicinity.intersects(sh.box(
                min(row[1][::2]),min(row[1][1::2]),max(row[1][::2]),max(row[1][1::2]))):
            continue
        if not area(row).intersects(mask):
            continue
        prev = data['cutwalk'].get(str(j),[row])
        data['cutwalk'][str(j)] = [surface(r[0],p) for r in prev
            for p in parts(area(r).difference(mask),'Polygon') if p.area>.001]


def fit(data):
    if data.get('parkCircle'):
        return
    patches,kerbs = locate(data)
    refuge(data,patches,kerbs[0])
    landings(data,*kerbs[1:])
    old = {(-511.392,1865.946),(-491.187,1866.376)}
    junctions = [r for r in data['i'] if tuple(r[:2]) not in old]
    assert len(junctions)==len(data['i'])-len(old)
    data['i'] = junctions
    data['parkCircle'] = True
