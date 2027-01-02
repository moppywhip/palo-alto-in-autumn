"""Join the seven through streets beyond Guinda to the Seneca survey.

Use city road edges for the surface. The road axes sometimes sit several
metres off the actual lane in the curved stretch at Boyce. They are only
used for street names, the traffic network and initial junction bearings.
"""
from collections import defaultdict
from math import atan2, cos, hypot

import numpy as np
import shapely as sh
from shapely import LineString, Point, Polygon, box
from shapely.ops import polygonize, unary_union
from scipy.spatial import cKDTree

from base import read
from northstreets import parts, patch, flat
from southscan import feet_bounds
from southstreets import road_edges, reconnect, old_sections, curbs
from senecascan import folder
import markings

join = 1102
domain = box(1061, -199, 1386, 585)
frame = box(join, -194, 1361, 554)
extent = feet_bounds(domain)
# Use earlier building returns on the west side, and a small overlap to
# fill the missing outbuildings behind the last row of Guinda houses.
region = box(1045, -172, 1352, 547)
lots = feet_bounds(region.buffer(24))


def blend(data, surface, kind):
    # Line up both verges to the millimetre. Preserve the transverse
    # widths as each old street tapers to the surveyed return.
    def cross(x):
        return LineString([(x, frame.bounds[1]), (x, frame.bounds[3])])
    x = join + 13
    start = old_sections(data, kind, cross(join), 1)
    end = sorted((part.bounds[1], part.bounds[3]) for part in
                 parts(surface.intersection(cross(x)), 'LineString'))
    if len(start) != 7 * kind or len(end) != len(start):
        raise ValueError(f'Broken approach at {join}: {start} and {end}')
    sections = [surface.intersection(box(x, -194, 1361, 554))]
    for (a,b), (u,v) in zip(start, end):
        sections.append(Polygon([(join,a), (x,u), (x,v), (join,b)]))
    return sh.set_precision(unary_union(sections), .001)


def open_ends(data):
    """Remove only the old map-edge kerbs. Preserve all cutcurb indices."""
    extra = []
    count = 0
    for i, row in enumerate(data['k']):
        for j in range(2, len(row), 2):
            if row[j-2] != join or row[j] != join or not -194 < row[j+1] < 554:
                continue
            if str(i) in data['cutcurb']:
                raise ValueError(f'Unexpected cut on seam of kerb {i}')
            halves = [r for r in (row[:j],row[j:]) if len(r)>=4]
            data['k'][i] = halves[0]
            extra.extend(halves[1:])
            count += 1
            break
    if count != 7:
        raise ValueError(f'Found {count} old street ends')
    data['k'].extend(extra)


def ground(data):
    edges = road_edges(domain, extent)
    for gap, alignment in ((.34,-1.01), (8.75,.566), (49,.985)):
        reconnect(edges, gap, alignment, domain)
    # The southeastern curb facing Addison is missing from this
    # edition of RoadEdge. Continue the opposite tangent at the
    # width measured across the road and turn onto Fife.
    edges.append(LineString([(1250,594.99), (1360.515,508.576),
        (1361.451,508.102), (1362.671,508.028), (1363.612,508.338),
        (1364.295,508.918), (1390,541.392)]).intersection(domain))
    cells = polygonize(unary_union(edges+[domain.boundary]))
    asphalt = next(cell for cell in cells if cell.contains(Point(1196,275)))
    if not 34300 < asphalt.area < 37200:
        raise ValueError('Check for a gap in the city road survey')
    asphalt = sh.set_precision(asphalt, .001).simplify(.023)
    road = blend(data, asphalt, 1)
    walk = blend(data, asphalt.buffer(2.827, quad_segs=6).difference(
                 asphalt.buffer(1.244, quad_segs=6)), 2)
    open_ends(data)
    kerbs, curb = curbs(road, frame.boundary, frame)
    patches = []
    for kind, g in enumerate((frame.difference(road),road,walk)):
        patch(patches,g,kind)
    data['s'].extend(patches)
    data['k'].extend(kerbs)
    # The landscaping and the turning radii at Guinda need the original
    # town surfaces, too. The map indices above remain untouched.
    def existing(kind):
        return unary_union([Polygon(np.reshape(p,(-1,2)),
            [np.reshape(h,(-1,2)) for h in holes]).buffer(0)
            for k,p,*holes in data['s'] if k==kind and max(p[::2])>977 and
            min(p[1::2])<570 and max(p[1::2])>-201])
    road, walk = existing(1),existing(2)
    return dict(streets=road, walk=walk, pavement=road.union(walk),
                curb=curb, tracks=Polygon(), pitch=Polygon(), bed=Polygon())


def streets(data):
    # Rows to the end of the 800 blocks are already in the town survey.
    # In particular the first diagonal of Boyce must not appear twice.
    for pts, r in read('TC_ROAD', ['ROADNAME','ADDRESSBLO'], extent):
        if len(pts)<2:
            continue
        line = LineString(pts)
        name = r.ROADNAME
        if not line.intersects(frame) or line.bounds[0] > 1362:
            continue
        if line.bounds[2] < 1198 and name != 'Seneca Street' and not (
                name == 'Boyce Avenue' and line.length<10):
            continue
        width = {'University Avenue':6.89,'Boyce Avenue':4.68,
                 'Palo Alto Avenue':4.68}.get(name,5.553)
        data['r'].append([name,width,1.244,1.583,1,int(name=='University Avenue'),
                          flat(line.simplify(.052))])
    arms = defaultdict(list)
    for name, half, _, _, kind, _, path in data['r']:
        if max(path[::2]) < 1000 or kind==4:
            continue
        for x,z,u,v in [path[:4],path[-2:]+path[-4:-2]]:
            if not 1010 < x < 1284 or not -134 < z < 444:
                continue
            if x<1050 and z< -40:
                continue
            # Homer and Seneca open onto the same face of Boyce. Two
            # independent intersections would put a stop inside the road.
            if name=='Boyce Avenue' and len(path)==4 and hypot(u-x,v-z)<10:
                continue
            if 1189<x<1198 and 416<z<425:
                x,z=1193.52,420.65
            key = next((q for q in arms if hypot(x-q[0],z-q[1])<.35), (x,z))
            angle = round(atan2(v-z,u-x),4)
            if not any(cos(angle-a[1])>.999 for a in arms[key]):
                arms[key].append([name,angle,half,kind])
    return arms


# Observed controls from OpenStreetMap. A side street is named only
# when it yields to the crossing road. The diagonal at Boyce is skewed.
priority = {
    ('Guinda','University'):'signals', ('Guinda','Hamilton'):'all',
    ('Forest','Guinda'):'all', ('Guinda','Homer'):'Homer',
    ('Seneca','University'):'Seneca', ('Hamilton','Seneca'):'all',
    ('Forest','Seneca'):'Forest', ('Boyce','Homer','Seneca'):'all',
    ('Boyce','Fife'):'Fife',
    ('Lytton','Palo','Seneca'):'all'
}


def junctions(data, axes):
    paint = np.load(folder/'paint.npy', mmap_mode='r')
    bright = cKDTree(paint[:,:2])
    result = []
    for (x,z), group in sorted(axes.items()):
        names = tuple(sorted({arm[0].split()[0] for arm in group}))
        if len(names)<2:
            continue
        rule = priority[names]
        stops = []
        pts = paint[bright.query_ball_point((x,z),32)]
        pts[:,:2] -= (x,z)
        for i, arm in enumerate(group):
            name,angle,half,_ = arm
            if rule in ('all',name.split()[0]):
                stops.append(i)
            other = next(a[2] for a in group if a[0]!=name)
            xx,zz,val = markings.strip(pts,angle,other,half)
            rec = markings.arm(x,z,half,angle,xx,zz,val,other)
            if rec:
                arm.append(rec)
        result.append([x,z,group,int(rule=='signals'),stops])
    data['i'].extend(result)
    return result


def ramps(data, junctions):
    # Fit both sides of the join in one pass without re-cutting any
    # of the city's existing landings at Fulton and Middlefield.
    from ramps import bake
    ids = {}
    for key in ['s','k']:
        ids[key] = []
        for i,row in enumerate(data[key]):
            p = row[1] if key=='s' else row
            if max(p[::2])>996 and min(p[1::2])<478 and max(p[1::2])>-170:
                ids[key].append(i)
    subset = {k:[data[k][i] for i in indices] for k,indices in ids.items()}
    # The four marked crossings on each side of Guinda share an
    # angled fan per corner. Fit from the curb bisector, preserving
    # both the actual paint widths and the traffic control records.
    corners = [[x,z,[a[:4] for a in group],0,[]] for x,z,group,*_ in junctions]
    subset.update(i=corners, b=[b for b in data['b'] if max(b[4][::2])>994],
                  t=[t for t in data['t'] if t[0]>994])
    bake(subset, extended=True)
    for key,store in [('s','cutwalk'), ('k','cutcurb')]:
        for i,row in subset[store].items():
            index = str(ids[key][int(i)])
            if index in data[store]:
                raise ValueError(f'Corner already occupied at {store} {index}')
            data[store][index] = row
    for ramp in subset['diagonal']:
        if -20 < ramp[1] < 307:
            ramp.append('yellow')
    for key in ['diagonal','ramps']:
        data[key].extend(subset[key])
