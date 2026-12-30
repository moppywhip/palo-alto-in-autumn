"""Flatwork and curb returns registered to the Stanford campus mesh.

These local details are part of the same index as the ground faces. Both
walking and route planning use their real heights, including the ramps.
"""
from collections import defaultdict
from math import sin, cos
import numpy as np
import shapely as sh
from shapely.ops import triangulate


def curve(p,q,r,s,n=12):
    a=np.linspace(0.,1.,n+1)[:,None]
    b=1-a
    return b**3*p+3*b*b*a*q+3*b*a*a*r+a**3*s


def faces(p):
    if p.is_empty or p.area<1.e-8:
        return
    if p.geom_type=='Polygon':
        vertices=np.asarray(p.exterior.coords)[:-1]
        if len(vertices)==3:
            yield vertices
        elif p.area>=p.convex_hull.area-1e-9:
            for i in range(2,len(vertices)):
                yield vertices[[0,i-1,i]]
        else:
            # Clip before triangulation so even the slender ends of a
            # curved kerb and the land between adjacent ramps survive.
            for q in triangulate(p):
                if p.covers(q):
                    yield np.asarray(q.exterior.coords)[:3]
                    continue
                part=p.intersection(q)
                if part.area>1.e-8 and part.area<p.area-1.e-8:
                    yield from faces(part)
    else:
        for g in p.geoms:
            yield from faces(g)


class Flatwork:
    name='junctions'
    def __init__(self,x,z,angle):
        self.origin=np.array([x,z])
        self.basis=np.array([[cos(angle),sin(angle)],[-sin(angle),cos(angle)]])
        self.geometry=defaultdict(list)

    def world(self,p):
        return np.einsum('...j,jk->...k',np.asarray(p),self.basis)+self.origin

    def location(self,p,y):
        p=np.asarray(p)
        xyz=np.empty((len(p),3))
        xyz[:,[0,2]]=self.world(p)
        xyz[:,1]=y(*p.T) if callable(y) else y
        return xyz

    def surface(self,p,y,material,color):
        if not isinstance(p,sh.Geometry):
            p=sh.Polygon(p)
        if not p.is_valid:
            raise ValueError(sh.is_valid_reason(p))
        for t in faces(p):
            pts=self.location(t,y)
            sign=np.linalg.det(t[1:]-t[0])
            self.geometry[material,color].append(pts[::-1] if sign>0 else pts)

    def lines(self,p,y,w,material,color):
        self.surface(sh.LineString(p).buffer(.5*w,cap_style='flat'),y,material,color)

    def rise(self,p,low,high,material,color):
        a=self.location(p,low)
        b=self.location(p,high)
        out=self.geometry[material,color]
        for i in range(1,len(p)):
            out.extend([(a[i-1],a[i],b[i]),(b[i],b[i-1],a[i-1])])

    def write(self):
        for (name,color),tris in self.geometry.items():
            pos=np.array(tris)
            normal=np.cross(pos[:,1]-pos[:,0],pos[:,2]-pos[:,0])
            l=np.linalg.norm(normal,axis=1)
            ok=l>1.e-9
            normal=normal[ok]/l[ok,None]
            pos=pos[ok].reshape(-1,3)
            if len(pos):
                ix=np.arange(len(pos),dtype='<u4').reshape(-1,3)
                rgb=[(color>>i)&255 for i in (16,8,0)]
                yield pos,normal.repeat(3,axis=0),ix,rgb,{'name':name}


class Palo(Flatwork):
    """Palo Road at Palm Drive. See 2025 county orthophotography."""
    def __init__(self):
        super().__init__(-551.38,69.13,-.4072)
        self.seam=sh.Polygon(self.world([[-13.,-12.5],[-13.,3.48],[12.74,3.48],[12.74,-12.5]]))

    def draw(self):
        x0,x1,z0,z1=-13.,12.74,-12.5,3.48
        soil='earth'
        road='ground_ddfad42e'
        path='ground_a76e1f4d'
        lime='ground_eb1b81ca'
        cement='concrete'
        white=0xd8d6c9
        # A down-grade through the dropped kerbs and level paving across
        # both travel lanes. The old survey had a rectangular T junction.
        self.surface(sh.box(x0,z0,x1,z1),.103,soil,0xa99a75)
        left=curve((-4.36,z0),(-4.984,-6.819),(-6.345,1.92),(-12.46,2.658))
        right=curve((2.86,z0),(3.97,-4.62),(7.476,1.89),(12.46,2.48))
        west=np.array([(x0,2.68),*left[::-1]])
        east=np.array([*right,(x1,2.48)])
        self.surface([*west,*east,(x1,z1),(x0,z1)],.124,road,0x777674)
        # Shoulders of the cycle way. The broad fans take the stripes to
        # the sloped pads without leaving an exposed earth triangle.
        def ramp(u,v):
            return .126+.062*np.clip((np.abs(u)-10.58)/1.91,0.,1.)
        self.surface([(x0,-3.26),(-11.45,-2.68),(-8.44,-3.32),(-6.53,-2.402),
                      (-9.8,1.72),(-11.57,1.49),(-12.67,.04),(x0,.114)],ramp,path,0x77726f)
        self.surface([(x1,-4.51),(x1,-1.397),(11.85,1.67),(9.03,.863),
                      (6.47,-2.21),(7.25,-3.71),(9.03,-3.29)],ramp,path,0x77726f)
        def curb_top(u,v):
            return .125+.119*np.clip((np.abs(v)-2.09)/.49,0.,1.)
        for edge in (west,east):
            line=sh.LineString(edge)
            outer=line.offset_curve(-.178)
            edge2=np.asarray(outer.coords)
            self.surface([*edge,*edge2[::-1]],curb_top,cement,0xb8afa0)
            self.rise(edge,.114,curb_top,cement,0x9f978b)
            self.rise(edge2[::-1],.092,curb_top,cement,0x948f83)
        self.lines([[3.336,-7.869],[3.527,-6.365],[3.949,-4.917],[4.442,-3.392],[5.201,-2.196]],
                   .132,.179,lime,white)
        # The raised bulb and the splitter sit between the different
        # crossing lengths, clear of the through line used by cyclists.
        bulb=sh.LineString([(-3.86,1.838),(.21,1.772)]).buffer(.594,quad_segs=7)
        splitter=sh.Polygon([(-2.643,-3.165),(-2.344,-6.528),(-2.085,-6.59),
                             (-1.176,-3.231)]).union(sh.Point(-1.886,-2.973).buffer(.764))
        for island in (bulb,splitter):
            rim=np.array(island.exterior.coords)
            self.rise(rim,.117,.242,cement,0xb7ad9b)
            self.surface(island,.242,cement,0xc6bca9)
            self.surface(island.buffer(-.112),.245,cement,0xa69b83)
        # Fifteen parallel bars, staggered where they leave the refuge.
        for i in range(15):
            a=-9.316+1.208*i
            b=-2.0 if i<12 else [-1.93,-1.014,.308][i-12]
            t=1.067 if 4<=i<=8 else 1.692 if i<4 else 1.9
            d=max(0.,(6-i)*.113)+(.189 if not i else 0)
            self.surface([(a-.337+d,b),(a+.334+d,b+.045),(a+.287,t),(a-.293,t-.028)],
                         .136,lime,white)
        # The median striping continues across the T junction.
        for offset in (0.,.300):
            self.lines([(-9.132,9.085+offset),(5.415,9.044+offset)],.133,.106,lime,0xdbb933)
        for j,(u,v,ang) in enumerate([(-10.308,-.299,.164),(8.747,-1.322,-.722)]):
            U,V=np.array([[cos(ang),sin(ang)],[-sin(ang),cos(ang)]])
            def pad(a,b):
                return np.array([u,v])+a*U+b*V
            self.surface([pad(-.74,-1.031),pad(.635,-1.031),pad(.691,1.07),pad(-.72,1.14)],
                         .141,cement,0xc1b7a3)
            bias=.271 if j==0 else -.281
            def warning(w,h):
                return [pad(bias-w,-h),pad(bias+w,-h),pad(bias+w,h),pad(bias-w,h)]
            self.surface(warning(.297,.954),.144,cement,0xdab24f)
            # Cast truncated domes with a matte top. Real spacing keeps
            # the pad legible at the height of the follow camera.
            for s in np.arange(-.248,.279,.059):
                for t in np.arange(-.884,.902,.059):
                    center=pad(bias+s,t)
                    corners=center+.013*np.array([[1,0],[.5,.866],[-.5,.866],[-1,0],[-.5,-.866],[.5,-.866],[1,0]])
                    self.rise(corners,.144,.15,cement,0xaa812f)
                    self.surface(corners[:-1],.15,cement,0xe5c672)


palo=Palo()
