"""Follow the surveyed kerbs and pedestrian links from Wellesley to Amherst."""
from collections import defaultdict
from math import atan2, cos, hypot, sin
import json
from pathlib import Path
from subprocess import check_output

import numpy as np
from scipy.spatial import cKDTree
import shapely as sh
from shapely import LineString, Point, Polygon, box
from shapely.ops import polygonize, unary_union

from base import read
from cornellscan import domain, folder, map_layers
import dartmouth
import markings
from northstreets import parts, patch, flat
from southscan import feet_bounds
from southstreets import road_edges, reconnect, loose, old_sections, curbs

edge,plan = json.loads(check_output([
    'node','--input-type=module','-e',
    "import{terraceEdge as e} from './src/campusBoundary.js'; "
    "import * as p from './src/collegeTerracePlan.js'; console.log(JSON.stringify([e,p]))"],
    cwd=Path(__file__).resolve().parents[1]))
east, north = edge[0]
south = edge[-1][1]
region = Polygon(edge + [(east,south)])
extent = feet_bounds(domain)
lots = feet_bounds(region.buffer(24))
cal, college, stanford = 'California Avenue','College Avenue','Stanford Avenue'


def carriageway():
    edges = road_edges(region,extent)
    for gap, dot in ((.92,-1.01),(8.75,.566),(49,.985)):
        reconnect(edges,gap,dot,region)
    ends = loose(edges,region)

    def end(x,z):
        p = min(ends,key=lambda q:hypot(x-q[0],z-q[1]))
        if hypot(x-p[0],z-p[1])>.15:
            raise ValueError(f'Survey endpoint moved at {x}, {z}')
        return p

    # Gaps in RoadEdge on the Amherst verge and the southwest return at
    # Hanover. Continue the measured tangents below the last city lines.
    edges.extend([
        LineString([end(-1939.9,2522.79),end(-1935.12,2580.71)]),
        LineString([end(-1933.99,2594.5),(-1932.88,2611.85),end(-1932.43,2613.64)]),
        LineString([end(-1573.26,2600.15),(-1571.84,2600.19),(-1569.38,2601.13),
                    (-1567.7,2602.26),(-1565.21,2605.75),(-1564.023,2609.506),
                    end(-1559.76,2654.09)]),
        LineString([end(-1550.9,2767),(-1547.51,2808)]),
        LineString([end(-1537.5,2770.62),(-1534.27,2808)]),
        LineString([end(-2009.58,2221.23),(-2014,2221.6)])])
    network = sh.union_all(edges+[region.boundary],grid_size=.001)
    road = next(g for g in polygonize(network) if g.contains(Point(-1198,2362)))
    if not 66900 < road.area < 68100:
        raise ValueError('Missing kerb at the edge of the Stanford survey')
    return sh.set_precision(road,.001).simplify(.021)


def axes():
    for path,row in read('TC_ROAD',['ROADNAME'],extent):
        if len(path)<2:
            continue
        for line in parts(LineString(path).intersection(region),'LineString'):
            if line.length>.1:
                yield row.ROADNAME,line


def garage_alleys(roads):
    """Small shared lanes where garage doors open directly onto the paving."""
    return unary_union([line.buffer(width(name,line)+2.86) for name,line in roads
                       if name.endswith((' Court',' Place')) or
                       (name=='Columbia Street' and line.bounds[1]>2732)])


def drake(roads):
    # The private streets below California are absent from RoadEdge.
    # The short branches are narrow parking courts, open at only one end.
    pieces = []
    for name,line in roads:
        if not south_of_california(name,line) or name=='Hanover Street':
            continue
        road = line
        if name=='Columbia Street' and line.bounds[2]>-1702:
            road = LineString([line.coords[0],(-1705.94,2733.16)])
        pieces.append(road.buffer(width(name,line)))
    return unary_union(pieces).buffer(2.64).buffer(-2.64)


def south_of_california(name,line):
    return name!=cal and line.interpolate(.5,normalized=True).y>2624.5


def width(name,line):
    if name==college:
        return 7.128
    if name==stanford:
        return 6.049
    if name==cal:
        return 6.16
    if name=='Hanover Street' and line.bounds[1]>2590:
        return 6.722
    if south_of_california(name,line):
        return {'Amherst Street':3.48,'Columbia Street':3.7,
                'Bowdoin Street':3.8}.get(name,3.035)
    if name=='Amherst Street' and line.bounds[1]>2410:
        return 3.66
    return 5.564


def blend(data, surface, kind):
    """Join both shoulders and the five sidewalks in the straight section."""
    def cross(x):
        return LineString([(x,north),(x,south)])
    x = east - 8
    start = old_sections(data,kind,cross(east),1)
    end = sorted((line.bounds[1],line.bounds[3]) for line in
                 parts(surface.intersection(cross(x)),'LineString') if line.length>.07)
    if len(start)!=(3 if kind==1 else 5) or len(start)!=len(end):
        raise ValueError(f'Broken Wellesley approach {kind}: {start}, {end}')
    chunks = [surface.intersection(box(domain.bounds[0],north,x,south))]
    for (a,b),(u,v) in zip(start,end):
        chunks.append(Polygon([(east,a),(x,u),(x,v),(east,b)]))
    return sh.set_precision(unary_union(chunks),.001)


def ground(data, roads):
    asphalt = carriageway().union(drake(roads)).intersection(region)
    road = blend(data,asphalt,1)
    path = road.buffer(2.707,quad_segs=6).difference(road.buffer(1.254,quad_segs=6))
    links, courts, play = dartmouth.parks(plan)
    bikes = dartmouth.cycle_links(plan)
    parking = dartmouth.parking(region)
    # The five spur lanes are shared garage courts. The through
    # sidewalk follows Bowdoin and Columbia across their entrances.
    side = path.difference(garage_alleys(roads))
    walk = blend(data,side.intersection(region),2)
    walk = sh.set_precision(walk.union(links).union(bikes).difference(road),.001)
    # The eastern garage and pedestrian lobby overhang the access
    # aisle. Keep flatwork clear of their measured wall lines.
    roofs = [Polygon(p).buffer(.18) for p,row in read('BuildingRoof',['GID'],lots)
             if len(p)>=4 and min(v for u,v in p)>2569]
    reserved = unary_union(roofs)
    walk = walk.difference(reserved)
    # The inset surfaces and kerb openings for park entrances are
    # generated together by ramps.district. Keep a full curb until then.
    approaches = dartmouth.aprons(road,parking)
    cuts = region.boundary.buffer(.002)
    parking = parking.difference(walk).difference(road).difference(reserved)
    kerbs, curb = curbs(road,cuts,region)
    tiles = []
    for kind,g in ((0,region.difference(road)),(1,road),(2,walk),
                   (6,parking),(15,courts),(19,play)):
        patch(tiles,sh.set_precision(g,.001),kind)
    data['s'].extend(tiles)
    data['k'].extend(kerbs)
    return dict(streets=road, walk=walk, pavement=unary_union([road,walk,parking]),
                curb=curb, tracks=Polygon(), pitch=courts.union(play), bed=parking, approaches=approaches)


def streets(data,roads):
    arms = defaultdict(list)
    for name,line in roads:
        half = width(name,line)
        busy = name in (stanford,cal) or name=='Hanover Street' and line.bounds[1]>2590
        path = flat(line.simplify(.043))
        kind = 2 if busy else 1
        mark = int(busy and (name!=cal or line.bounds[2]>-1559))
        data['r'].append([name,half,1.254,1.453,kind,mark,path])
        for x,z,u,v in [path[:4],path[-2:]+path[-4:-2]]:
            if z>2626 or x>east-1 or name=='Escondido Road':
                continue
            angle = round(atan2(v-z,u-x),4)
            arms[x,z].append([name,angle,half,kind])
    return arms


def junctions(data,axes):
    controls = defaultdict(list)
    for x,z,tags in map_layers()['nodes']:
        if tags.get('highway') in ('stop','traffic_signals'):
            controls[tags['highway']].append((x,z))
    paint = np.load(folder/'paint.npy',mmap_mode='r')
    bright = cKDTree(paint[:,:2])
    result = []
    for (x,z),group in sorted(axes.items()):
        names = {arm[0] for arm in group}
        if len(names)<2:
            continue
        signal = int(any(hypot(X-x,Z-z)<13.55 for X,Z in controls['traffic_signals']))
        stops = []
        pts = paint[bright.query_ball_point((x,z),32)]
        pts[:,:2] -= (x,z)
        for index,arm in enumerate(group):
            name,angle,half,_ = arm
            u,v = cos(angle),sin(angle)
            if any(1.8<(X-x)*u+(Z-z)*v<18.3 and abs(v*(X-x)-u*(Z-z))<3.24
                   for X,Z in controls['stop']):
                stops.append(index)
            other = next(a[2] for a in group if a[0]!=name)
            xx,zz,val = markings.strip(pts,angle,other,half)
            rec = markings.arm(x,z,half,angle,xx,zz,val,other)
            if rec:
                arm.append(rec)
        result.append([x,z,group,signal,stops])
    data['i'].extend(result)
    return result
