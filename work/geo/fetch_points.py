"""Local cache for the 2020 Santa Clara County USGS EPT, restricted to
the playable walking area. Download source data only for offline baking.
Use 'estimate' to print point counts for previously cached hierarchy files.
"""
from base import *
from concurrent.futures import ThreadPoolExecutor
import subprocess
import re
import sys
import tempfile

prefix='https://usgs-lidar-public.s3.amazonaws.com/CA_SantaClaraCounty_2020/'
extra=Path('build/scan')
original=survey/'scan'
valid=re.compile(r'\d+-\d+-\d+-\d+')
estimate='estimate' in sys.argv
bounds=box(-716,-1025,1100,-345) if '--creek' in sys.argv else box(-644,-404,957,1522)
project=pyproj.Transformer.from_crs(3857,2227,always_xy=True)
def read_tile(name,folder):
    if name!='ept.json':
        key,suffix=name.split('.')
        assert valid.fullmatch(key) and suffix in ['json','laz']
    dest=original/name
    if dest.is_file():return dest
    dest=extra/name
    if dest.is_file():return dest
    if estimate:raise FileNotFoundError(name)
    # Two overlapping surveys can request the same tile concurrently. Only
    # publish a closed, checked download. A second writer must never truncate
    # a tile that another process has just opened with laspy.
    with tempfile.NamedTemporaryFile(dir=dest.parent, prefix=name+'.',
                                     suffix='.partial', delete=False) as stage:
        tmp=Path(stage.name)
    try:
        subprocess.run(['curl','-fsSL','--retry','3','--connect-timeout','20','--max-time','85',
                        prefix+folder+name,'-o',str(tmp)],check=True)
        if dest.suffix=='.laz':
            with tmp.open('rb') as f:
                if f.read(4)!=b'LASF':raise ValueError('Expected a LAZ tile: '+name)
        else:json.loads(tmp.read_text())
        tmp.replace(dest)
    finally:
        tmp.unlink(missing_ok=True)
    return dest

def selected(*,area=None,max_level=20,top=115):
    extent=bounds if area is None else area
    a,b,c,A,B,C=json.loads(read_tile('ept.json','').read_text())['bounds']
    def intersects(key):
        depth,x,y,z=map(int,key.split('-'))
        r=(A-a)/2**depth
        if depth>max_level or c+r*z>top or c+r*(z+1)<-18:return False
        corners=[lidar_xy(*project.transform(a+(x+i)*r,b+(y+j)*r))for i,j in [(0,0),(0,1),(1,1),(1,0)]]
        return extent.intersects(Polygon(corners))
    levels=Counter()
    todo=['0-0-0-0']
    tiles={}
    seen=set()
    while todo:
        q=todo.pop()
        if q in seen:continue
        seen.add(q)
        try:f=read_tile(q+'.json','ept-hierarchy/')
        except FileNotFoundError:
            print('Need hierarchy',q)
            continue
        for k,n in json.loads(f.read_text()).items():
            if not intersects(k):continue
            if n<0:todo.append(k)
            elif n:tiles[k]=n
    for k,v in tiles.items():levels[int(k.split('-')[0])]+=v
    print('Region',extent.bounds,'points by level',sorted(levels.items()))
    print('Tiles',len(tiles),'returns before clipping',sum(tiles.values()),flush=True)
    return tiles

if __name__=='__main__':
    extra.mkdir(parents=True,exist_ok=True)
    tiles=selected()
    if estimate:sys.exit()
    def fetch(k):
        return read_tile(k+'.laz','ept-data/').stat().st_size
    with ThreadPoolExecutor(6) as pool:
        total=0
        for i,n in enumerate(pool.map(fetch,sorted(tiles,key=lambda k:(int(k.split('-')[0]),k)))):
            total+=n
            if i%100==0:print(i+1,round(total/1e6,2),'MB',flush=True)
    print(len(tiles),'cached tiles',round(total/1e6,2),'MB')
