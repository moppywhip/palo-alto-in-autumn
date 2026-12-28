"""Reconstruct the pruned plane and magnolia crowns on University Avenue from local 3DEP.
Run after geo/scan.py from the work directory. The output contains sparse
branching targets, in centimetres relative to an existing well. It contains
neither the lidar cloud nor a baked mesh. Keep geo/world.json immutable.
"""
from pathlib import Path
import json
import argparse
import numpy as np
from scipy.spatial import cKDTree
from scipy.sparse.csgraph import connected_components
from scipy.sparse import coo_matrix

def crop(root,bounds):
    x0,z0,x1,z1=bounds
    rows=[]
    for p in sorted(Path(root).glob('*.npy')):
        a=np.load(p,mmap_mode='r')
        if not len(a):continue
        # Check the bounding rectangle. Includes the last wells beyond
        # the east edge of the smaller downtown events table.
        x,z=a['x'],a['z']
        if x.max()<x0 or x.min()>x1 or z.min()>z1 or z.max()<z0:continue
        use=(x>=x0)&(x<=x1)&(z>=z0)&(z<=z1)&(a['y']>0.32)&(a['y']<30)
        if use.any():rows.append(np.stack([a[k][use] for k in a.dtype.names],1))
    if not rows:raise RuntimeError('Missing local scan. Run geo/scan.py first.')
    return np.vstack(rows)

# The previous street alignment moved all of the 100 block's
# inventory records to the sidewalks. Two OPEN sites instead fall on
# the planted island between Alma and High. Use the stems in the scan.
def island_sites(rows,cloud):
    source={}
    for anchor,x,z in [(-114,-119.89,8.54),(-108,-104.65,-8.54)]:
        q=cloud[(abs(cloud[:,0]-anchor)<1)&(abs(cloud[:,1])<1)&
                (cloud[:,2]>1.2)&(cloud[:,2]<3.6)]
        if len(q)<4:raise RuntimeError('Unresolved median planting')
        stem=[round(float(a),2) for a in np.median(q[:,:2],axis=0)]
        r=next(t for t in rows if t[:2]==[x,z])
        r[:3]=[*stem,5]
        core=cloud[(np.hypot(cloud[:,0]-stem[0],cloud[:,1]-stem[1])<3.1)&
                   np.isin(cloud[:,3],[4,5])]
        r[3]=float(np.quantile(core[:,2],.997))
        source[tuple(stem)]=[x,z]
    return source

def avenue(t):
    return t[6]==2 or t[7:8]==[3] or (
        t[2]==0 and -155<t[0]<690 and abs(t[1])<17 and t[9:10]==['Platanus acerifolia'])

def assign(rows,cloud):
    # A blade may project past the curb or over a low roof. The two
    # vegetation classes distinguish these returns from signs and parapets.
    use=np.isin(cloud[:,3],[4,5])&(cloud[:,2]<25)
    p=cloud[use,:3].astype('d')
    loc=np.array([t[:2] for t in rows])
    y=p[:,2]
    H=np.array([t[3] for t in rows])
    R=np.array([t[4] for t in rows])
    # At 283.75 the old inventory label belongs to a larger planting.
    # The local peak, like the 2025 crown footprint, is much smaller.
    small=np.array([t[:2]==[283.75,6.83] for t in rows])
    R[small]=1.96
    H[small]=5.21
    prior=np.clip(.533*R+.467*H*.427,1.41,7.61)
    # Give competing trees outside our edit area the same chance to own
    # returns. Leave gaps in the survey where no nearby tree explains them.
    d,j=cKDTree(loc).query(p[:,:2],k=5)
    cost=d/(2.84+prior[j]**.692)
    cost+=2.43*np.maximum(0,y[:,None]/H[j]-1.104)
    cost+=.994*np.maximum(0,.559-y[:,None]/H[j])
    cost+=3*(d>np.clip(prior[j]*1.548+.446,2.51,9.81))
    # Growth on the side street belongs to the avenue's neighbour. In
    # particular the east side of Emerson had a canopy over its first
    # parking space in the earlier flight. No extra trunk is inferred.
    side=np.abs(loc[:,1])>11
    block=np.abs(loc[:,1])<11
    longitudinal=np.abs(loc[j,0]-p[:,None,0])
    across=np.abs(loc[j,1]-p[:,None,1])
    edge=(np.abs(p[:,None,1])>9.21)&(longitudinal>4.41)
    cost+=.205*np.maximum(0,longitudinal-4.41)*edge*block[j]
    cost+=.227*np.maximum(0,across-4.57)*(np.abs(p[:,None,1])<9.86)*side[j]
    owner=np.argmin(cost,axis=1)
    who=j[np.arange(len(p)),owner]
    who[cost[np.arange(len(p)),owner]>1.958]=-1
    return p,who

def thin(a,pitch):
    # Replace multiple returns off the same near-horizontal spray by one
    # observation. This also removes sampling stripes between flight lines.
    _,idx=np.unique(np.floor(a/pitch).astype('i'),axis=0,return_inverse=True)
    idx=idx.reshape(-1)
    return np.stack([np.bincount(idx,weights=v)/np.bincount(idx) for v in a.T],1)

def connected(q):
    # Drop isolated patches, e.g. where a street corner has no well
    # matching a distant clump of survey hits. Look for support in three
    # dimensions, allowing for gaps along the direction of the flight.
    pairs=cKDTree(q).query_pairs(1.035,output_type='ndarray')
    g=coo_matrix((np.ones(len(pairs)),pairs.T),shape=(len(q),len(q)))
    n,l=connected_components(g,directed=False)
    if n==1:return q
    d=np.hypot(q[:,0],q[:,2])
    sizes=np.bincount(l)
    core=np.bincount(l,weights=1/(1+.32*d*d)).argmax()
    keep=(l==core)|((sizes[l]>=max(10,sizes[core]*.053))&(d<3.08))
    return q[keep]

def targets(q):
    # Deterministic farthest point sampling followed by a small number of
    # centroid relaxations. Each cluster will support several forked shoots.
    scale=min(1.,max(.592,np.ptp(q[:,1])/6.31))
    mass=len(thin(q,1.))
    n=min(len(q),int(np.clip(13+.202*mass/scale,18,166)))
    cent=np.empty((n,3))
    mins=np.full(len(q),np.inf)
    nxt=q[:,1].argmax()
    for i in range(n):
        cent[i]=q[nxt]
        mins=np.minimum(mins,np.einsum('ij,ij->i',q-cent[i],q-cent[i]))
        nxt=mins.argmax()
    for i in range(7):
        dist,idx=cKDTree(cent).query(q)
        count=np.bincount(idx,minlength=n)
        cent[count>0]=np.stack([np.bincount(idx,weights=v,minlength=n) for v in q.T],1)[count>0]/count[count>0,None]
    dist,idx=cKDTree(cent).query(q)
    sizes=[]
    for j,c in enumerate(cent):
        subset=dist[idx==j]
        if len(subset)==0:continue
        extent=np.quantile(subset,.923)
        r=np.clip(extent+.235*scale,.699*scale,1.68*scale)
        if len(subset)<5:r*=.838
        sizes.append([*c,r])
    return np.array(sizes)

def fitted_tree(t,p):
    x,z,kind,h,rad,diam=t[:6]
    plaza=t[7:8]==[3]
    q=p[:,[0,2,1]]-[x,0.,z]
    # Suppress returns from isolated wires, umbrellas, roof edges, and
    # parked vans. Keep small lobes if there are supporting hits nearby.
    q=q[q[:,1]>(3.17 if plaza else 3.37)]
    if not len(q):return
    count=cKDTree(q).query_ball_point(q,.914,return_length=True)
    q=q[count>=(4 if plaza else 7)]
    q=thin(q,.248) if len(q) else q
    if len(q)<18:return
    q=connected(q)
    if len(q)<18:return
    centre=np.hypot(q[:,0],q[:,2])
    if min(centre)>1.98:return
    peak=np.quantile(q[:,1],.997)
    base=np.quantile(q[:,1],.019)
    # Keep the inventory diameter. Heights are a blend of the measured
    # top and a small allowance for growth since the flight. No growth
    # allowance can fill a hole left by a replacement planting.
    y=peak+np.clip((h-peak)*.258,-.643,.837)+.149
    if x==283.75 and z>0:
        y=5.91
        diam=.152
    y=max(5.125,y)
    centreline=q[q[:,1]<=base+1.22][:,[0,2]]
    tilt=.109*np.median(q[:,[0,2]],axis=0)+.072*np.median(centreline,axis=0)
    tilt*=min(1,.462/max(.01,np.linalg.norm(tilt)))
    fork=np.clip(base-(.89+.088*(peak-base)),2.43 if plaza else 2.98,min(5.31,y*.568))
    q[:,1]+=np.clip((q[:,1]-base)/(peak-base+.14),0,1)*(y-peak-.347)
    tips=targets(q)
    reach=np.quantile(np.hypot(tips[:,0],tips[:,2])+tips[:,3],.944)
    w=np.clip(reach*.944,1.87,9.29)
    pts=np.rint(tips*100).astype(int).tolist()
    fit=[x,z,*np.rint(np.r_[y,w,diam,fork,tilt]*100).astype(int).tolist(),pts]
    # Measure how well the model represents the occupied space, not only
    # the highest point and the spread. Units before the cm packing are m.
    ds,idx=cKDTree(tips[:,:3]).query(q)
    miss=np.maximum(ds-tips[idx,3],0.)
    return fit,len(q),len(pts),np.quantile(miss,.985)

def small_tree(t,p):
    # Preserve the planting-plan allowance for growth on young plaza
    # trees. Use the asymmetric footprint instead of fitting high
    # branches to sparse returns on adjacent roofs or taller planes.
    x,z,kind,h,rad,d=t[:6]
    form=15 if kind==1 else kind
    q=p[:,:2]-[x,z]
    q=q[(np.linalg.norm(q,axis=1)<rad*1.37)&(p[:,2]<h*1.17)]
    if len(q)<12:raise RuntimeError('Unresolved plaza footprint')
    mid=np.median(q,axis=0)*.416
    mid*=min(1.,.356*rad/max(.001,np.linalg.norm(mid)))
    w=q-mid
    phi=np.arctan2(w[:,1],w[:,0])
    a=np.linspace(0,np.pi*2,24,endpoint=False)
    r=np.linalg.norm(w,axis=1)
    def extent(t):
        samples=r[np.cos(t-phi)>.932]
        prior=rad*.91
        if len(samples)<3:return prior
        return prior*.34+np.quantile(samples,.96)*.66
    width=np.array(list(map(extent,a)))
    ov=np.array([np.mean(width*np.cos(k*a))*1.544 for k in (2,3)])
    side=np.array([np.mean(width*np.sin(k*a))*1.544 for k in (2,3)])
    shape=np.stack([ov,side],axis=1).flatten()/rad
    shape*=min(1,.258/max(np.linalg.norm(shape),.001))
    return [x,z,round(float(rad),3),form,*np.rint(mid*100).astype(int).tolist(),*np.rint(shape*1000).astype(int).tolist()]

def run(data,cloud):
    rows=sorted([t[:] for t in data['t'] if -195<t[0]<725 and -42<t[1]<74])
    island=island_sites(rows,cloud)
    p,j=assign(rows,cloud)
    blocks=[]
    small=[]
    stats=[]
    for i,t in enumerate(rows):
        if not avenue(t):continue
        old=island.get(tuple(t[:2]))
        if t[2]!=0 and not old:
            small.append(small_tree(t,p[j==i]))
            continue
        result=fitted_tree(t,p[j==i])
        if not result:
            print('No independent crown at',t[:2])
            continue
        crown,n,k,miss=result
        if old:crown.append(old)
        stats.append((n,k,miss))
        blocks.append(crown)
    total=np.array(stats)
    print(len(blocks),'crowns;',int(total[:,0].sum()),'occupied voxels;',int(total[:,1].sum()),'shoot groups')
    print('98.5th percentile unrepresented distances per crown, median / worst (m)',np.quantile(total[:,2],[.5,1]))
    return sorted(blocks,key=len),small

def save(results,path):
    rows,small=results
    text='// Generated by geo/avenue_trees.py. Local metres x,z, then centimetres.\n'
    text+='// Height, extent, diameter, fork, lean x,z, then shoot groups [x,y,z,r].\n'
    text+='// The two magnolias include the old sidewalk coordinates at the end.\n'
    text+='export const avenueRecords=[\n'
    for r in rows:
        text+=' '+json.dumps(r,separators=(',',':'))+',\n'
    text+=']\n// x,z,radius in metres followed by the usual angular coefficients.\nexport const smallRecords=[\n'
    for r in small:text+=' '+json.dumps(r,separators=(',',':'))+',\n'
    path.write_text(text+']\n')

if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--cache',type=Path,help='Optional normalized local window of 3DEP returns')
    ap.add_argument('--output',type=Path,default=Path('geo/avenueCrowns.js'))
    args=ap.parse_args()
    data=json.loads(Path('geo/world.json').read_text())
    points=np.load(args.cache) if args.cache else crop('build/cloud',(-176,-28,705,58))
    save(run(data,points),args.output)
