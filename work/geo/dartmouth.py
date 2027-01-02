"""Pedestrian connections and off-street paving west of Wellesley."""
from math import cos, sin, hypot

import shapely as sh
from shapely import LineString, Polygon, box
from shapely.affinity import affine_transform
from shapely.ops import unary_union

from cornellscan import map_layers


def placed(g,plan):
    angle = plan.get('angle',-.0833)
    c,s = cos(angle),sin(angle)
    return affine_transform(g,[c,-s,s,c,plan['x'],plan['z']])


def surface(plan):
    w,h = plan['width']*.5,plan['length']*.5
    return placed(box(-w,-h,w,h),plan)


def path(points,width):
    return LineString(points).buffer(width*.5,quad_segs=4,cap_style='flat')


def parks(plan):
    """Trace the dogleg and picnic pads, keeping the courts clear of paths."""
    courts = surface(plan['courts'])
    play = surface(plan['play']).buffer(-1.).buffer(1.)
    walks = [
        # Werry. The direct walk on the grass is offset to the west of
        # Dartmouth, then steps east between the tree and the southern pad.
        path([(-1684.32,2266.2),(-1684.73,2271.65),(-1682.24,2303.67),(-1676.08,2303.11),
              (-1675.12,2314.18),(-1676.46,2318.13)],3.16),
        path([(-1685.26,2270.32),(-1662.56,2267.95),(-1662.12,2273.45),
              (-1659.84,2273.28)],1.57),
        path([(-1675.62,2310.01),(-1683.35,2310.6)],1.32),
        # Weisshaar. The strip along the courts skirts the trunks on
        # the north side and turns round the southwest fence post.
        path([(-1662.65,2474.58),(-1662.51,2478.58),(-1658.27,2478.19),
              (-1656.0,2477.12),(-1655.83,2473.13)],1.94),
        path([(-1658.27,2478.19),(-1657.47,2482.34),(-1654.85,2513.7),
              (-1655.86,2518.59),(-1651.85,2518.32),(-1651.44,2523.49),
              (-1658.12,2524.11),(-1658.01,2527.13)],1.953),
        path([(-1656.45,2498.79),(-1653.45,2498.51)],1.54),
        path([(-1658.03,2478.07),(-1672.68,2479.48),(-1678.51,2482.92)],1.59),
        box(-1679.93,2480.17,-1676.29,2484.17),
    ]
    return unary_union(walks).difference(courts).difference(play),courts,play


def aprons(road, parking):
    """Fit a continuous approach to each playground and bicycle entrance."""
    cuts = []

    def entry(x,z,ux,uz,width,depth,flare):
        m = hypot(ux,uz)
        cuts.append([x,z,ux/m,uz/m,width,depth,flare,-28100-len(cuts),'apron'])

    entry(-1684.37,2266.97,1,-.143,1.644,1.61,.341)
    entry(-1676.17,2317.58,-1,.072,1.702,1.507,.391)
    entry(-1662.571,2476.765,1,-.077,1.239,1.57,.283)
    entry(-1658.06,2525.998,-1,.086,1.296,1.36,.322)
    # Bowdoin and Hanover each rise to a low island between the two
    # dropped kerbs. Preserve the street furniture on the level section.
    entry(-1874.86,2213.72,1,-.081,1.942,1.38,.309)
    entry(-1874.32,2217.25,-1,.111,1.963,1.34,.319)
    entry(-1559.844,2578.67,1,-.086,2.312,1.491,.359)
    entry(-1559.43,2583.526,-1,.074,2.32,1.484,.36)

    # Find the curb where a parking-lot aisle actually reaches the road.
    # Project across the small lip to choose the uphill side.
    from shapely.ops import linemerge
    from shapely.geometry import Point
    spans = road.boundary.intersection(parking.buffer(.02))
    lines = sh.get_parts(spans)
    for line in linemerge(lines.tolist()).geoms:
        if line.length<3.5 or line.length>12.5:
            continue
        x,z = line.interpolate(.5,normalized=True).coords[0]
        a,b = line.coords[0]
        u,v = line.coords[-1]
        ux,uz = u-a,v-b
        if road.contains(Point(x-uz*.12,z+ux*.12)):
            ux,uz = -ux,-uz
        entry(x,z,ux,uz,line.length*.5+.107,1.254,.49)
    return cuts


def cycle_links(plan):
    # Keep the continuous footway across the pedestrian-only mouths.
    # The fan is built only inside the missing portion of the kerb.
    return unary_union([placed(box(-p['opening']*.5,-6.5,p['opening']*.5,6.5),p)
                        for p in plan['filters']])


def parking(region):
    """Parking aisles in the research park and the former institute lot."""
    hard = []
    for path_points,tags in map_layers()['ways']:
        if tags.get('amenity')=='parking' and len(path_points)>=4:
            hard.append(Polygon(path_points).buffer(0))
        elif tags.get('highway')=='service' and min(z for x,z in path_points)>2552:
            line = LineString(path_points)
            if line.bounds[2]<-1655 or not region.intersects(line):
                continue
            width = 5.64 if tags.get('service')=='parking_aisle' else 6.123
            hard.append(line.buffer(width*.5,quad_segs=5))
    # Surface parking behind the Cornell building. Leave the lawn and
    # the apron of the building clear, with two entrances from Cornell.
    hard.extend([
        Polygon([(-1200.83,2188.64),(-1167.14,2185.89),(-1164.59,2218.66),
                 (-1198.78,2221.44)]),
        path([(-1211.56,2196.31),(-1197.88,2195.06)],5.45),
        path([(-1209.93,2217.94),(-1197.06,2216.88)],5.8)
    ])
    return sh.set_precision(unary_union(hard).intersection(region),.001)


def circuits(road):
    """Continuous concrete walks between the planting strips and garden edges."""
    from shapely.geometry import Point
    blocks = [Polygon(line) for line in road.buffer(1.98,quad_segs=6).interiors]
    loops = {}
    # Choose each face by its interior. Ordering of the GEOS rings can vary.
    for street,x,z in [
            ('Cornell',-1237,2466),('Princeton',-1255,2259),('Oberlin',-1332,2474),
            ('Oberlin North',-1349,2267),('Harvard',-1443,2275),('Hanover',-1520,2490),
            ('Hanover North',-1537,2282),('Weisshaar',-1713,2496),('Werry',-1730,2294),
            ('Bowdoin',-1802,2513),('Columbia',-1822,2306),('Amherst',-1897,2521)]:
        block, = (b for b in blocks if b.contains(Point(x,z)))
        ring = block.exterior.simplify(.087)
        points = []
        for u,v in list(ring.coords)[:-1]:
            # Follow the inside curve on the southwest corner of Dartmouth.
            if street=='Werry' and hypot(u+1677.64,v-2392.72)<.3:
                points.extend([[-1677.95,2391.61],[-1678.23,2392.36],[-1678.85,2392.78]])
            else:
                points.append([round(u,3),round(v,3)])
        loops[street]=points
    return loops
