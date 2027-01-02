"""The two courts, the rise to Jane Stanford Way and the approach from Sapp."""
from math import cos, sin, pi

import numpy as np
from PIL import Image

from bing_garden import cane, soil
from coda import (
    anchor, axis, cream, glass, landing, level, model,
    north, pane, sapling, silver, south, trim)
from green_library_garden import bicycle, hoop
from green_library_site import Library
from pieces import Pieces, strip

# Sections of the three walks in order of increasing z. The first and last
# sections overlap the existing paving. The stair at (-8.69,18.29) is in
# node 1007 of the survey. Its seventh tread ends in midair at z=20.20.
# Match that tread, the high walk turning west and the sidewalk at 45.30.
# (z, left x, right x, height)
approach = (
    (20.17,-10.64,-6.74,-2.133),
    (23.91,-10.64,-6.74,-1.94),
    (25.36,-10.64,-6.74,-1.85),
    (27.60,-10.64,-6.74,-1.665),
    (30.75,-10.64,-6.74,-1.595),
)
terrace = (
    (23.91,-6.74,4.18,-1.94),
    (25.36,-6.74,4.18,-1.85),
    (27.60,-6.74,4.18,-1.665),
    (30.75,-6.74,4.18,-1.595),
    (31.52,-4.35,4.18,-1.591),
    (32.88,-1.45,4.18,-1.589),
    (33.86,-.55,4.18,-1.592),
    (34.44,-.18,4.18,-1.587),
    (40.45,-.18,4.18,-1.537),
    (43.60,-.18,4.18,-1.504),
    (45.43,-.73,4.73,-1.487),
)
# The corner of the tile-roofed east wing steps back at the landing.
return_walk = tuple((z,4.18,7.53,h) for z,_,_,h in terrace[:7])
garden_court = (
    (south,-7.88,3.49,level),
    (2.84,-9.09,3.49,level),
    (6.39,-10.72,3.49,level),
    (8.02,-11.75,3.49,level),
    (9.51,-13.0,3.49,level),
    (10.85,-14.46,3.49,level),
    (12.04,-16.02,3.49,level),
    (13.06,-17.82,3.49,level),
    (14.26,-17.82,3.49,-3.038),
    (16.37,-17.82,3.49,-3.168),
)
north_court = (
    (-43.21,-12.82,3.38,-2.789),
    (-41.10,-12.82,3.38,-2.855),
    (-38.46,-12.05,3.38,level),
    (-34.63,-10.56,3.38,level),
    (-29.82,-9.05,3.38,level),
    (-24.10,-8.26,3.38,level),
    (-18.15,-7.85,3.38,level),
    (north,-7.85,3.38,level),
)


def paving():
    """Buff precast pavers in a half bond, with a few darker courses."""
    rng = np.random.default_rng(389)
    v,u = np.mgrid[:384,:384]
    u = (u+48*(v//48))%384
    stone = rng.normal(0.,5.,(8,4))[v//48,u//96]
    stone += rng.normal(0.,4.9,u.shape)
    stone -= 42.*((u%96==0)|(v%48==0))
    stone += 9.*((u%96==1)|(v%48==1))
    return Image.fromarray(np.uint8(stone[...,None]+[196,179,154]))


def edge(row,i):
    z,_,_,h = row
    return (row[i],h,z)


def walk():
    p = model()
    p.palette('pavers',paving(),landing)
    for rows in (garden_court,north_court,approach,terrace,return_walk):
        for a,b in zip(rows,rows[1:]):
            face = [edge(b,1),edge(b,2),edge(a,2),edge(a,1)]
            p.art['pavers'].append((face,np.array(face)[:,::2]/3.6))
    # The ground under the enclosed link is the pre-construction lawn.
    # Cover the entire first floor, including the thickness of the returns.
    p.face([(-22.1,level,south),(3.42,level,south),
            (3.42,level,north),(-22.1,level,north)],(185,178,162),'bing terrazzo')
    yield from p.finish()


def sides(p,rows,i,bottom=-3.34):
    for a,b in zip(rows,rows[1:]):
        x,h,z = edge(a,i)
        u,k,t = edge(b,i)
        wall = ((x,bottom,z),(u,bottom,t),(u,k,t),(x,h,z))
        p.face(wall if i==2 else wall[::-1],(165,148,126),'stone')


def guard(p,rows,i):
    """Brushed posts and narrow glass returns on the high side of the path."""
    for a,b in zip(rows,rows[1:]):
        lo,hi = np.array(edge(a,i)),np.array(edge(b,i))
        steps = int(np.ceil(np.linalg.norm(hi-lo)/1.34))
        for j in range(steps):
            x = lo+(hi-lo)*(j/steps)
            y = lo+(hi-lo)*((j+1)/steps)
            p.tube(x,x+[0,1.02,0],.023,silver,6,caps=False)
            p.tube(x+[0,1.02,0],y+[0,1.02,0],.028,silver,6,caps=False)
            p.face([x+[0,.09,0],y+[0,.09,0],y+[0,1.,0],x+[0,1.,0]],pane,glass)
    p.pole(edge(rows[-1],i)[::2],rows[-1][-1],1.02,.023,silver,6,caps=False)


def deck(p):
    # The cut covers the south garden below the elevated path. Provide
    # vertical end walls so a low camera cannot see underneath the walk.
    sides(p,approach[:4],1)
    sides(p,approach[:2],2)
    sides(p,terrace[3:],1)
    sides(p,terrace[6:],2)
    sides(p,return_walk,2)
    sides(p,north_court,1)
    sides(p,garden_court,1)
    flight = ((16.377,-10.64,-6.74,-3.157),(19.652,-10.64,-6.74,-2.191))
    guard(p,flight+approach[:3],1)
    guard(p,flight+approach[:2],2)
    guard(p,terrace[6:-1],2)
    for row in (terrace[0],return_walk[0],return_walk[-1]):
        z,a,b,h = row
        p.face(strip((a,z),(b,z),-3.31,h+3.31),(168,153,129),'stone')
    # Half-height parapet between the upper court and the bamboo well.
    p.box((-1.27,24.016),10.96,.21,-1.96,.57,(180,164,140),finish='stone')
    p.box((-1.27,24.016),11.04,.27,-1.39,.061,cream,finish='stone')
    for x in (-6.58,-3.99,-1.33,1.22,4.07):
        p.pole((x,24.016),-1.36,.476,.021,silver,6)
    p.tube((-6.64,-.886,24.016),(4.14,-.886,24.016),.032,silver,8)
    # Mark the first and last riser without moving any of the stair nosings.
    for v,h in ((16.432,-3.044),(19.719,-2.134)):
        p.box((-8.69,v),3.71,.054,h-.008,.011,(88,84,73),finish=trim)


def bamboo(p,x,z,w,d,h,n,rng):
    """Deep-faced planter with a seat ledge facing the court."""
    p.box((x,z),w,d,-3.31,h+3.31,(196,179,154),finish='stone')
    p.box((x,z),w+.09,d+.09,h,.081,(220,210,189),finish='stone')
    p.box((x,z),w-.29,d-.29,h+.081,.012,(89,70,51),finish='ornamental gravel')
    # The same cane sections as at Bing, rooted on this planter's soil.
    stems = Pieces(anchor+[0,h+.088-soil,0],axis)
    for j in range(n):
        a = x+rng.uniform(-.35,.35)*w
        b = z+rng.uniform(-.34,.34)*d
        lean = rng.uniform(-.38,.38,2)
        cane(stems,np.array([a,b]),rng.uniform(1.86,3.98),lean,rng.uniform(.78,1.31),rng)
    yield from stems.finish()


def west_bed(p,rng):
    """Follow the diagonal cut in the old ground at the west end of the steps.

    The survey drops from the sloping lawn onto the level paving along
    the segment (-23.18,18.21) to (7.59,33.95). Close that edge with a
    sloping planting bed and a separate stone seat facing the court.
    """
    def edge_at(x):
        dx = x+23.18
        return x,-2.398+.041*dx,18.252+.5116*dx
    a,b = -23.18,-10.713
    for x,u in zip((a,-20.,-16.),(-20.,-16.,b)):
        l,r = edge_at(x),edge_at(u)
        front = (x,l[1],16.838),(u,r[1],16.838)
        p.face((l,r,*front[::-1]),(89,70,51),'ornamental gravel')
        for i,j in ((l,r),front):
            p.face(((i[0],-3.31,i[2]),(j[0],-3.31,j[2]),j,i),
                   (182,161,131),'stone')
            p.tube(i,j,.052,cream,6)
        for _ in range(4):
            v,h,z = edge_at(rng.uniform(x+.25,u-.25))
            stem = Pieces(anchor+[0,h-soil,0],axis)
            root = np.array([v,rng.uniform(17.22,z-.355)])
            cane(stem,root,rng.uniform(2.12,3.53),rng.uniform(-.34,.34,2),.93,rng)
            yield from stem.finish()
    for x in (a,b):
        x,h,z = edge_at(x)
        p.face(strip((x,16.838),(x,z),-3.31,h+3.31),(182,161,131),'stone')
    p.box(((a+b)*.5,16.627),b-a,.438,-3.31,.512,(187,167,141),finish='stone')
    p.box(((a+b)*.5,16.627),b-a,.489,-2.798,.068,cream,finish='stone')


def tree_grate(p):
    """Cast slats set into the last sloping course beside the young tree."""
    x,z = sapling
    a,b = garden_court[-2:]
    def ring(phase,r,lift):
        t = z+r*sin(phase)
        h = a[3]+(t-a[0])/(b[0]-a[0])*(b[3]-a[3])
        return x+r*cos(phase),h+lift,t
    for i in range(40):
        u,v = i*pi/20,(i+1)*pi/20
        for low,high,lift,gap,color in (
            (.015,.636,.006,0.,(71,62,48)),
            (.196,.589,.011,.037,(102,100,90)),
            (.579,.636,.014,0.,(130,123,103)),
        ):
            p.face((ring(u+gap,low,lift),ring(v-gap,low,lift),
                    ring(v-gap,high,lift),ring(u+gap,high,lift)),color,trim)


def bikes():
    # Use the campus hoop, commuter and step-through bicycles from Green
    # Library. These pieces are drawn directly in the CoDa court frame.
    p = Library()
    p.origin,p.axis = anchor,axis
    colors = ((68,106,109),None,(173,86,47),(44,52,56),None,(128,43,33))
    for j,paint in enumerate(colors):
        q = np.array([-8.15,-37.36+1.252*j])
        hoop(p,q,(1.,0.),level)
        if paint:
            angle = .078*sin(5*j)+(pi if j%2 else 0.)
            bicycle(p,q+(.054,.16),(cos(angle),sin(angle)),level,paint,j%2==0)
    yield from p.finish()


def garden():
    p = model()
    deck(p)
    tree_grate(p)
    rng = np.random.default_rng(1909)
    yield from west_bed(p,rng)
    for bed in (
        (-1.67,20.69,9.71,5.4,-2.55,12),
        (2.29,5.75,1.32,7.62,-2.59,7),
        (2.32,-22.67,1.36,9.28,-2.56,7),
        (-7.11,-23.24,1.12,8.05,-2.56,6),
    ):
        yield from bamboo(p,*bed,rng)
    yield from p.finish()
    yield from bikes()
