"""The diagonal Oregon Expressway cutting and the southern rail approach.

Oregon crosses four bridges, two pairs of curving ramps and a detached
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
from southgrid import footprint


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


# The original ground mesh capped Park at the end of its road survey.
# Continue from its two lip vertices through the bridge and back to
# the Page Mill junction. RoadEdge 3414 follows the western side.
PARK = [
    (2746,-323.476,-309.847), (2767,-321.68,-308.086),
    (2786.04,-320.051,-306.493), (2805.53,-318.285,-304.69),
    (2827.42,-316.337,-302.902), (2844.128,-314.978,-300.797),
    (2858.143,-313.721,-299.646), (2888.10,-311.04,-296.968),
    (2907,-309.58,-295.38)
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


# The Birch exit is parallel to Oregon as it leaves the through lanes.
# The last four sections share their inner edge with the main profile.
BIRCH = [
    (-422,2850.852,2857.053),(-419.806,2851.389,2857.418),
    (-417.058,2851.583,2857.635),(-413.125,2850.981,2857.256),
    (-396.896,2846.693,2853.5),(-396.096,2846.4,2853.314),
    (-387.084,2843.117,2850.341),(-383.737,2841.899,2848.995),
    (-378.281,2839.474,2846.8),(-370.678,2836.10,2843.163),
    (-369.721,2835.64,2842.705),(-369.159,2835.372,2842.933),
    (-357.792,2829.926,2834.667),(-353,2827.409,2831.181),
    (-345.269,2823.349,2825.562),(-332.867,2816.548,2816.548)
]
# Two curb arcs wrap the much tighter Page Mill entry. Their heights
# differ near the nose. Crossfall brings both kerbs back to street
# level before the junction with the local arm of Page Mill Road.
PAGE_MILL = [
    ((-387.988,2879.284,-1.157),(-377.919,2878.109,-1.624)),
    ((-387.835,2879.967,-1.112),(-379.354,2879.553,-1.482)),
    ((-388.971,2883.042,-.86),(-381.405,2883.056,-1.18)),
    ((-389.555,2886.267,-.66),(-382.181,2887.04,-.897)),
    ((-389.57,2889.545,-.496),(-381.597,2891.057,-.607)),
    ((-389.016,2892.775,-.334),(-379.717,2894.654,-.365)),
    ((-387.91,2895.861,-.164),(-378.352,2896.166,-.264)),
    ((-386.284,2898.707,-.057),(-376.754,2897.427,-.175)),
    ((-384.19,2901.228,-.005),(-374.966,2898.403,-.09)),
    ((-381.689,2903.347,0),(-373.04,2899.065,0))
]


def lower(profiles):
    """Split the pavement at the ramp noses and at every grade station.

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
    # The west ends meet the exact survey edges already baked on the
    # far side of Sheridan. Keep the two forks on those same vertices.
    exits = []
    for x,n,s in BIRCH:
        y = float(np.interp(x,xx,yy))
        exits.append(((x,n,y),(x,s,y)))
    heights = {}
    for rows in (exits, PAGE_MILL):
        mouth = rows[0] if rows is exits else rows[-1]
        portals.append(LineString([p[:2] for p in mouth]))
        for (a,b),(A,B) in zip(rows,rows[1:]):
            corners = [a,A,B,b] if A!=B else [a,A,b]
            envelope.append(Polygon([p[:2] for p in corners]))
            heights.update({(x,z):y for x,z,y in corners})
            pieces.append([4,grouped((x,y,z) for x,z,y in corners)])
    mouths = unary_union(portals[1:])
    # Unlike the kerb arc, the retaining wall behind the south ramp
    # bends around a lower equipment pad. 3DEP puts the roof below the
    # walk on the railway side. Grade each fan triangle to its two
    # matching points on the ramp and one corner on the rear wall.
    toe = (-180.12,2732.84)
    back = (-180.12,2748.15)
    def level(x,z):
        if (x,z) in heights:
            return heights[x,z]
        if x==toe[0]:
            if z==toe[1]:
                return -7.454
            if z==back[1]:
                return -6.663
        point = Point(x,z)
        if mouths.distance(point)<(.012 if x<-330 else .002):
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
    arc = [(x,z) for x,z,*_ in reversed(profiles['south']) if 2732.5<z<2748.16]
    lip = [toe]+arc
    envelope.append(Polygon(lip+[back]))
    for a,b in zip(lip,lip[1:]):
        pieces.append([5,grouped((x,level(x,z),z) for x,z in (back,a,b))])
    geometry = unary_union(envelope).buffer(0)
    rims = []
    openings = unary_union(portals).buffer(.006)
    _,alma,rail,service = bridge_polygons()
    decks = unary_union([alma,rail,service,park_deck()])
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


def park_deck():
    z,left,right = np.asarray(PARK).T
    return strip(zip(left-2.21,z),zip(right+2.21,z)).intersection(
        box(-323,2792.68,-298,2830.48))


def west_roads():
    """Two offset junctions flank the Park Boulevard crossing of Oregon.

    The western arm of Sheridan is north of the cutting. The diagonal
    on the far side returns along the railroad and the surface portion
    of Page Mill. Keep the inside block open for the office and its lot.
    """
    z,left,right = np.asarray(PARK).T
    park = strip(zip(left,z),zip(right,z))
    # Pass inside the line of plane trees on the western planting strip.
    edge = np.where(z<2767,2.37,1.96)
    walk = strip(zip(left-edge,z),zip(left-.12,z)).union(
        strip(zip(right+.12,z),zip(right+2.37,z)))
    sheridan = Polygon([(-353,2792.913),(-330,2791.242),(-324.197,2790.823),
        (-322.821,2790.5),(-321.113,2789.263),(-320.376,2788.057),
        (-320.051,2786.04),(-317.55,2786.04),(-317.25,2805.53),
        (-318.285,2805.53),(-320.138,2802.768),(-322.027,2801.586),
        (-330,2802.239),(-353,2804.16)])
    # Close the inner ring against the east edge of Park.
    turn = Polygon([(-305.98,2818.15),(-302.902,2818.152),
        (-302.599,2821.327),(-300.791,2823.955),(-297.934,2825.373),
        (-294.748,2825.223),(-223.838,2773.511),(-221.59,2770.26),
        (-221.53,2767.28),(-222.41,2762.04),(-215.53,2762.25),
        (-211.40,2769.15),(-206.25,2781.66),(-205.135,2785.585),
        (-204.345,2789.247),(-203.899,2796.717),(-204.088,2888.395),
        (-204.716,2892.132),(-206.517,2895.467),(-209.298,2898.042),
        (-210.966,2898.955),(-214.635,2899.907),(-292.455,2906.886),
        (-300.1,2907),(-301.82,2891.67),(-291.774,2892.438),
        (-215.537,2885.686),(-212.83,2884.483),(-211.913,2883.296),
        (-211.367,2881.124),(-211.524,2791.671),(-212.635,2786.852),
        (-214.37,2784.42),(-216.11,2783.41),(-220.06,2783.35),
        (-224.467,2786.522),(-299.204,2840.802),(-300.797,2844.128),
        (-303.57,2844.128)])
    page = Polygon([(-353,2897.945),(-330,2895.872),(-318.094,2894.816),
        (-315.32,2893.94),(-312.93,2891.81),(-311.66,2889.13),
        (-307.91,2888.04),(-306,2907),(-319,2907),(-347,2909),(-353,2929)])
    # RoadEdge 2041 gives the three inset parking bays south of Page
    # Mill. The opposite kerb follows the edge of Park Plaza on the
    # ortho. Wrap the corner to meet the measured south edge, 2040.
    plaza = Polygon([(-353,2929),(-349.8,2915.67),(-348.36,2912.7),
        (-346.44,2911.85),(-332.8,2910.6),(-311.64,2908.68),(-309.63,2909.04),
        (-308.33,2910.29),(-307.93,2911.51),(-306.31,2931.09),(-306.62,2932.24),
        (-307.31,2933.41),(-307.83,2934.84),(-306.41,2951.86),(-305.93,2953.34),
        (-304.27,2954.85),(-302.75,2972.56),(-303.01,2973.49),(-304.11,2975.07),
        (-304.31,2975.91),(-302.71,2993.76),(-302.2,2994.96),(-301.1,2995.99),
        (-300.66,2996.82),(-297.54,3033),(-285.29,3033),(-290.67,2972.04),
        (-290.18,2970.66),(-289.93,2969.42),(-291.48,2951.61),(-292.09,2950.48),
        (-292.85,2949.04),(-296.19,2911.66),(-295.91,2909.67),(-294.41,2907.89),
        (-292.455,2906.886),(-294.64,2902),(-325.8,2903.76),
        (-346.91,2905.79),(-353,2922.31)]).buffer(0)
    street = unary_union([park,sheridan,turn,page,plaza])
    south = street.buffer(4.5,join_style=2).difference(street.buffer(2.94))
    walk = walk.union(south.intersection(box(-353,2907,-287,3032)))
    walk = walk.union(turn.buffer(2.17,join_style=2).difference(turn.buffer(.12)))
    # Match the surveyed 1.45 m walks and verges on both Sheridan
    # and the local arm of Page Mill. Wrap both returns up to Park.
    for g in (sheridan,page):
        walk = walk.union(g.buffer(2.706,join_style=2).difference(
            g.buffer(1.255,join_style=2)).intersection(box(-353,2770,-313,2907)))
    lot = Polygon([(-234.7,2798.49),(-217.1,2797.34),(-217.1,2876.99),
        (-221.81,2883.6),(-268.41,2887.57),(-270.22,2858.02),
        (-254.76,2855.81),(-256.23,2833.33),(-266,2821.33)])
    aisle = LineString([(-246.48,2793.74),(-235.11,2809.64)])
    return street,walk,lot.union(aisle.buffer(2.72,cap_style=2))


@lru_cache(maxsize=1)
def plan():
    lot,profiles = survey()
    lower_road,record = lower(profiles)
    road,shoulders,rail,service = bridge_polygons()
    # The lower roadway extends beneath the bridges. Their tops are added
    # independently of the sunken carriageway, which has no level crossing.
    bridges = shoulders.union(rail).union(service).union(park_deck())
    # Strip the false diagonal sidewalk, transverse kerbs and grass polygon
    # around the previous flat-road junction. Preserve the angled end of
    # the commuter lot and both platforms immediately above it.
    site = box(-232.06,2699.52,-156,2720)
    site = site.union(box(-170,2678,-145.5,2720))
    site = site.union(box(-145.5,2686,-96,2720))
    # Replace the terminal transverse sidewalk and kerb on Park. The
    # rest of the Sheridan survey remains entirely outside the edit.
    site = site.union(box(-326,2746,-303,2770)).union(lower_road)
    # Scrub the old lips. The lip of a new wall follows the original
    # surveyed road, while the paving below it slopes down to the west.
    rim = lower_road.buffer(.55,join_style=2).intersection(box(-422,2580,-30,2910))
    # The inner end of the local Page Mill arm abuts level pavement.
    page = LineString([p[:2] for p in PAGE_MILL[-1]])
    rim = rim.difference(page.buffer(.56,cap_style=2))
    # Keep the measured level approach all the way to the loop. The
    # inflated mask would otherwise leave 55 cm of turf on the throat.
    throat = np.reshape(profiles['north'][0][:4],(2,2))
    rim = rim.difference(LineString(throat).buffer(.56,cap_style=2))
    site = sh.set_precision(site.union(rim),.001)
    # The distant blocks continue the sight lines down Park Boulevard
    # and across Alma to the first row of roofs beyond High Street.
    horizon = Polygon([(-353,2720),(-17,2720),(-32,2740),(-32,2898),
                       (-85,2948),(-111,2953),(-111,3140),(-266,3140),
                       (-266,3033),(-353,3033)])
    horizon = sh.set_precision(horizon.difference(footprint),.001)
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
    # The break in the trees opposite the end of the station looks
    # down Colorado Avenue. RoadEdge 2091 returns toward the south.
    colorado = Polygon([(-155.5,2813.6),(-151.21,2814.54),(-150.54,2815.73),
        (-149.25,2816.6),(-32,2851.93),(-32,2864.12),(-148.59,2828.7),
        (-150.46,2828.52),(-151.66,2828.89),(-153.11,2830.09),
        (-153.7,2831.2),(-157.45,2832.36)])
    high = Polygon([(-86.57,2750.53),(-85.75,2749.68),(-85.58,2720),
        (-78.83,2720),(-78.93,2792.84),(-80.52,2802.09),(-89.78,2832.61),
        (-89.61,2834.37),(-88.28,2835.34),(-105.97,2832.07),
        (-102.74,2830.53),(-100.89,2829.02),(-90.88,2796.78),
        (-89.06,2788.54),(-88.67,2772.53),(-89.2,2770.44),
        (-90.6,2768.79),(-93.72,2766.48),(-95.71,2764.24),
        (-97.45,2759.72),(-97.54,2758.43),(-97.09,2755.9),(-95.84,2753.64),
        (-94.96,2752.7),(-92.8,2751.3),(-90.31,2750.66)])
    top = top.union(colorado).union(high)
    margin = top.buffer(3.94,join_style=2).difference(top.buffer(2.42))
    walk = walk.union(margin.intersection(box(-151,2720,-32,2867)).difference(
        box(-151,2720,-104,2810)))
    # A short road on the west is carried over the same cutting into
    # the Caltrain lot. It returns along the line of the surface lot.
    access = Polygon([(-231.55,2714),(-226,2717),(-223.96,2726.25),
        (-226.42,2730.06),(-230.02,2734.31),(-230.85,2736.27),
        (-218.72,2755.43),(-211.40,2769.15),(-220.69,2771.64),
        (-223.44,2758.94),
        (-235.17,2739.60),(-235.12,2735.6),(-233.92,2731),(-232,2727)])
    streets,paths,court = west_roads()
    top = top.union(streets)
    western = lower_road.buffer(2.706,join_style=2).difference(
        lower_road.buffer(1.255,join_style=2)).intersection(box(-353,2807.4,-313,2862))
    walk = walk.union(paths.difference(court).difference(access)).union(western)
    paving = unary_union([lot,access,court])
    return record,lower_road,site,horizon,frame,top,walk,paving,rail


def remove(rows, mask, lines=False):
    """Only remesh intersecting sections, before crosswalk slots are assigned."""
    edited = []
    for item in rows:
        p = item if lines else item[1]
        if min(p[::2])>-29 or max(p[::2])<-423 or max(p[1::2])<2579:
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
    # Keep growing-room tests in sync with the replacement at Park.
    park = box(-326,2746,-303,2770)
    geoms['bed'] = geoms['bed'].union(top.union(sidewalks).intersection(park))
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
    for line in parts(top.boundary.intersection(box(-352.999,2746.001,-202,3032.999)),'LineString'):
        if line.length>.04:
            kerbs.append(flat(line))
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
    continuation = [-314.285,2770,-311.49,2805.53,-309.62,2827.42,
                    -306.68,2858.14,-304.09,2888.1,-302.48,2907,
                    -294.2,3003,-291.41,3033]
    data['r'].append(['Park Boulevard',6.79,.51,1.915,2,1,continuation])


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
        (-181.74,2743.38,5.56,2.2,10),(-176.39,2752.87,8.98,4.41,1),
        (-179.63,2763.84,7.82,3.86,5),(-181.06,2770.33,8.28,3.64,5),
        (-183.24,2782.42,5.87,2.82,10),(-142.52,2727.38,15.43,6.32,3),
        (-117.09,2729.71,25.23,5.33,4,.56),(-120.37,2740.24,22.64,5.67,4,.48),
        (-102.37,2758.2,14.6,5.45,3),(-111.66,2764.36,9.48,3.04,5),
        (-118.94,2775.87,6.6,3.7,7),(-133.06,2792.47,14.65,4.28,3),
        (-217.72,2791.4,9.46,4.82,5),(-214.3,2800.2,8.17,3.97,1),
        (-214.2,2812.69,9.75,4.71,1),(-214.29,2823.7,10.12,4.48,5),
        (-214.12,2836.56,9.87,4.17,1),(-214.5,2848.35,10.26,4.61,1),
        (-215.23,2860.8,10.96,5.23,5),(-215.3,2873.26,10.36,4.15,1),
        (-185.34,2797.72,7.17,2.94,10),(-186.34,2809.30,9.28,3.7,5),
        (-183.23,2825.41,10.44,4.84,3),(-184.52,2836.25,9.81,4.79,3),
        (-185.37,2849.57,10.57,4.63,3),(-142.28,2839.3,15.86,5.36,2),
        (-151.54,2871.2,11.68,5.4,3),(-150.21,2898.1,10.56,5.38,5),
        (-145.02,2988.71,12.2,5.22,5),(-153.31,3015.04,10.78,4.62,10),
        (-224.55,3051.17,13.74,5.17,2),(-230.72,3062.52,15.36,5.26,4),
        # Tall peaks on the west side of Park at the wall, just in
        # front of the Page Mill offices. Keep each trunk off the walk.
        (-322.25,2840.75,32.21,5.46,4,.81),(-327.75,2842.75,29.02,5.21,4,.76),
        (-332.75,2845.75,29.4,5.42,4,.73),(-314.25,2885.75,12.15,4.39,3),
        (-288.75,2813.75,13.35,4.92,1),(-224.75,2796.75,6.28,2.71,5),
        # The winding frontage east of Alma has two overlapping rows
        # of crowns behind the buildings. Omit the pole by the slip road.
        (-92.75,2785.75,11.98,4.68,3),(-97.25,2793.25,13.73,4.17,5),
        (-138.25,2807.25,12.32,4.02,3),(-101.25,2809.75,13.03,4.48,10),
        (-117.75,2818.25,5.69,3.22,5),(-147.25,2834.75,13.64,5.37,1),
        (-122.25,2843.25,12.52,5.03,7),(-145.75,2843.75,20.18,5.28,4,.47),
        (-121.25,2849.75,13.05,4.26,3),(-124.75,2861.75,8.59,2.91,5),
        (-145.75,2920.25,14.73,4.86,1),(-113.25,2918.75,11.17,3.84,3),
        # LiDAR and the 2025 ortho pick out private canopies between
        # the street tree rows along High and the Park Plaza approaches.
        (-315.75,2861.25,14.94,4.15,3),(-314.75,2876.75,18.11,4.47,1),
        (-284.25,2886.25,14.25,4.47,3),(-323.75,2891.75,13.23,3.93,1),
        (-284.25,2911.25,18.37,5.67,4),(-290.25,2911.75,18.34,4.14,4),
        (-313.25,2932.75,19.27,4.77,1),(-317.25,2945.25,15.23,4.42,4),
        (-91.75,2769.75,9.64,3.41,3),(-68.75,2776.25,14.10,4.83,3),
        (-117.25,2779.75,8.28,3.53,5),(-71.25,2803.25,8.94,3.71,10),
        (-49.25,2808.25,6.93,2.85,5),(-56.75,2812.75,11.85,3.69,3),
        (-55.75,2841.25,9.84,4.26,5),(-106.25,2843.25,8.85,3.02,5),
        (-108.25,2848.75,9.27,3.23,10),(-85.25,2862.25,9.97,3.34,3),
        (-128.25,2870.75,7.02,3.31,5),(-115.75,2875.75,6.10,2.86,1),
        (-99.75,2883.75,11.33,3.67,5),(-77.75,2888.25,8.77,3.72,5),
        (-148.75,2903.75,13.02,4.24,1),(-145.25,2909.25,12.15,3.94,1),
        (-74.25,2931.25,9.81,3.39,10),(-113.25,2934.75,12.67,4.32,3)
    ]:
        plant(*p)
    return out
