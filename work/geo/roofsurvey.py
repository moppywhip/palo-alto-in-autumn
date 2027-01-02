"""Find planar roof surfaces in the 3DEP building returns.

Return density varies considerably between parcels. A point near an eave
may be on a tree, a wall, or the porch. Vote on complete planes in a
coordinate frame parallel to the surveyed walls before fitting a ridge.
"""
from base import *
from roofplan import axis
from math import sin,cos,pi,hypot,atan2
from scipy.spatial import cKDTree
from scipy import ndimage as ndi
import shapely as sh
from dataclasses import dataclass
import time

@dataclass
class Surface:
    axis:int
    slope:float
    intercept:float
    support:np.ndarray
    def at(self,pts):return pts[...,self.axis]*self.slope+self.intercept
    @property
    def bounds(self):
        return np.r_[self.support[:,:2].min(axis=0),self.support[:,:2].max(axis=0)]

class Survey:
    def __init__(self,path='geo/roofs.npy', *, bounds=None):
        # A small infill survey needs only returns near its outlines. Keep
        # the same record order as the full survey without constructing a
        # second citywide point index in memory.
        cloud=np.load(path,mmap_mode='r' if bounds is not None else None)
        if bounds is not None:
            west,north,east,south=bounds
            x,z=cloud[:,0],cloud[:,1]
            cloud=cloud[(x>=west)&(x<=east)&(z>=north)&(z<=south)]
        self.cloud=cloud
        if not np.isfinite(self.cloud).all():raise ValueError('Invalid point')
        self.index=cKDTree(self.cloud[:,:2])
    def building(self,rec):
        p=np.reshape(rec[4],(-1,2))
        pts=self.cloud[self.index.query_ball_point(p.mean(axis=0),np.max(np.linalg.norm(p-p.mean(axis=0),axis=1))+.45)]
        return Building(rec,p,pts)

class Building:
    def __init__(self,rec,p,pts):
        self.record=rec
        self.id=rec[0]
        self.origin=np.rint((p.max(axis=0)+p.min(axis=0))*50)*.01
        a=axis(rec[4])
        # The lot stage can later choose a different front doorway. Keep
        # the fixed roof-plan axis in both the fit and the runtime.
        self.angle=a+round((rec[9][0]-a)/(pi/2))*(pi/2)
        self.R=np.array([[cos(self.angle),-sin(self.angle)],[sin(self.angle),cos(self.angle)]])
        self.W=np.einsum('ij,jk->ik',p-self.origin,self.R)
        self.geom=Polygon(self.W).buffer(0)
        self.polygon=self.geom.simplify(.115)
        self.limits=np.array(self.polygon.bounds)
        self.area=self.polygon.area
        points=np.einsum('ij,jk->ik',pts[:,:2]-self.origin,self.R)
        self.cloud=np.c_[points,pts[:,2]][sh.contains_xy(self.geom.buffer(.139),*points.T)]
        self.planes=[]
        self.inliers=[]
    def inspect(self):
        print('%s • %d sqm • %d returns'%(self.id,self.area,len(self.cloud)),self.limits.round(1),self.angle)
        print('xy',np.round(self.W,1).reshape(-1).tolist())
        for f in self.planes:
            print(' %s %+.2f %5.2f x%-3d'%('uv'[f.axis],f.slope,f.intercept,len(f.support)),f.bounds.round(2))
    def fit(self):
        if len(self.cloud)<12:return
        data=self.cloud[self.cloud[:,2]>2.22]
        if len(data)<10:return
        # A return far below its neighbours is probably on a vertical surface.
        nn=min(8,len(data))
        dist,near=cKDTree(data[:,:2]).query(data[:,:2],k=nn)
        H=data[near,2]-data[:,2:3]
        good=(np.sum((H>dist*1.03+.41)&(dist<2.37),axis=1)<2)
        # Reject isolated loud hits as well as points on the ground.
        good&=(np.sum((H< -dist*1.22-.59)&(dist<2.5),axis=1)<4)
        data=data[good]
        ang=np.arange(-31,32)/24
        ang=ang[(abs(ang)>=.164)|(ang==0)]
        slopes=np.r_[ang,ang[ang!=0]]
        dims=np.zeros(len(slopes),dtype=int)
        dims[len(ang):]=1
        # Height accumulator at 8 cm. Smooth over several bins to allow for
        # irregular shingles and the pitch quantisation used in the vote.
        bias=1+.1*np.minimum(1,abs(slopes)*3)
        bias*=1-.263*np.maximum(abs(slopes)-.86,0)
        found=[]
        while len(data)>=7 and len(found)<min(19,2+int(self.area/21)):
            z=data[:,2]-slopes[:,None]*data[:,dims].T
            offset=z.min()
            zindex=np.int32((z-offset)*12)
            stride=zindex.max()+1
            zindex+=np.arange(len(slopes))[:,None]*stride
            hist=np.bincount(zindex.ravel(),minlength=stride*len(slopes)).reshape((-1,stride))
            bins=ndi.convolve1d(hist.astype(float),[.19,.7,1,.7,.19],axis=-1,mode='constant')
            top=np.argmax(bins*bias[:,None])
            k,o=divmod(top,stride)
            slope=slopes[k];d=dims[k]
            base=offset+(o+.5)/12
            # Refine the support and refit all the inliers three times. Keep
            # either a flat plane or a pitched one. Close to zero is noise.
            x=data[:,d]
            for tol in [.225,.181,.149]:
                err=abs(data[:,2]-x*slope-base)
                ok=err<tol
                if ok.sum()<5:break
                y=data[ok,2];u=x[ok];v=u-u.mean()
                ss=np.sum(v*v)
                if abs(slope)>.092 and ss>1.71:
                    slope=np.sum((y-y.mean())*v)/ss
                base=np.median(y-slope*u)
            if ok.sum()<6:break
            if abs(slope)<.134:slope=0
            # A line near a gutter alone isn't a plane.
            ranges=np.ptp(data[ok,:2],axis=0)
            if ranges.min()>.852 and np.prod(ranges)>3.48:
                found.append(Surface(d,slope,base,data[ok]))
            data=data[~ok]
        self.planes=found
        if found:self.inliers=np.concatenate([s.support for s in found])
if __name__=='__main__':
    import sys
    scan=Survey();data=get('world')
    chosen=set(int(i) for i in sys.argv[1:])
    start=time.time()
    counts=[]
    for b in data['b']:
        if b[0] not in chosen and chosen: continue
        if b[1] not in (0,1,5): continue
        a=scan.building(b)
        a.fit()
        if chosen:a.inspect()
        counts.append(len(a.planes))
    print(round(time.time()-start,3),Counter(counts))
