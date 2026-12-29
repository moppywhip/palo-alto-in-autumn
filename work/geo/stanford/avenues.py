"""Reproduce the public street plates around Stanford Shopping Center.

Run in work with Python, Shapely 2 and Node. All surveys are in metres in
the Garden Walk frame. The JSON is checked in so players and the Mac
packager do not need GIS software. See references/stanfordCenter.md.
"""
import json
import math
import subprocess
from pathlib import Path
from collections import defaultdict

import numpy as np
import shapely as sh
from shapely.ops import substring

work=Path(__file__).resolve().parents[2]
survey=json.loads(subprocess.check_output([
    'node','--input-type=module','-e',
    "import {survey} from './src/stanfordCenter/avenues.js';console.log(JSON.stringify(survey))"],cwd=work))
site=sh.Polygon(survey['boundary'])
private=sh.Polygon(survey['perimeter'])
belt=site.difference(private)
routes={k:sh.LineString(p) for k,p in survey['roads'].items()}
plan=defaultdict(list)
P=sh.Point
L=sh.LineString
union=sh.union_all


def polygons(g):
    if g.geom_type=='Polygon':
        if g.area>=.003:
            yield g
    elif hasattr(g,'geoms'):
        for h in g.geoms:
            yield from polygons(h)


def lines(g):
    if g.geom_type=='LineString':
        if g.length>.016:
            yield g
    elif hasattr(g,'geoms'):
        for h in g.geoms:
            yield from lines(h)


def coords(g,ring=False):
    a=np.asarray(g.coords)
    if ring:
        a=a[:-1]
    a=a.round(3)
    return a[np.r_[True,np.any(a[1:]!=a[:-1],axis=1)]].tolist()


def layer(name,g):
    for p in polygons(g.simplify(.035)):
        if len(p.interiors):
            # Cut open a hole on the line through its interior. This keeps
            # the underlying earth separate from the raised verge in JS.
            x=sh.Polygon(p.interiors[0]).representative_point().x
            lo,t,hi,b=p.bounds
            if not lo+.001<x<hi-.001:
                x=(lo+hi)*.5
            for a,c in [(lo-1,x),(x,hi+1)]:
                layer(name,p.intersection(sh.box(a,t-1,c,b+1)))
        else:
            v=coords(p.exterior,True)
            if len(v)>2:
                plan[name].append(v)


def ribbon(axis,width):
    if isinstance(width,(float,int)):
        return axis.buffer(width,quad_segs=5)
    rows=[]
    for a,b,u,v in zip(axis.coords,axis.coords[1:],width,width[1:]):
        x,z=np.asarray(b)-a
        n=np.array([-z,x])/math.hypot(x,z)
        rows.extend([sh.Polygon([a-n*u,a+n*u,b+n*v,b-n*v]),P(a).buffer(u,quad_segs=8)])
    return union(rows)


widths={
    'hill':[7.47,7.67,9.64,8.7,8.7,8.9,9.47,8.18,8.95,10.5,10.82,10.3,10.42,10.81,10.81,10.44,10.57,10.48,10.6,11.37,11.94,12.15,12.51,12.5,8.64],
    'real':[13.88,14.87,15.08,15.52,15.46,15.05,15.72,15.73,15.21,15.18,15.41,15.89,15.67,14.14,13.68],
    'quarry':[10.07,10.08,11.79,11.71,10.82,11.11,11.63,11.9,10.82,10.32,10.47,10.82,11.74,11.17,10.41,11.01],
    'arboretum':[9.33,10.09,10.48,10.59,10.7,10.91,10.69,11.12,11.89,11.49,11.1]
}
segments=[]
for k,r in routes.items():
    assert len(widths[k])==len(r.coords),k
    segments.append(ribbon(L(r.coords[:-1]),widths[k][:-1]) if k=='hill' else ribbon(r,widths[k]))

# Each entrance continues to the real inside edge of the sidewalk. Also
# retain the driveways and separate cycle connections on the opposite curb.
for name,x,z,w,a in survey['drives']:
    p=np.array([x,z])
    n=np.array([math.cos(a),math.sin(a)])
    segments.append(L([p+6*n,p-22*n]).buffer(w/2,cap_style=2))
# Across the road from the centre, the park entrance carries a separate
# bike trail across its mouth, between the two sets of ball fields.
segments.append(sh.Polygon([(150.04,43.269),(187.247,38.437),
                           (190.409,52.372),(149.91,57.047)]))
for width,points in [
    (5.612,[(150.57,-236.77),(158.66,-232.871),(164.75,-225.101),(171.28,-217.37),(189.36,-201.15)]),
    (7.34,[(-32.19,223),(-34.21,245),(-34.24,260.1),(-29.41,286.08)]),
    (5.27,[(-254.3,238),(-248.55,256.31),(-237.8,283.32)]),
    (5.85,[(-457.7,174),(-483.1,183),(-521.2,197.17)]),
    (5.21,[(-498.2,56.83),(-535.6,70.77)]),
    (5.21,[(-425.57,274.71),(-460.93,285.19)]),
    (5.12,[(-358.13,-89.16),(-378.53,-115.78)]),
    (5.17,[(-201.67,-189.44),(-215.44,-220.19)]),
    (4.01,[(12.26,-214.05),(13.91,-238.54)]),
    (4.25,[(-515.17,9.7),(-526.01,-17.33),(-531.93,-53.26)])]:
    segments.append(L(points).buffer(width,quad_segs=6))

# Only round the inside corners of the carriageway.
paved=union(segments).buffer(4.94,quad_segs=7).buffer(-4.94,quad_segs=7)
side=belt.difference(paved)
# El Camino Park's multiuse path and the south walk under the oaks along
# Quarry sit several metres behind the outer traffic lane.
walks=[
    (3.07,[(164.09,-240.37),(164.26,-197.36),(164.44,-144.6),(165.01,-125.32)]),
    # The park-side trail follows the fence and the team seating and is
    # laid from that same survey in caminoGreenway.js.
    (3.07,[(164.64,70.28),(164.43,95.43),(163.47,190.63),(163.7,225.19),(164.91,253.1),(165.28,296.4),(166.59,315.04)]),
    (2.55,[(126.48,241.11),(102.64,245.18),(16.43,246.28),(-11.67,246.66),(-23.45,243.11),(-42.34,242.5),(-66.78,242.32),(-131.59,242.37),(-183.44,242.5),(-203.66,240.85),(-226.86,245.85),(-241.41,251.71),(-253.07,254.71),(-310.33,281.51),(-388.1,317.69)]),
    (2.38,[(127.58,240.03),(119.02,251.29),(110.82,270.78)]),
    (2.22,[(-43.6,240),(-43.79,252.53),(-44.23,260.27)]),
    (2.29,[(-24,237.3),(-24.61,252.55),(-21.3,271.12)]),
    (2.75,[(-243.33,250.5),(-238.12,263.77),(-230.38,279.56)]),
    (2.57,[(-401.21,322.73),(-390.41,346.71)]),
    (2.33,[(-421.43,333.49),(-434.2,341.13)]),
    (2.95,[(-522.61,35.27),(-499.93,97.25),(-474.91,172.17),(-463.55,208.24),(-444.58,267.98),(-427.83,304.92)]),
]
roadside=union([private.buffer(2.19,quad_segs=4),paved.buffer(1.973,quad_segs=3),
                *[L(v).buffer(w/2,quad_segs=5) for w,v in walks]])
# Sidewalk end coordinates at the curb. Marking limits are intersected
# with the actual public lanes, including where a corner has a slip radius.
# First number is width, second is the number of bars (0 = parallel lines).
crossings=[
 (3.46,21,(-42.4,211.59),(-42.31,239.36)),
 (3.52,22,(-18.63,212.35),(-20.48,239.26)),
 (3.49,20,(-43.56,212.19),(-18.46,211.86)),
 (3.54,18,(-43.13,239.93),(-21.98,239.34)),
 (3.48,23,(126.64,206.68),(127.18,239.87)),
 (3.07,0,(124.84,207.1),(165.47,206.91)),
 (3.17,0,(125.76,240.35),(165.38,240.12)),
 (3.48,22,(-269.3,235.8),(-261.82,257.64)),
 (3.6,22,(-238.34,220.81),(-239.32,250.76)),
 (3.63,23,(-269.9,235.11),(-238.7,222.42)),
 (3.31,17,(-260.51,259.45),(-238.47,250.31)),
 (3.33,23,(-427.87,308.69),(-420.49,337.6)),
 (3.44,22,(-394.12,294.54),(-386.18,320.6)),
 (3.46,23,(-426.97,307.87),(-397.74,291.33)),
 (3.42,23,(-415.17,338.26),(-386.28,320.99)),
 (3.28,0,(-475.73,172.38),(-449.04,160.24)),
 (3.28,0,(-468.28,189.69),(-440.64,177.31)),
 (3.07,0,(-448.01,158.29),(-439.08,178.36)),
 (3.05,0,(-475.15,170.43),(-467.91,191.6)),
 (2.99,0,(-521.78,35.53),(-491.27,20.46)),
 (2.88,0,(-527.72,10.03),(-519.3,35.55)),
 (2.87,0,(-525.26,6.35),(-504.64,.07)),
 (3.16,0,(-503.81,1.11),(-491.07,21.77)),
 (3.08,0,(-346.31,-108.76),(-332.04,-87.92)),
 (3.01,0,(-372.11,-90.59),(-356.14,-68.04)),
 (3.12,0,(-354.23,-67.88),(-332.16,-83.21)),
 (3.13,0,(-193.13,-212.77),(-185.72,-180.04)),
 (3.04,0,(-213.82,-164.15),(-190.12,-177.91)),
 (2.96,0,(-220.6,-198.23),(-209.44,-166.57)),
 (3.21,0,(3.13,-203.65),(21.76,-202.4)),
 (3.08,0,(-77.86,-207.64),(-63.61,-208.26)),
 (3.19,0,(122.71,-227.36),(122.52,-192.78)),
 (3.16,0,(125.63,-195.92),(164.13,-197.94)),
 (3.31,0,(125.47,-237.1),(164.28,-236.92)),
 (3.14,0,(159.94,-235.92),(168.52,-237.49)),
 (3.31,0,(128.47,-120.87),(128.51,-100.35)),
 (3.48,0,(126.64,-11.37),(125.44,10.31)),
 (3.41,0,(124.98,-11.72),(164.7,-12.01)),
 (3.34,0,(125.7,10.56),(163.81,10.27)),
 (2.29,0,(-136.81,215.84),(-126.27,215.66))
]
refuges=[
 sh.Polygon([(142.621,-134.62),(143.781,-131.3),(148.43,-116.24),(148.711,-109.56),(147.25,-113.12),(142.834,-116.68)]),
 sh.Polygon([(142.94,-51.06),(144.454,-49.71),(148.614,-35.08),(149.11,-17.01),(148.497,-14.884),(143.145,-20.025)]),
 sh.Polygon([(143.171,55.237),(144.68,56.93),(148.83,73.2),(149.64,120.92),(150.04,198.61),(149.04,200.16),(144.11,200.04)]),
 sh.Polygon([(-423.41,283.62),(-421.87,282.49),(-458.23,176.01),(-459.88,172.51),(-461.95,172.47)]).buffer(.39),
 sh.Polygon([(-466.91,154.21),(-468.06,153.26),(-498.31,62.77),(-505.97,36.47),(-504.85,35.84),(-501.11,44.58),(-465.3,150.87)]),
 sh.Polygon([(-400.442,309.319),(-332.59,276.59),(-282.25,252.48),(-281.87,254.06),(-351.41,287.53),(-399.23,310.01)]),
 sh.Polygon([(-228.38,230.56),(-221.8,227.74),(-201.28,225.47),(-181.81,225.12),(-166.47,225.98),(-191.96,227.37),(-205.81,227.64),(-221.79,228.87)]),
 sh.Polygon([(-99.78,225.98),(-94.43,224.61),(-52.37,224.27),(-49.26,225.18),(-55.22,226.22)]),
 sh.Polygon([(-13.16,224.37),(108.52,222.36),(116.21,223.41),(7.17,225.41)]),
]
# A series of splitter islands on Sand Hill Road, with left-turn pockets
# rather than one continuous central barrier.
for a,b,r in [(42,68,.78),(94,232,1.25),(295,397,1.4),(471,579,1.31),(607,639,.8),(670,744,1.48)]:
    refuges.append(substring(routes['hill'],a,b).buffer(r,quad_segs=6))

# Remove every intersection and both islands at each end of a crosswalk
# from the median masks before tracing white/yellow lines.
clear=union([L([a,b]).buffer(.5*w+.527,quad_segs=4) for w,n,a,b in crossings]+[
    P(x,z).buffer(r,quad_segs=12) for x,z,r in [
     (-410.87,313.02,19.5),(-254.72,239.37,17.),(-30.92,225.21,16.24),
     (-458.31,174.68,14.),(-512.86,15.124,17.72),(-352.401,-90.377,15.4),
     (-203.87,-189.87,16.68),(-70.68,-220.3,11.1),(11.5,-214,13.8),
     (145.58,-209.44,23.78),(145.68,-110.78,12.4),(145.95,-.7,12.61),
     (146.9,222.4,23.97)]])
islands=union([sh.make_valid(g) for g in refuges]).intersection(belt).difference(clear)
islands=union([p for p in polygons(islands.buffer(-.22).buffer(.22,quad_segs=3)) if p.area>1.14])
all_ramps=[]
for w,n,a,b in crossings:
    direction=np.array(b)-a
    d=np.linalg.norm(direction)
    direction/=d
    # Continue past the first asphalt/intersection point even on skew
    # corners. Terminate just short of the private paving and textured pads.
    line=L([a-direction*2.2,b+direction*2.2])
    slab=line.buffer(w*.527,cap_style=2)
    roadway=line.intersection(paved.intersection(belt))
    if roadway.is_empty:
        raise ValueError((a,b))
    piece=max(lines(roadway),key=lambda l:l.length)
    x,z=piece.coords[0]
    u,v=piece.coords[-1]
    for j,(point,unit) in enumerate([((x,z),-direction),((u,v),direction)]):
        A=np.array(point)
        pad=L([A-.063*unit,A+2.613*unit]).buffer(w*.405,cap_style=2)
        if not side.intersection(pad).area>1.86:
            continue
        # Intersect the paving and rough pad with the available curb.
        # Use one height plane per cut ramp so the avatar follows the fall.
        shape=side.intersection(pad)
        if all_ramps:
            shape=shape.difference(union(all_ramps))
        for part in polygons(shape):
            if part.area<.62:
                continue
            all_ramps.append(part)
            ring=coords(part.exterior,True)
            warning=L([A+.26*unit,A+.87*unit]).buffer(min(1.02,w*.346),cap_style=2)
            pad=[coords(h.exterior,True) for h in polygons(part.buffer(-.033).intersection(warning))]
            plan['ramps'].append([ring,*np.round(A,3),*np.round(unit,5),pad])
    if piece.length>3:
        padding=.413 if n else .211
        seg=substring(piece,padding,piece.length-padding)
        plan['cross'].append([*coords(seg)[0],*coords(seg)[-1],w,n])
        roadside=roadside.union(slab.buffer(1.33,quad_segs=3))

ramps=union(all_ramps)
grass=side.difference(roadside).buffer(-.31).buffer(.31,quad_segs=3)
walk=side.difference(grass).difference(ramps)
layer('walk',walk)
layer('grass',grass)
layer('island',islands)
for kind,geom in [('curb',paved.boundary.intersection(belt).difference(ramps.buffer(.049)) ),
                  ('lip',islands.boundary)]:
    for line in lines(sh.line_merge(geom.simplify(.028))):
        plan[kind].append(coords(line))

def mark(route,offset,w=.105,dash=0,period=0,color=0):
    lane=route.offset_curve(offset,quad_segs=5) if offset else route
    for line in lines(lane.intersection(belt).difference(clear).difference(islands.buffer(.124))):
        if line.length>1.18:
            plan['lines'].append([coords(line.simplify(.04)),w,dash,period,color])

# Offset to the right in the street frame. The inner yellow pair is
# continuous through a turn pocket, and breaks at the limit lines.
for name,route in routes.items():
    if name=='real':
        for s in [-1,1]:
            mark(route,s*13.48,.127)
            for lane in [6.466,9.92]:
                mark(route,s*lane,.124,2.778,9.744)
            mark(route,s*3.04,.123,color=1)
        for a,b in [(42,83),(94,165),(179,253),(279,339),(516,578)]:
            for s in [-1,1]:
                mark(substring(route,a,b),s*.099,.098,color=1)
    else:
        out={'quarry':9.02,'arboretum':8.21,'hill':7.75}[name]
        for s in [-1,1]:
            mark(route,s*.132,.102,color=1)
            mark(route,s*(4.129 if name=='hill' else 4.781),.11,2.717,9.033)
            mark(route,s*out,.11)
# White limit lines just behind the crosswalk, on the approaching side.
for x,z,u,v,w,n in plan['cross']:
    direction=np.array([u-x,v-z])
    length=np.linalg.norm(direction)
    if length<10.45:
        continue
    direction/=length
    perp=np.array([-direction[1],direction[0]])
    for sign in [-1,1]:
        base=np.array([x+u,z+v])*.5-sign*perp*(w*.5+.94)
        a=base+sign*direction*1.03
        b=base+sign*direction*(length*.5-.637)
        for line in lines(L([a,b]).intersection(belt).intersection(paved).difference(islands.buffer(.31))):
            if line.length>=2.08:
                plan['lines'].append([coords(line),.33,0,0,2])
# Set each mast back from the curb on the far side of its crossing.
# Avoid placing a steel post in the middle of a ramp's warning tile.
from shapely.ops import nearest_points
pole_area=walk.buffer(-.41).union(grass.buffer(-.34)).difference(ramps.buffer(.5))
for chain in survey['exits'].values():
    pole_area=pole_area.difference(L(chain).buffer(1.44))
bearings=[
    (-.016,1.568,10.97,15.27),(-.015,1.649,11.31,9.39),
    (-.417,1.437,11.52,9.49),(-.442,1.217,11.41,11.55),
    (1.237,-.396,10.95,7.67),(-.489,1.241,9.63,10.47),
    (-.596,.847,9.74,7.),(-.531,1.261,10.57,6.82),
    (.018,1.567,12.65,15.21),(1.558,-.027,15.67,6.19)]
for i,((a,b,x,z,r,t),(u,v,w,k)) in enumerate(zip(survey['junctions'],bearings)):
    for j,(az,width,radius) in enumerate([(u,w,r),(v,k,t)]):
        for direction in [1,-1]:
            if (i,j,direction) in [(0,0,-1),(8,0,-1),(9,1,-1)]:
                continue
            U=direction*np.array([math.cos(az),math.sin(az)])
            V=np.array([-U[1],U[0]])
            q=np.array([x,z])+U*(radius+1.23)+V*(width+.688)
            base=nearest_points(P(q),pole_area)[1]
            axis=a in ['Quarry Road','Sand Hill Road']
            dx,dz=base.coords[0]
            arr=np.dot(np.array([dx-x,dz-z]),V)
            plan['standards'].append([round(dx,3),round(dz,3),round(math.atan2(U[0],-U[1]),5),
                round(min(-4.06,3.987-arr),3),axis if not j else not axis,a if j else b])
            pole_area=pole_area.difference(base.buffer(2.16))
if __name__=='__main__':
    print({k:len(v) for k,v in plan.items()})
    print('area',round(belt.area),'walk',round(walk.area),'grass',round(grass.area),'median',round(islands.area))
    path=work/'src/stanfordCenter/paving.js'
    with path.open('w') as f:
        f.write('// Generated by geo/stanford/avenues.py in site metres.\n')
        for k,v in plan.items():
            f.write('export const '+k+'=[\n')
            for g in v:
                f.write(json.dumps(g,separators=(',',':'))+',\n')
            f.write(']\n')
