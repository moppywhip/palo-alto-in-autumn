"""City ROW survey from Coleridge to the California Avenue station.

TC_ROAD records the centre of each dedicated way. The separate RoadEdge
survey follows the kerb faces, including curves, diverters and planting
islands. Keep the latter for the ground mesh. Riders and the map follow
the former. Small gaps between surveyed tangents are common at corners.
"""
from collections import defaultdict
from math import atan2, cos, sin, hypot, dist

import numpy as np
import shapely as sh
from shapely.geometry import Point, LineString, Polygon, box
from shapely.ops import polygonize, unary_union, linemerge
from shapely import STRtree

from base import read
import evergreen
from southgrid import (extent, footprint, join, map_layers, terrace_west, southgate_west,
                       lowell_west, lowell_top, lowell_east)
from southscan import folder
from northstreets import add, flat, parts, patch, smooth_union


cal = 'California Avenue'
camino = 'El Camino Real'
alma = 'Alma Street'
park = 'Park Boulevard'
birch = 'Birch Street'
# Keep the measured road loops closed at the south edge. The extra
# 231 Grant roof extends beyond that edge into the context strip.
domain = footprint.intersection(box(terrace_west,1400,lowell_east,2720)).buffer(26, join_style=2)
domain = domain.union(box(terrace_west-26,2690,-930,2831))
domain = domain.union(box(-979,2690,-324,2934)).union(box(-354,2719,-235,2773))
domain = domain.union(box(-979,2928,-732,2948))


def dimensions(name, roadtype, x, z):
    # half of the carriageway, planting strip, walk, street class, marking
    if name.endswith(' Lane') or name in ('', '(none)', 'Waverley Oaks (Private)'):
        return 2.63, 0, 0, 4, 0
    if name == alma:
        return 7.31, 0, 2.393, 3, 1
    if name == camino:
        return 7.25, .164, 2.85, 3, 1
    if 'Ramp' in roadtype:
        return 3.62, 0, 0, 3, 0
    if roadtype == 'Expressway':
        return 5.41, 0, 0, 3, 1
    if name == cal:
        if x < -782:
            return 6.23, .32, 2.44, 2, 1
        return (6.92 if x < -470 else 8.372), 0, 4.02, 2, 0
    if name == park:
        return (5.63 if z < 1950 else 7.9), .51, 1.915, 2, 1
    if name == birch and 2500 < z:
        return 3.3, .24, 2.084, 1, 0
    if x < -312 and z > 2290:
        return (7.75 if name == 'Sherman Avenue' else 6.27), .31, 1.945, 1, 0
    if name == 'Middlefield Road':
        return 6.36, 1.254, 1.449, 3, 1
    if name == 'High Street':
        return 4.43, 1.136, 1.492, 1, 0
    if name == 'Ramona Street':
        return 4.62, 1.226, 1.48, 1, 0
    if name == 'Oregon Avenue':
        return 3.84, .71, 1.25, 1, 0
    if name in ('Mariposa Avenue', 'Castilleja Avenue'):
        return 4.512, 1.29, 1.591, 1, 0
    return 5.54, 1.254, 1.449, 1, 1


def roads():
    rows = []
    for pts, r in read('TC_ROAD', ['ROADNAME','ROADTYPE','ADDRESSBLO'], extent):
        if len(pts) < 2:
            continue
        line = LineString(pts)
        if not line.intersects(domain) or line.length < .3:
            continue
        name = r.ROADNAME
        x, z = line.centroid.coords[0]
        if name == cal and x > -268:
            # TC_ROAD draws two straight lines across the plaza. The real
            # one-way passenger loop turns back at the station fountain.
            continue
        if name == alma and x < -176 and z > 2490:
            continue
        if name == 'Oregon Expressway' and z > 2700:
            continue
        if name in ('', '(none)'):
            # Unnamed links at the California Avenue arcades are on foot.
            continue
        if name.endswith(' Lane') and x < -335:
            continue
        line = line.simplify(.054)
        rows.append((name, *dimensions(name,r.ROADTYPE,x,z), line))
    return rows


def loose(segments, region=domain):
    """Find unpaired endpoints and the direction out of each open end."""
    tips = defaultdict(list)
    for line in segments:
        q = list(line.coords)
        for p, v in ((q[0],q[1]),(q[-1],q[-2])):
            n = dist(p,v)
            if n > 1e-5:
                tips[p].append(((p[0]-v[0])/n, (p[1]-v[1])/n))
    edge = region.boundary
    return {p: a[0] for p,a in tips.items() if len(a)==1 and edge.distance(Point(p))>.02}


def corner(p, q, u, v):
    """Fill a missing arc, retaining the surveyed tangents on both sides."""
    d = dist(p,q)
    if d < .36 or u[0]*v[0]+u[1]*v[1] < -.999:
        return LineString([p,q])
    # Cubic control distance for a quarter circle as a fraction of chord.
    arm = d*.390524
    a = (p[0]+arm*u[0],p[1]+arm*u[1])
    b = (q[0]+arm*v[0],q[1]+arm*v[1])
    def point(t):
        f = 1-t
        return tuple(f**3*i+3*f*f*t*j+3*f*t*t*k+t**3*l for i,j,k,l in zip(p,a,b,q))
    return LineString([p]+[point(i/8) for i in range(1,8)]+[q])


def reconnect(lines, radius, cosine, region=domain):
    available = loose(lines, region)
    points = list(available)
    tree = STRtree([Point(p) for p in points])
    links = []
    for i, p in enumerate(points):
        u = available[p]
        for j in tree.query(tree.geometries[i], predicate='dwithin', distance=radius):
            if j <= i:
                continue
            q = points[j]
            v = available[q]
            d = dist(p,q)
            dx, dz = (q[0]-p[0])/d, (q[1]-p[1])/d
            dot = min(dx*u[0]+dz*u[1],-dx*v[0]-dz*v[1])
            if dot >= cosine:
                links.append((d, p, q))
    for d,p,q in sorted(links):
        if p in available and q in available:
            lines.append(corner(p, q, available.pop(p), available.pop(q)))


def road_edges(region, bounds):
    edges = []
    for path, _ in read('RoadEdge', ['GID'], bounds):
        if len(path)<2:
            continue
        line = LineString(path)
        if line.intersects(region):
            edges.extend(g for g in parts(line.intersection(region),'LineString') if g.length>.005)
    return edges


def surveyed_edges():
    edges = road_edges(domain, extent)
    # On the slanting campus edge, a point rounded a few picometres
    # inside the cut can leave the entire block open to the asphalt.
    # Continue the tangent across the cut before polygonizing.
    for line in list(edges):
        a = line.coords
        for p,q in ((a[0],a[1]),(a[-1],a[-2])):
            if (-836<p[0]<-638 and p[1]<2114 and
                    domain.boundary.distance(Point(p))<.002 and dist(p,q)>.001):
                edges.append(LineString([p,np.add(p,np.subtract(p,q)*(.1/dist(p,q)))]))
    reconnect(edges,.34,-1.01)
    reconnect(edges,8.75,.566)
    reconnect(edges,49,.985)
    # On Seale two nearly straight tangents meet inside the flared apron
    # at 310. Carry the eastern tangent 2.62 m farther west. This moves
    # the joint clear of both wings while changing the curb by < 2 cm.
    # Do it here so the sidewalk offsets and the road share the joint.
    joint=(205.992,1971.001)
    for i,edge in enumerate(edges):
        if edge.distance(Point(joint))>.005:
            continue
        points=list(edge.coords)
        for j in (0,-1):
            if dist(points[j],joint)<.005:
                points[j]=(203.37,1970.99885)
        edges[i]=LineString(points)
    return edges

# Construction and changes of road class leave open ends even after
# joining the paired tangents. Use approximate points only to identify
# the survey endpoints, never to quantise the curb vertices themselves.
def finish_edges(edges):
    available = loose(edges)
    tips = list(available)
    def closest(endpoint):
        q = min(tips, key=lambda v:dist(endpoint,v))
        if dist(endpoint,q) > .82:
            raise ValueError(f'Road edge near {endpoint} needs review')
        return q
    def close(a,b,*mid):
        p,q = closest(a),closest(b)
        edges.append(LineString([p,*mid,q]))

    # West verge of Alma alongside the corridor, the turning head on
    # Waverley Oaks, and the bend at Nevada Avenue.
    close((-180,2030),(-181,2365),(-180.83,2105.4),(-180.93,2245.47))
    close((294,2297),(277,2306),(291.416,2296.517),(289.996,2295.704),
          (287.63,2293.872),(285.59,2293.163),(282.84,2292.978),
          (280.55,2293.362),(277.92,2294.745),(276,2296.441),
          (274.831,2298.76),(274.658,2301.249),(275.386,2304.016))
    close((344,2521),(345,2531),(343.147,2524.54),(343.561,2528.306))
    # Stanford Avenue south of the crosswalk. Join the two RoadEdge
    # tangents around the curved walk visible in the 2025 county
    # image. Opposite, follow the surveyed return to the approach.
    close((-768.58,2117.93),(-750.19,2137.90),
          (-757.184,2117.013),(-755.04,2117.027),(-753.0,2117.756),
          (-750.683,2119.31),(-748.24,2122.294),(-747.737,2124.322),
          (-747.922,2126.322))
    # The road survey has a break along Miramonte.
    close((-403.8,1614.9),(-403.3,1615.0))
    # The Palo Alto kerb dataset ends on the other side of El Camino.
    # Follow the Stanford verge from the intramural fields to Serra and
    # both returns at the diagonal crossing, out past the campus join.
    edges.append(LineString([closest((-688.6,1758.3)),(-686.867,1756.598),
        (-685.762,1754.916),(-684.871,1752.751),(-678.76,1716.02),
        (-674.322,1692.41),(-665.727,1638.756),(-653.481,1565.92),
        (-641.231,1490)]))
    edges.append(LineString([closest((-694.,1781.5)),(-695.976,1779.968),
        (-704.761,1776.253),(-720.582,1769.233),(-744.603,1762.39)]))
    edges.append(LineString([closest((-726.6,1747.2)),(-744.325,1741.953)]))
    # RoadEdge stops at the lips of Staunton Court. Follow them all
    # the way down to College, keeping the terrace driveway tangent.
    close((-844,2231.5),(-837,2321))
    close((-833.8,2230.6),(-822.42,2323.59),
          cal_point(-224.95,-287), cal_point(-224.95,-226),
          (-826.258,2320.358),(-826.03,2321.59),(-825.32,2322.718),
          (-824.19,2323.436))
    # The Wellesley loop runs around the building in the middle
    # of the block. The north and south inner curbs end short of the
    # west leg. Fit both turns to the low returns along the gutter.
    close((-1131,2445),(-1102,2443), *map(lambda p:cal_point(*p),[
        (-539.88,-114.82),(-539.14,-115.99),(-538.06,-116.76),
        (-536.85,-117.19),(-534.37,-117.29),(-517.42,-117.16),
        (-514.72,-117.05),(-513.35,-116.66),(-512.37,-115.95),
        (-511.56,-114.87),(-511.19,-113.83)]))
    close((-1129,2469),(-1105,2471), *map(lambda p:cal_point(*p),[
        (-540.12,-87.85),(-539.52,-86.65),(-538.71,-85.88),
        (-537.42,-85.26),(-536.14,-85.09)]))
    # College Avenue, Cambridge, and the openings to rear parking.
    close((-713,2336),(-719,2337))
    close((-818,2337),(-786,2342),(-789.16,2334.681),(-787.35,2335.12),(-786.14,2336.637))
    close((-714,2414),(-723,2415))
    close((-648,2421),(-654,2422))
    close((-732,2429),(-741,2429))
    close((-743,2430),(-769,2435),(-765.911,2431.493),(-767.361,2432.05),(-768.381,2433.397))
    # California Avenue, including the recessed loading bays. Keep both
    # sides separate across Ash. The through walk runs to El Camino.
    close((-295,2475),(-313,2477),(-297.131,2475.044))
    close((-430,2487),(-437,2487))
    close((-639,2505),(-649,2506))
    close((-730,2516),(-726,2516))
    close((-727,2533),(-733,2534))
    # South-side service courts and Sherman Avenue. Missing driveway
    # entrances get flat paving, not a barrier all the way across.
    close((-344,2504),(-349,2593),(-340.226,2544.31),(-336.79,2587.793),
          (-337.14,2590.077),(-338.436,2591.588),(-340.963,2592.67))
    close((-330,2510),(-323,2583))
    close((-323,2585),(-318,2591),(-322.378,2588.281),(-320.313,2590.571))
    # The driveway in front of the paired garages occupies most of
    # the north side of the turning head. Stop at the garden wall.
    close((-313,2589),(-272,2595),*map(lambda uv:cal_point(*uv),[
          (295.669,102.927),(297.113,102.528),(310.786,102.528),
          (311.172,102.663),(311.407,103.086),(311.402,108.832),
          (311.291,109.227),(310.941,109.413),(306.267,109.512),
          (304.557,109.913),(303.732,110.864),(303.008,111.47)]))
    close((-576,2523),(-572,2568))
    close((-473,2551),(-564,2610),(-469.13,2596.733),(-469.414,2598.694),
          (-470.698,2600.292),(-472.11,2601.76))
    close((-585,2560),(-584,2566))
    close((-755,2624),(-581,2607),(-754.46,2625.941),(-753.451,2626.921),
          (-751.189,2627.091),(-583.689,2612.52),(-582.032,2611.891),(-581.05,2610.081))
    close((-580,2624),(-635,2628))
    close((-460,2690),(-471,2614),(-465.678,2619.113),(-466.643,2616.368),(-468.558,2614.563))
    close((-335,2618),(-329,2681))
    close((-319,2629),(-284,2681),(-314.836,2679.093),(-314.056,2681.593),
          (-312.225,2682.829),(-310.453,2683.371))
    close((-272,2680),(-292,2693),(-270.735,2680.842),(-270.25,2690.568))
    # The missing east kerb of Ash leaves the adjacent apartment plots
    # connected to the Grant carriageway. Carry the surveyed 7.9 m way
    # beside the western tangent up to the return at Sheridan. Extend
    # the missing west tangent beyond that crossing to the lower edge.
    close((-561,2718),(-553.38,2807.72),cal_point(2.952,294.18))
    # The north side of Page Mill. End the two local street openings
    # at the last surveyed shoulder and ease the El Camino right turn.
    close((-559.99,2824.44),(-558.92,2906.74),cal_point(-5.11,394),
          (-553.38,2904.41),(-554.52,2905.76))
    close((-728.17,2891.48),(-714.27,2916.52),(-726.956,2905.501),
          (-725.342,2910.165),(-722.2,2913.79),(-718.432,2915.81))
    close((-507.42,2906.98),(-471.32,2896.02),(-489.136,2905.36),(-476.117,2901.34))
    close((-743,2732),(-744.28,2749.60),*map(lambda uv:cal_point(*uv),[
        (-180.191,207.054),(-181.036,207.652),(-181.66,208.537),
        (-181.884,209.542)]))
    far = closest((-311,2695))
    edges.append(LineString([far,(-313.171,2695.87),(-313.883,2697.972),(-306.778,2782.51)]))
    return edges


def frontage(x, cross=0):
    # Perpendicular section at a given city x on the 300/400 block.
    theta = -.0885746164359
    return x-sin(theta)*cross, 2510.2928951+(x+582.92351731)*np.tan(theta)+cos(theta)*cross


def district():
    """Align the newer streetscape with the kerb extensions on either side.

    The contemporary corners at Ash, the crosswalks either side of the
    open stretch and the small planting wedges have their own kerb line.
    Distances below follow the city exhibits from El Camino to Birch.
    """
    def points(profile):
        return [frontage(x,d) for x,d in profile]
    north = [
        (-769,-10.516),(-764,-10.254),(-725,-10.04),(-723.646,-9.84),
        (-714,-9.84),(-712,-10.06),(-704.6,-10.06),(-702.5,-9.54),(-694,-5.40),
        (-692.44,-5.18),(-691.6,-5.68),(-693.23,-10.01),(-658.41,-10.01),
        (-655.55,-7.13),(-654.018,-6.714),(-645.89,-6.714),(-644.08,-7.14),
        (-642.985,-8.44),(-642.801,-9.937),(-623.92,-9.937),(-623,-8.072),
        (-621.668,-7.56),(-603.62,-7.56),(-598.64,-5.23),(-574.892,-5.23),
        (-571.448,-5.62),(-568.62,-7.869),(-567.221,-10.107),(-532.792,-10.107),
        (-530.136,-5.12),(-529.367,-4.76),(-520.125,-4.76),(-518.713,-5.32),
        (-511.19,-5.32),(-510.07,-5.826),(-507.807,-6.927),(-484.93,-6.927),
        (-483.278,-7.49),(-481.372,-8.956),(-478.156,-10.231),(-465.35,-10.13)]
    south = [
        (-769,9.962),(-751,8.403),(-743.25,8.403),(-738.87,7.492),(-733.544,4.798),
        (-720.01,4.798),(-718.756,5.304),(-718.024,7.29),(-718.024,9.98),
        (-642.344,9.98),(-640.59,9.01),(-639.36,7.448),(-639.36,5.341),
        (-638.99,4.022),(-637.484,3.734),(-626.325,3.734),(-624.618,4.214),
        (-623.735,5.831),(-621.826,8.421),(-620.85,10.108),(-606.42,10.108),
        (-605.71,7.054),(-593.767,7.054),(-590.092,8.214),(-588.77,10.467),
        (-576.71,10.467),(-574.863,7.672),(-571.986,5.216),(-569.317,4.093),
        (-564.601,4.093),(-562.813,5.405),(-560.488,9.991),(-522.96,9.991),
        (-523.112,6.12),(-521.978,4.88),(-520.808,4.43),(-515.368,4.43),
        (-513.385,5.08),(-508.552,7.873),(-505.499,8.238),(-504.074,10.12),
        (-496.08,10.12),(-495.592,8.171),(-493.561,7.623),(-487.102,7.623),
        (-482.459,8.082),(-479.331,9.868),(-465.35,10.10)]
    return Polygon(points(north)+points(south[::-1]))


def cal_point(u,v):
    """Storefront coordinates along the avenue, measured east from Ash."""
    a = -.0885746164359
    return -582.92351731+cos(a)*u-sin(a)*v, 2510.2928951+sin(a)*u+cos(a)*v


def cal_polygon(points):
    return Polygon([cal_point(u,v) for u,v in points])


def commercial_frontages(road):
    """Resolve the two parallel survey lines into the narrower planted corners.

    At Park the road meets a pair of separated crossings. East of them
    the north row changes from diagonal to parallel bays. The city curb
    file still shows full-depth parking around the mid-block crossing.
    """
    north = [
        (119.96,-12.62),(120.12,-10.26),(120.81,-8.18),(121.61,-7.668),
        (122.54,-7.512),(123.61,-7.568),(124.74,-7.883),(125.601,-8.491),
        (127.045,-9.928),(167.74,-9.928),(171.221,-7.352),(174.91,-4.603),
        (175.99,-4.213),(188.742,-4.173),(189.71,-4.319),(190.553,-4.793),
        (191.063,-5.47),(191.26,-6.02),(191.26,-9.904),
        (228.214,-9.904),(231.535,-4.897),(232.197,-4.438),(233.12,-4.298),
        (257.548,-4.271),(258.402,-4.406),(259.212,-4.812),(259.777,-5.361),
        (260.099,-6.273),(260.099,-9.829),(267.704,-9.829),
        (268.074,-6.321),(268.537,-5.954),(292.28,-5.928),
        (294.27,-4.617),(295.193,-4.156),(303.747,-4.176),(305.115,-4.405),
        (306.472,-5.102),(307.444,-6.311),(308.097,-8.013),(308.221,-10.374)
    ]
    south = [
        (119.931,12.742),(120.259,11.315),(121.198,9.916),(122.341,8.684),
        (123.621,8.051),(124.871,7.831),(139.376,7.831),(144.942,5.061),
        (146.634,4.57),(147.742,4.619),(149.543,6.503),(151.997,10.332),
        (170.09,10.332),(168.487,6.188),(168.485,5.539),(168.949,4.921),
        (169.826,4.589),(185.411,4.589),(188.746,10.332),
        (223.96,10.332),(225.09,7.893),(225.991,7.383),(227.373,7.174),
        (232.132,7.564),(234.627,8.433),(236.524,9.941),(237.631,11.723),
        (238.018,13.378)
    ]
    end = [(249.972,13.17),(250.007,10.419),(250.529,9.036),(251.613,8.032),
           (252.717,7.444),(254.106,7.298),(260.756,7.386),(262.473,7.746),
           (267.525,10.411),(297.981,10.411),(299.374,9.712),(301.071,8.363),
           (302.096,8.28),(303.637,8.589),(319.515,15.785)]
    for sign, loop, limit in [(-1,north,12.682),(1,south,13.54),(1,end,16.02)]:
        a,b = loop[0][0],loop[-1][0]
        floor = [(b,0),(a,0)]
        bounds = cal_polygon([(a,sign*limit),(b,sign*limit)]+floor)
        road = road.difference(bounds).union(cal_polygon(loop+floor))
    # At the mouths of Ash and Birch, an older curb line cuts back
    # across the newer pedestrian corners. Follow the paving edge through
    # each return, leaving the narrow centre island south of Birch intact.
    for edge, far in [
        ([(-7.196,8.214),(-6.53,8.617),(-6.071,9.384),
          (-6.071,12.105),(-6.208,13.62)], -8.32),
        ([(8.093,7.672),(7.103,8.551),(6.675,9.324),
          (6.675,12.077),(6.043,14.05)], 8.82),
        ([(105.18,-10.231),(106.203,-10.443),(106.782,-10.727),
          (106.782,-13.477),(106.964,-14.09)], 104.96),
        ([(120.81,-8.18),(120.363,-9.576),(120.036,-10.601),
          (120.036,-13.467),(119.833,-14.072)], 121.366),
        ([(103.917,9.821),(105.622,9.842),(106.786,9.867),
          (106.786,12.34),(105.693,12.916),(103.04,13.202)], 101.29),
        ([(122.341,8.684),(120.914,9.249),(120.325,9.647),
          (120.325,12.355),(119.594,14.179)], 123.82)
    ]:
        centre = 0 if far<20 else 113.41
        a,b = edge[0][1],edge[-1][1]
        # The crosswalk falls between the painted stop line and the core
        # of the junction. Keep both ends open to the side streets.
        band = cal_polygon([(far,a),(centre,a),(centre,b),(far,b)])
        fill = cal_polygon(edge+[(centre,b),(centre,a)])
        road = road.difference(band).union(fill)
    # The north crossing of College is set back from the curve of
    # each corner. Its diagonal bars run beyond the former median tip.
    road = road.union(cal_polygon([
        (-164.41,-212.194),(-162.472,-212.194),(-162.493,-211.982),
        (-162.42,-211.739),(-162.274,-211.564),(-162.036,-211.457),
        (-161.8,-211.496),(-161.579,-211.622),(-161.429,-211.861),
        (-161.267,-212.194),(-159.937,-212.194),
        (-159.937,-208.282),(-164.41,-208.282)]))
    # Caltrans shortened the south median at Grant. The old rounded
    # nose landed inside the new crosswalk. Continue the flaring edges
    # to the north end visible in the county's 2026 survey.
    road = road.union(cal_polygon([
        (-201.43,209.85),(-198.16,209.85),(-198.16,213.67),
        (-198.678,213.67),(-198.716,213.342),(-198.865,213.031),
        (-199.127,212.799),(-199.465,212.693),(-199.8,212.754),
        (-200.056,212.952),(-200.171,213.191),(-200.246,213.67),
        (-201.43,213.67)]))
    # The narrow S-shaped separator leaves a right turn out of Grant,
    # with a gap between its point and the bars across the highway.
    road = road.difference(cal_polygon([
        (-200.258,186.991),(-200.162,186.801),(-199.967,186.734),
        (-199.775,186.857),(-199.724,187.031),(-199.696,190.732),
        (-199.537,191.965),(-199.218,193.039),(-198.661,194.145),
        (-197.893,195.173),(-196.151,196.965),(-195.564,197.722),
        (-195.154,198.624),(-194.968,199.648),(-194.904,208.051),
        (-194.983,208.277),(-195.175,208.358),(-195.389,208.266),
        (-195.467,208.036),(-195.529,204.302),(-195.659,202.708),
        (-196.003,201.296),(-196.594,200.081),(-197.489,198.858),
        (-199.136,197.152),(-199.695,196.362),(-200.087,195.396),
        (-200.224,194.501)]))
    # The older centre islands on Birch overlap both marked walks.
    # End each planted strip at the rounded nose on the approach
    # side of the white bars in the 2025 orthophoto.
    through = cal_polygon([
        (113.186,94.299),(114.011,94.299),(114.110,94.919),
        (114.309,95.253),(114.594,95.409),(114.929,95.425),
        (115.238,95.291),(115.471,94.935),(115.555,94.299),
        (116.213,94.299),(116.213,118.623),(115.540,118.623),
        (115.454,117.899),(115.231,117.509),(114.945,117.352),
        (114.603,117.327),(114.248,117.473),(114.021,117.834),
        (113.865,118.623),(113.186,118.623)])
    road = road.union(through)
    # Painted taper follows the rounded eastern end of this island.
    median = [(122.602,.118),(122.8,-.417),(123.273,-.653),
              (130.181,-1.758),(132.237,-1.789),(145.087,-.76),
              (145.611,-.586),(145.913,-.183),(145.776,.371),(145.338,.67),
              (133.34,1.714),(130.918,1.746),(123.44,.968),(122.839,.728)]
    islands = [
        [(303.421,5.772),(303.723,5.26),(304.102,5.083),(305.761,5.088),
         (305.78,6.126),(305.3,6.948),(303.558,6.281)],
        [(306.803,7.355),(307.209,6.574),(307.22,5.231),(309.243,5.780),
         (314.069,7.614),(315.771,8.634),(316.429,9.71),(316.299,10.347),
         (315.792,10.661),(314.5,10.497)]
    ]
    for outline in [median,*islands]:
        road = road.difference(cal_polygon(outline))
    # The former parking strip opposite the civic garage now narrows
    # into a raised corner before the zebra crossing. Keep an east-west
    # landing by the beacon and a second, south-facing landing on Grant.
    park_extension = [
        (252.561,182.672),(252.077,183.346),(251.797,184.535),
        (250.298,186.913),(250.116,187.497),(250.116,191.964),
        (250.261,193.018),(250.658,193.968),(251.226,194.834),
        (252.112,195.489),(253.268,195.972),(254.415,196.276),
        (256.517,196.502),(257.026,196.258),(257.285,182.672)]
    road = road.difference(cal_polygon(park_extension))
    # Run the change in tangent east of the shared 450 Cambridge
    # driveway. The survey joint itself falls in the western flare.
    road = road.difference(cal_polygon([(-77.62,-106.937),(-66.58,-107.089),
                                        (-66.58,-107.81),(-77.62,-107.81)]))
    # The north kerb on Grant turns by 6 cm across the exit. Carry
    # its measured chord across the opening for a single flush ramp.
    road = road.union(cal_polygon([(282.68,196.647),(294.354,196.846),
                                   (294.354,198),(282.68,198)]))
    return road


def carriageway(axes):
    boundaries = finish_edges(surveyed_edges())
    cells = list(polygonize(unary_union(boundaries+[domain.boundary])))
    # The railway separates the two connected road surfaces. Alternative
    # paths, sidewalks, and the station plaza are added independently.
    starts = [Point(0,1732),Point(-551,2508)]
    surfaces = [next(p for p in cells if p.contains(start)) for start in starts]
    # Keep the local street grid visible past the edge of the playable map.
    for name, half, strip, walk, kind, mark, g in axes:
        if name in ('Nevada Avenue','Anton Court') or (
                g.bounds[1]>2696 and (g.bounds[0]>-330 or name=='Grant Avenue' and g.bounds[0]>-610)):
            surfaces.append(g.buffer(half,quad_segs=5))
    asphalt = unary_union(surfaces)
    # The old double rows of meters no longer stand in the road. Retain
    # side streets, including their rounded corners at Birch and Ash.
    band = Polygon([frontage(x,d) for x,d in
                    [(-762.03,-11),(-476.362,-11),(-476.362,11.5),(-762.03,11.5)]])
    asphalt = asphalt.difference(band).union(district().intersection(band))
    for g in [Polygon([frontage(x,d) for x,d in
              [(-588.85,9.683),(-576.272,9.683),(-576.22,14.05),(-588.872,14.05)]]),
              Polygon([frontage(x,d) for x,d in
              [(-486,-3.5),(-425,-3.5),(-425,3.5),(-486,3.5)]]),
              Polygon([(-480.91,2441.82),(-469.422,2440.61),(-468.319,2453.721),(-479.875,2454.61)])]:
        asphalt = asphalt.union(g)
    # The road edge survey also traces the ramps below Alma at Oregon.
    # Rejoin the two lips of the bridge above them for the through lanes.
    deck = [(-165.0,2677.5),(-149.9,2677.5),(-147.81,2701.31),
            (-147.96,2712.08),(-162.65,2712.08),(-164.02,2697.35)]
    # Bryant continues across the far curb. The city edge survey ends
    # right across its mouth. Remove the false curb between both returns.
    throat = Polygon([(164.909,2696.18),(176.104,2696.18),(176.012,2722),
                      (164.82,2722)])
    asphalt = asphalt.union(throat)
    return sh.set_precision(evergreen.crossings(commercial_frontages(asphalt.union(Polygon(deck)))), .001).simplify(.033)

def old_sections(data, kind, seam, axis):
    patches = []
    for k,p,*holes in data['s']:
        if k!=kind or max(p[1::2])<seam.bounds[1] or max(p[::2])<seam.bounds[0]:
            continue
        g = Polygon(np.reshape(p,(-1,2)),[np.reshape(h,(-1,2)) for h in holes])
        patches.append(g.buffer(0).intersection(seam))
    intervals = sorted((line.bounds[axis],line.bounds[axis+2]) for line in
                       parts(unary_union(patches),'LineString') if line.length>.07)
    merged = []
    for a,b in intervals:
        if merged and a < merged[-1][1]+.01:
            merged[-1] = (merged[-1][0],max(merged[-1][1],b))
        else:
            merged.append((a,b))
    return merged


def southgate_transition(data,kind,ground):
    """Change from the Paly street section to the divided road and frontage.

    The deck north of this join has one 29.5 m wide strip of asphalt.
    Fan out to the surveyed sidewalks, first median and service island
    on the straight before the turn at Miramonte.
    """
    finish = join+34.
    section = LineString([(southgate_west,join-.005),(-582,join-.005)])
    start = old_sections(data,kind,section,0)
    end = LineString([(-672,finish),(-582,finish)])
    target = sorted((part.bounds[0],part.bounds[2])
                    for part in parts(ground.intersection(end),'LineString'))
    if kind==1:
        assert len(start)==1 and len(target)==3, (start,target)
        a,b = start[0]
        first,second = a+11.36,b-5.47
        start = [(a,first),(first,second),(second,b)]
    else:
        target = [target[0],target[-1]]
        assert len(start)==2
    pieces = []
    for (a,b),(u,v) in zip(start,target):
        pieces.append(Polygon([(a,join-1),(a,join),(u,finish),
                               (v,finish),(b,join),(b,join-1)]))
    return ground.difference(box(-672,join-1,-582,finish)).union(unary_union(pieces))


def splice(data, kind, ground):
    """Fit the existing through streets and walks without closing the curb."""
    # (longitudinal axis of seam, position, left end, right end)
    # From Cowper eastward preserve the Embarcadero intersection. A
    # short perpendicular join carries Coleridge across the step.
    ground = southgate_transition(data,kind,ground)
    for axis,base,left,right in ((0,join,-582,lowell_west),
                                 (0,lowell_top,lowell_west,lowell_east),
                                 (1,lowell_west,join,lowell_top)):
        def point(t, depth):
            return (t,base+depth) if axis==0 else (base-depth,t)
        def cross(depth):
            return LineString([point(left,depth), point(right,depth)])
        end = 9.32
        after = [(p.bounds[axis],p.bounds[axis+2])
                 for p in parts(ground.intersection(cross(end)),'LineString')
                 if p.length>.10]
        pieces = []
        for a,b in old_sections(data,kind,cross(-.005),axis):
            u,v = min(after, key=lambda q:abs(a+b-sum(q)))
            if abs(u+v-a-b) > 10:
                raise ValueError(f'Cannot join strip at {a:.3f}')
            # Extend outside the survey so clipping cuts an open end.
            pieces.append(Polygon([point(a,-1),point(a,0),point(u,end),
                                   point(v,end),point(b,0),point(b,-1)]))
        window = box(*point(left,-2),*point(right,end))
        ground = ground.difference(window).union(unary_union(pieces))
    return ground


def outside(p):
    """Quickly reject retained city surfaces above either end of the join."""
    return (max(p[1::2])<=join or max(p[::2])<=-810 or min(p[::2])>=lowell_east or
            (min(p[::2])>=lowell_west and max(p[1::2])<=lowell_top))


def enters_from_north(top,right):
    return top<join or (right>lowell_west and top<lowell_top)


def replace(data, key, table, shapes):
    """Preserve indices referenced by the independent civic and school surveys."""
    rows = data[key]
    extra, unused = [], []
    for number, row in enumerate(rows):
        p = row[1] if key=='s' else row
        if outside(p):
            continue
        if str(number) in data.get(table,{}):
            raise ValueError(f'Existing graded crossing at {key}[{number}]')
        clipped = []
        if key=='s':
            g = Polygon(np.reshape(p,(-1,2)),[np.reshape(h,(-1,2)) for h in row[2:]])
            for section in parts(g.buffer(0).difference(footprint)):
                add(clipped,section,row[0])
        else:
            g = LineString(np.reshape(p,(-1,2)))
            clipped.extend(flat(s) for s in parts(g.difference(footprint),'LineString') if s.length>.024)
        if clipped:
            rows[number] = clipped[0]
            extra.extend(clipped[1:])
        else:
            unused.append(number)
    if len(unused)>len(shapes):
        raise ValueError('Unexpected loss of street surfaces')
    for i,n in enumerate(unused):
        rows[n] = shapes[i]
    ids = unused+list(range(len(rows),len(rows)+len(shapes)-len(unused)))
    rows.extend(shapes[len(unused):])
    rows.extend(extra)
    return ids


def crossing_geometry():
    import subprocess
    import json
    program = """
      import {calUnderCuts} from './src/calUnderCuts.js'
      import {calParking} from './src/caltrainLot.js'
      process.stdout.write(JSON.stringify([calUnderCuts,calParking]))
    """
    holes,lot = json.loads(subprocess.check_output(['node','--input-type=module','-e',program]))
    return (unary_union([Polygon(np.reshape(h,(-1,2))) for h in holes]),
            Polygon(np.reshape(lot,(-1,2))))


def other_surfaces(axes, lot):
    from calsites import acacia
    housing = cal_polygon(acacia)
    lots, paths, lanes, parks, sport = [lot], [], [], [], []
    tracks = []
    for name,half,strip,sw,kind,mark,g in axes:
        if kind==4:
            lanes.append(g.buffer(half,cap_style=2))
    for q,t in map_layers()['ways']:
        line = LineString(q)
        if not line.intersects(footprint):
            continue
        x,z = line.centroid.coords[0]
        station = -268<x<-125 and 2420<z<2740
        way = t.get('highway')
        if t.get('railway')=='rail' and not t.get('tunnel'):
            tracks.append(line.buffer(3.25,cap_style=2))
        if way in ('footway','cycleway','path','pedestrian') and t.get('access')!='private':
            # In residential blocks, do not add the same walk twice.
            if (t.get('footway') not in ('crossing','sidewalk') and not station and
                    not t.get('tunnel') and not t.get('bridge') and t.get('layer','0')=='0'):
                if -765<x<-293 and 2285<z<2655:
                    # Rear walk from Ash to Birch clears both projecting
                    # wings on the south side of the Sherman block.
                    if line.centroid.distance(Point(-516,2653.7))<.62 and 109<line.length<111:
                        line = LineString([cal_point(u,151.685) for u in (3.52,106.81)])
                    paths.append(line.buffer(1.186,cap_style=2))
                elif t.get('leisure')=='park':
                    paths.append(line.buffer(.92,cap_style=2))
        if way=='service' and not station and t.get('service')!='driveway' and not t.get('tunnel'):
            if -780<x<-260 and z>2280:
                lanes.append(line.buffer(2.873 if t.get('service')=='alley' else 2.54,cap_style=2))
        if line.is_closed and len(q)>3:
            g = Polygon(q).buffer(0)
            if t.get('leisure')=='park':
                parks.append(g)
            if t.get('leisure') in ('pitch','playground'):
                sport.append(g)
            if (t.get('amenity')=='parking' and not station and not t.get('building')
                    and t.get('parking') not in ('underground','multi-storey','rooftop') and g.area>36):
                # Two polygons still show the old open lots at 231 Grant.
                if housing.intersects(g):
                    continue
                lots.append(g)
    return tuple(unary_union(group).intersection(footprint) for group in
                 (lots,paths,lanes,parks,sport,tracks))


def sidewalks(data, asphalt, lot):
    # Distinct survey cross-sections at the station, parking blocks and
    # tree-lined streets east of Alma. Do not run a sidewalk up the tracks.
    base = asphalt.buffer(2.703,quad_segs=4).difference(asphalt.buffer(1.254,quad_segs=4))
    urban = box(-946,2280,-252,2746).union(box(-851,2225,-807,2282))
    alma_side = box(-187,join-1,-161,2663)
    # Continue the pavement under the backing edge of the loop curb.
    # A residential planting strip here left an exposed ribbon of turf
    # between the kerb and the independently triangulated plaza.
    plaza_edge = box(-265,2475,-206,2501)
    area = urban.union(alma_side).union(plaza_edge)
    walk = base.difference(area)
    walk = walk.union(asphalt.buffer(2.368,quad_segs=4).intersection(area))
    frontage_zone = Polygon([frontage(x,d) for x,d in
                             [(-765,-14.394),(-263,-14.394),(-263,14.39),(-765,14.39)]])
    walk = walk.union(frontage_zone)
    birch_edge = cal_polygon([(103.17-(v-247)*.022+e,v) for v,e in
                              [(246,0),(246,2.78),(284,2.78),(284,0)]])
    walk = walk.union(birch_edge)
    # California west of the top of Yale retains its residential
    # cross-section. The thin dark strip between street and concrete
    # holds the lindens. Leave a full landing at the 610 drive.
    def california_walk(left, right, near, far):
        return cal_polygon([(u, -6.749+(u+327.599)*.007244-depth)
                            for u,depth in ((left,near),(right,near),
                                            (right,far),(left,far))])
    walk = walk.union(california_walk(-369.738,-326.51,1.48,2.971))
    walk = walk.union(california_walk(-347.734,-343.747,0,1.65))
    for x,X in [(-369.738,-347.734),(-343.747,-327.071)]:
        walk = walk.difference(california_walk(x,X,-.22,1.52))
    # At Oxford the showrooms and the shops either side of the 2051
    # garage meet a single paved sidewalk. Retain the back edge of the
    # existing walk and continue its concrete right up to the curb.
    oxford_west = cal_polygon([(-208.073,-318.08),(-153.944,-318.08),
                               (-140.447,-368.713),(-136.793,-367.782),
                               (-150.710,-313.007),(-208.073,-313.007)])
    oxford_east = cal_polygon([(-107.216,-370.445),(-103.109,-369.355),
                               (-110.107,-343.876),(-113.806,-344.858)])
    walk = walk.union(asphalt.buffer(1.61,quad_segs=4).intersection(
        oxford_east.union(oxford_west)))
    # Retain the original through sidewalk behind the newer bulb-out.
    # The raised corner should broaden into it, not move it into Park.
    walk = walk.union(cal_polygon([(249.871,182.506),(254.514,182.506),
                                   (254.514,195.84),(249.871,195.84)]))
    walk = walk.difference(asphalt).difference(lot)
    return splice(data,2,walk.union(evergreen.pads()))


def curbs(asphalt, cuts, region=footprint):
    import shapely.geometry.polygon as polygon
    rows = []
    edges = []
    for g in parts(asphalt):
        p = polygon.orient(g,-1)
        for ring in [p.exterior,*p.interiors]:
            section = LineString(ring.coords).intersection(region).difference(cuts)
            for line in parts(section,'LineString'):
                if line.length<=.096:
                    continue
                edges.append(line)
                length, q = 0, []
                for vertex in line.coords:
                    if q:
                        length += dist(q[-1],vertex)
                    q.append(vertex)
                    if length > 47.8:
                        rows.append(flat(LineString(q)))
                        q, length = [vertex], 0
                if length>.064:
                    rows.append(flat(LineString(q)))
    return rows, unary_union(edges)


def ground(data, axes):
    cuts, station = crossing_geometry()
    lots, paths, lanes, parkland, fields, tracks = other_surfaces(axes,station)
    from peers import paving
    peers, paths_in_park, courts_in_park, play, runs = paving(map_layers()['ways'])
    paths = paths.union(paths_in_park)
    fields = fields.difference(peers).union(courts_in_park)
    asphalt = splice(data,1,carriageway(axes))
    # The end of Grant meets the arched garage ramp directly. Clear
    # the closing curb as well as the overlying sidewalk and roadway.
    portal = cal_polygon([(295.343,199.61),(314.41,199.61),
                          (314.41,207.79),(295.343,207.79)])
    cuts = cuts.union(portal)
    # The last stalls on either side of the Yale circle end in
    # rounded lawns. Both walks still run straight behind them.
    college_lawn = cal_polygon([
        (-308.33,-208.12),(-308.29,-207.23),(-308.143,-206.61),
        (-307.892,-206.04),(-307.493,-205.556),(-307.025,-205.143),
        (-306.506,-204.825),(-305.946,-204.638),(-305.33,-204.564),
        (-304.695,-204.611),(-304.122,-204.769),(-303.561,-205.061),
        (-303.055,-205.487),(-302.662,-205.982),(-302.374,-206.547),
        (-302.212,-207.151),(-302.156,-208.043)])
    west_lawn = cal_polygon([
        (-331.98,-193.55),(-331.955,-194.156),(-331.796,-194.732),
        (-331.476,-195.281),(-331.052,-195.696),(-330.588,-195.981),
        (-330.037,-196.137),(-329.461,-196.196),(-328.866,-196.132),
        (-328.294,-195.959),(-327.793,-195.633),(-327.395,-195.209),
        (-327.107,-194.637),(-326.954,-194.102),(-326.916,-193.52)])
    # The smooth RoadEdge turning circle is an envelope. Intensity
    # returns along the ends of the Wellesley stalls stop in one
    # straight row at the ramp below the brick library court.
    library_head = cal_polygon([(-515.6,-94),(-498,-94),
                                (-498,-90.146),(-515.6,-90.146)])
    asphalt = asphalt.difference(library_head)
    carriage = asphalt.difference(college_lawn).difference(west_lawn)
    kerbs, edge = curbs(carriage,cuts)
    # Below-grade garages along Grant, Birch and both sides of
    # El Camino. Each building's site supplies the sloping pavement,
    # cheek walls and gate.
    courts = [(288.48,83.75,294.59,100.50), # Sherman, east of Park
              (92.237,211.124,98.891,230.082),
              (-14.935,230.819,-7.889,236.213),
              (-82.272,210.212,-76.826,216.149),
              (-146.108,152.858,-139.636,165.274),
              (-283.944,166.991,-267.641,174.453)]  # 2600, under the deck
    # Both ramps at 410 Sheridan turn under the podium. Remove the
    # wings of the garage entrances as well as the slopes, so the
    # original parking lot is never drawn level across an opening.
    west = cal_polygon([(-111.354,298.173),(-105.472,298.173),(-105.472,289.147),
                        (-104.911,289.147),(-104.911,258.351),(-117.693,258.351),
                        (-117.693,289.147),(-111.354,289.147)])
    east = cal_polygon([(-35.916,298.198),(-28.438,298.198),(-28.438,288.825),
                        (-23.353,288.825),(-23.353,266.255),(-36.443,266.255),
                        (-36.443,288.825),(-35.916,288.825)])
    # The shared entry under College Terrace Centre runs on the El
    # Camino frontage axis. Its own slab supplies the level landing,
    # the slope and the recessed gate under the apartment courtyard.
    terrace = cal_polygon([(-172.171,-253.621),(-170.381,-260.445),
                           (-202.703,-268.924),(-204.492,-262.101)])
    # The sunken drive west of Staunton has its own floor and walls.
    staunton = cal_polygon([(-253.789,-262.418),(-238.292,-262.418),
                            (-238.292,-257.154),(-253.789,-257.154)])
    cuts = unary_union([cuts,west,east,terrace,staunton]+[cal_polygon([(u,v),(U,v),(U,V),(u,V)])
                               for u,v,U,V in courts])
    frame = footprint.difference(cuts)
    road = carriage.intersection(frame)
    walk = sidewalks(data,asphalt,station).union(paths).intersection(frame).difference(road)
    parking = lots.intersection(frame).difference(road).difference(walk)
    alleys = lanes.intersection(frame).difference(unary_union([road,walk,parking]))
    pavement = unary_union([road,walk,parking,alleys,tracks])
    pitches = fields.intersection(frame).difference(pavement)
    play = play.intersection(frame).difference(pavement)
    runs = runs.intersection(frame).difference(pavement)
    earth = frame.difference(road).difference(runs)
    patches = []
    for g,kind in [(earth,0),(road,1),(walk,2),(alleys,5),(parking,6),(pitches.difference(courts_in_park),7),
                   (courts_in_park,15),(play,19),(runs,20)]:
        # The tile edge cannot fall within the flared mouth of a drive.
        # Preserve the wide entries at Tennyson and 1955 Bryant, then
        # join the 11 cm sliver of planting strip at Santa Rita.
        patch(patches,sh.set_precision(g,.001),kind,
              seams={(128,0):[(-1000,165,{2112:2113.4,2240:2240.66,2560:2553.80,2624:2626.10}),
                              (175,180,{1856:1861.671,2048:2051.32,2304:2305.31,2560:2564.408,2624:2620.884})],
                     (128,2):[(175,181,{1856:1861.671})],
                     (192,0):[(-5000,5000,{2432:2426.35})]})
    print('Ground',len(patches),'polygons',len(kerbs),'curb sections',
          int(edge.length),'m of curb',int(road.area),'m² roadway')
    return dict(pavement=pavement,streets=road,grass=earth,curb=edge,bed=cuts,
                park=parkland,pitch=pitches.union(play),tracks=tracks,walk=walk,trail=paths,
                patches=patches,kerbs=kerbs)


def append_roads(data, axes):
    """Keep entering road segments whole, with no duplicate labels at the seam."""
    kept, arms = [], defaultdict(list)
    for row in data['r']:
        name,h,strip,sw,kind,mark,p = row
        if outside(p):
            kept.append(row)
            continue
        if name==camino:
            # Preserve the incoming centre line. The new map shows the
            # individual carriageways, including the parallel local road.
            x,z = p[-4:-2]
            u,v = p[-2:]
            if not z<join<v:
                raise ValueError('Expected the original continuous El Camino axis')
            kept.append([*row[:-1],p[:-2]+[round(x+(u-x)*(join-z)/(v-z),3),join]])
        elif name==alma:
            # A single original row spans the rail corridor from the creek.
            # Retain all its northern vertices, including the grade crossing.
            line = LineString(np.reshape(p,(-1,2)))
            top = box(-4000,-2000,4000,join)
            kept.append([*row[:-1],flat(line.intersection(top))])
        elif enters_from_north(min(p[1::2]),max(p[::2])):
            kept.append(row)
    data['r'] = kept
    data['i'] = [v for v in data['i'] if not footprint.contains(Point(v[:2]))]
    for name,h,strip,sw,kind,mark,line in axes:
        if not line.intersects(footprint):
            continue
        if name==camino or not enters_from_north(line.bounds[1],line.bounds[2]):
            for part in parts(line.intersection(footprint),'LineString'):
                if part.length>.063:
                    data['r'].append([name,h,strip,sw,kind,mark,flat(part)])
        elif name==alma:
            _,z = line.coords[-1]
            data['r'].append([name,h,strip,sw,kind,mark,[-173,join,*flat(line)[-2:]]])
        if kind==4:
            continue
        q = list(line.coords)
        for (x,z),(u,v) in ((q[0],q[1]),(q[-1],q[-2])):
            if not footprint.contains(Point(x,z)):
                continue
            key = next((p for p in arms if hypot(x-p[0],z-p[1])<1.32),(round(x,3),round(z,3)))
            a = round(atan2(v-z,u-x),4)
            if any(abs(sin(a-r[1]))<.052 and cos(a-r[1])>.94 for r in arms[key]):
                continue
            arms[key].append([name,a,h,kind])
    return arms

def sherman_crossing(group):
    names = {arm[0] for arm in group}
    return names in ({'Sherman Avenue',birch}, {'Sherman Avenue','Ash Street'})


def junctions(data, arms):
    import markings
    from scipy.spatial import cKDTree

    controls = defaultdict(list)
    for x,z,tags in map_layers()['nodes']:
        k = tags.get('highway')
        if k in ('traffic_signals','stop'):
            controls[k].append((x,z))
    paint = np.load(folder/'paint.npy',mmap_mode='r')
    bright = cKDTree(paint[:,:2])
    result = []
    seen_birch = False
    for (x,z), group in arms.items():
        names = {row[0] for row in group}
        if len(names)<2 or z>2658 or z<join or x>lowell_east-31 or x<-874:
            continue
        if cal in names or camino in names:
            # The cycle crossings and split medians have their own marks.
            continue
        if 'Oregon Expressway' in names or any('Lane' in n for n in names):
            continue
        if name_is_driveway(names):
            continue
        # Sherman has one four-way stop at each of Ash and Birch.
        # The survey splits Birch at the planted divider, so the two
        # intersections would otherwise paint stops inside the junction.
        # Both use surveyed return ramps and individual crossing bands.
        if sherman_crossing(group):
            if birch in names:
                if seen_birch:
                    continue
                seen_birch = True
                x,z = cal_point(114.714,107.236)
                group = [['Sherman Avenue',-.0859,4.001,1],[birch,1.4872,7.784,1],
                         ['Sherman Avenue',3.0536,6.264,1],[birch,-1.6598,8.485,1]]
            result.append([round(x,3),round(z,3),group,0,list(range(len(group)))])
            continue
        signals = int(any(hypot(u-x,v-z)<13.55 for u,v in controls['traffic_signals']))
        stops = []
        pts = paint[bright.query_ball_point((x,z),32)]
        pts[:,:2] -= (x,z)
        for index, arm in enumerate(group):
            name,angle,half,kind = arm
            u,v = cos(angle), sin(angle)
            if any(1.8 < u*(X-x)+v*(Z-z) < 18.3 and abs(v*(X-x)-u*(Z-z))<3.24
                   for X,Z in controls['stop']):
                stops.append(index)
            other = next(a[2] for a in group if a[0]!=name)
            xx,zz,val = markings.strip(pts,angle,other,half)
            rec = markings.arm(x,z,half,angle,xx,zz,val,other)
            if rec:
                arm.append(rec)
        if names == {'North California Avenue','Bryant Street'}:
            stops = list(range(len(group)))
        result.append([x,z,group,signals,stops])
    data['i'].extend(result)
    print('Junctions',len(result),'signals',sum(t[3] for t in result),
          'stops',sum(len(t[4]) for t in result),
          'measured crossing marks',sum(len(a)>4 for t in result for a in t[2]))
    return result


def name_is_driveway(names):
    return any(t in names for t in ('Waverley Oaks (Private)','(none)',''))


def avenue_landings(ramps, diagonal, cuts, openings, ring):
    """The raised extensions at Park need ramps independent of road width.

    As for the other intersections, a straight curb takes a section of
    the recorded width. At a return use the two measured depths of the
    1.574 m wings so a single diagonal ramp can serve both crossings.
    """
    from math import pi
    # The aisle west of the service exit, Park at the Central arcade,
    # then Park again at the turn toward the station.
    straight = [
        # Head of the accessible aisle in the south Wellesley court.
        (-506.282,-90.146,pi,1.288),
        # The marked crossing north of College has distinct ramps
        # on the two straight tangents. Keep the side-street returns.
        (-179.368,-215.09,pi/2+.266248,1.296),
        (-149.293,-203.824,-pi/2+.261193,1.143),
        # Separate El Camino landings across from Mayfield. The east
        # throat starts just beyond the flare for the turn at Grant.
        (-213.752,210.709,pi/2+.002575,1.388),
        (-181.885,210.968,-pi/2+.000746,1.012),
        # Peral Lane at Cambridge, and the zebra on the north side
        # of Grant across Park Boulevard.
        (-55.428,-107.087,pi+.00067,1.258),
        (-55.978,-94.594,.0042,.954),
        (237.955,190.052,pi/2-.002,1.294),
        (250.116,190.048,-pi/2,1.433),
        # The narrow mid-block crossing at 240 Cambridge runs
        # between the gate and the approach to the market car park.
        (274.822,-107.016,pi+.00423,1.197),
        (274.827,-94.589,.00045,1.196),
        # The last set of white bars runs alongside Staunton Court
        # all the way to the far walk on College.
        (-223.288,-193.225,.0037,1.163),
        (-54.075,-9.937,pi,1.321),(-54.075,3.734,0,1.022),
        (-6.071,10.72,pi/2,1.273),(6.675,10.72,-pi/2,1.273),
        (106.782,-12.07,pi/2,1.312),(120.036,-12.07,-pi/2,1.312),
        (106.786,11.02,pi/2,1.126),(120.325,11.02,-pi/2,1.21),
        (178.34,-4.205,pi+.0031,1.642),(178.34,4.589,0,1.661),
        (236.754,-4.294,pi+.0011,1.613),(250.482,-4.279,pi+.0011,1.598),
        (306.55,9.908,.421,1.766),(324.08,-10.85,-1.487,1.363),
        # Short paired approaches keep the openings on the straight
        # kerbs around the tight turns by the park and Mayfield Manor.
        (-9.65,195.982,pi+.002,1.079),(-9.65,207.107,.0018,1.079),
        (8.13,195.371,pi+.0015,1.024),(8.13,207.915,.0015,1.024),
        (-4.811,192.512,pi/2+.0042,1.009),(3.414,192.512,-pi/2+.0028,1.011),
        (-4.862,211.047,pi/2+.0013,1.01),(3.06,211.047,-pi/2+.0013,1.01)
    ]
    fans = [
        # Yale at College, clockwise from the northwest. Cambridge
        # ends at Yale so only its east side has curb returns.
        (-324.242,-208.920,2.361,.323,.323,'yellow'),
        (-310.818,-209.001,-2.346,.386,.387,'yellow'),
        (-311.370,-192.626,-.779,.386,.385,'yellow'),
        (-324.841,-192.874,.701,.380,.382,'yellow'),
        (-311.696,-107.058,-2.441,.444,.442,'yellow'),
        (-311.979,-93.219,-.779,.467,.467,'yellow'),
        # California ends the southbound stretch of Yale. The
        # driveway opposite stays on its own flush crossing.
        (-324.478,-8.979,1.910,.378,.379,'yellow'),
        (-312.172,-8.085,-2.264,.410,.410,'yellow'),
        # Williams ends at California. Both curved returns face the
        # same crossing, without a third landing on the opposite side.
        (-418.968,-8.291,2.358,.414,.415),
        (-405.807,-8.228,-2.424,.409,.410),
        # El Camino at California, clockwise from the NW corner.
        (-214.451,-8.781,2.206,0.224,0.213),
        (-180.970,-12.030,4.192,0.410,0.413),
        (-180.926,11.458,-1.115,0.295,0.289),
        (-214.428,8.729,0.944,0.214,0.223),
        # El Camino at Cambridge, clockwise from the NW corner.
        (-208.577,-106.658,2.406,0.382,0.377),
        (-173.863,-108.508,4.146,0.463,0.467),
        (-177.274,-93.722,-0.794,0.459,0.459),
        (-213.199,-92.075,0.706,0.211,0.212),
        # Oxford has two separate approaches beside a continuous
        # median. Both sides have ramps across the side street only.
        (-152.005,-317.467,2.350,.201,.141),
        (-158.426,-301.915,.846,.197,.242),
        (-119.225,-308.641,-2.690,.554,.567),
        (-123.418,-297.163,-.401,.572,.493),
        # El Camino at College, clockwise from the NW corner.
        (-181.631,-209.111,2.317,0.249,0.252),
        (-149.099,-199.691,4.050,0.419,0.419),
        (-154.333,-183.703,-0.805,0.508,0.511),
        (-187.058,-190.950,1.285,0.484,0.480),
        # Return ramps across Grant and Sheridan. The separate pair
        # across El Camino at Grant is in the straight list above.
        (-180.421,195.491,-2.656,.518,.482),
        (-180.814,207.495,-.730,.391,.558),
        (-179.643,300.929,-2.840,.323,.406),
        (-177.407,312.753,-.785,.434,.460),
        # Staunton Court, west and east at Oxford then College.
        (-236.557,-303.087,.9,.398,.358),
        (-224.407,-302.937,-.937,.328,.401),
        (-236.791,-209.052,2.179,.346,.376),
        (-224.945,-208.461,-2.21,.415,.465),
        # Two fan landings at the Park Boulevard end of Cambridge.
        (316.232,-108.075,2.3248,.349,.349),
        (314.578,-93.428,.8295,.375,.375),
        # Grant beside 2555 Park.
        (252.433,195.623,-2.710,.149,.304),
        (252.479,208.639,-.764,.484,.697),
        # Sherman at Ash and Birch, clockwise from their NW corners.
        (-7.788,100.810,2.280,.251,.607),
        (6.880,99.559,-2.345,.292,.383),
        (4.576,115.006,-.780,.514,.078),
        (-5.266,114.060,.812,.404,.499),
        (104.216,99.166,2.350,.075,.068),
        (124.054,100.417,-2.341,-.052,.425),
        (124.265,113.277,-.840,.205,.227),
        (105.767,115.186,.800,-.070,.366),
        # Birch at Grant. The two narrow planted medians stay beyond
        # the crossing bands, including the southbound nose.
        (104.905,194.125,2.295,.222,.221),
        (124.113,194.247,-2.303,.213,.215),
        (124.442,209.272,-.778,.199,.198),
        (104.446,209.256,.752,.181,.181),
        (236.307,9.768,.765,.148,.305),
        (251.34,8.285,-.749,.231,.32),
        (306.01,-4.865,2.552,.272,.376),
        (308.502,-11.44,1.65,-.082,.189),
    ]
    def cut(x,z,a,w,depth,reach):
        u,v = cos(a),sin(a)
        shape = ring(x,z,u,v,w,w,-.234,depth)
        if any(shape.intersects(r) for r in cuts):
            raise ValueError(f'Cal Ave ramp already covered at {x}, {z}')
        cuts.append(shape)
        openings.append(ring(x,z,u,v,w-.002,w-.002,-.192,reach))

    evergreen.landings(cut, ramps)
    for i,j,a,w in straight:
        x,z = cal_point(i,j)
        angle = a-.0885746164359
        cut(x,z,angle,w,1.496,.206)
        ramps.append([x,z,angle,w,''])
    for i,j,a,left,right,*finish in fans:
        x,z = cal_point(i,j)
        angle = a-.0885746164359
        cut(x,z,angle,1.574,1.826,.69)
        diagonal.append([x,z,angle,1.826,left,right,*finish])

    # West end of Oregon Avenue. Alma has a curved return opposite a
    # straight island kerb, in the town frame rather than the Cal grid.
    x,z,angle = -152.737,2597.412,-2.329
    cut(x,z,angle,1.574,1.826,.69)
    diagonal.append([x,z,angle,1.826,.130,.130])
    x,z,angle = -152.390,2608.722,-.060355
    cut(x,z,angle,1.129,1.496,.206)
    ramps.append([x,z,angle,1.129,''])

    # Oregon Avenue is on the town grid, across the bicycle boulevard
    # just north of the expressway. Only the near crosswalk is playable.
    for x,z,angle,left,right in [
            (163.982,2659.809,2.327,.404,.397),
            (177.003,2659.772,-2.324,.361,.365)]:
        cut(x,z,angle,1.574,1.826,.69)
        diagonal.append([x,z,angle,1.826,left,right])


def parking_entries(kerbs):
    """Find the tangent to the curb under each flared commercial drive.

    Three of these driveways straddle adjacent tiles of pavement. Make one
    cut across every affected tile, keeping the footpath graph continuous.
    The sign selects the direction of ascent along the curb normal.
    """
    entries = [
        # Centre in avenue coordinates, left normal into the lot, half
        # width including both flares, flare length and attached parcel.
        # A pair of narrow entrances, separated by a planted island
        # on California between the Williams and Yale corners.
        (-375.013,-7.092,0,-1,1.8275,.449,44348),
        (-371.103,-7.064,0,-1,1.8275,.449,44353),
        # North side of California beyond Williams. Two narrow
        # cuts connect the distinct parking courts near Wellesley.
        (-477.15,-7.493,0,-1,2.568,.533,44363),
        (-452.08,-7.424,0,-1,2.488,.491,44398),
        # Single drive alongside the nested white gables north of the park.
        (-500.512,-129.317,1,0,2.641,.433,44396),
        # The small garage drives on both sides of Williams Street.
        (-406.814,-30.73,1,0,4.983,.493,44347),
        (-406.745,-50.51,1,0,4.314,.626,44350),
        (-406.655,-72.408,1,0,2.292,.532,44362),
        # The gravel continuation of Cambridge ends at this cut.
        (-406.505,-100.60,1,0,2.737,.532,44409),
        (-417.987,-21.36,-1,0,2.955,.558,44346),
        (-417.951,-38.55,-1,0,2.955,.558,44346),
        (-417.91,-46.992,-1,0,1.8385,.428,44400),
        (-417.393,-99.391,-1,0,2.402,.481,44419),
        # Homes along the west walk of Yale and the garage facing
        # California. Keep the shared drive for both rear cottages.
        (-324.214,-42.41,-1,0,2.155,.46,44356),
        (-324.163,-59.25,-1,0,2.005,.42,66444),
        (-324.114,-74.98,-1,0,1.701,.361,44358),
        (-345.740,-6.881,0,-1,1.99,.46,44355),
        # The playing fields have a two-way entrance off El Camino.
        # The concrete walk continues across the back of the apron.
        (-213.785,223.572,-1,0,3.987,.603,65328),
        # The single outward turn from the far end onto Page Mill.
        (-346.441,388.642,0,-1,4.091,.523,65328),
        # South pavement of Cambridge, from the narrow house drive
        # past both sides of the clinic and into the restaurant lot.
        (-289.914,-93.929,0,1,2.230,.416,44345),
        (-281.532,-93.871,0,1,3.4685,.506,44344),
        (-264.218,-93.750,0,1,3.083,.497,44344),
        (-245.205,-93.633,0,1,4.703,.511,44645),
        (-313.074,-38.263,1,0,2.8115,.51,44343), # 550 California, Yale entrance
        (-264.238,-6.167,0,-1,4.431,.51,44343),
        (-248.104,5.946,0,1,3.615,.51,67574), # bank drive
        (-296.96,5.671,0,1,3.718,.508,67575), # Yale access at Cal Ave
        # 2600 El Camino, the two approaches to the parking deck.
        (-213.571,140.54,-1,0,3.67,.50,65650),
        (-213.731,202.61,-1,0,3.472,.49,65650),
        # Northern Sherman public parking aisles and the service alley.
        (-170.70,101.469,0,-1,4.386,.521,44717),
        (-145.49,101.514,0,-1,3.128,.508,44717),
        (-133.72,101.535,0,-1,3.018,.508,44717),
        (-116.96,101.566,0,-1,3.428,.508,44717),
        (-99.71,101.597,0,-1,2.938,.508,44717),
        (-84.15,101.625,0,-1,2.858,.508,67554),
        (-68.59,101.653,0,-1,2.653,.508,67556),
        (-108.483,301.208,0,-1,3.363,.508,43212), # 410 Sheridan
        (-32.197,301.339,0,-1,3.748,.508,43212),
        (-145.04,311.965,0,1,3.553,.478,66078), # Ivy Park drop-off
        (-128.08,312.016,0,1,2.788,.479,66078),
        (-224.95,-248.54,1,0,3.57,.64,65624), # rear of College Terrace Centre
        (-100.939,-297.29,0,1,3.481,.512,44450), # Oxford, behind Odori
        (-75.146,-308.711,0,-1,1.984,.381,44523),
        (-85.97,-308.645,0,-1,2.637,.458,44454), # 2091 El Camino courtyard
        (-109.359,-353.456,1,0,2.791,.356,62606), # 2051 El Camino, through the portal
        (-211.38,-315.325,0,-1,3.194,.524,44468),
        (-241.06,-315.496,0,-1,1.895,.43,44435),
        (-261.141,-315.612,0,-1,3.637,.386,44434),
        (-135.836,-254.205,.96925,.24607,2.915,.54,44431), # Ananda
        (-168.155,-256.208,-.96726,-.25377,4.371,.725,65624),
        (-102.159,-184.738,0,1,2.56,.482,44603), # Wesley UMC on College
        (-90.19,-184.716,0,1,2.56,.482,44603),
        (-188.827,-179.442,-1,0,4.555,.551,44604), # Shell at College
        (-198.123,-193.153,0,1,4.361,.52,44605),
        (-229.04,-193.246,0,1,3.355,.495,44528), # 555 College, both ends
        (-267.41,-193.385,0,1,3.355,.495,44528),
        # West of Staunton Court. The two garage openings are staggered
        # across College. The drive east of 599 opens into a surface lot.
        (-294.162,-304.682,0,1,3.5545,.399,44429),
        (-274.009,-304.580,0,1,1.7025,.406,44462),
        (-267.342,-304.546,0,1,1.8535,.414,65722),
        (-254.584,-304.481,0,1,3.5765,.591,65722), # double garage facing Oxford
        (-235.863,-275.386,-1,0,2.149,.503,44428),
        (-235.927,-259.786,-1,0,3.2975,.633,44458), # sunken drive
        (-236.055,-228.42,-1,0,2.1925,.431,44495), # rear of 560 College
        (-311.599,-276.99,1,0,1.553,.338,44463), # former gate drive
        (-311.626,-261.353,1,0,1.8585,.35,44464),
        (-311.756,-230.385,1,0,5.34,.78,44447), # shared width on Yale
        (-312.367,-150.44,1,0,2.785,.44,44453), # second College entrance
        (-312.638,-124.16,1,0,3.73,.56,44452), # shared Yale parking court
        (-287.07,-106.201,0,-1,4.726,.526,44648), # paired Cambridge drive
        (-268.581,-106.089,0,-1,2.5825,.504,44647),
        (-322.861,-243.119,-1,0,3.132,.683,44521), # north garage on Yale
        (-343.689,-207.795,0,-1,3.606,.644,44520), # second garage on College
        (-323.485,-158.597,-1,0,2.493,.476,44385), # paired doors under the oak
        (-323.547,-150.984,-1,0,2.667,.518,44405), # gravel between the two yards
        (-323.801,-133.467,-1,0,1.774,.391,44404), # paving beside exterior stair
        (-324.016,-107.175,-1,0,1.913,.34,44402), # shaded drive before Cambridge
        (-324.03,-102.561,-1,0,2.332,.491,44359), # gravel between the fences
        (-281.992,-207.51,0,-1,2.693,.503,44527),
        (-277.583,-193.433,0,1,3.43,.61,44453),
        (-299.567,-193.58,0,1,2.983,.528,44453),
        (-246.793,-105.969,0,-1,3.438,.516,44600), # 2280 El Camino at Cambridge
        (-205.918,-114.58,-1,0,4.351,.516,44600),
        (-201.32,-132.03,-1,0,3.427,.516,44600),
        (-131.47,-184.52,0,1,3.37,.57,66556), # College entrance at 2209
        (-131.97,112.95,0,1,3.905,.512,59748), # 451 Sherman
        (-148.385,195.65,0,-1,3.68,.51,65646), # 2515 El Camino
        (-151.07,206.85,0,1,3.98,.514,43214), # opposite side of Grant
        (-163.55,206.84,0,1,4.91,.512,43214),
        (-154.75,301.11,0,-1,2.581,.524,43214), # adjoining Sheridan
        (-115.83,195.726,0,-1,3.485,.51,44760), # west end of Grant
        (-107.34,195.745,0,-1,2.81,.51,43220),
        (-98.116,195.77,0,-1,3.485,.51,43220),
        (-66.59,195.84,0,-1,3.233,.51,43206),
        (78.265,208.01,0,1,2.35,.479,43235), # between Grant courts
        (95.564,208.068,0,1,3.9325,.479,65720), # Birch apartments
        (-79.549,207.003,0,1,3.297,.49,43210), # south side of Grant
        (-4.892,233.516,-1,0,3.295,.49,43211), # west side of Ash
        (-4.741,175.52,-1,0,2.444,.509,43221), # Ash at Grant
        (72.30,113.38,0,1,3.15,.546,43236),    # 385 Sherman
        (91.92,113.42,0,1,4.008,.563,43234),   # Sherman at Birch
        (75.36,195.47,0,-1,3.04,.507,43240),    # Grant, north side
        (87.79,100.89, 0,-1,5.304,.723,66560),  # 350 Sherman
        (168.26,111.43,0,1,3.137,.572,43244),  # Sherman, west
        (196.49,111.52,0,1,3.76,.58,43244),     # Sherman, east
        (141.13,196.29,0,-1,3.762,.572,43244),  # Grant, west
        (197.41,196.46,0,-1,4.56,.57,43244),    # Grant, east
        (237.86,143.69,-1,0,4.263,.553,43244),  # Park Boulevard
        # Shared access flares outside both the sunken Sherman ramp
        # and the loading door immediately west of it.
        (289.57,102.898,0,-1,5.536,.516,65546),
        (303.925,102.528,0,-1,6.204,.529,65546),
        (289.65,111.683,0,1,5.05,.553,65554),
        (289.02,196.755,0,-1,3.063,.503,43239),
        (252.11,130.065,1,0,3.345,.56,65543),
        (251.205,248.05,1,0,2.63,.516,65567),
        (199.85,103.41,0,-1,2.675,.55,2200250),
        (213.91,103.43,0,-1,3.425,.57,2200251),
        (107.29,-67.02,-1,0,3.389,.548,59423),  # Birch
        # Cambridge north, from the gap by 450 to the municipal deck.
        (-70.456,-107.05,0,-1,2.342,.492,44747),
        (-41.785,-107.075,0,-1,2.116,.49,44737),
        (-8.512,-107.055,0,-1,1.774,.523,62567),
        (2.742,-107.047,0,-1,3.292,.584,59743),
        (58.82,-107.012,0,-1,2.568,.492,44688),
        (76.225,-106.999,0,-1,3.472,.558,44688),
        (148.986,-106.981,0,-1,3.18,.534,44719),
        (173.24,-106.919,0,-1,3.099,.522,59744),
        (191.48,-106.925,0,-1,3.192,.558,67747),
        (206.80,-106.934,0,-1,3.086,.558,67747),
        # Lot 1. Its longer opening leads onto Park Boulevard.
        (284.564,-106.975,0,-1,3.36,.554,67749),
        (318.799,-128.226,-1,0,4.003,.572,67749),
        # The carport on Park and the two side drives on College.
        (321.07,-154.999,-1,-.085,2.459,.624,44773),
        (291.843,-184.026,0,1,1.632,.502,44770),
        (278.569,-184.05,0,1,1.36,.458,44777),
        # 245, 255 and 261 College. Only the first drive widens
        # out into a turning court beside the rear apartments.
        (261.394,-184.084,0,1,1.972,.519,44716),
        (249.624,-184.108,0,1,1.609,.462,44715),
        (237.546,-184.133,0,1,1.683,.475,44731),
        # Three open carports at 267 and the garden trellis at 277.
        # The courts of 285 and 299 share a single continuous cut.
        (231.348,-184.134,0,1,4.407,.51,44729),
        (214.474,-184.166,0,1,1.935,.469,44714),
        (199.823,-184.181,0,1,3.935,.444,44713),
        (169.371,-184.211,0,1,1.794,.493,44712),
        (154.532,-184.225,0,1,1.814,.455,44711),
        (148.53,-184.23,0,1,2.376,.481,44710),
        # The yellow cottage on the corner has its approach from Birch.
        (119.142,-142.113,1,0,2.643,.489,44709),
        (156.012,-94.641,0,1,2.429,.503,59593),
        (215.833,-94.619,0,1,2.466,.51,59593),
        # The 475 garage alley, the narrow apron opposite the staircase,
        # and the four separate entries plus a tapered exit at Caminar.
        (-60.215,-94.675,0,1,2.76,.51,44606),
        (-22.446,-94.531,0,1,3.04,.50,44752),
        (7.828,-94.53,0,1,2.385,.49,59423),
        (22.567,-94.529,0,1,2.385,.49,59423),
        (37.40,-94.53,0,1,3.844,.641,59423),
        (52.215,-94.528,0,1,2.385,.49,59423),
        (80.50,-94.53,0,1,3.973,.568,59423),   # Cambridge, east
        (194.76,-9.904,0,-1,3.344,.491,43238), # marked exit at 260
        (263.89,-9.829,0,-1,3.468,.513,43243), # Mollie Stone's
    ]
    edges = [LineString([a,b]) for row in kerbs
             for a,b in zip(zip(row[::2],row[1::2]),zip(row[2::2],row[3::2]))
             if dist(a,b)>6]
    runs = None
    # The side gate at 658 Lowell is on the town grid. Project it to
    # its own kerb as well, independently of the rotated avenue frame.
    mouths = [(cal_point(i,j),cal_point(i+n,j+m),w,taper,gid)
              for i,j,n,m,w,taper,gid in entries]
    mouths.extend([
        # The two openings beside the restaurant connect the angled
        # stalls on Leland to the south exit on El Camino.
        ((-679.38,1999.906),(-679.278,2001.132),3.963,.638,44531),
        ((-701.409,2043.245),(-700.15,2043.465),3.214,.527,44531),
        ((778.248,1679.308),(778.248,1678.054),2.538,.534,48837),
        ((796.720,1690.457),(796.720,1691.457),1.949,.424,49092),
        ((801.457,1679.330),(801.457,1678.063),1.429,.436,48830),
        ((810.456,1690.474),(810.456,1691.474),1.82,.451,49079),
        # The corner garages open onto Middlefield, between the verge
        # trees. The two breaks in the fence match the 3DEP curb returns.
        ((847.776,1646.535),(846.522,1646.535),1.866,.474,48831),
        ((847.850,1718.585),(846.596,1718.585),2.177,.489,49073)
    ])
    for (i,j),normal,w,taper,gid in mouths:
        p = Point(i,j)
        inside = Point(normal)
        edge = min(edges,key=p.distance)
        foot = edge.project(p)
        if min(foot,edge.length-foot)<w:
            # A few drives straddle a survey vertex on an otherwise
            # straight run. Accept a chord across one continuous kerb
            # only when the whole apron follows it within 25 mm.
            # Cambridge has a seam within the flare at the Panda
            # parking entrance. Join only genuinely shared endpoints.
            if runs is None:
                lines = [LineString(zip(r[::2],r[1::2])) for r in kerbs]
                runs = list(parts(linemerge(lines),'LineString'))
            run = min(runs,key=p.distance)
            mid = run.project(p)
            if run.is_ring and min(mid,run.length-mid)<w:
                if mid<w:
                    mid += run.length
                run = LineString([*run.coords,*list(run.coords)[1:]])
            if w<=mid<=run.length-w:
                from shapely.ops import substring
                span = substring(run,mid-w,mid+w)
                chord = LineString([span.coords[0],span.coords[-1]])
                if span.hausdorff_distance(chord)<.025:
                    edge,foot = chord,chord.length*.5
        if min(foot,edge.length-foot)<w-.001 or p.distance(edge)>.082:
            raise ValueError(f'No curb for {gid} near {i}, {j}')
        x,z = edge.interpolate(foot).coords[0]
        (a,b),(c,d) = edge.coords
        u,v = (c-a)/edge.length,(d-b)/edge.length
        if (inside.y-z)*u < (inside.x-x)*v:
            u,v = -u,-v
        # West of El Camino the accessible drive slopes across the
        # full width of the older sidewalk to the mouth of the lot.
        depth = {67574:2.374,67575:2.374,65650:2.374,66556:2.1,
                 48831:1.254,48837:1.254,49073:1.254}.get(gid,1.267)
        yield [x,z,u,v,w,depth,taper,gid,'apron']


def ramps(data, geoms):
    # Reuse the crossing fitter without renumbering surfaces north of
    # Churchill. The street tables below refer to the same arm objects.
    from ramps import bake
    # Keep the measured returns clear of the automatic residential fit.
    automatic = [j for j in geoms['junctions'] if not sherman_crossing(j[2])
                 and not any(arm[0] == 'Staunton Court' for arm in j[2])]
    subset = dict(s=geoms['patches'],k=geoms['kerbs'],i=automatic,
                  b=[b for b in data['b'] if max(b[4][1::2])>join-20],
                  t=[t for t in data['t'] if t[1]>join-20])
    entries = list(parking_entries(geoms['kerbs']))
    bake(subset, extended=True, aprons=entries, landings=avenue_landings)
    data.setdefault('surveyedAprons',[]).extend(entries)
    for table, slots in [('cutwalk','surfaceSlots'),('cutcurb','curbSlots')]:
        for i,sections in subset[table].items():
            index = str(geoms[slots][int(i)])
            if index in data[table]:
                raise ValueError(f'Overlapping curb survey {table} {index}')
            data[table][index] = sections
    # Yellow tiles on the four corners at Lowell and Tennyson and
    # both of the photographed east-side corners at Coleridge.
    for row in subset['diagonal']:
        x,z = row[:2]
        if ((162<x<179 and min(abs(z-1684.8),abs(z-1825.02))<8) or
                (176<x<178 and abs(z-1544.82)<8)):
            row.append('yellow')
    for key in ('ramps','diagonal'):
        data[key].extend(subset[key])


def generate(data):
    axes = roads()
    arms = append_roads(data,axes)
    geoms = ground(data,axes)
    from southrail import prepare, landscape
    prepare(data,geoms)
    geoms['junctions'] = junctions(data,arms)
    geoms['surfaceSlots'] = replace(data,'s','cutwalk',geoms['patches'])
    geoms['curbSlots'] = replace(data,'k','cutcurb',geoms['kerbs'])
    from southcontext import far_blocks
    from southrail import context
    context(data)
    geoms['horizonTrees'] = far_blocks(data,cal_point,footprint)
    geoms['horizonTrees'] += landscape()
    data['oldPaloAlto'] = True
    return geoms
