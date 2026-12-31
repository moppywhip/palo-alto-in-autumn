"""Green East, facing Meyer Green on Escondido Mall.

The two brick terraces meet at a shallow flight, with a level landing
in front of the library and a parallel bypass next to the Coupa grove.
Keep the surveyed precast bays, individual bronze letters, fountain
and the steps immediately surrounding it.
"""
from math import cos, sin, pi, tau
import numpy as np
import shapely as sh

from green_library_site import (
    Library, X, Z, at, survey, local, world, tinted, brass, bronze, carving, chalk,
    cream, fine, glass, iron, landing, lamp, metal, pane, sand, shadow,
    stone, trim, wood)
from green_library_court import patch
from green_library_print import setts
from green_library_front import banister
from green_library_labels import plaque
from green_library_garden import globe, hoop, bicycle
from pieces import along, strip

outward=(0.,-1.)
nosing=(215,197,164)
cement=(204,196,178)
dark=(54,52,49)
steel=(142,144,141)
south=22.786
centre=-79.3645
threshold=7.025
low=7.061
high=7.578
lower_edge=51.598
back=-90.755
court=-76.575
ramp_edge=-93.614
side=-73.466
left=39.101
rise=(high-low)/3
tread=.567
split=59.966
paving='East Wing brick'
texture_scale=1.783
ramp_start=42.585
ramp_end=54.647
ramp_slope=(high-low)/(ramp_end-ramp_start)

# Only remove the strip regraded by the independent path survey. Leave
# a few centimetres of overlap below the two lips and the building.
cuts=(
    (22.82,-90.7,left,-76.625),
    (left,-93.56,53.432,-73.527),
    (53.432,-76.652,61.364,-73.527),
    (36.548,-73.527,45.274,-67.015),
)


def pavement(p,x0,x1,z0,z1,y,left_height=None):
    """Rectangular fields in one continuous running bond."""
    lo=y if left_height is None else left_height
    p.print_face(((x0,lo,z1),(x1,y,z1),(x1,y,z0),(x0,lo,z0)),
                 paving,x0/texture_scale,z0/texture_scale,
                 x1/texture_scale,z1/texture_scale)


def edging(p,x0,x1,z0,z1,y,c=nosing):
    p.slab((x0+x1)*.5,(z0+z1)*.5,x1-x0,z1-z0,y,c,landing)


def terrace(p):
    pavement(p,22.681,left,back,court,low,threshold)
    pavement(p,22.695,24.926,court,-75.909,threshold+.005,threshold)
    pavement(p,left,lower_edge,back,side,low)
    pavement(p,left,ramp_start,ramp_edge,back,low)
    pavement(p,ramp_start,ramp_end,ramp_edge,back,high,low)
    # The broad steps make two mitred right angles where they wrap
    # around the square landing alongside the sunken pool.
    for j in range(3):
        x=lower_edge+tread*j
        z=court+tread*(3-j)
        far=split+tread*j
        y=low+rise*(j+1)
        edging(p,x,x+tread,back,z,y)
        edging(p,x+tread,far,z-tread,z,y)
        edging(p,far,far+tread,z-tread,side,y)
        for a,b in (((x,back),(x,z)),((x,z),(far,z)),((far,z),(far,side))):
            p.face(strip(a,b,y-rise,rise),(186,167,144),landing)
            delta=np.subtract(b,a)
            w=np.linalg.norm(delta)
            u=delta/w
            # Anti-slip strip and the pale bevel along the nosing.
            q=np.add(a,b)*.5
            for distance,depth,c in ((-.026,.036,(226,209,175)),(-.096,.031,(130,118,101))):
                r=q+along(u,0.,distance)
                p.slab(*r,w-.038,depth,y+.003,c,trim,u)
            for i in range(1,round(w/1.785)):
                r=q+along(u,-w*.5+i*w/round(w/1.785),-tread*.5)
                p.slab(*r,.009,tread-.01,y+.002,(151,137,122),trim,u)
    end=lower_edge+3*tread
    pavement(p,lower_edge,split,court+3*tread,side,low)
    pavement(p,end,ramp_end,back,court,high)
    pavement(p,ramp_end,80.412,ramp_edge,court,high)
    pavement(p,split+3*tread,80.412,court,side,high)
    # Tie the upper terrace across the narrow access lane at tree level.
    pavement(p,66.853,80.412,side,-72.615,high)
    # Continuous stone returns at exposed edges support the brick.
    for a,b,h in (
        ((22.71,-75.909),(24.926,-75.909),threshold),
        ((24.926,-75.909),(24.926,court),threshold+.005),
        ((24.926,court),(left,court),low),
        ((left,court),(left,side),low),
        ((left,side),(lower_edge,side),low),
        ((lower_edge,side),(split,side),low),
        ((split+3*tread,side),(66.853,side),high),
        ((66.853,side),(66.853,-72.615),high),
        ((66.853,-72.615),(80.412,-72.615),high),
        ((80.412,-72.615),(80.412,ramp_edge),high),
        ((80.412,ramp_edge),(ramp_end,ramp_edge),high)):
        p.face(strip(a,b,5.176,h-5.176-.009),cement,carving)
    # At the two outside corners all three returns are visible.
    for j in range(3):
        x=split+tread*j
        p.face(strip((x,side),(x+tread,side),6.612,low+rise*(j+1)-6.612),cement,landing)


def garden_steps(p):
    """One broad flight at the end of the walkway through the grove."""
    x0,x1=36.491,45.336
    foot=-70.612
    d=.524
    h=.123
    for j in range(3):
        z=foot-j*d
        y=low-h*(2-j)
        edging(p,x0,x1,z-d,z,y)
        p.face(strip((x0,z),(x1,z),y-h,h),cement,landing)
        p.slab((x0+x1)/2,z-.101,x1-x0,.034,y+.004,(131,119,104))
        for s in (x0,x1):
            p.face(strip((s,z-d),(s,z),6.36,y-6.36),nosing,carving)
    pavement(p,x0,left,side-.084,side,low)
    pavement(p,x0,x1,side,foot-d*3,low)
    edging(p,x0,x1,foot,-66.968,low-h*3)
    for s in (x0,x1):
        p.face(strip((s,side),(s,foot-d*3),6.17,low-6.17),cement,carving)
        p.face(strip((s,foot),(s,-66.968),6.164,low-h*3-6.164),cement,carving)


def garden_height(xz):
    x,z=xz.T
    # Sample the side walk itself across the lawn. Keep the place where
    # it meets the measured stair foot level across the full width.
    y=survey().sample(xz)+.048
    return y+np.clip((-z-64.146)/2.832,0.,1.)*(low-.369-y)


def walks():
    p=Library()
    p.palette(paving,setts((163,106,82),False),landing,.76)
    terrace(p)
    garden_steps(p)
    yield from p.finish()
    path=sh.LineString(((32.69,-12.654),(32.69,-14.946),
                        (33.75,-15.971),(38.522,-15.971),
                        (39.793,-17.477),(39.94,-44.086),
                        (40.021,-66.968)))
    path=path.buffer(1.126,quad_segs=4,cap_style='flat')
    centreline=path.buffer(-.126,join_style='mitre')
    yield from patch(path.difference(centreline),'lip',1.,height=garden_height,size=1.22)
    yield from patch(centreline,'aggregate',1.,height=garden_height,size=1.22)


def ramp_height(x):
    return low+max(0.,min(1.,(x-ramp_start)/(ramp_end-ramp_start)))*(high-low)


def railings(p):
    # Cast sidewall at the first planting bed. Its top is level while
    # the former ground falls away by more than a metre at the facade.
    for j in range(6):
        x=23.908+(j+.5)*2.512
        p.block(x,-76.397,2.508,.386,5.523,2.388,cement,stone)
        p.block(x,-76.397,2.508,.416,7.911,.076,(227,216,194),carving)
    for j in range(2):
        z=-75.627+j*1.307
        p.block(38.817,z,.405,1.301,6.295,1.617,cement,stone)
        p.block(38.817,z,.439,1.301,7.911,.076,(227,216,194),carving)
    for z in (back,ramp_edge):
        a,b=(ramp_start,z),(ramp_end,z)
        banister(p,a,b,low,high,8,metal)
        for sign in (-1.,1.):
            w=z+sign*.102
            p.face(((ramp_start,low-.121,w),(ramp_end,low-.121,w),
                    (ramp_end,high+.094,w),(ramp_start,low+.094,w)),cement,stone)
        p.face(((ramp_start,low+.094,z+.102),(ramp_end,high+.094,z+.102),
                (ramp_end,high+.094,z-.102),(ramp_start,low+.094,z-.102)),chalk,stone)
    p.face(strip((left,ramp_edge),(left,back),5.379,low-5.379),cement,carving)
    p.block((ramp_start+left)/2,ramp_edge,ramp_start-left,.186,
            low-.41,.901,cement,stone)
    for z in (back+1.014, -84.434):
        banister(p,(lower_edge-.12,z),(lower_edge+3*tread+.125,z),low,high,3,metal)


def recycle(p,x,z,ground):
    """Black slatted campus bins with a narrow rolled rim."""
    q=(x,z)
    p.pole(q,ground,.888,.304,dark,14,finish=metal)
    p.lathe(q,((.265,0.),(.312,.058),(.317,.121),(.317,.811),
               (.331,.85),(.331,.923),(.243,.96),(.174,.951),(.17,.862)),
            (72,70,64),fine,16,ground)
    for j in range(16):
        a=j*tau/16.
        p.box(q+along((cos(a),sin(a)),.32),.022,.056,ground+.104,.741,
              (47,48,42),(cos(a),sin(a)),trim)
    p.pole(q,ground+.886,.004,.17,(24,25,22),12,finish=trim)


def book_return(p,x,z):
    """Two steel drops to the right of the automatic door."""
    y=threshold+.018
    p.block(x,z,1.035,.812,y,.181,dark,metal,outward)
    p.block(x,z,1.121,.861,y+.129,.811,steel,metal,outward)
    p.block(x,z,1.152,.872,y+.917,.292,(175,176,166),metal,outward)
    p.block(x+.404,z,1.04,.101,y+.832,.447,(103,108,106),metal,outward)
    p.block(x+.455,z,.912,.016,y+.932,.196,(32,39,40),trim,outward)
    p.block(x+.499,z,.976,.126,y+.886,.041,steel,trim,outward)
    p.block(x,z,1.202,.945,y+1.201,.07,(199,196,176),metal,outward)
    plaque(p,(x+.439,z),outward,.75,y+.466,.152,'returns')


def fixtures():
    p=Library()
    railings(p)
    for z in (-77.337,-78.305):
        recycle(p,38.399,z,low-.005)
    book_return(p,24.323,-84.153)
    book_return(p,24.323,-85.429)
    # The middle of the landing is kept free for turnstile traffic.
    for x,z in ((37.17,-53.91),(42.745,-34.684),(37.418,-24.038),
                (36.828,-68.614),(60.613,-71.83),(69.287,-94.041)):
        globe(p,x,z,survey()(x,z))
    for j in range(7):
        x=30.055+j*1.219
        hoop(p,(x,-88.131),Z,low-.021)
    for j,r,paint in ((1,.172,(72,135,141)),(3,-.174,(130,49,54)),(4,.022,(178,131,77))):
        x=30.055+j*1.219+.204
        bicycle(p,(x,-88.08),(sin(r),cos(r)),low-.013,paint,j==3)
    yield from p.finish()


def patio_grove(plant,keys,bounds):
    # The kiosk terrace crosses an older hedge. Keep the outer band and
    # turn the remaining ironbark out from under the raised serving canopy.
    near=np.flatnonzero((abs(plant[:,0]+1810.)<62.)&(abs(plant[:,2]-964.)<53.))
    x,_,z=local(plant[near,:3]).T
    tags=plant[near,7]
    hedge=np.isin(tags,[k for name,k in keys.items()if name.startswith('hedge_')])
    interior=hedge&(x>59.3)&(x<72.3)&(z> -114.24)&(z< -93.67)
    keep=np.ones(len(plant),bool)
    keep[near[interior]]=False
    # Feed the ironbark through the new round tree well. Along the
    # glazing, turn the narrow sides of three crowns towards the glass.
    # Small changes in spacing keep both floors clear of hanging branches.
    for name,x0,z0,tx,tz,theta in (
        ('ironbark_1',66.350,-105.700,69.052,-105.79,0),
        ('ironbark_1',-.644,-140.448,-1.517,-140.448,-140),
        ('sweetgum_1',21.885,-74.593,21.885,-72.763,60),
        ('sweetgum_1',17.398,-73.652,17.398,-72.402,-105)):
        ids=near[(tags==keys[name])&(abs(x-x0)<.025)&(abs(z-z0)<.025)]
        if not len(ids):
            continue
        q=world([tx,survey()(tx,tz)-.013,tz])
        a,b,c,d=bounds
        if a<=q[0]<c and b<=q[2]<d:
            plant[ids,:3]=q
            u,v=plant[ids,4:6].T
            s,t=cos(theta*pi/180.),sin(theta*pi/180.)
            plant[ids,4]=u*s-v*t
            plant[ids,5]=u*t+v*s
        else:
            keep[ids]=False
    return plant[keep]
