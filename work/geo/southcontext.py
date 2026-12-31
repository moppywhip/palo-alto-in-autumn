"""Continue the two moving arterials past the ends of the walking survey.

The five columns here are the town station, the two outer kerbs and the
two median edges from RoadEdge. Rows through a junction interpolate across
the side-road openings. This strip is scenery beyond the playable area.
"""
import numpy as np
from shapely import Polygon, LineString, box, set_precision
from northstreets import flat, patch, parts


def approach():
    # Match the old Stanford shoulder exactly. Ease from its older surveyed
    # baseline to the centre of the two TC_ROAD carriageways by Stanford Ave.
    yield 1710, -666.15, -651.395, -651.395, -636.64
    for z in (1730,1750,1770,1790,1810,1830,1850,1870):
        u = (z-1710)/174
        k = u*u*(3-2*u)
        old = -607-(z-1404)*56/386
        x = old-14.755+k*(-707.55-(z-1884)*.1669-old+14.755)
        a = old+k*(-692.75-(z-1884)*.1538-old)
        b = old+k*(-687.64-(z-1884)*.1404-old)
        r = old+14.755+k*(-673.85-(z-1884)*.1684-old-14.755)
        yield z,x,a,b,r
    yield from [
        (1884,-707.55,-692.75,-687.64,-673.85),
        (1912,-712.21,-697.19,-692.47,-678.68),
        (1960,-720.20,-705.31,-700.77,-687.01),
        (2010,-728.52,-714.33,-709.40,-695.58),
        (2040,-733.51,-717.20,-714.59,-700.84),
        (2060,-736.84,-719.64,-718.04,-704.35),
        (2080,-741.52,-723.09,-721.50,-707.86),
        (2096,-744.39,-725.85,-724.26,-710.67),
        (2133,-749.16,-735.64,-734.00,-717.04),
        (2150,-752.14,-738.61,-737.04,-720.03),
        (2190,-758.58,-745.61,-744.08,-726.94),
        (2207,-762.06,-748.60,-746.00,-729.87),
        (2228,-765.63,-752.13,-747.86,-733.61),
        (2250,-769.50,-755.08,-751.33,-737.41),
        (2270,-773.092,-756.823,-754.737,-740.893)
    ]


camino = [
    (2720,-778.842,-762.31,-762.31,-746.554),
    (2735,-777.55,-763.18,-763.18,-745.53),
    (2740,-777.12,-763.47,-761.98,-745.09),
    (2760,-775.39,-763.07,-760.24,-743.36),
    (2768,-774.70,-762.21,-759.23,-742.66),
    (2790,-772.77,-756.68,-755.17,-740.71),
    (2800,-771.89,-753.99,-752.80,-739.83),
    (2830,-769.23,-750.70,-749.44,-733.56),
    (2850,-767.46,-749.00,-747.71,-731.79),
    (2875,-765.26,-746.88,-745.60,-729.57)
]
alma = [
    (2720,-162.603,-154.31,-154.31,-144.896),
    (2731,-163.10,-154.35,-154.35,-143.77),
    (2745,-163.70,-155.26,-155.26,-147.32),
    (2766,-165.23,-156.88,-156.88,-149.01),
    (2799,-167.89,-159.90,-159.90,-151.49),
    (2827,-170.35,-162.80,-162.80,-154.47),
    (2849,-172.03,-164.44,-164.44,-156.84),
    (2875,-173.46,-166.01,-166.01,-158.54)
]


def strip(data, rows, name, breaks=()):
    z,left,a,b,right = np.asarray(rows).T
    def line(x):
        return list(zip(x,z))
    def band(x,y):
        return Polygon(line(x)+line(y)[::-1]).buffer(0)
    road = band(left,right)
    median = band(a,b)
    edge = band(left-6.6,right+6.6)
    for start,end in breaks:
        median = median.difference(box(-998,start,0,end))
    road = road.difference(median)
    walk = band(left-3.74,left-1.40).union(band(right+1.44,right+3.74))
    for surface,kind in [(road,1),(edge.difference(road),0),(walk,2)]:
        patch(data['s'],set_precision(surface,.001),kind)
    # Leave both ends open. Split the two lips separately so they cannot
    # be culled while the camera still sees the first few metres.
    sides = [LineString(line(left)),LineString(line(right)),median.boundary]
    for top in range(int(z[0]),int(z[-1]),47):
        clip = box(-998,max(z[0]+.001,top),0,min(z[-1]-.001,top+47))
        for lip in sides:
            for piece in parts(lip.intersection(clip),'LineString'):
                if piece.length>.03:
                    data['k'].append(flat(piece))
    data['r'].append([name,14.5 if name=='El Camino Real' else 7.31,1.4,2.32,3,0,
                      flat(LineString(line((a+b)/2)))])


def extend(data):
    # The previous ground sheet finished with a raised transverse curb.
    cap = next(p for p in data['k'] if p[:4]==[-666.15,1710,-636.64,1710])
    del cap[:2]
    axis = next(r[-1] for r in data['r'] if r[0]=='El Camino Real' and r[-1][-2:]==[-663,1790])
    axis[-2:] = [-651.395,1710]
    strip(data,list(approach()),'El Camino Real',[(1761,1787),(2098,2128)])
    strip(data,camino,'El Camino Real')
    strip(data,alma,'Alma Street')


def sheridan(point):
    """Backs of the Grant blocks and both ends of Sheridan Avenue.

    Use the return tangents and control points of RoadEdge 3192..3195,
    3247..3248 and 3270..3290 in California Avenue coordinates. Ash's
    adjacent east survey segments do not join. Its taper is interpolated.
    """
    def poly(coords):
        return Polygon([point(x,z) for x,z in coords])
    # The long edges continue the surveyed direction at the join.
    ash = poly([(-4.92,259),(-4.98,299.01),(-5.24,300.09),(-5.68,300.69),
        (-6.63,301.27),(-7.36,301.38),(-7.32,312.57),(-6.13,312.89),
        (-5.5,313.42),(-5.09,314.14),(-4.95,314.95),(-5.11,377),
        (2.92,377),(3.10,314.92),(3.36,313.84),(3.8,313.24),(4.41,312.81),
        (5.49,312.55),(5.42,301.21),(4.34,301),(3.73,300.57),(3.18,299.62),
        (3.12,298.88),(3.04,271.7),(3.06,259)])
    birch = poly([(105.39,268),(104.8,295.08),(104.68,296.21),(104.37,297.31),
        (103.87,298.33),(103.21,299.25),(102.39,300.05),(101.45,300.69),
        (100.42,301.17),(99.32,301.46),(98.18,301.55),(98.16,312.98),
        (99.41,313.12),(100.61,313.47),(101.73,314.02),(102.75,314.74),
        (103.64,315.62),(104.37,316.64),(104.92,317.76),(105.27,318.96),
        (105.42,320.20),(106.69,361.36),(105.61,373.61),(112.36,373.17),
        (112.71,370.2),(112.72,340.49),(112.99,340.16),(113.4,340.07),
        (113.78,340.25),(113.97,340.64),(114.71,344.45),(116.1,348.09),
        (118.10,351.42),(120.64,354.37),(123.65,356.83),(127.05,358.73),
        (130.72,360.02),(134.55,360.66),(138.44,360.62),(156,358.28),
        (156,351.55),(130,352.08),(127.43,350.94),(125.12,348.9),
        (123.27,346.71),(121.8,344.49),(120.75,342.32),(119.99,337.91),
        (119.12,319.48),(119.16,318.45),(119.35,317.45),(119.71,316.5),
        (120.22,315.61),(120.86,314.82),(121.63,314.14),(122.49,313.59),
        (123.43,313.19),(124.42,312.95),(125.44,312.87),(126.71,301.48),
        (125.67,301.39),(124.66,301.11),(123.72,300.67),(122.86,300.07),
        (122.13,299.33),(121.53,298.47),(121.09,297.52),(120.82,296.51),
        (120.73,295.47),(120.75,280.12),(121.15,268)])
    avenue = poly([(-55,301.28),(-7.36,301.38),(5.42,301.21),(31.16,301.46),
        (65.91,301.48),(98.18,301.55),(126.71,301.48),(159,301.61),
        (159,312.92),(125.44,312.87),(98.16,312.98),(93.68,312.82),
        (73.6,312.77),(5.49,312.55),(-7.32,312.57),(-55,312.46)])
    centre = poly([(112.037,268),(111.96,277.5),(112.24,299.19),(112.37,299.52),
                   (112.77,299.7),(113.10,299.58),(113.30,299.19),(113.985,268)])
    return ash.union(birch).union(avenue).difference(centre)


def far_blocks(data, point, footprint):
    # North of here the streets are part of the existing ground bake.
    # Clip once, outside the walking domain, to keep those checks unchanged.
    from shapely.geometry.polygon import orient
    from shapely import contains_xy
    from southscan import feet_bounds
    from base import read
    from northtrees import kind,metres,species
    from southtrees import species_color
    from math import hypot
    import re
    survey = sheridan(point)
    # TC_ROAD records the bend beyond the Oregon Avenue intersection.
    # A constant width ties into the road edge at the two south returns.
    south = LineString([(170.495,2705),(170.416,2720),(170.25,2841.84),
        (169.63,2847.3),(168.52,2852.67),(166.68,2859),(162.71,2868.61)])
    survey = survey.union(south.buffer(5.596,cap_style=2))
    edge = survey.buffer(21.5,quad_segs=3).difference(footprint)
    road = survey.intersection(edge)
    walk = survey.buffer(2.703,quad_segs=4).difference(survey.buffer(1.254,quad_segs=4))
    # Continue the special sidewalk against 2650 Birch to the return.
    walk = walk.union(Polygon([point(103.17-(v-247)*.022+e,v) for v,e in
                              [(265,0),(265,2.78),(294,2.78),(294,0)]]))
    walk = walk.intersection(edge).difference(road)
    for g,k in [(edge.difference(road),0),(road,1),(walk,2)]:
        patch(data['s'],set_precision(g,.001),k)
    for s in parts(survey):
        p = orient(s,-1)
        for ring in [p.exterior,*p.interiors]:
            for part in parts(LineString(ring.coords).difference(footprint),'LineString'):
                path = list(part.coords)
                for j in range(0,len(path)-1,8):
                    if (g:=LineString(path[j:j+9])).length>.07:
                        data['k'].append(flat(g))
    # Use measured canopy widths and the midpoint of the inventory height
    # band past the LiDAR border. Keep the trunk in its actual verge.
    trees = []
    ext = feet_bounds(edge)
    for pts,r in read('TreeData',species,ext):
        if not pts or not r.ACTIVE or not r.HEIGHTCODE or not r.SPECIES:
            continue
        x,z = pts[0]
        if not contains_xy(edge,x,z) or contains_xy(road,x,z):
            continue
        sp = r.SPECIES.strip()
        if not sp or re.search('dead|stump|vacan|remove|obsolete|planting',sp,re.I):
            continue
        if any(hypot(x-t[0],z-t[1])<1.34 for t in trees):
            continue
        form = kind(sp)
        height = max(3.23,min(34.,metres(r.HEIGHTCODE)))
        width = min(10.971,max(1.376,metres(r.CANOPYWIDT)*.5,height*.24))
        trunk = min(1.782,max(.126,metres(r.DIAMETERBR)/12))
        trees.append([round(x,3),round(z,3),species_color(form,sp),round(height,2),
                      round(width,2),round(trunk,3),1,0,[form,0,0,0,0,0,0],sp])
    return trees
