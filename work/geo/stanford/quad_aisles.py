"""The palm walks from the Inner Quad gates to Lasuen and Lomita malls.

Use a positive station measured east or west of Memorial Church. A whole
cross section shares vertex positions between the asphalt, decomposed
granite and bark. The last section on each walk ends on a diagonal edge
of the retained survey.
"""
from dataclasses import dataclass

import numpy as np

from memorial import anchor, axes
from pieces import panels
from quad_finishes import blacktop, fines, soil, utility
from quad_walk import local, threshold


@dataclass(frozen=True)
class Aisle:
    sign: int
    start: float
    cross: float
    outer: float
    finish: float
    profile: tuple

    @property
    def east(self):
        return self.sign>0

    def depth(self,x):
        if self.east:
            return np.interp(x,[self.start,114.,136.,141.6],[66.4059,66.85,66.95,67.01])
        return 67.0146-.00043*(x-self.start)

    def front(self,x,side):
        """Front edge of arcade, positive side toward the Oval."""
        if self.east:
            return (74.529-.00422*(x-self.start) if side>0 else
                    60.324-.00273*(x-self.start))
        return (75.418-.00291*(x-98.992) if side>0 else
                60.364-.00272*(x-99.009))

    def grade(self,x):
        return np.interp(x,*np.transpose(self.profile))

    def floor(self,x,side):
        if not self.east:
            return 7.11 if side>0 else 7.12
        at_edge=[6.559,6.376] if side>0 else [6.649,6.502]
        return np.interp(x,[95.254,105.,114.,122.,130.,134.93,139.99],
                         [7.118,7.109,7.051,6.894,6.713,*at_edge])

    def height(self,x,d):
        y=self.grade(x)
        k=d-self.depth(x)
        fall=np.interp(x,[self.start,self.start+7.,self.finish],
                       [.00452 if self.east else .00626,.0015,-.0021])
        shoulder=y+np.clip(k,-2.50,2.50)*fall
        # Roll the outer edges up to the arcade sills. The gravel is nearly
        # level under the benches. Drainage is toward the lane.
        out=shoulder+.014*(np.abs(k)-2.50)
        for side in (-1,1):
            dist=(self.front(x,side)-self.depth(x))*side
            t=np.clip((k*side-3.7)/(dist-3.7),0.,1.)
            out=out*(1.-t)+self.floor(x,side)*t
        return np.where(np.abs(k)<2.50,shoulder,out)

    def cover(self):
        return 118.27 if self.east else 113.09

    def stations(self):
        s=[self.start,self.finish,self.start+.83,self.cover()-.63,self.cover()+.63]
        if self.east:
            s.extend([111.51,116.56,134.93])
        for centre,r in ((self.cross,1.57),(self.outer,1.64)):
            s.extend([centre-r-.28,centre-r,centre+r,centre+r+.28])
        for x in np.arange(self.start+2.1,self.finish-.2,1.49):
            if abs(x-self.cover())>.63 and min(abs(x-t) for t in s)>.26:
                s.append(x)
        return np.array(sorted(s))

    def strips(self,node,x):
        # Irregular borders come from wear. Keep the transition across
        # either footpath straight and clear of the lamp standards.
        rng=np.random.default_rng(node)
        mid=self.depth(x)
        q=(x[:-1]+x[1:])*.5
        cross=(abs(q-self.cross)<1.57)
        end=(abs(q-self.outer)<1.64)
        for side in (-1,1):
            front=self.front(x,side)
            curb=mid+side*2.5006+rng.uniform(-.031,.031,len(x))
            curb[0]=mid[0]+side*2.5006
            band=curb+side*(1.39 if side<0 else 1.76)+rng.uniform(-.1,.1,len(x))
            mulch=band+side*(.68 if side<0 else .51)+rng.uniform(-.057,.057,len(x))
            # The paired benches sit on deeper pads of compacted fines.
            pads=np.abs(x-self.cross)<(13.7 if self.east else 15.4)
            if side>0:
                mulch[pads]+=.88 if self.east else .33
            rows=[]
            for i,d in enumerate((mid,mid+side*1.26,curb,band,mulch,front)):
                row=np.column_stack((self.sign*x,self.height(x,d),d))
                if i<=2:
                    threshold(node,row,slice(0,1))
                else:
                    row[0,0]=self.sign*self.start
                rows.append(row)
            for k,(a,b) in enumerate(zip(rows,rows[1:])):
                p=np.stack((a[:-1],a[1:],b[1:],b[:-1]),axis=1)
                if self.sign*side<0:
                    p=p[:,::-1]
                if k==0 and side==self.sign:
                    inset=abs(q-self.cover())<.001
                    assert inset.sum()==1
                    yield utility,1.26,p[inset]
                    yield blacktop,7.21,p[~inset]
                elif k<=1:
                    yield blacktop,7.21,p
                else:
                    yield blacktop,7.21,p[cross|end]
                    which=(~cross)&(~end)
                    if k==2:
                        yield fines,1.75,p[which]
                    elif k==3:
                        # Behind the paired seats the compacted shoulder
                        # extends another half metre to the rear legs.
                        seats=(np.abs(q-self.cross)<(13.2 if self.east else 15.25))
                        yield fines,1.75,p[which&seats]
                        yield soil,1.68,p[which&~seats]
                    else:
                        yield soil,1.68,p[which]

    def tie(self):
        if self.east:
            return np.array([[141.62462,6.32886,64.50834],[140.1912,6.37141,69.49217]])
        return np.array([[-142.61462,7.01360,64.49662],[-144.67698,6.95921,69.49677]])


aisles={
    999:Aisle(1,95.2536,114.046,136.92,139.86,
              ((95.2536,6.992),(102.3,7.024),(106.,7.011),(114.,6.92),
               (123.,6.745),(130.,6.592),(137.,6.467),(141.625,6.329))),
    1007:Aisle(-1,98.3101,116.38,139.97,141.94,
               ((98.3101,6.9679),(104.,6.98),(111.,6.955),(116.4,6.954),
                (125.,6.995),(135.,6.942),(138.,6.963),(142.6,6.98)))
}


def retain(node,v,ix):
    lane=aisles[node]
    x,_,d=local(v['p'])[ix].transpose(2,0,1)
    x*=lane.sign
    old=((x>lane.start-.047)&(x<(141.64 if lane.east else 144.7))&
         (d>59.9)&(d<75.45)).all(1)
    if old.sum()!=(52 if lane.east else 54):
        raise ValueError('Changed outer gate pavement at '+str(node))
    return ix[~old]


def subgrade(coords):
    x,_,d=local(coords).T
    passages=(np.abs(np.abs(x)-115.5)<5.)&(d>18.)&(d<117.)
    coords[passages,1]=np.minimum(coords[passages,1],6.861)
    for lane in aisles.values():
        s=x*lane.sign
        near=((s>=lane.start-4.)&(s<lane.finish+3.)&(d>51.)&(d<84.))
        if near.any():
            ceiling=lane.grade(s[near])-.122
            coords[near,1]=np.minimum(coords[near,1],ceiling)


def pavement():
    for node,lane in aisles.items():
        strips={}
        ends=[]
        x=lane.stations()
        for make,scale,p in lane.strips(node,x):
            if not len(p):
                continue
            if make==utility:
                # Share the neighbouring asphalt vertices, including the
                # crossfall. The drain replaces a square of the surface.
                uv=p[:,:,[0,2]].copy()
                uv[:,:,0]=(uv[:,:,0]-lane.sign*lane.cover())/scale+.5
                uv[:,:,1]=(uv[:,:,1]-lane.depth(abs(p[:,:,0])))*lane.sign/scale
                yield panels(axes,anchor,p,[255]*3,utility(not lane.east),uv)
                continue
            strips.setdefault((make,scale),[]).append(p)
            if make==blacktop:
                ends.extend(p[-1][abs(abs(p[-1,:,0])-lane.finish)<.001])
        # Triangulate the exit fan against the unmodified outside edge.
        a,b,c,d,e=sorted(set(map(tuple,ends)),key=lambda p:p[2])
        lo,hi=lane.tie()
        fan=np.array([[a,lo,b,b],[b,lo,c,c],[c,lo,hi,d],[d,hi,e,e]])[:,::lane.sign]
        p,n,f,c,mat=panels(axes,anchor,fan,[255]*3,blacktop(),fan[:,:,[0,2]]/7.21)
        k=int(lane.sign<0)
        yield p,n,f[[k,2+k,4,5,6+k]],c,mat
        for (make,scale),parts in strips.items():
            p=np.concatenate(parts)
            yield panels(axes,anchor,p,[255]*3,make(),p[:,:,[0,2]]/scale)
