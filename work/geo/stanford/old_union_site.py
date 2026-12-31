"""Old Union and Tresidder, in metres from the White Memorial Fountain.

+u points along Lasuen Mall toward the post office. +v points from
Old Union to the bookstore. Keep every walking surface on the terrain
triangles. The two patios and the threshold of the court are on slopes.
"""
from functools import lru_cache
from pathlib import Path
import json

import numpy as np
import shapely as sh

from gltf import Model, origin as campus, turn
from pieces import Pieces, along, unit
from streetscape import faces
from underlay import surface_mesh


origin = np.array([-2079.081,0.,901.078])
angle = -.408504
cos,sin = np.cos(angle),np.sin(angle)
axis = np.array([[cos,0.,sin],[0.,1.,0.],[-sin,0.,cos]])
pool = np.array([.3412,-52.5842])
iron = (50,47,44)
timber = (137,80,45)
cream = (210,186,148)
stone = 'dressed travertine'
trim = 'gallery carving'
bronze = 'gallery metal'


def local(p):
    return np.einsum('...j,kj->...k',p-origin,axis)


def world(p):
    return np.einsum('...j,jk->...k',p,axis)+origin


def point(q,y):
    return (q[0],y,q[1])


def radial(a):
    return np.array([np.cos(a),np.sin(a)])


def circle(n,rotation=0.):
    a = rotation + np.arange(n)*(2.*np.pi/n)
    return np.column_stack((np.cos(a),np.sin(a)))


def seats():
    return json.loads(Path(__file__).with_name('old_union_seats.json').read_text())


class Joinery(Pieces):
    def __init__(self):
        super().__init__(origin,axis)

    def beam(self,a,b,d,w,h,c,material=trim):
        # Rectangular member between two points. The section is normal to
        # its axis, so raked seat backs and stays keep their true thickness.
        a,b = np.array(a),np.array(b)
        r = unit(np.cross(b-a,point(d,0.)))
        u = unit(np.cross(r,b-a))
        if np.dot(u,point(d,0.))<0:
            u = -u
        ring = np.array([i*w*.5*u+j*h*.5*r for i,j in ((-1,-1),(1,-1),(1,1),(-1,1))])
        for k in range(4):
            v,t = ring[k-1],ring[k]
            self.face((a+v,a+t,b+t,b+v),c,material)
        self.face(a+ring[::-1],c,material)
        self.face(b+ring,c,material)

    def finish(self):
        for p,n,t,c,m in super().finish():
            a,b,d = p[t.T]
            cross = np.cross(b-a,d-a)
            # Strip the unused halves of three-cornered panels.
            keep = np.einsum('ij,ij->i',cross,cross)>1.e-17
            if keep.any():
                yield p,n,t[keep],c,m


class Terrain:
    def __init__(self):
        parts = []
        model = Model('ground/terrain.glb')
        for _,part,_ in model.parts():
            attrs,tri = model.arrays(part)
            p = local(np.einsum('ij,jk->ik',attrs['POSITION'],turn)+campus+[0.,6.8,0.])
            u,_,v = p.T
            inside = (u>-184.)&(u<53.)&(v>-186.)&(v<4.)
            parts.append(p[tri[inside[tri].any(axis=1)]])
        self.shapes,self.planes,_ = surface_mesh(np.vstack(parts))
        self.grid = sh.STRtree(self.shapes)

    def __call__(self,q):
        p = np.asarray(q)
        x,z = np.atleast_2d(p).T
        i,j = self.grid.query(sh.points(np.atleast_2d(p)),predicate='intersects')
        h = np.full(len(x),-np.inf)
        a,b,c = self.planes[j].T
        np.maximum.at(h,i,x[i]*a+b+z[i]*c)
        if not np.isfinite(h).all():
            raise ValueError(f'Missing soil below Old Union or Tresidder at {q}')
        return h[0] if p.ndim==1 else h

    def pave(self,p,shape,rise,rgb,material='concrete',scale=None):
        ids = self.grid.query(shape,predicate='intersects')
        for i in sorted(ids):
            a,b,c = self.planes[i]
            for q in faces(self.shapes[i].intersection(shape)):
                x,z = q.T
                area = (x[1]-x[0])*(z[2]-z[0])-(x[2]-x[0])*(z[1]-z[0])
                if abs(area)<1.e-8:
                    continue
                if area>0.:
                    q = q[::-1]
                q = q[[0,1,2,2]]
                u,v = q.T
                y = a*u+b+c*v+rise
                xyz = np.column_stack((u,y,v))
                if scale is None:
                    p.face(xyz,rgb,material)
                else:
                    p.art[material].append((xyz,q/scale))

    def skirt(self,p,shape,rise,depth,rgb,material='concrete'):
        # A return on an exposed curb, split where the soil changes pitch.
        edges = shape.boundary
        for i in sorted(self.grid.query(edges,predicate='intersects')):
            a,b,c = self.planes[i]
            for line in sh.get_parts(self.shapes[i].intersection(edges)):
                if line.length<.001 or line.geom_type!='LineString':
                    continue
                ends = np.array(line.coords)
                u,v = ends.T
                z = a*u+b+c*v+rise
                for j in range(1,len(ends)):
                    x,y = ends[j-1:j+1]
                    l,h = z[j-1:j+1]
                    p.face((point(x,l-depth),point(y,h-depth),point(y,h),point(x,l)),rgb,material)


@lru_cache(maxsize=1)
def terrain():
    return Terrain()


def path(a,b,width):
    return sh.LineString([a,b]).buffer(width*.5,cap_style='flat')
