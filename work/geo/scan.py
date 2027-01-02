"""Normalize public 3DEP samples on the city grid once per source update.

LAS elevations are absolute metres. Estimate local grade using only class 2
returns. Fill covered areas from their perimeters, then subtract interpolated
elevation from every observation, including individual wall & roof returns.
Only the resulting fitted models are needed for gameplay.
"""
from base import *
from concurrent.futures import ThreadPoolExecutor
import laspy
from scipy import ndimage as ndi

ox,oz=-860,-560
s=2
h,w=2370*s,2020*s
pitch=2.5
gy,gx=math.ceil(h/s/pitch),math.ceil(w/s/pitch)
m=pyproj.Transformer.from_crs(3857,2227,always_xy=True)
dtype=np.dtype([('x','<f4'),('z','<f4'),('y','<f4'),('kind','u1'),('value','<u2')])
cache=Path('build/cloud')
def tiles():
    # Include sparse outer tiles as well for oblique views near the map edge.
    files={f.name:f for root in [survey/'scan',Path('build/scan')] for f in root.glob('*.laz')}
    if not files:raise RuntimeError('Download the survey with geo/fetch_points.py before baking')
    return sorted(files.values(),key=lambda f:tuple(map(int,f.stem.split('-'))))

def load(f):
    raw=laspy.read(f,laz_backend=laspy.LazBackend.Lazrs)
    x,z=lidar_xy(*m.transform(np.asarray(raw.x),np.asarray(raw.y)))
    keep=(x>ox)&(x<ox+w/s)&(z>oz)&(z<oz+h/s)
    a=np.empty(keep.sum(),dtype=dtype)
    a['x']=x[keep];a['z']=z[keep]
    a['y']=np.asarray(raw.z)[keep]
    a['kind']=np.asarray(raw.classification)[keep]
    a['value']=np.asarray(raw.intensity)[keep]
    return a

def surface(files, jobs=5):
    sums=np.zeros((gy,gx))
    counts=np.zeros_like(sums,dtype=np.uint32)
    cache.mkdir(parents=True,exist_ok=True)
    total=0
    with ThreadPoolExecutor(jobs) as pool:
        for i,t in enumerate(pool.map(load,files)):
            total+=len(t)
            if len(t)==0:continue
            np.save(cache/(files[i].stem+'.npy'),t)
            u=t[t['kind']==2]
            # The clip uses double precision. A return just inside the
            # last cell can round up to the outside edge in the float cache.
            y=np.minimum(np.int32((u['z']-oz)/pitch),gy-1)
            x=np.minimum(np.int32((u['x']-ox)/pitch),gx-1)
            np.add.at(sums,(y,x),u['y'])
            np.add.at(counts,(y,x),1)
    print(total,'laser returns in the baking area',flush=True)
    ground=sums/np.maximum(counts,1)
    good=counts>1
    d=ndi.distance_transform_edt(~good,return_distances=False,return_indices=True)
    surface=ndi.median_filter(ground[tuple(d)],3)
    # Relax inside voids; grade is continuous under each building. Reject
    # ground misclassifications very far from the local surface.
    good&=abs(surface-ground)<.48
    for i in range(19):
        surface=np.where(good,ground,ndi.gaussian_filter(surface,1.3))
    return ndi.gaussian_filter(surface,.8)

def main():
    files=tiles()
    grid=surface(files)
    roof=np.zeros((h,w),'f')
    canopy=np.zeros_like(roof)
    np.save('build/terrain.npy',grid)
    points=[]
    events=[]
    stats=Counter()
    for f in files:
        loc=cache/(f.stem+'.npy')
        if not loc.is_file():continue
        a=np.load(loc)
        u=a['x']-ox;v=a['z']-oz
        a['y']-=ndi.map_coordinates(grid,[v/pitch-.5,u/pitch-.5],mode='nearest',order=1)
        np.save(loc,a)
        i=np.minimum(np.int32(s*v),h-1)
        j=np.minimum(np.int32(s*u),w-1)
        m=(a['kind']==6)&(a['y']>1.7)&(a['y']<80)
        np.maximum.at(roof,(i[m],j[m]),a['y'][m])
        points.append(np.stack([a[k][m] for k in ['x','z','y']],1))
        n=(a['kind']==5)|(a['kind']==4)
        np.maximum.at(canopy,(i[n],j[n]),a['y'][n])
        e=a[(a['x']>-225)&(a['x']<670)&(a['z']>-151)&(a['z']<253)]
        if len(e):events.append(np.stack([e[k] for k in e.dtype.names],1))
        stats.update(dict(enumerate(np.bincount(a['kind']))))
    print('Measured classes',[(i,int(k))for i,k in stats.items()if k])
    np.savez('geo/heights.npz',roof=roof,trees=canopy,ox=ox,oz=oz,s=s)
    np.save('geo/roofs.npy',np.vstack(points))
    if events:np.save('build/events.npy',np.vstack(events))

if __name__=='__main__':main()
