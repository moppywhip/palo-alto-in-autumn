"""Lay out the two banks of angled parking on the sloping Oval.

Coordinates are metres along Palm Drive. The lane runs counterclockwise.
Read the road itself to keep the short tapers and the bend at the coach
turnout. County orthophotos (2025) establish the usable portions, the
angle of parking and breaks in the runs. No imagery ships with the game.
"""
import math
import random
import numpy as np
import shapely as sh
from streetscape import Flatwork


class Oval(Flatwork):
    def __init__(self):
        self.bearing=-.408504
        super().__init__(-1968.68675,693.45,self.bearing)
        self.bays=[]
        self.streets=[]
        self.rng=random.Random(377889)

    def local(self,xyz):
        return np.einsum('...j,ij->...i',xyz[...,[0,2]]-self.origin,self.basis)

    def collect(self,part,vertices,ix,name):
        if name!='ground_e112303d' or part!=1510:
            return
        gray=vertices['c'][ix[:,0],0]
        data=vertices['p'][ix].astype(np.float64)
        x,z=self.local(data.mean(axis=1)).T
        keep=(gray<132)&(x>213)&(x<560)&(abs(z)<91)
        self.streets.extend(data[keep])

    def map(self):
        if not self.streets:
            return False
        tri=np.array(self.streets)
        xy=self.local(tri)
        # Discard vertical road returns. Solve the remaining pavement
        # planes once for height at any marking or tyre contact point.
        m=np.concatenate([xy,np.ones((len(xy),3,1))],axis=2)
        ok=abs(np.linalg.det(m))>.00001
        self.planes=np.linalg.solve(m[ok],tri[ok,:,1,None])[:,:,0]
        self.faces=sh.polygons(xy[ok])
        self.tree=sh.STRtree(self.faces)
        self.shape=sh.union_all(sh.buffer(self.faces,.001)).simplify(.012)
        return True

    def rim(self,x,s,out):
        ray=sh.LineString([(x,19*s),(x,76*s)])
        z=sh.get_coordinates(self.shape.intersection(ray))[:,1]
        return s*(np.max(z*s) if out else np.min(z*s))

    def paint(self,a,b,w=.104):
        # Clip every painted segment to its road faces. A single flat
        # quad cuts into the asphalt or hovers above it on the camber.
        line=sh.LineString([a,b]).buffer(w/2,cap_style='flat')
        for j in sorted(self.tree.query(line,predicate='intersects')):
            clip=sh.intersection(line,self.faces[j])
            if clip.area>1.e-6:
                u,v,c=self.planes[j]
                self.surface(clip,lambda x,z:u*x+v*z+c+.009,'road_chalk',0xe8e2cb)

    def band(self,s,out,start,end,count,likelihood,angle=.485):
        # The measured carriageway narrows by almost five metres at
        # the end of each row. Only extend into the full width.
        marks=[]
        for x in np.linspace(start,end,count+1):
            z=self.rim(x,s,out)
            dx=.97
            e=self.rim(x+dx,s,out)-self.rim(x-dx,s,out)
            a=math.atan2(e,2*dx)+s*(math.pi/2-angle)*(1 if out else -1)
            unit=np.array([math.cos(a),math.sin(a)])
            head=np.array([x,z])-unit*.17
            marks.append((head,unit))
            self.paint(head,head-4.652*unit)
        for (q,u),(r,v) in zip(marks,marks[1:]):
            d=(u+v)/np.linalg.norm(u+v)
            n=np.array([-d[1],d[0]])
            if abs((r-q)@n)<2.42 or abs((r-q)@n)>3.61:
                continue
            if self.rng.random()>likelihood:
                continue
            pos=(q+r)*.5-d*(2.26+self.rng.uniform(-.055,.111))+n*self.rng.uniform(-.066,.066)
            angle=math.atan2(d[1],d[0])+self.rng.uniform(-.031,.031)
            if self.rng.random()<.081:
                angle+=math.pi
            key=self.rng.choice([0,0,0,1,2,2,2,2,3,4,5,6,6,8,8,9,10,11])
            shade=self.rng.choice([0xf4f1ea,0xfcfaf6,0xe4e6e7,0x23252c,0x24292e,
                                   0x465059,0x757b80,0xbec4c7,0x9ca9ae,0x263c59,
                                   0x8b2629,0x526453,0xcab9a5])
            x,z=self.world(pos)
            self.bays.append([round(float(x),4),round(float(z),4),
                              round(angle+self.bearing,5),key,shade])

    def draw(self):
        if not self.map():
            return
        self.band(-1,True,268.3,391,41,.91)
        self.band(-1,False,280,383.8,34,.89)
        self.band(-1,False,391.1,438.3,16,.43)
        self.band(1,False,308.1,351.2,14,.86)
        self.band(1,False,388.1,439.8,18,.47)
        self.band(1,True,310.5,424.7,38,.83)
        # Hatching for the coach stop at the low side of the Oval.
        for i in range(6):
            u=i*.649
            self.paint([301.6+u,56.27+.133*u],[302.8+u,57.8+.439*u],.108)
