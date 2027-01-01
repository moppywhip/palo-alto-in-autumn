"""Check Palm Drive against the same pinned campus files as the build."""
from pathlib import Path
import sys

import numpy as np

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'geo'/'stanford'))
from grove import atlas, geometry, locations, models
from date_palms import returns,clearings,understory
from gltf import Model
from oval import Oval
from palm_drive import middle
from quad_planting import beds,roster
from quad_walk import local as garden_local

model=Model(geometry)
_,codes=atlas()
m=models(model,codes)
keys={t[0]:j for j,t in enumerate(m)}
p=locations(keys,(-3780,-1170,-200,2860),m)

X,Y,Z,H,C,S,T,K=p.T
seen=set()
# Six additional dates in the Main Quad use the same fine fronds as
# Palm Drive. Require a one-to-one match to the separate garden roster.
garden_dates=[(label,beds[bed]+[u,d],height,span) for bed,group in roster.items()
              for label,u,d,height,span in group if label.startswith('drive_')]
assert len(garden_dates)==6
slender=0
for index,(name,height,radius,levels) in enumerate(m):
    if not name.startswith('drive_'):continue
    near,far=levels
    slim='slender' in name
    n=89 if slim else 148
    # Both distance levels follow exactly the same frond tips and
    # contours. Rachises and supplementary leaflets appear up close.
    def ribbon(level,count):
        v,ix=level
        assert len(v)<65536 and len(ix)%2==0
        assert np.isfinite(v['p']).all() and np.isfinite(v['uv']).all()
        assert np.linalg.norm(v['p'][:,[0,2]],axis=1).max()<=radius+.00001
        assert v['p'][:,1].min()>=-.4 and v['p'][:,1].max()<=height+.00001
        assert ix.max()<len(v)
        assert np.min(np.linalg.norm(v['n'][:,:3].astype(float),axis=1))>124
        a,b,c=v['p'][ix].transpose(1,0,2)
        assert np.all(np.sum(np.cross(b-a,c-a)*v['n'][ix[:,0],:3],axis=1)>0),name
        codes=v['n'][:,3]
        assert np.any(codes==112)==name.endswith('_fruit')
        return v[codes==11][:n*count*3].reshape(n,count,3)['p']
    a,b=ribbon(near,10),ribbon(far,6)
    np.testing.assert_array_equal(a[:,[0,2,4,6,8,9]],b)
    for i in np.flatnonzero(K==index):
        here=garden_local(p[i,:3])[::2]
        matches=[k for k,(tag,root,h,r) in enumerate(garden_dates)
                 if name==tag and np.linalg.norm(here-root)<.001]
        if matches:
            j,=matches
            _,_,high,reach=garden_dates.pop(j)
            assert abs(H[i]*height-high)<.001
            assert abs(np.hypot(C[i],S[i])*radius-reach)<.001
            continue
        # Coordinates quantised to cm in the table and float32 at run time.
        key,=[k for k in returns if abs(k[0]-float(X[i])*100)<.51 and abs(k[1]-float(Z[i])*100)<.51]
        assert key in returns and key not in clearings and key not in seen,key
        seen.add(key)
        slender+=slim
        top=7.99 if key==understory else returns[key][0]*.01
        assert .80 < H[i]*height-top < 1.57
        assert 3.63 < np.hypot(C[i],S[i])*radius < 5.69
        foliage=near[0][near[0]['n'][:,3]==11]['p']
        assert np.min(foliage[:,1])*H[i]>2.3
assert not garden_dates
assert seen==set(returns)-clearings and len(seen)==143 and slender==10
print('Verified',len(seen),'Palm Drive crowns including',slender,'slender specimens,',len(clearings),'gaps')

# Measure both LODs at full spread. A tuft can have its root solidly on
# the planted strip and still protrude over the concrete into a bike lane.
u,v=Oval().local(p[:,:3]).T
k=keys['groundcover_0']
bed=(K==k)&(u>519.)&(u<1564.)&(abs(v)<13.)
assert 6100<bed.sum()<6400
U=u[bed]
R=np.hypot(C[bed],S[bed])*m[k][2]
assert np.all(H[bed]*m[k][1]<.30)
d=abs(v[bed]-middle(U))
assert np.all(d-R>np.where(U<857.,6.85,7.23))
assert np.all(d+R<np.where(U<857.,11.,11.34))
assert np.all(abs(U-649.86)-R>9.54) and np.all(U-R>532.54)
print('Verified',bed.sum(),'Palm Drive groundcover clumps clear the road and crossings')

# The library wings now have interiors. Check wind clearance all the
# way to the soffits in world space for both foliage meshes. Ensure no
# other planting, trunk or tint was changed to clear the galleries.
from hoover import local, shape_crowns
base=p.copy()
shape_crowns(m,p)
np.testing.assert_array_equal(p[:,:7],base[:,:7])
changed=np.flatnonzero(p[:,7]!=base[:,7])
assert len(changed)==4
for i in changed:
    root=p[i,:3]
    c,s=p[i,4:6].astype(float)
    old=m[int(base[i,7])]
    chosen=m[int(p[i,7])]
    for (v,ix),(raw,old_ix) in zip(chosen[3],old[3]):
        np.testing.assert_array_equal(ix,old_ix)
        np.testing.assert_array_equal(v['p'][:,1],raw['p'][:,1])
        stem=raw['p'][:,1]<.75
        np.testing.assert_array_equal(v['p'][stem],raw['p'][stem])
        assert np.min(np.linalg.norm(v['n'][:,:3].astype(float),axis=1))>124
        x,y,z=v['p'].astype(float).T
        room=local(root+np.column_stack((c*x-s*z,p[i,3]*y,s*x+c*z)))
        u,_,w=room.T
        assert np.all((abs(u)>16.87)|(w< -14.95)|(w> -5.239))
print('Verified both levels of the four museum courtyard trees')
