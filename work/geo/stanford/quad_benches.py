"""Teak benches on either side of the palm walks. Shared with src/quadSeats.js."""
from functools import lru_cache
import json
from pathlib import Path

import numpy as np

from court_carving import atlas
from court_stone import noise
from memorial import axes, anchor
from pieces import Pieces, panels, unit


@lru_cache(None)
def teak():
    # Cut the grain parallel to each rail. Distort the fine bands around
    # the darker pores in the heartwood and bleach the raised edges.
    n=512
    rng=np.random.default_rng(189610)
    a=np.arange(n)[:,None]/n
    grain=noise(rng,n,512)
    wave=noise(rng,n,14)
    y=a+.0051*wave+.0037*noise(rng,n,7)+.00046*grain
    ring=(np.cos(np.pi*166.*y)+np.sin(np.pi*282.*y)+np.sin(np.pi*43.*a)**2)*3.05
    cell=rng.normal(size=340)
    dark=np.minimum(cell[np.floor(y*340.).astype(int)%340],0.)
    variation=3.2*grain+ring+8.08*dark+2.67*wave
    return atlas([179.,109.,59.]+variation[:,:,None],.041*grain+.076*dark,
                 (1800.,768.),.632,'weathered timber')


def rows():
    with Path(__file__).with_name('quad-seats.json').open() as file:
        doc=json.load(file)
    spacing=doc['spacing']*.5
    for x,d,side,y1,y2,_ in doc['pairs']:
        yield x-spacing,d,side,y1
        yield x+spacing,d,side,y2


class Seat:
    """Mortised rails, softened arrises and a slight rake to the back."""
    def __init__(self,x,d,side,y):
        self.origin=anchor+np.array([x,y,d])@axes
        self.axis=axes*np.array([side,1,-side])[:,None]
        self.bolts=Pieces(self.origin,self.axis)
        self.boards=[]
        self.rng=np.random.default_rng(int(400.*abs(x)+d))

    def timber(self,start,end,width,height,vertical=False):
        # Extrude a chamfered cross section along a single plank. UV
        # distances follow both the length and the full circumference.
        a,b=np.array(start),np.array(end)
        u=unit(b-a)
        v=unit(np.cross([0.,0.,1.] if vertical else [0.,1.,0.],u))
        w=np.cross(u,v)
        r=min(.005,.18*height)
        hx,hy=width*.5,height*.5
        section=np.array([(-hx+r,-hy),(hx-r,-hy),(hx,-hy+r),(hx,hy-r),
                          (hx-r,hy),(-hx+r,hy),(-hx,hy-r),(-hx,-hy+r)])
        edge=section[:,0,None]*v+section[:,1,None]*w
        start,end=a+edge,b+edge
        q=np.stack([start,np.roll(start,-1,0),np.roll(end,-1,0),end],axis=1)
        corners=np.array([[0,1,2,3],[0,3,4,7],[4,5,6,7]])
        chart=np.r_[0.,np.cumsum(np.linalg.norm(np.roll(edge,-1,0)-edge,axis=1))]
        uv=np.stack([np.tile([0.,0.,1.,1.],(8,1))*np.linalg.norm(a-b)/1.8,
                    np.column_stack((chart[:-1],chart[1:],chart[1:],chart[:-1]))/.768],axis=2)
        caps=section[corners]/.768
        uv=np.concatenate((uv,caps[:,::-1],caps))
        q=np.concatenate((q,start[corners[:,::-1]],end[corners]))
        tone=np.array([254.,251.,246.])*self.rng.uniform(.844,.992)
        self.boards.append((q,uv+self.rng.random(2),np.tile(tone,(len(q),1))))

    def build(self):
        for x in (-.903,.903):
            self.timber((x,-.045,.254),(x,.681,.254),.073,.074,True)
            self.timber((x,-.055,-.221),(x,1.013,-.353),.078,.074,True)
            self.timber((x,.138,-.239),(x,.138,.232),.045,.049)
            self.timber((x,.652,-.293),(x,.652,.295),.079,.056)
            self.timber((x,.362,-.27),(x,.362,.237),.063,.105)
            self.bolts.tube([x,.366,.291],[x,.366,.295],.013,[144,91,42],10,finish='gallery metal')
            self.bolts.tube([x,.928,-.302],[x,.928,-.295],.011,[153,102,50],10,finish='gallery metal')
        def rail(z,y,d,h,length=.871):
            self.timber((-length,y,z),(length,y,z),d,h)
        rail(-.255,.377,.049,.101)
        rail(.243,.377,.058,.096)
        for z in np.linspace(-.212,.244,7):
            rail(z,.451-.018*(1.-(z/.245)**2),.068,.032)
        rail(-.337,.918,.061,.086)
        rail(-.280,.478,.057,.064)
        for x in np.linspace(-.769,.769,13):
            self.timber((x,.498,-.281),(x,.887,-.334),.063,.030,True)
        q,uv,tone=map(np.concatenate,zip(*self.boards))
        yield panels(self.axis,self.origin,q,tone,teak(),uv)
        yield from self.bolts.finish()


def furniture():
    for placement in rows():
        yield from Seat(*placement).build()
