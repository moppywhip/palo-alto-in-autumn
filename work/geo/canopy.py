"""Fit crowns to 3DEP vegetation returns (classified medium/high vegetation).

A planting location from the street-tree inventory is stronger evidence for a
trunk than a canopy peak. The latter may be several metres over a sidewalk.
Keep the former fixed, solve for displaced crowns, and search the residual
canopy for additional private trees, subject to ground-level constraints.
"""
import argparse
from base import *
from math import hypot,sin,cos,pi
from pathlib import Path
import subprocess,time
from scipy.spatial import cKDTree
from scipy import ndimage as ndi
import shapely as sh
from yards import Garden

clock=time.time()
def log(*args):print(round(time.time()-clock,2),*args,flush=True)

def setup():
    global raw,sky,cover,scale,ox,oz,local
    h=np.load('geo/heights.npz')
    ox,oz,scale=(int(h[n]) for n in ['ox','oz','s'])
    raw=h['trees'].copy()
    raw[raw>52]=0
    fill=ndi.maximum_filter(raw,3)
    cover=ndi.gaussian_filter(fill,.935)>3.83
    # A radius of 1 m bridges holes within a tree but keeps small trees
    # in the proximity of taller plants distinct enough to be detected.
    sky=ndi.gaussian_filter(fill,1.245)
    local=ndi.maximum_filter(sky,size=5)
    log('Loaded canopy surface',raw.shape)

def xy(i,j):return ox+(j+.5)/scale,oz+(i+.5)/scale
def rc(x,z):return np.int32((z-oz)*scale),np.int32((x-ox)*scale)
def boxAt(x,z,d):
    i,j=rc(x,z)
    k=math.ceil(scale*d)
    return np.s_[i-k:i+k+1,j-k:j+k+1]

class NoPlant:
    """Trees may overhang buildings and roads. Trunks may not."""
    def __init__(self,w):
        sites=get('sites')
        doors=json.loads(subprocess.check_output(['node','geo/entries.mjs']))
        # This diagonal entry is custom geometry, beyond the garden generator.
        hard=[LineString([(180.593,722.642),(189.188,720.033)]).buffer(.817)]
        outlines=[]
        for b in w['b']:
            key=str(b[0])
            outlines.append(Polygon(np.reshape(b[4],(-1,2))).buffer(0))
            if key in sites and key in doors:
                g=Garden(b,sites[key],doors[key])
                if g.depth>.86:hard+=g.area()
        self.outline=STRtree(outlines)
        ground=sh.from_wkb(Path('geo/shapes.wkb').read_bytes()).geoms
        asphalt,_,walk,plaza,gravel,tunnel,fields,lawn,alley=ground
        for g in [asphalt,walk,plaza,gravel,tunnel,fields,alley]:
            for shape in sh.get_parts(g):
                hard.append(shape)
        # Include the mapped path polygons and the driveways outside of
        # the parcel data. Retain the grass strips between curb and walk.
        for k,*rings in w['s']:
            if k in (1,2,4,5,6):
                hard.append(Polygon(np.reshape(rings[0],(-1,2)),[np.reshape(r,(-1,2)) for r in rings[1:]]).buffer(0))
        self.hard=STRtree(hard)

    def ok(self,x,z,r):
        if -207.93<x< -182.2:return False
        if -472<x< -401 and 916<z<996 or 279<x<311 and 651<z<703:return False
        if -169<x<700 and abs(z)<14.51 or -42<x<195 and abs(z)<47:return False
        if -220<x<-151 and abs(z)<26 or -267<x<-194 and -158<z<14:return False
        p=Point(x,z)
        if self.outline.query(p,predicate='dwithin',distance=max(1.017,min(2.12,r*.349))).size:return False
        return not self.hard.query(p,predicate='dwithin',distance=.442).size

def binOf(x,z):
    return math.floor(x/12),math.floor(z/12)
class Orchard:
    def __init__(self):
        self.rows=[]
        self.locs=defaultdict(list)
    def add(self,t,kind,genus):
        i=len(self.rows)
        self.locs[binOf(*t[:2])].append(i)
        self.rows.append((t,kind,genus))
    def near(self,x,z):
        i,j=binOf(x,z)
        for di in range(-1,2):
            for dj in range(-1,2):
                for k in self.locs.get((i+di,j+dj),[]):
                    yield self.rows[k][0]
    def minimum(self,x,z,h,r):
        score=20
        for u,v,_,H,R,*other in self.near(x,z):
            gap=hypot(x-u,z-v)
            sep=2.9 if min(h,H)>6 else 2.368
            same=min(h,H)/max(h,H)
            minGap=max(sep,(r+R)*(.41+.286*same))
            if gap<minGap:return -1
            score=min(score,gap-minGap)
        return score

# Morphological families, separate from the compositor's autumn palette.
# plane, sweetgum, ash, oak, redwood, magnolia, maple, palm, ginkgo, elm,
# ornamental pear, eucalyptus, Italian stone pine, birch, crape myrtle.
forms={'Platanus':0,'Liquidambar':1,'Pistacia':1,'Fraxinus':2,'Tilia':2,
       'Celtis':2,'Quercus':3,'Sequoia':4,'Sequoiadendron':4,'Magnolia':5,
       'Cinnamomum':5,'Acer':6,'Ginkgo':8,'Ulmus':9,'Zelkova':9,
       'Pyrus':10,'Eucalyptus':11,'Pinus':12,'Cedrus':12,'Betula':13,
       'Lagerstroemia':14,'Prunus':14}
def original(w,source):
    inventory=get('inventory')
    sp=[t for t in inventory if t[2] and t[2].split(' ')[0] not in ('Stump','OBSOLETE','Vacant','Dead')]
    trees=cKDTree([e[:2]for e in sp])
    orchard=Orchard()
    fixed=[]
    ghost=0
    for t in source:
        x,z,kind,h,r,d,k=t[:7]
        if k==1 or k==2:
            dist,i=trees.query([x,z])
            name=sp[i][2] if dist<4.221 and k==1 else ''
            genus=name.split(' ')[0]
            form=forms.get(genus,kind)
            if form==3 or form==11:
                kind=3 if ('agrifolia' in name or 'ilex' in name or form==11) else 2
            fixed.append((t[:2]+[kind]+t[3:8],form,genus))
    private=[]
    for t in source:
        x,z,kind,h,r,d,k=t[:7]
        if k in (1,2):continue
        if local[rc(x,z)]<3.31 and np.mean(cover[boxAt(x,z,1.989)])<.16:
            ghost+=1
            continue
        private.append(t[:8])
    # Use 3DEP to update old bin midpoints. Avoid merging a sapling with
    # the upper branches of an adjacent, much older tree.
    for t,form,genus in fixed+[(t,t[2],'')for t in private]:
        x,z,kind,h,r,d,k=t[:7]
        a=float(local[rc(x,z)])
        if k==2 or len(t)>7 and t[7]==3:
            orchard.add(t,0 if kind==0 else kind,'Platanus')
            continue
        fixedTree=k==1
        if a>3.15:
            if fixedTree:
                a=max(.659*h,min(a,1.44*h+2.15))
                h=.753*a+.247*h
            else:
                h=.966*a+.034*h
        # Conifer tops are sharp pinnacles. Evaluate the relative width
        # of the upper crown rather than guessing from height alone.
        if not fixedTree:
            form,kind=guess(x,z,h,kind)
        if form==7:r=min(3.42,max(2.25,r))
        else:r=max(.91,.76*r+.24*h*(.186 if form==4 else .416))
        t[2:6]=[kind,round(max(h,3.9),2),round(r,2),round(max(.126,min(d,1.568)),2)]
        orchard.add(t,form,genus)
    log('Base',len(orchard.rows),'removed unsupported random trees',ghost)
    return orchard

def guess(x,z,h,kind):
    large=h>15.62
    if large or h>10 and kind==4:
        localHeight=sky[boxAt(x,z,4.65)]
        area=float(np.mean(localHeight>.835*h))
        if area<.47 and h>11:return 4,4
        if h>17.9:return (12,4) if area<.592 else (3,3)
    seed=Random(round(x*91-z*152))
    if kind==4:kind=seed.choice([0,3,5,5])
    if h<7.7:return seed.choice([5,14,14,10,6]),kind
    return {1:1,2:seed.choice([2,8,9]),3:3,5:5,6:6}.get(kind,kind),kind

def restore(orchard,w):
    keep=NoPlant(w)
    ii,jj=np.nonzero((ndi.maximum_filter(sky,9)==sky)&(sky>4.139))
    log('Secondary peaks',len(ii))
    rr=Random(991)
    count=0
    for k in np.argsort(-sky[ii,jj],kind='stable'):
        i,j=int(ii[k]),int(jj[k])
        x,z=xy(i,j)
        if x<-727 or x>1046 or z<-460 or z>1606:continue
        h=float(sky[i,j])
        if not 4.177<h<47.5:continue
        r=min(6.47,max(1.51,h*(.239 if h>17.36 else .327)))
        if orchard.minimum(x,z,h,r)<0:continue
        if not keep.ok(x,z,r):
            # A crown peak can be over a fence. Prefer the highest nearby
            # legal canopy point back on the lot, without filling a drive.
            best=0;pt=None
            for n in range(18):
                d=min(r*.654,2.794)*(.427+.285*(n//6))
                a=n*2.39996
                u=x+d*cos(a);v=z+d*sin(a)
                score=sky[rc(u,v)]/h-.075*d
                if score<=max(best,.449) or orchard.minimum(u,v,h,r)<0:continue
                if keep.ok(u,v,r):
                    best=score;pt=(u,v)
            if pt is None:continue
            x,z=pt
        form,typ=guess(x,z,h,rr.choice([0,1,2,2,3,3,5,5,5,6]))
        orchard.add([round(x,2),round(z,2),typ,round(h,2),round(r,2),round(max(.128,h*.03),2),3],form,'')
        count+=1
    log('Additional inferred stems',count)


def ownership(rows, workers=5):
    # Assign a half-metre cell to a plausible crown. Soft costs allow a
    # tall redwood to overhang a nearby ornamental tree, and keep the
    # height of the larger of the two out of its neighbor's canopy.
    loc=np.array([a[:2]for a,_,_ in rows])
    H=np.array([a[3] for a,_,_ in rows])
    R=np.array([a[4] for a,_,_ in rows])
    form=np.array([n for _,n,_ in rows])
    broad=np.choose(form,[.47,.379,.452,.534,.221,.412,.409,.186,.346,.492,.364,.42,.379,.32,.399])
    prior=np.clip(.33*R+.67*H*broad,1.46,10.26)
    limits=np.maximum(3.275,np.minimum(13.92,prior*1.819+.604))
    trees=cKDTree(loc)
    mask=cover&(raw>2.61)
    i,j=np.nonzero(mask)
    sectors=24
    hi=np.zeros(len(loc),'f')
    tally=np.zeros((len(loc),sectors,29),'i')
    count=0
    for start in range(0,len(i),125000):
        sl=slice(start,start+125000)
        x,z=xy(i[sl],j[sl])
        y=raw[i[sl],j[sl]]
        d,idx=trees.query(np.c_[x,z],k=5,workers=workers)
        ratio=y[:,None]/H[idx]
        cost=d/(1.186+prior[idx]**.768)
        cost+=np.maximum(0,ratio-1.021)*2.6+np.maximum(0,.661-ratio)*.85
        cost+=5*(d>=limits[idx])
        who=np.argmin(cost,axis=1)
        index=idx[np.arange(len(who)),who]
        good=d[np.arange(len(who)),who]<limits[index]
        chosen=index[good]
        u=x[good]-loc[chosen,0];v=z[good]-loc[chosen,1]
        theta=np.arctan2(v,u)
        k=np.int32(np.rint(theta*sectors/(2*pi)))%sectors
        r=np.int32(np.round(np.hypot(u,v)*2))
        np.add.at(tally,(chosen,k,r),1)
        np.maximum.at(hi,chosen,y[good])
        count+=len(chosen)
    # Estimate the extent in 15-degree sectors. The rare returns beyond
    # the 95th percentile have little effect. Closing small gaps preserves
    # the outline of trees scanned in leaf-off conditions.
    log('Assigned canopy samples',count)
    gather=tally*3+np.roll(tally,1,1)+np.roll(tally,-1,1)
    mass=gather.sum(-1)
    R95=.5*(np.argmax(gather.cumsum(-1)>=np.maximum(1,np.ceil(mass[...,None]*.952)),axis=-1))
    # Sparse sectors near a cut back branch get a modest width, not a
    # full circular tree. Adjacent sector measurements are correlated.
    rho=np.minimum(1,mass/9.231)
    r=np.maximum(.835,R95*rho+.379*prior[:,None]*(1-rho))
    r=ndi.gaussian_filter1d(r,.813,axis=1,mode='wrap')
    return prior,hi,r,mass.sum(-1)

def coefficients(r):
    # A lateral displacement and two angular terms retain the dominant
    # asymmetry in either direction. This same transform is applied to
    # the leaves, woody branches, shadows and reflection acceleration data.
    N=r.shape[1]
    angle=np.arange(N)*2*pi/N
    mean=r.mean(axis=1)
    def pair(h,k,lim):
        q=np.einsum('ij,jk->ik',r,np.stack([np.cos(angle*h),np.sin(angle*h)],1))*(2./N)
        q*=k
        m=np.hypot(q[:,0],q[:,1])
        return q*np.minimum(1.,lim/np.maximum(m,1e-7))[:,None]
    shift=pair(1,.919,np.minimum(mean*.658,4.14))
    oval=pair(2,.902,mean*.366)
    flares=pair(3,.677,mean*.21)
    return mean,np.c_[shift,oval, flares]

def fit(orchard, workers=5):
    rows=orchard.rows
    prior,hi,rhos,obs=ownership(rows,workers)
    mean,vectors=coefficients(rhos)
    rowsOut=[]
    for j,(t,form,genus) in enumerate(rows):
        x,z,kind,h,r,d,k=t[:7]
        special=k==2 or len(t)>7 and t[7]==3
        if special:
            rowsOut.append(t)
            continue
        oldH=h
        pub=k==1
        if obs[j]>34 and hi[j]>3.449:
            h=max(.888*h,min(h*1.266,.247*h+.753*hi[j]))
        # Newly planted specimens can be younger than the area survey.
        # Keep a little headroom on street-tree dimensions measured in bins.
        trust=min(1.,float(obs[j])/42.)
        if pub:trust*=.946
        r=trust*float(mean[j])*1.019+(1-trust)*r
        r=min(max(1.379,r),min(h*.862+1.,13.216))
        if form==4:r=max(h*.099,r*.931)
        if form==7:r=min(3.426,max(2.197,r))
        # The inventory diameter takes precedence. For unrecorded trees
        # use height and crown spread, rather than the same ratio for all.
        if not pub:
            d=.017*h+.048*r
            if form==3:d*=1.122
            if form==4:d=h*.039
        d=min(1.592,max(.126,d))
        vec=vectors[j]
        s=trust*(.363 if form==4 else .187 if form==7 else 1.)
        dx,dz=[round(val*s*100)for val in vec[:2]]
        shape=[round(val/max(r,1.749)*s*1000) for val in vec[2:]]
        # Compact, integer-valued metadata in the world. t[7] remains
        # reserved for the raised and inset tree wells along University.
        spec=[form,dx,dz,*shape]
        rowsOut.append([x,z,kind,round(float(h),2),round(float(r),2),round(float(d),2),k,t[7]if len(t)>7 else 0,spec])
    log('Forms',Counter(a[8][0]if len(a)>8 else 0 for a in rowsOut))
    return rowsOut

def run(reset=False,dry=False):
    w=get('world')
    cache=Path('build/plantings.json')
    if reset or not any(len(t)>8 for t in w['t']):
        cache.write_text(json.dumps(w['t']))
    if not cache.is_file():raise RuntimeError('Re-run geo/bake.sh before re-fitting a previously baked world.')
    source=json.loads(cache.read_text())
    setup()
    orchard=original(w,source)
    restore(orchard,w)
    w['t']=fit(orchard)
    Path('build/crowns.json').write_text(json.dumps(w['t'],separators=(',',':')))
    if not dry:save('world',w)
    log('Trees',len(w['t']))

if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('--reset',action='store_true')
    parser.add_argument('--dry',action='store_true')
    args=parser.parse_args()
    run(args.reset,args.dry)

