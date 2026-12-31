"""The diagonal Oregon Expressway cutting and the southern rail approach.

Oregon crosses three bridges, two pairs of curving ramps and a detached
narrow span. The network in the city street file projects them all onto
the same plane. Excise the lower routes before assigning final surface
indices, keep Alma as a continuous street, and keep a single description
of the depressed routes for the physics, traffic barriers and rendering.
"""
from functools import lru_cache
from math import dist
from subprocess import check_output
import json
import numpy as np
import shapely as sh
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union
from northstreets import add, flat, patch, parts


# Street stations and faces from RoadEdge 3599, 3607, 2063, 2052.
# The real Alma deck is skew to the road below. Include the narrow walk
# behind the east curb, and run the landing back to the existing grade.
ALMA = [
    (2678,-165.34,-149.821), (2683,-164.97,-149.55),
    (2688,-164.61,-149.196), (2697,-164.02,-148.39),
    (2704,-163.42,-147.91), (2712.08,-162.65,-147.96),
    (2716.15,-162.57,-145.05),(2720,-162.603,-144.896),
    (2726.59,-162.907,-144.62), (2730.54,-163.072,-143.912),
    (2741.7,-163.562,-145.83), (2748.41,-163.90,-146.97),
    (2756.56,-164.557,-148.234), (2782.48,-166.63,-150.375),
    (2799,-167.89,-151.49), (2812.5,-169.024,-152.85),
    (2827,-170.35,-154.47), (2849,-172.03,-156.84),
    (2875,-173.46,-158.54), (2892,-174.74,-159.83),
    (2956,-175.25,-160.42), (3030,-176.06,-161.19),
    (3108,-176.18,-161.62), (3140,-176.22,-161.72)
]


def grouped(rows, digits=3):
    return [round(float(v),digits) for p in rows for v in p]


def strip(a,b):
    return Polygon(list(a)+list(b)[::-1]).buffer(0)


def segments(line):
    pts = list(line.coords)
    return zip(pts,pts[1:])


def survey():
    program = """
      import {calParking} from './src/caltrainLot.js'
      import {oregonProfile} from './src/caltrainOregonPlan.js'
      process.stdout.write(JSON.stringify([calParking,oregonProfile]))
    """
    lot, profiles = json.loads(check_output(['node','--input-type=module','-e',program]))
    return Polygon(np.reshape(lot,(-1,2))),profiles


def lower(profiles):
    """Split the pavement at the four ramp noses and at every grade station.

    Each individual quadrilateral lies on one carriageway. Clipping where
    ramps join the mainline lets a grade intersection land exactly on the
    adjoining section. Preserve vertices shared by the top of the wall.
    """
    main = profiles['main']
    west = [(x,z) for x,z,*_ in main]
    east = [(x,z) for x,_,_,_,z,_ in main]
    xx,yy = np.asarray([(x,y) for x,*_,y in main]).T
    trunk = strip(west,east)
    steel = []
    pieces = []
    for p,q in zip(main,main[1:]):
        x,n,a,b,s,y = p
        X,N,A,B,S,Y = q
        for code,lo,hi,Lo,Hi in [(1,n,a,N,A),(2,b,s,B,S),(3,a,b,A,B)]:
            pieces.append([code,[x,y,lo,X,Y,Lo,X,Y,Hi,x,y,hi]])
        steel.append([x,y,(a+b)*.5,X,Y,(A+B)*.5,b-a,B-A])
    envelope = [trunk]
    grading = []
    portals = [LineString([west[0],east[0]]),LineString([west[-1],east[-1]])]
    for name in ('west','north','east','south'):
        rows = profiles[name]
        portals.append(LineString([rows[0][:2],rows[0][2:4]]))
        a,b = [r[:2] for r in rows],[r[2:4] for r in rows]
        body = strip(a,b)
        envelope.append(body)
        path = LineString([((x+u)*.5,(z+v)*.5) for x,z,u,v,y in rows])
        rise = [y for *_,y in rows]
        stations = np.cumsum([0]+[dist(l,r) for l,r in segments(path)])
        grading.append((body,path,stations,rise))
    mouths = unary_union(portals[1:])
    def level(x,z):
        point = Point(x,z)
        if mouths.distance(point)<.002:
            return 0
        through = trunk.distance(point)
        y = float(np.interp(x,xx,yy))
        if through < .002:
            return y
        d,_,path,stations,rise = min((g.distance(point),i,line,t,r)
                                    for i,(g,line,t,r) in enumerate(grading))
        h = float(np.interp(path.project(point),stations,rise))
        # Between the two flush lips the grade follows the through road.
        blend = max(0,min(1,(through-d)/9.6))
        return y+(h-y)*blend
    for name in ('west','north','east','south'):
        rows = profiles[name]
        for p,q in zip(rows,rows[1:]):
            cell = Polygon([p[:2],q[:2],q[2:4],p[2:4]]).buffer(0)
            for g in parts(cell.difference(trunk)):
                if g.area>.003:
                    pieces.append([4,grouped((x,level(x,z),z) for x,z in list(g.exterior.coords)[:-1])])
    geometry = unary_union(envelope).buffer(0)
    rims = []
    openings = unary_union(portals).buffer(.006)
    _,alma,rail,service = bridge_polygons()
    decks = unary_union([alma,rail,service])
    boundary = geometry.boundary.difference(openings)
    for covered,lines in enumerate((boundary.difference(decks),boundary.intersection(decks))):
        for line in parts(lines,'LineString'):
            for a,b in segments(line):
                if dist(a,b)<.018:
                    continue
                x,z = a
                X,Z = b
                rims.append(grouped([(x,level(x,z),z),(X,level(X,Z),Z)])+[covered])
    return geometry,dict(paving=pieces,walls=rims,median=steel)


def bridge_polygons():
    z,left,right = np.asarray(ALMA).T
    # Includes sidewalks and concrete edge beams lying beyond the kerb.
    road = strip(zip(left,z),zip(right,z))
    shoulders = strip(zip(left-.44,z),zip(right+2.295,z)).intersection(
        box(-171,2678,-140,2720))
    rail = box(-201.013,2701,-188.25,2753.64)
    service = Polygon([(-235.17,2739.60),(-230.85,2736.27),
                       (-218.72,2755.43),(-223.44,2758.94)])
    return road,shoulders,rail,service


@lru_cache(maxsize=1)
def plan():
    lot,profiles = survey()
    lower_road,record = lower(profiles)
    road,shoulders,rail,service = bridge_polygons()
    # The lower roadway extends beneath the bridges. Their tops are added
    # independently of the sunken carriageway, which has no level crossing.
    bridges = shoulders.union(rail).union(service)
    # Strip the false diagonal sidewalk, transverse kerbs and grass polygon
    # around the previous flat-road junction. Preserve the angled end of
    # the commuter lot and both platforms immediately above it.
    site = box(-232.06,2699.52,-156,2720)
    site = site.union(box(-170,2678,-145.5,2720))
    site = site.union(box(-145.5,2686,-96,2720))
    site = site.union(lower_road)
    # Scrub the old lips. The lip of a new wall follows the original
    # surveyed road, while the paving below it slopes down to the west.
    rim = lower_road.buffer(.55,join_style=2).intersection(box(-266,2580,-30,2831))
    # Keep the measured level approach all the way to the loop. The
    # inflated mask would otherwise leave 55 cm of turf on the throat.
    throat = np.reshape(profiles['north'][0][:4],(2,2))
    rim = rim.difference(LineString(throat).buffer(.56,cap_style=2))
    site = sh.set_precision(site.union(rim),.001)
    # Stop the background sheet on the seam with the adjoining district.
    horizon = Polygon([(-266,2720),(-17,2720),(-86,2778),
                       (-111,2842),(-111,3140),(-266,3140)])
    frame = site.union(horizon).difference(lower_road.difference(bridges))
    # Retain the highway ramp which runs around the outside of the
    # southeast loop at street grade and feeds the northbound lanes.
    spur = Polygon([(-146.97,2748.41),(-141.75,2750.65),(-136.34,2752.35),
        (-130.78,2753.50),(-125.13,2754.08),(-120.65,2754.10),(-116.22,2753.45),
        (-111.93,2752.13),(-107.91,2750.17),(-104.22,2747.62),(-100.97,2744.54),
        (-98.23,2741),(-96.05,2737.08),(-88.82,2720),(-83.18,2720),
        (-90.66,2737.55),(-92.80,2741.81),(-95.46,2745.77),(-98.59,2749.37),
        (-102.14,2752.55),(-136.83,2779.86),(-140.23,2782.93),(-143.31,2786.34),
        (-146.04,2790.06),(-148.37,2794.02),(-150.7,2799),(-152.5,2799),
        (-151,2783),(-149.64,2782.87),(-120.31,2759.75),(-120.68,2758.89),
        (-128.02,2758.85),(-147.57,2756.03),(-151,2755),(-151,2747)])
    # Walkways lie on the street side of the detached fences, not over
    # the freeway. The east side of Alma has its own concrete sidewalk.
    z,left,right = np.asarray(ALMA).T
    walk = strip(zip(right+.136,z),zip(right+2.243,z)).difference(
        box(-160,2728,-127,2796))
    slip = Polygon([(-177.13,2831),(-171.99,2831),(-170.2,2826),(-169.2,2825),
                    (-170.5,2850),(-172.7,2869),(-175.83,2851)])
    top = road.union(spur.buffer(0)).union(slip).union(Polygon([
        (-148.7,2732),(-143.91,2730.54),(-145.83,2741.73),(-148.9,2742.36)]))
    # A short road on the west is carried over the same cutting into
    # the Caltrain lot. It returns along the line of the surface lot.
    access = Polygon([(-231.55,2714),(-226,2717),(-223.96,2726.25),
        (-226.42,2730.06),(-230.02,2734.31),(-230.85,2736.27),
        (-218.72,2755.43),(-211.40,2769.15),(-206.25,2781.62),
        (-203.90,2796.72),(-203.79,2878),(-211.40,2878),
        (-211.53,2791.67),(-212.63,2786.85),(-223.44,2758.94),
        (-235.17,2739.60),(-235.12,2735.6),(-233.92,2731),(-232,2727)])
    paving = lot.union(access.buffer(0))
    return record,lower_road,site,horizon,frame,top,walk,paving,rail


def remove(rows, mask, lines=False):
    """Only remesh intersecting sections, before crosswalk slots are assigned."""
    edited = []
    for item in rows:
        p = item if lines else item[1]
        if min(p[::2])>-29 or max(p[::2])<-267 or max(p[1::2])<2579:
            edited.append(item)
            continue
        shape = LineString(np.reshape(p,(-1,2))) if lines else Polygon(
            np.reshape(p,(-1,2)),[np.reshape(h,(-1,2)) for h in item[2:]]).buffer(0)
        if not shape.intersects(mask):
            edited.append(item)
            continue
        trimmed = shape.difference(mask)
        if lines:
            edited.extend(flat(s) for s in parts(trimmed,'LineString') if s.length>.04)
        else:
            for s in parts(sh.set_precision(trimmed,.001)):
                add(edited,s,item[0])
    rows[:] = edited


def oregon_landing(rows):
    # The return walk on each side reaches the crossing beside Alma.
    # Follow each curb return and retain the planting in the centre of
    # the triangular island that separates the two branches.
    north = Polygon([(-154.679,2594.532),(-153.827,2596.053),
        (-152.737,2597.412),(-151.438,2598.575),(-149.966,2599.508),
        (-148.36,2600.186),(-146.665,2600.591),(-145.721,2598.428),
        (-148.391,2597.67),(-151.361,2595.71),(-152.927,2593.502)])
    south = Polygon([(-153.311,2620.39),(-153.602,2620.058),
        (-154.298,2609.313),(-153.985,2608.959),(-153.544,2608.792),
        (-149.5,2608.548),(-149.47,2611.215),(-151.89,2611.395),
        (-151.393,2617.42),(-150.869,2618.064)])
    region = north.union(south)
    for row in rows:
        if row[0] not in (1,2):
            continue
        p = row[1]
        if min(p[::2])>-144 or max(p[::2])<-158 or max(p[1::2])<2590 or min(p[1::2])>2622:
            continue
        g = Polygon(np.reshape(p,(-1,2)),[np.reshape(h,(-1,2)) for h in row[2:]]).buffer(0)
        # Keep the outer 104 mm free for the surveyed kerb. The two
        # curb cuts are fitted separately to the arc and straight edge.
        region = region.difference(g.buffer(.104,quad_segs=2) if row[0]==1 else g)
    patch(rows,sh.set_precision(region,.001),2)



def prepare(data,geoms):
    record,cut,site,horizon,frame,top,walk,parking,rail = plan()
    terrain = geoms['patches']
    kerbs = geoms['kerbs']
    remove(terrain,site)
    remove(kerbs,site,True)
    # No tree can be planted in the open cutting. Keep the rest of the
    # canopy survey enabled on the banks between the four ramps.
    geoms['bed'] = geoms['bed'].union(cut.buffer(.29))
    top = top.intersection(frame)
    sidewalks = walk.intersection(frame).difference(top)
    lot = parking.intersection(frame).difference(top)
    # The main girder deck has its own ballast and concrete surface.
    exposed = frame.difference(top).difference(rail)
    for geom,kind in [(exposed,0),(top,1),(sidewalks,2),(lot,6)]:
        patch(terrain,sh.set_precision(geom,.001),kind)
    oregon_landing(terrain)
    for line in parts(top.boundary,'LineString'):
        for z in range(2678,3140,45):
            for p in parts(line.intersection(box(-199,max(z,2678.003),-80,
                                                min(3139.997,z+45))),'LineString'):
                if p.length>.04 and p.bounds[2] < -89:
                    kerbs.append(flat(p))
    # Never leave level yellow stripes hovering above a ramp.
    rejoin = []
    for row in data['r']:
        name,_,_,_,_,_,p = row
        if name=='Alma Street' and min(p[::2])< -180 and max(p[1::2])>2699:
            row[5] = 0
        if name=='Oregon Expressway' and min(p[::2])< -30 and max(p[1::2])>2640 and row[5]:
            if max(p[::2])> -30:
                line = LineString(np.reshape(p,(-1,2)))
                east = box(-30,2600,540,2780)
                rejoin.append(row[:6]+[flat(line.intersection(east))])
                row[6] = flat(line.difference(east))
            row[5] = 0
    data['r'].extend(rejoin)
    data['oregon'] = record


def context(data):
    """Continue the Alma centreline beyond the south end of the street survey."""
    z,left,right = np.asarray(ALMA).T
    side = [(l+r)*.5 for l,r in zip(left,right)]
    line = LineString([(x,t) for x,t in zip(side,z) if t>=2720])
    data['r'].append(['Alma Street',7.31,1.4,2.32,3,0,flat(line)])


def landscape():
    """Use city tree positions even on the non-walkable return.

    The station lot trees and freeway plantings are outside that inventory.
    Their heights and spreads come from separate 2020 returns between the
    service bridge, curved fence and Alma. Past 2792 use the repeated
    crown groups visible beside the access road in the 2025 ortho.
    """
    import re
    from base import read
    from southscan import feet_bounds
    from southtrees import species,kind,metres,species_color
    _,cut,_,horizon,frame,top,walk,parking,rail = plan()
    reserve = cut.buffer(.47).union(top.buffer(.48)).union(walk).union(rail)
    out = []
    def plant(x,z,h,w,form,d=.29,sp=''):
        if not sh.contains_xy(frame,x,z) or sh.contains_xy(reserve,x,z):
            return
        if any(dist((x,z),t[:2])<2.75 for t in out):
            return
        t = [round(x,3),round(z,3),species_color(form,sp),round(h,2),round(w,2),
             round(d,3),1,0,[form,0,0,0,0,0,0]]
        if sp:
            t.append(sp)
        out.append(t)
    for pts,r in read('TreeData',species,feet_bounds(horizon)):
        if not pts or not r.ACTIVE or not r.HEIGHTCODE or not r.SPECIES:
            continue
        x,z = pts[0]
        if not sh.contains_xy(horizon,x,z):
            continue
        sp = r.SPECIES.strip()
        if not sp or re.search('dead|stump|vacan|remove|obsolete|planting',sp,re.I):
            continue
        height = max(3.23,min(33.,metres(r.HEIGHTCODE)))
        width = min(9.45,max(1.37,metres(r.CANOPYWIDT)*.5,height*.24))
        trunk = min(1.67,max(.126,metres(r.DIAMETERBR)/12))
        plant(x,z,height,width,kind(sp),trunk,sp)
    for p in [
        (-218.24,2714.34,7.72,3.42,1),(-203.88,2703.48,6.91,3.04,5),
        (-207.57,2718.87,6.58,3.28,10),(-216.85,2725.32,11.36,4.14,1),
        (-238.54,2726.47,9.2,3.79,3),(-257.63,2744.51,14.9,4.49,3),
        (-260.41,2753.25,26.66,5.08,4,.61),(-254.04,2753.53,24.8,5.11,4,.52),
        (-232.06,2773.36,8.23,3.21,10),(-242.56,2778.71,15.87,5.87,3),
        (-252.08,2789.03,11.56,4.73,3),(-212.3,2754.39,7.49,3.96,5),
        (-184.07,2700.05,7.42,3.33,5),(-184.57,2738.37,4.77,2.53,10),
        (-179.85,2742.4,5.56,2.2,10),(-176.39,2752.87,8.98,4.41,1),
        (-179.63,2763.84,7.82,3.86,5),(-181.06,2770.33,8.28,3.64,5),
        (-183.24,2782.42,5.87,2.82,10),(-142.52,2727.38,15.43,6.32,3),
        (-117.09,2729.71,25.23,5.33,4,.56),(-120.37,2740.24,22.64,5.67,4,.48),
        (-102.37,2758.2,14.6,5.45,3),(-111.66,2764.36,9.48,3.04,5),
        (-118.94,2775.87,6.6,3.7,7),(-130.04,2785.0,8.92,3.11,3),
        (-217.72,2791.4,9.46,4.82,5),(-214.3,2800.2,8.17,3.97,1),
        (-214.2,2812.69,9.75,4.71,1),(-214.29,2823.7,10.12,4.48,5),
        (-214.12,2836.56,9.87,4.17,1),(-214.5,2848.35,10.26,4.61,1),
        (-215.23,2860.8,10.96,5.23,5),(-215.3,2873.26,10.36,4.15,1),
        (-185.34,2797.72,7.17,2.94,10),(-186.34,2809.30,9.28,3.7,5),
        (-183.23,2825.41,10.44,4.84,3),(-184.52,2836.25,9.81,4.79,3),
        (-185.37,2849.57,10.57,4.63,3),(-134.21,2842.4,11.2,5.36,2),
        (-151.54,2871.2,11.68,5.4,3),(-150.21,2898.1,10.56,5.38,5),
        (-145.02,2988.71,12.2,5.22,5),(-153.31,3015.04,10.78,4.62,10),
        (-224.55,3051.17,13.74,5.17,2),(-230.72,3062.52,15.36,5.26,4)
    ]:
        plant(*p)
    return out
