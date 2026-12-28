"""Distant slopes, roofs and tree silhouettes around the in-game streets.
The EPT source is the same as the creek. Download sparse upper octree
levels first. Use extra returns at Stanford Stadium and Hoover Tower.
"""
from base import *
from concurrent.futures import ThreadPoolExecutor
import fetch_points as ept
import sys

extent=box(-2670,-2130,2380,2850)
landmarks=box(-1060,550,-624,1100).union(box(-1750,850,-1560,1060))
cache=Path('build/outlook')
def coverage():
    tiles=ept.selected(area=extent,max_level=8,top=147)
    tiles.update(ept.selected(area=landmarks,max_level=10,top=147))
    return tiles

def collect():
    cache.mkdir(parents=True,exist_ok=True)
    ept.extra.mkdir(exist_ok=True)
    tiles=coverage()
    def fetch(name):
        return ept.read_tile(name+'.laz','ept-data/').stat().st_size
    if not ept.estimate:
        with ThreadPoolExecutor(5)as pool:
            sizes=list(pool.map(fetch,tiles))
        print('Data cached',len(tiles),'tiles',sum(sizes)/1e6,'MB')


def samples():
    import laspy
    from scipy import ndimage as ndi
    x0,z0,x1,z1=map(int,extent.bounds)
    project=pyproj.Transformer.from_crs(3857,2227,always_xy=True)
    tiles=coverage()
    def load(name):
        cloud=laspy.read(ept.read_tile(name+'.laz','ept-data/'),laz_backend=laspy.LazBackend.Lazrs)
        x,z=lidar_xy(*project.transform(np.asarray(cloud.x),np.asarray(cloud.y)))
        y=np.asarray(cloud.z);kind=np.asarray(cloud.classification)
        keep=(x>x0)&(x<x1)&(z>z0)&(z<z1)&(kind!=7)&(kind!=18)
        return np.asarray([a[keep] for a in [x,z,y,kind]],dtype='f4').T
    with ThreadPoolExecutor(4) as pool:
        data=np.concatenate(list(pool.map(load,tiles.keys())))
    print('Local',len(data),'returns')
    # Sample local grade on a 5 m grid. Fill under rooftops by the
    # nearest measured grade before smoothing the urban ground surface.
    i,j=np.int32((data[:,1].astype('f8')-z0)/5),np.int32((data[:,0].astype('f8')-x0)/5)
    np.minimum(i,(z1-z0)//5-1,out=i);np.minimum(j,(x1-x0)//5-1,out=j)
    ground=data[:,3]==2
    sums=np.zeros(((z1-z0)//5,(x1-x0)//5),np.float32)
    counts=np.zeros(sums.shape,np.int32)
    np.add.at(sums,(i[ground],j[ground]),data[ground,2])
    np.add.at(counts,(i[ground],j[ground]),1)
    valid=tuple(ndi.distance_transform_edt(counts==0,return_indices=True,return_distances=False))
    ref=ndi.gaussian_filter(sums[valid]/counts[valid],1.5)
    print('Central grade',ref[-z0//5,-x0//5])
    grade=ref[i,j]
    np.save(cache/'ground.npy',ref)
    np.save(cache/'scan.npy',np.column_stack((data,grade.astype('f4'))))


# Retain a flat grade at the boundary of the walkable streets and bring
# the outside terrain back up to NAVD88 over the next quarter kilometre.
def margin(x,z):
    return np.hypot(np.maximum.reduce([x-884,-584-x,x*0]),np.maximum.reduce([z-1453,-863-z,z*0]))

def relief(x,z,ground):
    blend=np.clip((margin(x,z)-105)/325,0,1)
    return blend*blend*(3-2*blend)*(ground-18)

def pack():
    from scipy import ndimage as ndi
    from scipy.spatial import cKDTree
    import shapely
    scene=get('world')
    ids={q[0] for q in scene['b']}
    sample=np.load(cache/'scan.npy',mmap_mode='r')
    g=np.load(cache/'ground.npy')
    x0,z0,x1,z1=map(int,extent.bounds)
    def base(x,z):
        y=g[int((z-z0)/5),int((x-x0)/5)]
        return relief(float(x),float(z),y)
    x,z,y,k,grade=sample.T
    dist=margin(x,z)
    halo=(dist>72)&(dist<1770)
    measured=sample[halo&(k==6)&(y-grade>2.1)]
    roofs=cKDTree(measured[:,:2])
    footprints=[]
    for v,record in read('BuildingRoof',['GID'],None):
        id=int(record[0])
        if id in ids or id in (60365,60371,60436):continue
        px,pz=v[0]
        if not(x0+64<px<x1-64 and z0+64<pz<z1-64 and 72<margin(px,pz)<1740):continue
        lot=Polygon(v).buffer(0)
        if not lot.is_valid or lot.area<38:continue
        if lot.geom_type!='Polygon':lot=max(lot.geoms,key=lambda v:v.area)
        lot=lot.simplify(.91)
        if lot.is_empty:continue
        x_,z_=lot.centroid.coords[0]
        p=np.asarray(lot.exterior.coords)[:-1]
        r=np.max(np.hypot(p[:,0]-x_,p[:,1]-z_))
        near=measured[roofs.query_ball_point((x_,z_),r+1)]
        hits=near[shapely.contains_xy(lot,near[:,0],near[:,1])]
        if len(hits)<4:continue
        y_=np.quantile(hits[:,2]-hits[:,4],.79)
        if not 3<y_<100 or (y_<6 and margin(x_,z_)>990):continue
        footprints.append([id,round(float(base(x_,z_)),1),round(float(y_),1),p.round(1).ravel().tolist()])
    print('Buildings',len(footprints))


    # Apex selection on a 3 m grid. Retain tall crowns from outside the
    # built city. Discard duplicates of every already modelled trunk.
    tree=sample[halo&(k==5)&(y-grade>10)&(y-grade<55)&(y-grade>8+.004*dist)]
    idx=np.zeros(((z1-z0)//3+1,(x1-x0)//3+1),dtype='i4')
    u,v=np.int32((tree[:,1]-z0)/3),np.int32((tree[:,0]-x0)/3)
    order=np.argsort(tree[:,2]-tree[:,4])
    idx[u[order],v[order]]=order+1
    heights=np.where(idx,(tree[idx-1,2]-tree[idx-1,4]),0)
    peaks=idx[(idx>0)&(heights==ndi.maximum_filter(heights,5))]-1
    trees=tree[peaks]
    near=cKDTree(np.array([row[:2] for row in scene['t']]))
    trees=trees[near.query(trees[:,:2])[0]>7.2]
    X,Z,Y,K,G=trees.T
    a,b=X+790,Z-822
    u=.9854*a+.1702*b
    v=-.1702*a+.9854*b
    keep=(abs(u)>93)|(abs(v)>102)
    region=(abs(X+1717)<19)&(abs(Z-887)<19)
    foliage=np.column_stack((X,Z,relief(X,Z,G),Y-G))[keep&~region]
    tall=(np.rint(foliage*10)).astype('i4').ravel().tolist()
    print('Crown peaks',len(tall)//4)
    # The topographic grid provides a floor under the distant geometry.
    edge=[]
    step=60
    for j in range(-1980,2701,step):
        row=[]
        for i in range(-2460,2161,step):row.append(round(float(base(i,j)),1))
        edge.append(row)
    result={'roofs':footprints,'trees':tall,'ground':[-2460,-1980,step,edge]}
    Path('assets/outlook.json').write_text(json.dumps(result,separators=(',',':'),allow_nan=False))

if __name__=='__main__':
    if 'fetch' in sys.argv:collect()
    if 'samples' in sys.argv:samples()
    if 'pack' in sys.argv:pack()
