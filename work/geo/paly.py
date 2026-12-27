"""Replace the approximate Tower Drive overlay with a continuous school site.

Inputs are unmodified world.json (in the downtown frame) and the measured
geometry below.  Metres, right=Churchill, down=El Camino on the school map.
The delta preserves indices that ramp, street marking and tree tools refer to.
"""
from pathlib import Path
from math import sin,cos,floor,ceil,dist,pi
import json
import shapely as sh
from shapely import affinity
from shapely.geometry import box,Point,Polygon,LineString
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
root=Path(__file__).resolve().parent
D=json.loads((root/'world.json').read_text())
X,Z,A=-444.15,955.45,1.75756
c,s=cos(A),sin(A)
def world(a):return affinity.affine_transform(a,[c,-s,s,c,X,Z])
def clean(g):return sh.set_precision(sh.make_valid(g),.001)
def local(a):return affinity.affine_transform(a,[c,s,-s,c,-X*c-Z*s,X*s-Z*c])
def poly(*pts):return Polygon(pts)
def line(*pts):return LineString(pts)
def band(w,*pts):return line(*pts).buffer(w*.5,cap_style=2,join_style=1,quad_segs=9)
def disk(x,z,r):return Point(x,z).buffer(r,quad_segs=12)
def group(*gs):
    return clean(unary_union([clean(g) for g in gs]))
def roundCorners(g,r):
    return clean(g.buffer(r,quad_segs=10).buffer(-r,quad_segs=10).buffer(-r*.64,quad_segs=10).buffer(r*.64,quad_segs=10).simplify(.026))
def rings(g,kind='Polygon'):
    if not g.is_empty:
        if g.geom_type==kind:yield g
        elif hasattr(g,'geoms'):
            for p in g.geoms:yield from rings(p,kind)
def pack(g,closed=True):return [round(x,3)for p in (list(g.coords)[:-1]if closed else g.coords)for x in p]
def coords(p):return list(zip(p[::2],p[1::2]))
def parts(g):
    for p in rings(g):
        a,b,f,d=p.bounds
        if f-a<61 and d-b<61:yield p
        else:
            for x in range(floor(a/60)*60,ceil(f),60):
                for z in range(floor(b/60)*60,ceil(d),60):
                    clip=sh.clip_by_rect(p,x,z,x+60,z+60)
                    if not clip.is_empty:yield from rings(clean(clip))
def surface(out,g,k):
    for q in parts(g):
        if q.area>.018:
            p=orient(q,-1)
            out.append([k,pack(p.exterior)]+[pack(i)for i in p.interiors if Polygon(i).area>.03])
def kerb(out,g):
    for q in rings(g,'LineString'):
        buf=[q.coords[0]]
        t=0
        for v in list(q.coords)[1:]:
            if dist(v,buf[-1])<.009:continue
            t+=dist(v,buf[-1])
            buf.append(v)
            if t>47:out.append(pack(line(*buf),False));buf=[v];t=0
        if len(buf)>1:out.append(pack(line(*buf),False))
# Datum along the portion of El Camino in the game. Retain the central
# carriageway and its traffic. The former two invented turnoffs are closed.
south=lambda x:87.44-(x-112.75)*(.02345 if x<112.75 else .02989)
border=lambda x:south(x)-13.89
edge=lambda x:south(x)-14.6
eastEdge=[(-211,53),(-203,28),(-179,-30),(-136,-115),(-99,-204)]
boundary=poly(*eastEdge,(-90,-222),(378,-312),(396,-303),(419,-190),(430,-137),(454,-9),(459,40),
              (413,58),(272,61),(145,62.6),(114,63.3),(86,68),(76,border(76)),(-52,border(-52)),(-60,69),(-207,68))
# Original Churchill sidewalks, tree strip and curb cuts run along the
# whole school frontage. Stop the school overlay at the back of the path.
boundary=local(world(boundary).intersection(box(-690,700,0,1389.06)))
areas=world(boundary)
shore=poly((-84,edge(-84)),(95,edge(95)),(94,91),(-84,98))
trail=band(2.5,(-85,south(-85)-17.044),(99,south(99)-17.044))
delta={'s':[],'k':[],'omit':[],'drop':[]}
def overlay():
    sh.prepare(areas)
    for j,(kind,*v) in enumerate(D['s']):
        g=Polygon(coords(v[0]),[coords(h)for h in v[1:]])
        if not areas.intersects(g):continue
        assert str(j)not in D.get('cutwalk',{})
        delta['omit'].append(j)
        diff=clean(g).difference(areas)
        if not diff.is_empty:surface(delta['s'],diff,kind)
    for j,v in enumerate(D['k']):
        g=LineString(coords(v))
        if not areas.intersects(g):continue
        assert str(j)not in D.get('cutcurb',{})
        delta['drop'].append(j)
        kerb(delta['k'],g.difference(areas))
def add(g,k):surface(delta['s'],world(clean(g.intersection(boundary))),k)
def curb(g):kerb(delta['k'],world(g.simplify(.036).intersection(boundary.buffer(-.06))))
def arc(x,z,rx,rz,a,b,n=18):
    return [(x+rx*cos(a+(b-a)*j/n),z+rz*sin(a+(b-a)*j/n))for j in range(n+1)]
# The loop enters on Embarcadero, passes the PAAC and curves around
# the little island by the north door, with stalls on the inside.
drive=[(-193.45,-30.92),(-160.35,-18.61),(-154.85,-18.49),(-151.82,-21.46),(-152.25,-27.62),(-147.82,-30.51),(-125.58,-34.74),(-113.92,-35.44),(-100.33,-35.64),*arc(-95.38,-7.39,28.65,28.31,-pi*.5,-.109,17),(-66.51,5.64),(-65.98,10.406)]
roads=[band(11.68,(-213,-38),(-183.83,-27.68),(-165.86,-21.17)),band(9.24,*drive[0:4]),
       disk(-157.96,-19.876,9.72),band(8.363,*drive[3:]),band(8.12,(-155.852,-22.788),(-159.81,-45.81),(-160.86,-67.22)),
       band(7.226,(-154.09,-19.76),(-137.69,-14.42),(-126.98,-9.841),(-113.96,-4.24),(-100.07,-2.98),(-85.05,-2.56)),
       poly((-129.53,-14.93),(-128.97,-21.28),(-100.6,-21.77),(-100.46,-16.33),(-134.665,-13.021)),
       box(-123.3,-12.239,-90.084,-6.04),box(-115.606,-7.68,-90.11,-2.22),box(-116.25,.29,-89,6.97),
       band(5.406,(-141.79,-12.841),(-116.271,-2.191)),
       # Central islands. A small roundabout just above the western lot.
       band(7.01,(-67,10.23),(-67.7,23.92),(-60.131,30.18),(-51.378,30.138)),
       disk(-67.275,25.633,9.118),
       poly((-95.73,31.882),(-69.26,21.152),(-59.93,21.06),(-51.753,26.188),(8.66,25.833),(35.849,32.901),
            (35.84,57.054),(5.034,57.661),(-73.31,59.352),(-89.49,36.524)),
       # Student and staff rows along El Camino
       poly((-193.16,61.57),(-181.213,24.889),(-168.88,27.119),(-156.94,28.12),(-112.016,25.137),
            (-106.92,32.239),(-72.874,30.506),(-67.37,59.315),(-89.631,59.619),(-132.374,62.114)),
       band(8.071,(-181.42,38),(-176.37,16.21),(-175.52,4.11),(-171.642,.186),(-168.641,.117),(-163.914,3.083),(-156.08,18.178),(-151.886,35.384)),
       band(7.293,(-186.756,34.077),(-182.33,8.453),(-180.044,-5.77)),
       band(5.761,(-108.23,35.492),(-85.965,35.217)),
       band(7.057,(-94.38,34.338),(-97.862,26.714),(-103.925,23.61))]
islands=group(disk(-67.366,25.629,3.259),band(3.115,(-96.711,38.398),(-39.254,37.234)),band(3.01,(-20.241,42.191),(10.112,41.61)),
              poly((8.63,33.934),(20.238,34.36),(23.455,36.893),(22.931,47.062),(4.36,46.968),(3.34,38.23)),
              band(2.17,(-163.43,43.839),(-112.532,42.351)),disk(-180.66,25.11,2.833))
driveway=roundCorners(group(*roads),2.177).difference(roundCorners(islands,1.34))
# Drop-off, inner court, north threshold, tower crossing, flag walk.
brick=poly((1.475,1.261),(6.837,1.251),(5.124,26.111),(.655,26.111))
walks=[
 band(2.811,(-190.91,-39.193),(-162.244,-28.261),(-148.115,-33.707),(-122.656,-38.748),(-105.502,-39.178),(-98.223,-39.56)),
 band(2.313,(-190.876,-21.341),(-177.075,-15.406),(-161.523,-10.113),(-138.153,-.722),(-125.71,6.13),(-106.78,20.859),(-99.875,25.104),(-89.021,33.33),(-73.623,35.523),(-68.917,30.1)),
 band(1.644,(-8.93,13.796),(34.066,13.053)),band(2.676,(-66.513,-1.242),(-51.913,-1.522),(-36.113,-1.935)),
 band(1.576,(-45.767,-.952),(-46.134,-31.114)),box(-47.324,-5.376,-36.219,1.48),
 band(2.32,(-64.733,-6.642),(-66.277,-18.966),(-71.801,-27.502),(-79.187,-34.038),(-87.632,-38.944),(-99.664,-40.271)),
 band(3.2,(-63.307,-20.632),(-63.527,4.443),(-62.714,13.971),(-58.191,19.669)),band(2.097,(-63.706,-23.767),(-64.294,4.683)),
 box(33.24,-22.764,36.249,30.616),band(2.348,(34.946,27.063),(34.986,73.361)),
 band(1.539,(-5.177,25.731),(-5.461,75.625)),band(2.218,(-68.745,26.004),(-90.717,31.567),(-175.928,38.431)),
 band(2.32,(-5.677,66.537),(21.443,66.012),(34.84,65.153)),
 # Quad risers and path along the back of the building
 box(-13.7,-23.844,34.093,-12.618),box(-35.251,-20.9,-13.676,-11.433),
 band(2.654,(-40.441,-26.332),(-14.712,-25.352),(30.013,-26.038),(47.691,-26.554)),
 band(2.361,(-15.12,-22.018),(-15.881,-33.337),(-15.882,-41.246)),
 band(2.586,(26.257,-23.385),(25.003,-38.678),(25.62,-63.599)),
 band(2.554,(-35.,-33.606),(-11.622,-34.066),(-8.11,-34.327),(-5.977,-35.376),(-4.97,-37.574),(-4.916,-40.349),(-5.149,-64.848)),
 band(2.438,(-35.347,-33.728),(-42.731,-30.22),(-46.667,-25.744)),
 band(2.676,(35.431,-17.876),(60.452,-18.522),(75.668,-18.821)),
 box(30.823,-39.725,73.285,-26.374),box(59.263,-66.353,80.439,-32.207),
 # Teaching blocks & courtyards
 box(-109.55,-112.019,129.026,-63.187),box(-78.789,-197.758,123.108,-109.776),
 box(-107.581,-168.517,-69.863,-110.699),box(-93.532,-209.818,-71.412,-167.801),
 box(-69.597,-218.624,47.652,-192.433),box(41.361,-222.16,111.725,-180.681),
 box(-96.391,-76.632,-59.831,-41.176),
 box(-61.173,-64.636,-48.995,-38.685),box(-52.497,-66.814,-10.362,-56.115),
 box(-20.129,-61.581,-14.361,-52.668),box(-24.221,-102.366,-8.551,-68.168),
 box(-95.557,-63.491,-89.241,-43.18),band(3.785,(-60.311,-46.937),(-66.584,-45.627),(-75.018,-38.918)),
 box(23.241,-74.639,69.556,-61.976),box(-7.223,-71.415,28.259,-62.776),
 box(-11.269,-108.519,-7.382,-60.195),box(-28.262,-112.626,-8.626,-104.233),
 box(-156.21,-83.552,-96.141,-43.833),box(-150.911,-102.453,-106.938,-80.434),
 poly((-139.134,-102.861),(-89.336,-207.212),(-80.673,-218.138),(-88.824,-110.972),(-103.752,-93.642)),
 band(3.216,(-154.381,-28.31),(-157.878,-56.393),(-153.679,-73.448),(-144.637,-87.252),(-130.223,-114.422),(-108.879,-157.449)),
 box(24.211,-111.543,99.645,-68.86),box(61.317,-122.337,72.074,-83.194),
 box(24.922,-111.753,29.512,-73.715),box(66.284,-77.962,143.629,-66.102),
 box(69.286,-63.224,79.314,-20.532),box(91.11,-69.605,141.441,-14.893),
 # Perimeter walks, gym plaza
 box(135.273,-135.155,157.854,10.23),box(131.919,-17.102,196.437,-10.731),
 box(149.513,-14.903,228.661,4.947),box(152.094,-118.611,242.102,-9.109),
 band(3.241,(151.984,-19.367),(153.261,29.876),(155.543,41.43),(193.674,43.234),(242.282,46.117),(303.938,43.972)),
 band(2.858,(225.615,-135.131),(227.577,40.598)),
 band(3.86,(39.158,51.251),(142.147,50.356),(153.98,40.138)),band(2.63,(156.664,37.563),(159.68,71.618)),
 box(112.356,-194.424,140.668,-117.668),band(2.096,(-67.156,-219.277),(-45.981,-222.396),(43.622,-235.687),(99.225,-246.936)),
 band(4.778,(130.388,-37.177),(117.439,-172.983),(114.679,-195.733),(141.671,-207.545),(165.138,-196.812),(227.811,-200.14)),
 band(2.191,(154.908,-12.14),(147.403,-78.646),(147.15,-132.66),(134.322,-138.76)),
 band(2.188,(157.04,-138.593),(222.527,-138.06),(223.668,-29.346))]
other=group(poly((105.361,-178.251),(99.22,-240.824),(127.137,-257.762),(165.126,-252.242),(214.966,-189.62),(207.769,-161.771),(126.798,-163.549)),
            poly((125.209,-166.883),(185.166,-168.217),(217.133,-160.319),(211.874,-143.147),(158.457,-144.963),(142.375,-139.441),(129.634,-119.433)),
            poly((218.738,-142.173),(224.998,-162.448),(393.441,-187.234),(400.916,-151.233),(288.917,-132.667)),
            poly((293.912,-15.07),(430.982,-19.798),(453.289,51.274),(297.987,53.496)),
            poly((-83.512,-220.49),(100.193,-250.335),(101.974,-233.775),(-80.649,-205.919)),
            poly((-108.523,-165.765),(-102.652,-211.487),(-69.287,-220.89),(-72.861,-165.968)))
cutLawns=group(
    box(-7.112,-102.267,22.083,-69.617),box(-88.002,-58.011,-75.236,-42.844),
    box(-69.137,-58.182,-57.671,-50.738),box(-69.431,-46.115,-57.17,-42.778),box(-130.686,-50.294,-110.488,-44.316),
    box(-102.033,-107.809,-42.25,-99.266),box(-22.975,-112.4,18.509,-108.896),box(40.316,-110.415,103.023,-106.606),
    box(-83.152,-115.391,-66.786,-106.811),box(-50.071,-181.857,-7.846,-177.456),
    box(-69.411,-168.424,-61.738,-123.151),box(-21.809,-176.52,-16.294,-124.587),
    box(45.596,-172.98,51.086,-125.782),box(97.814,-181.992,101.642,-169.388),box(61.985,-173.613,89.422,-171.337),
    box(-35.948,-218.572,-14.142,-191.292),box(24.223,-213.655,36.454,-188.396),
    box(-20.301,-84.947,-9.721,-69.102))
walk=roundCorners(group(*walks),.495).difference(roundCorners(cutLawns,1.041))
driveway=group(driveway,shore)
def stadium_shape(g):
    return affinity.translate(affinity.rotate(g,-.1606,origin=(0,0),use_radians=True),290.936,-245.516)
# Both entrances and the walks are surveyed in the older campus datum.
# Inside the fence the playing surface has its own, very slight skew.
def oval_shape(g):
    return affinity.translate(affinity.rotate(g,-.01137,origin=(0,0),use_radians=True),2.034,-.037)
def stadium_walks():
    a=group(
        poly((-114.65,53.1),(-114.63,26.4),(-83.3,24.4),(-77.2,34.7),
             (-73.2,44.77),(-86.13,44.26),(-86.51,39.9),(-100.37,39.86),(-101.62,52.85)),
        box(-102.12,36.2,-94.75,47),box(-108.24,38.98,-102.42,52.37),
        box(-75.23,43.512,-69.95,45.886),
        band(6.51,(-115.239,63.818),(-100.127,54.521),(-98.614,46.31)),
        poly((-110.26,53.16),(-101.29,49.113),(-96.69,37.826),(-93.554,37.849),
             (-93.842,43.715),(-96.921,46.197),(-100.761,58.809),(-105.652,62.704),
             (-112.752,65.87),(-116.457,61.553),(-116.264,56.118)),
        # Main access along the west of the stadium and both ticket gates.
        band(3.53,(-108.875,60.751),(-101.177,65.538),(-54.736,65.297),
             (-42.991,64.955),(26.416,63.833),(59.274,63.197),(72.304,57.203)),
        box(-65.811,59.917,-53.627,69.625),box(-64.294,57.728,-55.212,62.28),
        box(-47.237,64.391,-43.478,69.468),
        box(-92.219,25.216,-78.11,41.927),box(-86.851,40.316,-75.61,43.866),
        box(-81.516,34.127,-72.923,43.801),
        poly((-64.28,61.735),(-64.295,58.55),(-67.891,49.643),(-73,40.404),
             (-50.73,38.796),(-49.834,48.563),(-54.941,56.231),(-55.101,61.827)),
        band(3.035,(-68.17,46.354),(-73.215,46.794),(-79.439,43.259),(-88.648,38.554)),
        # Edges, apron, stands and back straight.
        oval_shape(group(box(-46.059,41.92,43.246,55.179),box(-40.455,-50.835,36.795,-41.8),
            box(-51.479,-46.65,-38,-41.14),box(-80.73,30.001,-46.5,44.875),
            line((-47.601,0),(47.601,0)).buffer(43.398,quad_segs=78)
             .difference(line((-47.601,0),(47.601,0)).buffer(41.821,quad_segs=78)))))
    pits=group(*(box(x-.942,z-.942,x+.942,z+.942)
               for x,z in [(-86.01,35.84),(-86.14,30.84),(-90.75,36.21),(-90.38,31.2)]),
               disk(-66.17,48.32,1.414),disk(-98.515,50.123,1.914))
    return stadium_shape(roundCorners(a,.37).difference(pits))
def playing_fields():
    # Axis-aligned in their own frames. The old school-site overlay was
    # missing the track and the seven court rectangles altogether.
    def surface_at(x,z,a,g,k):
        add(affinity.translate(affinity.rotate(g,a,origin=(0,0),use_radians=True),x,z),k)
    surface_at(95.918,20.201,-.0145,box(-54.799,-30.852,54.799,30.852),13)
    # The surveyed straight is 95.2 m, the inner radius about 33 m.
    # A lap reaches 400 m along the measuring line 30 cm from the curb.
    r=33.055
    a=100-pi*(r+.3)*.5
    track=line((-a,0),(a,0))
    inner=track.buffer(r,quad_segs=84)
    outer=track.buffer(r+8*1.136,quad_segs=84)
    red=group(outer,box(-75.729,r,57.92,r+8*1.136),box(-58.841,-r-8*1.136,65.287,-r))
    add(stadium_shape(oval_shape(red.difference(inner))),14)
    takeoff=box(-81.3,-15.426,-61.073,15.428).intersection(inner)
    add(stadium_shape(oval_shape(takeoff)),14)
    add(stadium_shape(oval_shape(inner.difference(takeoff))),13)
    surface_at(194.096,15.983,-.015,box(-29,-18.13,29,18.131),15)
    surface_at(211.333,45.025,-.015,box(-16.364,-8.56,16.364,8.56),16)
    surface_at(261.666,18.687,-.016,box(-25.075,-35.462,25.075,35.462),16)
    surface_at(197.325,-68.774,-.0035,box(-17.765,-11.435,17.765,11.435),17)
    # Left diamond, new practice turf and the Churchill-side diamond.
    turf=poly((252.4,-120.6),(259.86,-127.61),(352.631,-128.82),(360.572,-85.226),(344.463,-22.763),(256.389,-21.576))
    soft=disk(407.312,-39.226,61.554).intersection(box(332.882,-120.337,416.244,-30.971)).difference(poly((410.062,-30.781),(416.54,-30.774),(416.54,-38.12)))
    add(group(turf,soft),13)
    dirt=disk(397.554,-47.22,17.697).union(poly((395.666,-61.214),(412.39,-61.793),(415.891,-39.474),(410.715,-31.73),(383.211,-31.309),(382.11,-48.46)))
    add(dirt.intersection(soft),18)
    for x,z,r in [(264.33,-115.49,3.97),(291.59,-116.45,3.711),(292.531,-89.528,3.531),(265.351,-88.421,3.538),(278.741,-102.737,3.087)]:
        add(disk(x,z,r),18)
    add(box(375.426,-31.735,416.97,-24.369),5)
    add(box(232.52,-129.532,253.932,-22.214).difference(box(237.44,-126.974,245.293,-24)),5)
    add(group(box(224.04,-121.435,241.46,-89.49),box(222.107,-59.717,239.625,-37.495)),2)
    add(poly((214.131,-157.391),(218.289,-186.71),(236.782,-206.824),(238.625,-193.419),(227.252,-181.675),(224.563,-156.19)),2)
    add(band(4.15,(146.226,-81.173),(151.014,-140.892),(177.621,-143.87),(219.016,-144.539),(242,-145.48),(347,-160.579)),2)
if __name__=='__main__':
    overlay()
    add(boundary.difference(driveway),12)
    add(driveway,1)
    curb(driveway.boundary)
    beds=group(box(146.081,-132.064,155.756,-95.227),box(146.224,-82.46,150.656,-74.036),
               box(151.729,-70.328,155.227,-28.471),box(146.788,-23.441,156.944,-14.688))
    beds=roundCorners(beds,1.119)
    beds=group(beds,box(32.011,-68.054,58.588,-64.113),disk(93.671,-74.956,1.514),disk(93.422,-87.615,1.019))
    update=stadium_walks()
    # Remove the former speculative north entrance from the old overlay.
    # It crossed the new seating grove and cut a diagonal through the drive.
    walk=walk.difference(stadium_shape(box(-103.25,35.1,-46.34,78.022)))
    other=other.difference(stadium_shape(poly((-95.013,40.811),(-78.416,39.486),
        (-76.04,66.518),(-101.277,66.651),(-101.14,52.808))))
    # The bus loop skirts the west side of the bleachers. Continue the
    # drive surface to the red curb and concrete crossing approaches.
    other=group(other,stadium_shape(poly((-119,66.542),(-111.41,66.83),
      (-101.627,68.732),(-57.46,69.526),(24.781,67.514),(75.26,64.909),
      (84.756,70.314),(76,78.21),(-109.305,78.034),(-119.43,72.228))))
    walk=group(walk.difference(driveway).difference(other).difference(beds),update)
    add(walk,2)
    add(beds,12)
    add(trail.clip_by_rect(-79,60,80,80) if hasattr(trail,'clip_by_rect') else sh.clip_by_rect(trail,-79,60,80,80),2)
    add(other,5)
    add(brick,4)
    playing_fields()
    for k in delta:print(k,len(delta[k]),end=' ')
    print()
    (root/'quad.js').write_text('// Generated by geo/paly.py. Metres in the city frame.\nexport const quad='+json.dumps(delta,separators=(',',':'))+'\n')

