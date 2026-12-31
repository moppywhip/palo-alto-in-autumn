"""Measured frame and building sections for the Memorial Church interior.

x is to the right looking from the Inner Quad to the chancel, z towards
the bronze doors. The line through the middle of the door, drum and apse
is about a degree off perpendicular to the surveyed face. Keep the frame
of the frontispiece in memorial.py so that its door clears the old stone.
"""
from math import pi, sin, cos, sqrt, hypot, tau
from collections import defaultdict
import json
from pathlib import Path

import numpy as np

from pieces import Pieces, along, revolve, strip
from memorial import axes, anchor

plan=json.loads(Path(__file__).with_name('memorial-plan.json').read_text())
frame=plan['frame']
a=frame['yaw']
axis = np.array(((cos(a),0.,sin(a)),(0.,1.,0.),(-sin(a),0.,cos(a))))
base = frame['y']
origin = np.array((frame['x'],base,frame['z']))
if np.linalg.norm(anchor-origin+(0.,base,0.))>.001 or np.dot(axes[2],axis[2])<.999:
    raise ValueError('Door and nave survey frames no longer agree')
crossing = -8.05
pier = 7.66
nave = 7.82
aisle = 10.585
inner = 22.785
wall = 28.16
apsis = -20.15
choir = -22.12
landing = .924
altar = 1.314
chapel = 7.84
wings = ((-1,14.52),(1,15.46))

# Finish IDs shared with mac/Memorial.metal. Keep walkable treads separate
# from the overhangs of the galleries and from the runners above the wood.
finishes = {
    'nave boards': -43, 'chancel marble': -44, 'narthex marble': -44,
    'chancel riser': -45, 'memorial wood': -46, 'fir boards': -47,
    'memorial runner': -48, 'memorial brass': -49, 'drum plaster': -50,
    'memorial pane': -51, 'glass figure': -52, 'memorial tesserae': -53,
    'memorial lamp_glass': -54, 'carved frieze': -55,
    'engraved glass': -56, 'leaded glass': -57,
    'gold mosaic': -58, 'memorial inscription': -59,
    'memorial carving': -17, 'memorial stone': -14, 'memorial detail': -18,
}

sand=(204,179,144)
limestone=(225,204,170)
shade=(172,142,108)
bead=(231,209,166)
marble=(242,232,213)
honey=(176,122,75)
walnut=(100,55,32)
oak=(124,66,31)
mahogany=(90,40,22)
fir=(157,87,43)
pitch=(57,35,28)
brass=(196,144,66)
gold=(218,163,75)
lead=(51,42,39)
stone='memorial stone'
carved='memorial carving'
metal='memorial brass'
timber='memorial wood'
detail='memorial detail'
runner='memorial runner'
X=(1.,0.)
Z=(0.,1.)


def line(a,b,n):
    return (a+(b-a)*i/n for i in range(n+1))


def pairs(values):
    it=iter(values)
    a=next(it)
    for b in it:
        yield a,b
        a=b


def point(p,y):
    return (p[0],y,p[1])


class Room(Pieces):
    def __init__(self):
        super().__init__(origin,axis)
        self.turned=defaultdict(list)

    def lathe(self,at,profile,c,material=stone,n=20):
        # Each pair is a radius and a height above the nave floor.
        p,nm,ix=revolve(profile,point(at,0.),n)
        self.turned[material].append((p,nm,ix,c))

    def finish(self):
        yield from super().finish()
        for name,objects in self.turned.items():
            pts,ns,ix,cols=[],[],[],[]
            k=0
            for p,n,i,c in objects:
                pts.append(p);ns.append(n);ix.append(i+k)
                cols.append(np.broadcast_to(c,p.shape))
                k+=len(p)
            yield (np.einsum('ij,jk->ik',np.vstack(pts),axis)+origin,
                   np.einsum('ij,jk->ik',np.vstack(ns),axis),
                   np.vstack(ix),np.vstack(cols),dict(name=name))

    def block(self,x,z,w,d,y,h,c=sand,material=stone,dir_x=X):
        self.box((x,z),w,d,y,h,c,dir_x,material)

    def slab(self,x,z,w,d,y,c,material,dir_x=X):
        self.face([point((x,z)+along(dir_x,a,b),y)
                   for a,b in [(-w*.5,d*.5),(w*.5,d*.5),(w*.5,-d*.5),(-w*.5,-d*.5)]],c,material)

    def partition(self,a,b,y,h,t=.18,c=sand,material=stone):
        dx,dz=np.subtract(b,a)
        r=hypot(dx,dz)
        self.box(np.add(a,b)*.5,r,t,y,h,c,(dx/r,dz/r),material)

    def rod(self,a,b,y,r,c=brass,material=metal,n=8):
        self.tube(point(a,y),point(b,y),r,c,n,caps=False,finish=material)

    def arc(self,q,u,y,r,t,front,c=bead,material=carved,back=None,
            end=pi,start=0.,n=24):
        """Archivolt on a vertical plane. +90 from u is towards the visitor."""
        def profile(a):
            dx,dy=cos(a),sin(a)
            def at(s,z):
                return (q[0]+s*dx*u[0]-z*u[1],y+s*dy,q[1]+s*dx*u[1]+z*u[0])
            pts=[at(r,front),at(r+t,front)]
            if back is not None:
                pts.extend((at(r+t,back),at(r,back)))
            return pts
        for a,b in pairs(map(profile,line(start,end,n))):
            self.face((a[0],a[1],b[1],b[0]),c,material)
            if back is not None:
                self.face((a[1],a[2],b[2],b[1]),c,material)
                self.face((a[3],a[0],b[0],b[3]),c,material)
                self.face((a[2],a[3],b[3],b[2]),c,material)

    def section(self,q,u,w,y,h,c=sand,material=stone,offset=0.):
        a=q+along(u,-.5*w,offset)
        b=q+along(u,.5*w,offset)
        self.face(strip(a,b,y,h),c,material)

    def surround(self,q,u,spring,r,top,reach,c=sand,n=24,both=False):
        """Shape the arched opening in a wall up to the next string course."""
        def end(a,h):
            x=r*cos(a)
            at=q+along(u,x,h)
            return point(at,spring+r*sin(a)),point(at,top)
        for a,b in pairs(line(0.,pi,n)):
            A,B=end(a,reach)
            C,D=end(b,reach)
            E,F=end(a,-reach)
            G,H=end(b,-reach)
            self.face((A,B,D,C),c,stone)
            self.face((A,C,G,E),shade,stone)
            if both:self.face((E,G,H,F),c,stone)

    def annulus(self,at,r,width,y,c,material,first=0.,last=tau,n=48):
        def edge(a):
            u=(cos(a),sin(a))
            return [point((at[0]+u[0]*s,at[1]+u[1]*s),y) for s in (r,r+width)]
        for (a,b),(d,e) in pairs(map(edge,line(first,last,n))):
            self.face((a,d,e,b),c,material)

    def band(self,at,r,y,h,c,material,first=0.,last=tau,n=48):
        for a,b in pairs(line(first,last,n)):
            self.face(strip((at[0]+r*cos(b),at[1]+r*sin(b)),
                            (at[0]+r*cos(a),at[1]+r*sin(a)),y,h),c,material)


def train_garden(models,plants):
    """Preserve the oak, plum and tall privet in the two narrow courts.
    Keep their boughs and the wind envelope outside the aisle windows.
    """
    from courtyard import train_crown
    close = (abs(plants[:,0]-origin[0])<37.) & (abs(plants[:,2]-origin[2])<37.)
    for i in np.flatnonzero(close):
        plant = plants[i]
        x,y,z = axis @ (plant[:3]-origin)
        if 3.0 < z < inner and aisle < abs(x) < 22.:
            clearance = np.copysign(aisle+.212,x)-x
            train_crown(models,plant,axis,np.array([clearance,0.]))


def floor():
    p=Room()
    p.slab(0,(inner+28.52)*.5,2*aisle+.24,28.52-inner,0.,(219,205,181),'narthex marble')
    # The last tread turns slightly to meet the straight cross hall.
    p.slab(0,28.505,1.538,.103,.0012,(170,148,123),'narthex marble')
    lower=crossing-chapel
    p.slab(0,(inner+lower)*.5,2*aisle+.24,inner-lower,0.,honey,'nave boards')
    for s,w in wings:
        p.slab(s*(w+aisle+.12)*.5,crossing,w-aisle-.12,2*chapel,0.,honey,'nave boards')
        p.annulus((s*w,crossing),0.,chapel+.10,0.,honey,'nave boards',
                  -.5*pi*s,pi-.5*pi*s,n=42)
        p.slab(s*11.42,2.646,1.43,5.712,0.,honey,'nave boards')
    p.slab(0,.5*(lower+apsis),2*8.58,lower-apsis,0.,honey,'nave boards')
    p.slab(0,5.24,1.812,34.39,.008,(159,32,37),runner)
    # Seven curved risers. Carry the runner all the way up the stair,
    # over the riser faces and the rounded edge of every tread.
    for i in range(7):
        r=10.27-.348*i
        h=(i+1)*.132
        a=.917+.032*i
        p.annulus((0,choir),r-.348,.348,h,marble,'chancel marble',pi/2-a,pi/2+a,62)
        p.band((0,choir),r,h-.132,.132,(221,207,187),'chancel riser',pi/2-a,pi/2+a,62)
        p.annulus((0,choir),r-.044,.054,h+.004,(204,170,112),detail,pi/2-a,pi/2+a,62)
        for j in range(-6,6):
            def step(k,R):
                x=k*.151
                return (x,choir+sqrt(R*R-x*x))
            a1,b1=step(j,r+.009),step(j+1,r+.009)
            c1,d1=step(j,r-.35),step(j+1,r-.35)
            p.face(strip(a1,b1,h-.132,.146),(135,26,32),runner)
            p.face([point(t,h+.014) for t in (a1,b1,d1,c1)],(177,34,43),runner)
    # Level crossing in front of the rail with narrow border stones.
    p.annulus((0,choir),0,7.834,landing,marble,'chancel marble',.35,pi-.35,62)
    p.slab(0,apsis+.33,14.94,1.41,landing,marble,'chancel marble')
    for j in range(3):
        h=landing+.13*(j+1)
        z=apsis+.97-.324*j
        p.slab(0,z-.162,15.17,.325,h,marble,'chancel marble')
        p.section((0,z),X,15.17,h-.13,.13,(226,208,178),'chancel riser')
        p.slab(0,z-.162,1.817,.327,h+.01,(160,30,35),runner)
        p.section((0,z+.005),X,1.817,h-.124,.134,(133,27,33),runner)
    p.annulus((0,apsis),0.,7.951,altar,marble,'chancel marble',pi,2*pi,48)
    yield from p.finish()
