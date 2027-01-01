"""Fit individual broadleaf crowns along Emerson Street and Lincoln Avenue.

Run from work with a local geo/scan.py cache. The corrected ground plan
is shared with the game. This avoids fitting the scan to a relocated tree's
old curb position or undoing the newer, smaller replacement plantings.
"""
from pathlib import Path
import json
import argparse
import subprocess
import numpy as np
from scipy.spatial import cKDTree
from avenue_trees import crop, fitted_tree

BOUNDS=(-56,-16,106,906)

def sites(bounds=BOUNDS):
    script="""
import {readFileSync} from 'node:fs'
import {prepareSites} from './src/world.js'
import {identity} from './src/botany.js'
const d=JSON.parse(readFileSync('geo/world.json'))
prepareSites(d)
console.log(JSON.stringify(d.t.map(t=>[t,identity(t)])))
"""
    data=json.loads(subprocess.check_output(['node','--input-type=module','--eval',script]))
    a,b,c,d=bounds
    return sorted([(r,k) for r,k in data if a-12<r[0]<c+12 and b-12<r[1]<d+12],
                  key=lambda v: (v[0][1],v[0][0]))

def corridor(t,k):
    x,z,_,h,r,diam=t[:6]
    if (len(t)>10 and t[10]) or k in (4,7,12):return False
    if h<5.88 or r<1.81 or diam<.143:return False
    return (abs(x)<12.25 and 19<z<864) or (-39<x<95 and abs(z-843.41)<11.25)

def assign(trees,points):
    # Let all neighbouring trees compete, including conifers and garden
    # trees whose species and ground geometry we keep unchanged.
    use=np.isin(points[:,3],[4,5])&(points[:,2]>3.35)
    q=points[use,:3].astype('d')
    xy=q[:,:2]
    loc=np.array([t[:2] for t,k in trees])
    H=np.array([t[3] for t,k in trees])
    R=np.array([t[4] for t,k in trees])
    shift=np.array([t[8][1:3] if len(t)>8 and t[8] else [0,0] for t,k in trees])*.01
    prior=np.clip(.68*R+.32*H*.427,1.37,9.51)
    d,j=cKDTree(loc).query(xy,k=6)
    height=q[:,None,2]/H[j]
    # Use the asymmetry of the preliminary tree survey high up in the
    # canopy, keeping its anchor on the planted stem near the ground.
    centers=loc[j]+shift[j]*np.clip((height-.3)*1.21,0,1)[:,:,None]
    horiz=.33*d+.67*np.linalg.norm(xy[:,None,:]-centers,axis=2)
    cost=horiz/(2.17+prior[j]**.793)
    cost+=2.6*np.maximum(0,height-1.091)+1.22*np.maximum(0,.491-height)
    cost+=3*(horiz>np.clip(prior[j]*1.551+.524,2.68,11.19))
    owner=np.argmin(cost,axis=1)
    idx=np.arange(len(q)),owner
    who=j[idx]
    who[cost[idx]>1.942]=-1
    return q,who

def autumn(t,kind,row,*,keep_fork=False):
    # The source is an aerial leaf-off acquisition. It sees the upper
    # surface and misses the shaded side of a branch. Reconstruct a skirt
    # inside that envelope rather than uniformly enlarging the whole tree.
    x,z,_,height,r,diam=t[:6]
    tips=np.array(row[8],dtype=float)*.01
    h,w=row[2]*.01,row[3]*.01
    # The survey peak is a percentile. A few hits from a taller
    # neighbour can still sit above the fitted crown on College.
    # Do not use those outliers to seed a new tier of branches.
    tips=tips[tips[:,1]<=h+.50]
    rng=np.random.default_rng(np.array([round((x+500)*1000) % 2**32,round(z*1000) % 2**32]))
    broad=kind in (3,5,9,16,17)
    # Use both the inventory and the point cloud. A long asymmetric
    # arm reaching into a street isn't a radius in every direction.
    spread=.73*r+.27*w
    base=min(3.94,.409*h) if broad else min(4.31,.351*h)
    base=max(2.99,base,row[5]*.01 if keep_fork else 0)
    row[5]=min(row[5],round(100*base))
    tips[:,3]*=1.098 if broad else 1.08
    desired=spread**2*(7.49 if broad else 6.98)+.67*spread*max(0,h-spread*2)+2.4
    area=np.square(tips[:,3]).sum()
    width=np.clip(.446+.118*spread,.598,1.426)
    count=int(np.clip(np.ceil((desired-area)/width**2),0,min(194,278-len(tips))))
    if not count:
        row[8]=np.rint(tips*100).astype(int).tolist()
        return
    # Grow secondary shoots from a measured lobe, interpolating toward
    # the column as they descend. Long uninterrupted shafts create a
    # higher fringe than a low fork. Keep a clear underside over the walk.
    n=max(512,count*16)
    pos=tips[rng.integers(len(tips),size=n),:3].copy()
    scale=rng.uniform(.862,1.14,n)*width
    elevation=rng.uniform(0,1,n)
    low=base+.31+scale*.723
    proportion=rng.uniform(.75,1.137,n)
    pos[:,1]=low+np.maximum(.03,pos[:,1]-low)*np.power(elevation,1.186)
    pos[:,1]=np.minimum(h-scale*.441,pos[:,1])
    side=pos[:,[0,2]]*proportion[:,None]
    azimuth=rng.random(n)*2*np.pi
    side+=np.column_stack((np.cos(azimuth),np.sin(azimuth)))*(rng.uniform(.21,1.14,n)*width)[:,None]
    pos[:,[0,2]]=side
    # Keep the closest positions in the early flight's projected crown,
    # including its holes and setbacks from buildings.
    d,which=cKDTree(tips[:,[0,2]]).query(side)
    dist,_=cKDTree(tips[:,:3]).query(pos)
    dist[d>tips[which,3]*.896+.25]=-1.
    added=[]
    for _ in range(count):
        j=np.argmax(dist)
        if dist[j]<.46*width:break
        added.append([*pos[j],scale[j]])
        distance=np.linalg.norm(pos-pos[j],axis=1)
        np.minimum(dist,distance,out=dist)
    if added:tips=np.vstack([tips,added])
    # Allow for the foliage toes in the distant silhouette and culling
    # extent. The wood and the near leaves stay in exact metric space.
    reach=np.hypot(tips[:,0],tips[:,2])+tips[:,3]
    row[3]=max(row[3],round(100*np.max(reach)/1.39))
    row[8]=np.rint(tips*100).astype(int).tolist()

def run(trees,cloud,verbose,select=corridor,*,keep_fork=False):
    p,j=assign(trees,cloud)
    order=j.argsort(kind='stable')
    spans=np.searchsorted(j[order],np.arange(len(trees)+1))
    out=[]
    for i,(t,k) in enumerate(trees):
        if not select(t,k):continue
        x,z,_,h,r,diam=t[:6]
        returns=p[order[spans[i]:spans[i+1]]]
        fit=fitted_tree(t,returns)
        if not fit:
            if verbose:print(f'{x:6.2f} {z:7.2f}  {k:2} no connected canopy')
            continue
        row,voxels,n,miss=fit
        y,w=np.array(row[2:4])*.01
        use=.788*h<=y<=1.199*h and .663*r<=w<=1.568*r and y<20.75 and voxels>=52
        if verbose:
            print(f'{x:6.2f} {z:7.2f}  {k:2} {h:4.1f} {r:3.1f} > {y:4.1f} {w:3.1f} {n:3} {miss:.2f}', '+' if use else '-')
        if use:
            autumn(t,k,row,keep_fork=keep_fork)
            out.append(row)
    print(len(out),'fitted crowns with',sum(len(r[8]) for r in out),'shoot groups')
    return out

def save(rows,path):
    text='// Generated by geo/side_street_trees.py. Same local units as avenueCrowns.js.\n'
    text+='export const sideStreetRecords=[\n'
    for row in rows:text+=' '+json.dumps(row,separators=(',',':'))+',\n'
    path.write_text(text+']\n')

if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--cache',type=Path,help='Local cropped 3DEP data, in game coordinates')
    ap.add_argument('--output',type=Path,default=Path('geo/sideStreetCrowns.js'))
    ap.add_argument('--verbose',action='store_true')
    args=ap.parse_args()
    points=np.load(args.cache) if args.cache else crop('build/cloud',BOUNDS)
    save(run(sites(),points,args.verbose),args.output)
