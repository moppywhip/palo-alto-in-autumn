"""Collect survey subsets for San Francisquito Creek in local game metres.

Run after geo/fetch_points.py --creek. The regular height map is a rough
grade estimate for separating roofs/canopies. Keep class 2 observations
intact for a second, higher-resolution pass on the creek banks and bed.
"""
from base import *
import scan
import fetch_points as fetch
from scipy import ndimage as ndi

north=Path('build/northbank')
domain=(-716,-1025,1100,-345)
def cache_files():
    fetch.bounds=box(*domain)
    fetch.estimate=True
    keys=fetch.selected()
    files=[f for f in scan.tiles() if f.stem in keys]
    if len(files)!=len(keys) or len(files)<800:
        raise FileNotFoundError('Download the north survey with geo/fetch_points.py --creek')
    scan.ox,scan.oz,X,Z=domain
    # Include a small overlap for matching onto the old city grid.
    scan.w,scan.h=(X-scan.ox)*2,(Z+2-scan.oz)*2
    scan.gx,scan.gy=math.ceil(scan.w/2/scan.pitch),math.ceil(scan.h/2/scan.pitch)
    scan.cache=north/'lidar'
    if not (north/'surface.npy').exists():
        grid=scan.surface(files)
        np.save(north/'surface.npy',grid)
    return [scan.cache/(f.stem+'.npy')for f in files]

def run():
    files=cache_files()
    grid=np.load(north/'surface.npy')
    stats=Counter()
    parts={n:[]for n in ['ground','roof','bridges','crown']}
    summit=np.zeros((scan.h,scan.w),'f')
    for f in files:
        if not f.exists():continue
        p=np.load(f)
        stats.update(dict(enumerate(np.bincount(p['kind']))))
        for key,value in [('ground',2),('roof',6),('bridges',17)]:
            parts[key].append(p[p['kind']==value])
        for name,cls in [('crown',[5,4]),('ridge',[6])]:
            a=p[np.isin(p['kind'],cls)]
            if not len(a):continue
            x=a['x']-scan.ox;z=a['z']-scan.oz
            a['y']-=ndi.map_coordinates(grid,[z/scan.pitch-.5,x/scan.pitch-.5],mode='nearest',order=1)
            if name=='ridge':
                good=(a['y']>1.6)&(a['y']<80)
                parts.setdefault(name,[]).append(np.column_stack([a[t][good]for t in ['x','z','y']]))
            else:
                np.maximum.at(summit,(np.minimum((z*2).astype(int),scan.h-1),np.minimum((x*2).astype(int),scan.w-1)),a['y'])
                parts[name].append(a)
    print('Northern survey',[(k,int(n))for k,n in sorted(stats.items()) if n])
    np.save(north/'trees.npy',summit)
    for key,values in parts.items():np.save(north/(key+'.npy'),np.concatenate(values))

if __name__=='__main__':run()
