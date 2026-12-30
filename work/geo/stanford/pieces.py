"""Small batches of panels, extrusions and circular sections in a local frame.

Axes are right handed. +y is up. Each box and tube supplies its own crease
normals and each textured face has a shared top-left to bottom-right chart.
"""
from collections import defaultdict
import io
import math

import numpy as np
from PIL import Image, ImageDraw, ImageFont


def picture(im):
    buf=io.BytesIO()
    im.save(buf,'PNG')
    return buf.getvalue()


def print_word(im,label,rect,ink=(246,243,225),stroke=0):
    # Rasterize signs at their physical aspect before the final resample.
    face=ImageFont.load_default(size=192)
    a,b,c,d=face.getbbox(label,stroke_width=stroke)
    run=Image.new('L',(c-a+4,d-b+4))
    ImageDraw.Draw(run).text((2-a,2-b),label,font=face,stroke_width=stroke,fill=255)
    x,y,w,h=rect
    im.paste(ink,(x,y,x+w,y+h),run.resize((w,h),Image.Resampling.LANCZOS))


def unit(v):
    return v/np.maximum(1.e-12,np.linalg.norm(v,axis=-1,keepdims=True))


def panels(axis,origin,corners,rgb,finish,uv=None):
    raw=np.asarray(corners).reshape(-1,4,3)
    p=np.einsum('...j,ji->...i',raw,axis)+origin
    n=unit(np.cross(p[:,1]-p[:,0],p[:,3]-p[:,0]))
    if uv is not None:
        finish={**finish,'uv':np.broadcast_to(uv,(len(p),4,2)).reshape(-1,2)}
    ix=np.arange(len(p))[:,None,None]*4+np.array([[0,1,2],[2,3,0]])
    colors=np.array(rgb,dtype=np.uint8)
    if colors.ndim==2:
        colors=np.repeat(colors,4,axis=0)
    if colors.ndim==3:
        colors=colors.reshape(-1,3)
    return p.reshape(-1,3),np.repeat(n,4,axis=0),ix.reshape(-1,3),colors,finish


def strip(a,b,y,h):
    """Quad across the line from a to b in the horizontal plane."""
    return [(a[0],y,a[1]),(b[0],y,b[1]),(b[0],y+h,b[1]),(a[0],y+h,a[1])]


def along(c,w,d=0.):
    x,z=c
    return np.array(c)*w+np.array([-z,x])*d


class Pieces:
    def __init__(self,origin,axis):
        self.origin=origin
        self.axis=axis
        self.plain=defaultdict(list)
        self.maps={}
        self.art=defaultdict(list)

    def palette(self,key,im,finish='printed metal',roughness=.68):
        self.maps[key]=dict(name=finish,sheet=picture(im),
                            pbrMetallicRoughness={'roughnessFactor':roughness})

    def face(self,shape,rgb,finish='powder coated metal'):
        self.plain[finish].append((shape,rgb))

    def print_face(self,shape,key,left=0.,top=0.,right=1.,bottom=1.):
        self.art[key].append((shape,[(left,bottom),(right,bottom),(right,top),(left,top)]))

    def run(self,here,dir_x,w,y,h,key,depth=0.):
        a=here+along(dir_x,-.5*w,depth)
        b=here+along(dir_x,.5*w,depth)
        self.print_face(strip(a,b,y,h),key)

    def box(self,here,w,d,y,h,rgb,dir_x=(1.,0.),finish='powder coated metal'):
        a,b,c,e=(here+along(dir_x,i*.5*w,j*.5*d) for i,j in [(-1,1),(1,1),(1,-1),(-1,-1)])
        front=strip(a,b,y,h)
        back=strip(c,e,y,h)
        self.face(front,rgb,finish)
        self.face(back,rgb,finish)
        self.face((front[3],front[2],back[3],back[2]),rgb,finish)
        self.face((back[1],back[0],front[1],front[0]),rgb,finish)
        self.face((front[1],back[0],back[3],front[2]),rgb,finish)
        self.face((back[1],front[0],front[3],back[2]),rgb,finish)

    def tube(self,a,b,r,rgb,sides=8,end_radius=None,caps=True,finish='brushed metal'):
        a,b=np.array(a),np.array(b)
        axis=unit(b-a)
        guide=np.array([1,0,0]) if abs(axis[0])<.77 else np.array([0,0,1])
        x=unit(np.cross(axis,guide))
        z=np.cross(axis,x)
        angles=np.arange(sides)*math.tau/sides
        ring=np.cos(angles)[:,None]*x+np.sin(angles)[:,None]*z
        lo=a+r*ring
        hi=b+(r if end_radius is None else end_radius)*ring
        for j in range(sides):
            self.face((lo[j-1],lo[j],hi[j],hi[j-1]),rgb,finish)
        if caps:
            for row in [lo[::-1],hi]:
                for i in range(1,sides-1,2):
                    self.face((row[0],row[i],row[i+1],row[min(i+2,sides-1)]),rgb,finish)

    def pole(self,pt,y,h,r,rgb,*args,**kwargs):
        u,v=pt
        self.tube([u,y,v],[u,y+h,v],r,rgb,*args,**kwargs)

    def finish(self):
        for key,f in self.plain.items():
            points,rgb=zip(*f)
            yield panels(self.axis,self.origin,points,rgb,dict(name=key))
        for key,f in self.art.items():
            points,uv=zip(*f)
            yield panels(self.axis,self.origin,points,[255,255,255],self.maps[key],uv)
