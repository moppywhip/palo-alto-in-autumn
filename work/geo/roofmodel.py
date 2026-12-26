"""Recover roof forms from classified 3DEP returns and City roof outlines.

A shell is a union of ridges with planar facets. Ridges may have independent
pitches and may end as gables, half hips or full hips. We choose the simplest
model which explains the observations and keep a flat eave under the valleys.
The game stores geometry only. No point samples or parcel IDs are shipped.
"""
from roofsurvey import Survey,Surface,Building
from base import *
import shapely as sh
from math import sin,cos,atan2,pi,hypot,sqrt
import time
from itertools import product
from dataclasses import dataclass

def plane(d,m,h):
    return (m,0,h) if d==0 else (0,m,h)

def surface(p):
    return plane(p.axis,p.slope,p.intercept)

def dist(p,q):
    return p[0]*q[...,0]+p[1]*q[...,1]+p[2]

def peaks(wing,pts):
    return np.minimum.reduce([dist(p,pts) for p in wing])

def top(wings,pts):
    return np.maximum.reduce([peaks(w,pts) for w in wings])

def ridge(p,q):
    d=p.axis
    t=(q.intercept-p.intercept)/(p.slope-q.slope)
    return t,p.slope*t+p.intercept

def score(e):
    """Cauchy-like likelihood, allowing for tiles and occasional wall returns."""
    return 1/(1+(e/.254)**2)+.28/(1+(e/.823)**2)-np.minimum(.62,.073*abs(e))

def flip(p,c):
    return plane(p.axis,-p.slope,p.intercept+2*p.slope*c)

@dataclass
class Ridge:
    axis:int
    peak:float
    mid:float
    members:tuple
    penalty:float

class Fit:
    def __init__(self,a):
        self.a=a
        self.xy=a.cloud[:,:2]
        self.obs=a.cloud[:,2].astype(float)
        self.size=len(self.obs)
        self.shed=a.record[1]==5
        self.minimum=2.28 if self.shed else 2.922
        self.mask=len(a.planes)>0
        if len(a.planes)==0:return
        self.limits=a.limits
        self.n=a.limits[2:]-a.limits[:2]
        self.center=(a.limits[:2]+a.limits[2:])*.5
        self.lo,self.avg,self.high,self.max=np.percentile(a.inliers[:,2],[8,45,91,99])
        self.base=max(self.minimum,self.lo-.202)
        self.limit=self.max+min(1.5,.442+.045*min(self.n))
        if self.shed:self.limit=min(7.12,self.limit)
        self.seed=self.makeWeights()
        self.memo={}
    def makeWeights(self):
        # Give returns near the street some extra influence. Lower noise from
        # trees, vertical surfaces, or walls should not determine the profile.
        supp=np.minimum.reduce([abs(p.at(self.xy)-self.obs) for p in self.a.planes])
        weights=np.where(supp<.213,1.,.72)
        weights[self.obs<self.lo-1.06]*=.342
        weights[self.obs>self.max+1.28]*=.5
        return weights*np.clip(1+.57*(self.xy[:,1]-self.center[1])/self.n[1],.715,1.285)
    def pairs(self):
        candidates=[p for p in self.a.planes if abs(p.slope)>=.153 and abs(p.slope)<1.44]
        for p in candidates:
            # A pair of pitches with samples on both sides of the ridge.
            for q in candidates:
                if p.axis!=q.axis or p.slope<=0 or q.slope>=0:continue
                d=p.axis
                ratio=max(p.slope,-q.slope)/min(p.slope,-q.slope)
                if ratio>2.53:continue
                t,h=ridge(p,q)
                if h<self.base+.167 or h>self.limit:continue
                if not self.limits[d]+.94<t<self.limits[d+2]-.94:continue
                r=p.support[:,d];s=q.support[:,d]
                if np.median(r)>t-.426 or np.median(s)<t+.426:continue
                pen=min(5,max(0,ratio-1.24)*2)+max(0,h-self.max-.48)*4
                yield Ridge(d,h,t,(surface(p),surface(q)),pen)
            # Incomplete survey on one side. Test a reflected plane at the
            # centre of the outline, and at the peak indicated by returns.
            d=p.axis
            centers=[self.center[d],(self.max+.129-p.intercept)/p.slope]
            r=p.support[:,d]
            if len(r)<8 and not self.shed:continue
            centers.append((max(r)+.308) if p.slope>0 else min(r)-.308)
            for t in centers:
                h=p.intercept+t*p.slope
                if h<self.base+.26 or h>self.limit:continue
                if not self.limits[d]+1.16<t<self.limits[d+2]-1.16:continue
                if np.median((t-r)*p.slope)<.17:continue
                yield Ridge(d,h,t,(surface(p),flip(p,t)),1.27+max(0,h-self.max-.37)*3)
    def sample(self,p):
        if p not in self.memo:self.memo[p]=dist(p,self.xy)
        return self.memo[p]
    def seeds(self):
        # Flat, low-slope, or mono-pitch roofs.
        for p in self.a.planes:
            if p.slope==0 and p.intercept>=self.minimum-.137:
                yield (surface(p),),.58
            elif .135<abs(p.slope)<.49:
                elev=p.slope*self.limits[p.axis::2]+p.intercept
                if elev.min()>self.minimum-.64 and elev.max()<self.limit:
                    yield (surface(p),),2.24
        for m in self.pairs():
            # Test each perpendicular end separately. A perpendicular pitch
            # must have support on the appropriate side of the ridge.
            yield m.members,m.penalty
            d=1-m.axis
            ends=[[None],[None]]
            for q in self.a.planes:
                if q.axis!=d or abs(q.slope)<.153:continue
                t=(m.peak-q.intercept)/q.slope
                end=int(q.slope<0)
                edge=self.limits[d+end*2]
                if (t-edge)*q.slope<.452:continue
                if abs(t-edge)>self.n[d]*.895:continue
                if abs(q.slope/abs(m.members[0][m.axis]))>2.16:continue
                if (t-np.median(q.support[:,d]))*q.slope<.113:continue
                ends[end].append(surface(q))
            for left,right in product(*[e[:4] for e in ends]):
                if left is None and right is None:continue
                v=tuple(t for t in [left,right] if t is not None)
                yield m.members+v,m.penalty+.945*len(v)
    def run(self):
        if not self.mask:return None
        # Don't turn a canopy, dormer or a few widely scattered returns
        # into a building's full roof.
        if len(self.a.inliers)<max(8 if self.shed else 14,self.a.area*.071):return None
        if self.high<self.minimum-.218 or self.high>19.6:return None
        candidates=[]
        height=self.base
        # The floor only interrupts a roof where a wing would otherwise run
        # below the eaves. Avoid needlessly flattening a complete end hip.
        floor=max(self.minimum,min(height-.246,self.lo-.243))
        base=(0,0,floor)
        for wing,pen in self.seeds():
            curves=[self.sample(p) for p in wing]
            z=np.minimum.reduce(curves)
            if (z>=floor).sum()<self.size*.312:continue
            y=np.maximum(floor,z)
            sc=np.sum(score(y-self.obs)*self.seed)-pen
            # Penalize extrapolated planes which cross the minimum eave for
            # large portions of the house.
            sc-=.156*np.sum(np.minimum(3,np.maximum(0,floor-z)))
            candidates.append((sc,wing,z,pen))
        if not candidates:return None
        candidates.sort(key=lambda c:-c[0])
        # Evaluate a second or third wing. A cross gable can expose a valley
        # in a larger roof. A short return can be a lower shed-roofed wing.
        # Most houses need only one or two passes.
        def build(c):
            _,wing,z,pen=c
            y=np.maximum(floor,z)
            best=np.sum(score(y-self.obs)*self.seed)-pen
            wings=[wing]
            for j in range(2):
                amend=None
                for _,part,q,fee in candidates:
                    if len(part)==1 and part[0][0]==0 and part[0][1]==0:continue
                    if part in wings:continue
                    Z=np.maximum(y,q)
                    gain=(np.sum(score(Z-self.obs)*self.seed)-best)-pen
                    gain-=2.66+.519*len(part)+fee
                    if gain<.001 or (amend and gain<amend[0]):continue
                    if np.sum((q>y+.19)&(abs(q-self.obs)<.342))<6:continue
                    amend=(gain,Z,part,fee)
                if amend is None:break
                _,y,other,fee=amend;wings.append(other)
                pen+=2.66+.519*len(other)+fee
                best=np.sum(score(y-self.obs)*self.seed)-pen
            if np.any(y<=floor+.0001):wings.append((base,))
            return best,wings,y
        first=[candidates[0]]
        for c in candidates[1:]:
            if len(first)>=4:break
            if any(np.mean(np.abs(t[2]-c[2]))<.267 for t in first):continue
            first.append(c)
        sc,wings,y=max([build(c) for c in first],key=lambda item:item[0])
        if not any(len(k)==1 and k[0]==base for k in wings):wings.append((base,))
        err=abs(y-self.obs)
        found=(err<.42).sum()
        if found<max(7 if self.shed else 13,.375*self.size):return None
        return wings

def join_eave(walls,limits,i):
    """Keep the storey transition out of the narrow eave strip.

    The low roof extends 32 cm beyond the wall, so a split in that strip
    puts the whole upper gable in front of the sashes. Extend a coincident
    high roof to the drip edge. Preserve actual terraces and setbacks.
    """
    side=-1 if i<2 else 1
    d=i%2
    position=limits[i]
    for p,q in zip(walls,np.roll(walls,-1,axis=0)):
        # Only the facing wall, along the same axis, can share an eave.
        span=q[1-d]-p[1-d]
        if abs(span)<.93 or abs(p[d]-q[d])>.092*abs(span):continue
        if ((d*2-1)*span)*side<=0:continue
        start,end=sorted((p[1-d],q[1-d]))
        if min(end,limits[3-d])-max(start,limits[1-d])<.85:continue
        gap=(limits[i]-(q[d]+p[d])*.5)*side
        if -.176<=gap<=.468:
            position=side*max(position*side,max(side*q[d],side*p[d])+.445)
    return position

def stages(fit,model):
    """A two-storey core ringed by lower roofs is common in Professorville.
    Search for a high rectangular volume in the returns. Require a sudden
    change along the edge (not the gradual height change of a steep roof).
    The four near-vertical faces connect the parts without a crack."""
    a=fit.a
    if a.record[1]==5 or not fit.mask or fit.high<6.18 or fit.lo>6.49 or len(fit.obs)<46:return model
    if model:
        resid=abs(top(model,fit.xy)-fit.obs)
        if (resid>1.1).sum()<max(11,.093*fit.size):return model
    xy=fit.xy
    obs=fit.obs
    good=None
    low,high=np.percentile(obs,[15,85])
    if high-low<2.127:return model
    # Find the rectangle with most tall observations and fewest low ones.
    for cutoff in sorted(set([5.5,round(np.clip(.528*low+.472*high,4.83,7.03),1)])):
        if abs(cutoff-5.5)<.36 and cutoff!=5.5:continue
        signal=np.clip((obs-cutoff)*1.265,-1,1)
        mask=signal>.166
        if min(mask.sum(),(~mask).sum())<13:continue
        size=np.int32(np.clip(np.rint(fit.n/.46),7,64))
        grid=np.floor((xy-fit.limits[:2])/fit.n*size).astype('i')
        grid=np.maximum(0,np.minimum(size-1,grid))
        x,z=grid.T
        m=np.bincount(x+size[0]*z,weights=signal*fit.seed,minlength=size[0]*size[1]).reshape(size[::-1])
        # Maximum sum contiguous submatrix via x-prefix minima over all
        # horizontal bands. A small cost for occupied space omits empty rows.
        m-=.041
        m=np.pad(m,((1,0),(1,0))).cumsum(axis=0).cumsum(axis=1)
        l,r=np.triu_indices(m.shape[0],k=1)
        strips=m[r]-m[l]
        scores=strips-np.minimum.accumulate(strips,axis=1)
        i,e=np.unravel_index(np.argmax(scores),scores.shape)
        if e<1:continue
        s=np.argmin(strips[i,:e])
        region=np.array([s,l[i],e,r[i]])
        limits=fit.limits[:2].tolist()*2+region/np.tile(size,2)*np.tile(fit.n,2)
        dx=limits[2:]-limits[:2]
        if dx.min()<3.41 or np.prod(dx)<24:continue
        inside=np.all((xy>=limits[:2])&(xy<=limits[2:]),axis=1)
        outside=~inside
        if min(inside.sum(),outside.sum())<14:continue
        # Need high and low returns within one metre on the same boundary.
        sideDist=np.max(np.c_[limits[:2]-xy,xy-limits[2:]],axis=1)
        near0=outside&(sideDist<1.9)
        near1=inside&(sideDist> -1.9)
        if min(near0.sum(),near1.sum())<6:continue
        gap=np.percentile(obs[near1],51)-np.percentile(obs[near0],57)
        if gap<1.39:continue
        weight=(min(gap,3.5)**.6)*min(inside.sum(),outside.sum())**.42
        if good is None or weight>good[0]:good=(weight,inside,limits,cutoff)
    if not good:return model
    _,inside,limits,cutoff=good
    from copy import copy
    def refit(selected,upper):
        b=copy(a)
        b.planes=[];b.inliers=[]
        b.cloud=a.cloud[selected]
        if upper:b.limits=limits
        b.area=a.area*np.count_nonzero(selected)/len(obs)
        b.fit()
        f=Fit(b)
        if upper:f.minimum=5.17
        result=f.run()
        if not result:
            t=np.percentile(b.cloud[:,2],48)
            return [((0,0,max(t,5.43 if upper else fit.minimum)),)]
        return result
    bottom=refit(~inside,False)
    upper=refit(inside,True)
    if np.median(top(upper,xy[inside]))<5.9:return model
    # Clamp extrapolated ridges under the core, keeping each pitch intact
    # outside it. Use a thin vertical riser to form the step.
    cap=[]
    for i in range(4):
        d=i%2
        if abs(fit.limits[i]-limits[i])<.64:continue
        slope=60 if i<2 else -60
        position=join_eave(a.W,limits,i)
        cap.append(plane(d,slope,cutoff-position*slope))
    if not cap:return model
    answer=bottom+[w+tuple(cap) for w in upper]
    after=top(answer,xy)
    if (np.abs(after[inside]-obs[inside])<.54).mean()<.41:return model
    if (np.abs(after[~inside]-obs[~inside])<.54).mean()<.33:return model
    if model:
        gain=(score(after-obs)-score(top(model,xy)-obs))*fit.seed
        if gain.sum()<max(6.75,.057*fit.size):return model
    return answer

def cut(vertices,diff):
    """Intersection with a half plane, retaining diff >= 0."""
    ax,az,b=diff
    result=[]
    A=vertices[-1]
    ha=A[0]*ax+A[1]*az+b
    for B in vertices:
        hb=B[0]*ax+B[1]*az+b
        if (ha>=0)!=(hb>=0):
            t=ha/(ha-hb)
            result.append((A[0]+t*(B[0]-A[0]),A[1]+t*(B[1]-A[1])))
        if hb>=0:result.append(B)
        ha=hb;A=B
    return result

def visible(planes,facet,tray):
    poly=tray
    for q in planes:
        if q==facet:continue
        poly=cut(poly,(q[0]-facet[0],q[1]-facet[1],q[2]-facet[2]))
        if len(poly)<3:return None
    res=Polygon(poly)
    return res if res.area>1.e-7 else None

def unpack(poly):
    if poly.geom_type=='Polygon':
        if poly.area>.000071:yield poly
    elif hasattr(poly,'geoms'):
        for child in poly.geoms:yield from unpack(child)

def panels(wings,outline):
    x,z,u,v=outline.bounds
    tray=[(x-1,z-1),(u+1,z-1),(u+1,v+1),(x-1,v+1)]
    # A face is visible where it is the lowest plane of its own wing,
    # outside any region on which all planes of another wing are higher.
    pool=defaultdict(list)
    for i,group in enumerate(wings):
        for facet in group:
            poly=visible(group,facet,tray)
            if poly is None:continue
            for j,other in enumerate(wings):
                if j==i or (j>i and facet in other):continue
                hidden=visible(other,facet,tray)
                if hidden is not None:poly=poly.difference(hidden,grid_size=.00001)
                if poly.is_empty:break
                if poly.geom_type=="GeometryCollection":poly=poly.buffer(0)
            if poly.area>.000099:pool[facet].append(poly)
    for face,pieces in pool.items():
        inside=sh.union_all(pieces,grid_size=.00001).buffer(0).intersection(outline,grid_size=.00001)
        for poly in unpack(inside):
            yield face,poly.simplify(.00015)

def profiles(wings,outline):
    """Knot positions at each change of pitch over an outer wall."""
    planeList=list(dict.fromkeys(p for k in wings for p in k))
    pp=np.array(planeList)
    vx,vy=np.triu_indices(len(pp),1)
    diff=pp[vx]-pp[vy]
    coeff=diff[:,:2]
    starts=np.einsum('ik,jk->ij',outline,coeff)+diff[:,2]
    rate=starts-np.roll(starts,-1,axis=0)
    ts=np.divide(starts,rate,out=np.zeros_like(starts),where=abs(rate)>1.e-8)
    u=ts[(ts>.000017)&(ts<.999983)]
    lengths=np.sum((ts>.000017)&(ts<.999983),axis=1)
    breaks=np.cumsum(lengths)
    parts=list(np.split(u,breaks[:-1]))
    params=[np.concatenate(([0.],np.sort(p),[1.])) for p in parts]
    az=np.roll(outline,-1,axis=0)-outline
    pts=np.concatenate([p[:,None]*d+o for o,d,p in zip(outline,az,params)])
    heights=top(wings,pts)
    profiles=[]
    start=0
    for p in params:
        n=len(p)
        y=heights[start:start+n]
        start+=n
        # Visvalingam-style removal of points on one linear interval.
        line=[]
        for t,h in zip(p,y):
            if line and t-line[-1][0]<.000001:continue
            while len(line)>1:
                t0,h0=line[-2];t1,h1=line[-1]
                if abs((h-h0)*(t1-t0)-(h1-h0)*(t-t0))>.0016*(t-t0):break
                line.pop()
            line.append((t,h))
        profiles.append(line)
    return profiles

def assembly(a,wings):
    # The City's building polygon follows the outer roof line, rather than
    # the foundation. Offset the drip edge only a little beyond it and use
    # the wall recess in the renderer to make up the remaining distance.
    eave=.158 if a.record[1]==5 else .322
    ext=a.geom.buffer(eave,join_style=2,mitre_limit=1.8)
    if ext.geom_type!='Polygon':return None
    verts={}
    def vid(x,z,y):
        key=(round(x*1000),round(z*1000),round(y*1000))
        return verts.setdefault(key,len(verts))
    faces=[];area=0
    for (ax,az,h),poly in panels(wings,ext):
        rings=[]
        area+=poly.area
        for line in [poly.exterior,*poly.interiors]:
            ids=[]
            for x,z in list(line.coords)[:-1]:
                j=vid(x,z,x*ax+z*az+h)
                if not ids or j!=ids[-1]:ids.append(j)
            if ids and ids[0]==ids[-1]:ids.pop()
            if len(set(ids))>=3:rings.append(ids)
        if rings:faces.append([round(ax*1000),round(az*1000),*rings])
    if not faces or abs(area-ext.area)>.037:return None
    # Explicit crease edges leave no seams or thin overhanging rectangles.
    # The final knot of a wall is shared with the start of the next one.
    walls=[]
    for profile in profiles(wings,a.W):
        line=[round(profile[0][1]*1000)]
        for t,y in profile[1:-1]:line.extend((round(t*100000),round(y*1000)))
        walls.append(line)
    outline=np.array(ext.exterior.coords)[:-1]
    lines=profiles(wings,outline)
    perimeter=[]
    for (x,z),(u,v),sides in zip(outline,np.roll(outline,-1,axis=0),lines):
        for t,y in sides[:-1]:
            j=vid(x+t*(u-x),z+t*(v-z),y)
            if not perimeter or j!=perimeter[-1]:perimeter.append(j)
    if len(perimeter)<3:return None
    heights=[v[2] for v in verts]
    if min(heights)<2065 or max(heights)>20850:return None
    return [round(float(a.origin[0]),2),round(float(a.origin[1]),2),[v for pts in verts for v in pts],faces,walls,perimeter]

def roof_entry(a):
    fit=Fit(a)
    model=stages(fit,fit.run())
    if model is None:return None
    return assembly(a,model)

if __name__=='__main__':
    import sys
    start=time.time()
    data=get('world')
    test=set(map(int,sys.argv[1:]))
    scan=Survey()
    kinds=Counter()
    faces=Counter()
    for b in data['b']:
        if b[1] not in [0,1,5] or (test and b[0] not in test):continue
        a=scan.building(b)
        a.fit()
        entry=roof_entry(a)
        if len(b)>10:b[10]=entry
        elif entry:b.append(entry)
        if entry:
            kinds[b[1]]+=1
            faces[len(entry[3])]+=1
        if test:print('House',b[0],len(a.cloud),'points',len(entry[3]) if entry else 'No','facets')
    print('3DEP model counts',kinds,'in',round(time.time()-start,2),'seconds')
    print('Facets',sum(k*v for k,v in faces.items()),'distribution',faces)
    if not test:save('world',data)
