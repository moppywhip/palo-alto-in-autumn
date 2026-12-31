"""Survey frame and shared sections for Green Library.

The front elevation is slightly askew to the Quad. Looking in from the
1934 fountain, x points right (toward Meyer Green), z points back to the
fountain. Heights are on the same datum as the outdoor walking surfaces.
"""
from collections import defaultdict
import json
from pathlib import Path
from functools import lru_cache
from math import cos, sin, pi, tau

import numpy as np
import shapely as sh
from PIL import Image, ImageDraw

from gltf import Model, turn, origin as campus
from pieces import Pieces, along, revolve, strip, typeset

west = 'buildings/w232805680-bing-wing.glb'
east = 'buildings/w232805660-green-library-east-wing.glb'
coupa = 'buildings/w232805662-coupa-caf.glb'
# Exact camera and chair registration for the JavaScript crowd compiler.
seats = json.loads(Path(__file__).with_name('green-library-seats.json').read_text())
x0,z0,angle = seats['frame']
origin = np.array((x0,0.,z0))
axis = np.array(((cos(angle),0.,sin(angle)),(0.,1.,0.),(-sin(angle),0.,cos(angle))))
X = (1.,0.)
Z = (0.,1.)
entry = 6.77
upper = 11.72
door = -1.93
arches = (-9.523,0.,9.523)
fountain = np.array((-.158,32.359))
rotunda = -42.32
lane = -22.576
first_bay = -15.41684
bay = 4.9037

# Hard edges provide body and camera collision. Fine profiles, signs,
# metalwork and mouldings have the trim code used by CampusWalk.
stone = 'dressed travertine'
carving = 'carved travertine'
plaster = 'museum plaster'
marble = 'veined stone'
wood = 'wood'
metal = 'brushed metal'
trim = 'gallery carving'
fine = 'gallery metal'
lamp = 'gallery lamp_glass'
lettering = 'gallery print'
glass = 'clear glazing'
landing = 'garden walkway'
pane = (54,255,0)
sand = (201,178,143)
cream = (224,204,171)
chalk = (235,218,189)
shadow = (162,136,103)
sienna = (153,89,53)
oak = (177,117,71)
walnut = (98,55,34)
ebony = (61,42,33)
bronze = (71,57,42)
brass = (181,139,77)
satin = (221,179,111)
iron = (48,46,42)
silk = (252,230,183)
cardinal = (135,43,46)


def local(points):
    return np.einsum('...i,ji->...j',points-origin,axis)


def world(points):
    return np.einsum('...i,ij->...j',points,axis)+origin


def at(q,y):
    return (q[0],y,q[1])


def tinted(c,v):
    return tuple(min(255,max(0,int(x*v))) for x in c)


def schedule(title,lines=(),tint=bronze,ink=chalk,width=640):
    """Small cast-metal markers. Keep type within the bevel."""
    h=130+69*len(lines)
    im=Image.new('RGB',(width,h),tint)
    draw=ImageDraw.Draw(im)
    draw.rectangle((7,7,width-8,h-8),outline=tinted(ink,.77),width=3)
    w=min(width-61,len(title)*55)
    typeset(im,title,((width-w)//2,37,w,56),ink,spacing=12)
    for j,text in enumerate(lines):
        y=125+j*69
        w=min(width-61,len(text)*30)
        typeset(im,text,((width-w)//2,y,w,36),ink)
    return im


def corners(x,z,w,d,u=X):
    return [(x,z)+along(u,i*w*.5,j*d*.5) for i,j in ((-1,1),(1,1),(1,-1),(-1,-1))]


class Library(Pieces):
    def __init__(self):
        super().__init__(origin,axis)
        self.profiles=defaultdict(list)

    def block(self,x,z,w,d,y,h,c=sand,kind=stone,u=X):
        self.box((x,z),w,d,y,h,c,u,kind)

    def slab(self,x,z,w,d,y,c,kind=trim,u=X):
        self.face([at(v,y) for v in corners(x,z,w,d,u)],c,kind)

    def mat(self,x,z,w,d,y,key,u=X,repeat=(1.,1.),start=(0.,0.)):
        self.print_face([at(v,y) for v in corners(x,z,w,d,u)],key,
                        *start,start[0]+repeat[0],start[1]+repeat[1])

    def sign(self,q,u,w,y,key,title,lines=(),tint=bronze,ink=chalk,h=None,depth=.024):
        if key not in self.maps:
            self.palette(key,schedule(title,lines,tint,ink),lettering)
        if h is None:
            h=w*(130+69*len(lines))/640
        self.box(q+along(u,0.,depth*.5),w+.026,depth,y-.013,h+.026,tint,u,trim)
        self.run(q,u,w,y,h,key,depth+.003)

    def beam(self,a,b,y,h,t,c,kind=stone):
        v=np.subtract(b,a)
        w=np.linalg.norm(v)
        self.box(np.add(a,b)*.5,w,t,y,h,c,v/w,kind)

    def wire(self,a,b,r,c=brass,kind=fine,sides=7):
        self.tube(a,b,r,c,sides,caps=False,finish=kind)

    def lathe(self,q,section,c,kind=carving,n=16,y=0.):
        pos,norm,ix=revolve(section,at(q,y),n)
        self.profiles[kind].append((pos,norm,ix,c))

    def arch(self,q,u,spring,r,thick,c,front=0.,back=None,kind=carving,
             start=0.,stop=pi,n=18):
        """Archivolt with pointed or radiused segments in the local wall."""
        def ring(a):
            dx,dy=cos(a),sin(a)
            def pt(radius,z):
                t=q+along(u,dx*radius,z)
                return at(t,spring+dy*radius)
            return (pt(r,front),pt(r+thick,front)) if back is None else (
                pt(r,front),pt(r+thick,front),pt(r+thick,back),pt(r,back))
        a=ring(start)
        for i in range(n):
            b=ring(start+(stop-start)*(i+1)/n)
            self.face((a[0],a[1],b[1],b[0]),c,kind)
            if back is not None:
                for j in (1,2,3):
                    k=(j+1)%4
                    self.face((a[j],a[k],b[k],b[j]),c,kind)
            a=b

    def fan(self,q,u,spring,r,c,kind=plaster,n=18):
        def ray(i):
            a=i*pi/n
            return at(q+along(u,r*cos(a)),spring+r*sin(a))
        for i in range(0,n,2):
            self.face((at(q,spring),ray(i),ray(i+1),ray(min(i+2,n))),c,kind)

    def vault(self,q,u,spring,r,top,depth,c=cream,kind=plaster,n=18):
        """Spandrel and soffit of a true through arch with two finished faces."""
        def end(i):
            a=i*pi/n
            high=spring+r*sin(a)
            x=r*cos(a)
            v=q+along(u,x,depth*.5)
            t=q+along(u,x,-depth*.5)
            return at(v,high),at(v,top),at(t,top),at(t,high)
        a=end(0)
        for i in range(n):
            b=end(i+1)
            self.face((a[0],a[1],b[1],b[0]),c,kind)
            self.face((a[2],a[3],b[3],b[2]),c,kind)
            self.face((a[3],a[0],b[0],b[3]),tinted(c,.90),kind)
            a=b

    def merged(self):
        yield from super().finish()
        for name,turns in self.profiles.items():
            p,n,ix,colors=zip(*turns)
            start=np.cumsum([0]+[len(a) for a in p[:-1]])
            faces=np.vstack([v+i for i,v in zip(start,ix)])
            rgb=np.vstack([np.broadcast_to(c,a.shape) for a,c in zip(p,colors)])
            yield world(np.vstack(p)),np.einsum('ij,jk->ik',np.vstack(n),axis),faces,rgb,dict(name=name)

    def finish(self):
        # Omit collapsed triangle halves at the axes of turned details
        # and where the last course of masonry reaches a springing line.
        for pos,norm,ix,rgb,mat in self.merged():
            a,b,c=pos[ix.T]
            area=np.cross(b-a,c-a)
            keep=np.einsum('ij,ij->i',area,area)>1.e-18
            if keep.any():
                yield pos,norm,ix[keep],rgb,mat


class Grade:
    """Query the local terrain and the independent pavement layers together.

    Slopes under the narrow paths and between the two wings differ by
    over a metre. Keep the courtyards joined even on the steep side.
    """
    def __init__(self):
        parts=[]
        for name in ('ground/terrain.glb','ground/sol-land-memorial-court-terrain-00.glb',
                     'ground/ground-bundle-png.glb'):
            src=Model(name)
            for node,part,_ in src.parts():
                if 'terrain' not in name and node not in (4,174,999,1529):
                    continue
                v,ix=src.arrays(part)
                p=local(np.einsum('ij,jk->ik',v['POSITION'],turn)+campus+[0.,6.80,0.])
                x,y,z=p.T
                mask=(x>-100)&(x<117)&(z>-191)&(z<99)
                parts.append(p[ix[mask[ix].any(axis=1)]])
        tri=np.vstack(parts)
        a,b,c=tri.transpose(1,0,2)
        n=np.cross(b-a,c-a)
        good=abs(n[:,1])>.000001
        self.index=sh.STRtree(sh.polygons(tri[good][:,:,(0,2)]))
        self.planes=-n[good]/n[good,1,None]
        self.planes[:,1]=-np.sum(a[good]*self.planes,axis=1)

    def sample(self,xz):
        pts=np.atleast_2d(xz)
        i,j=self.index.query(sh.points(pts),predicate='intersects')
        a,b,c=self.planes[j].T
        height=np.full(len(pts),-np.inf)
        np.maximum.at(height,i,a*pts[i,0]+b+c*pts[i,1])
        if not np.isfinite(height).all():
            raise ValueError('Missing ground below Green Library',pts[~np.isfinite(height)][:3])
        return height

    def __call__(self,x,z):
        return self.sample((x,z))[0]


@lru_cache(maxsize=1)
def survey():
    return Grade()
