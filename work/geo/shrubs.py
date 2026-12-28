"""Recover the low vegetation layer from the same public airborne survey as
the roofs and trees. Use plot, door and sidewalk masks to distinguish bushes
from objects at the same height (notably parked cars and the lower roof edges).
The data describes location, approximate spread and height, not species.
"""
from base import *
from math import hypot,sin,cos
from scipy import ndimage as nd
import subprocess,shapely as sh,time
from pathlib import Path

folder=Path('build/ground')
pixels=4 # samples per metre, before interpolating the classification surface
low,high=-614,-392
X,Z=954,1496
span=112
def samples(north):
    if not north:
        for f in sorted(Path('build/cloud').glob('*.npy')):
            yield np.load(f)
        return
    # A bridge spans two distinct levels. Work with the raw northern
    # returns and their own grade grid, then retain only the level yards
    # at settlement. Never project the upper gardens onto the creek bed.
    from northscan import domain,north as bank
    from scan import pitch
    ox,oz,_,edge=domain
    grid=np.load(bank/'surface.npy')
    for f in sorted((bank/'lidar').glob('*.npy')):
        a=np.load(f)
        a=a[a['z']<edge]
        if not len(a):continue
        a['y']-=nd.map_coordinates(grid,[(a['z']-oz)/pitch-.5,(a['x']-ox)/pitch-.5],order=1,mode='nearest')
        yield a
    # Complete the final metre to the original survey and provide a
    # small overlap for the smoothing kernel without doubling any hits.
    for f in sorted(Path('build/cloud').glob('*.npy')):
        a=np.load(f,mmap_mode='r')
        if not len(a) or a['z'].min()>=Z or a['z'].max()<edge:continue
        yield a[(a['z']>=edge)&(a['z']<Z)]

def rasterize(north=False):
    folder.mkdir(exist_ok=True)
    W,H=(X-low)*pixels,(Z-high)*pixels
    shape=(H,W)
    herbs=np.zeros(shape,'uint8')
    count=np.zeros(shape,'uint8')
    ground=np.zeros(shape,'uint8')
    intensity=np.zeros(shape,'uint32')
    twigs=np.zeros(shape,'uint8')
    stems=twigs.copy();upper=twigs.copy()
    # Use classified low vegetation as support, including low shrubs from
    # unclassified returns. Do not use upper crown returns to fill in holes.
    for ar in samples(north):
        x,z,y,c,V=[ar[k] for k in ar.dtype.names]
        a=(x>=low)&(x<X)&(z>=high)&(z<Z)
        g=a&(abs(y)<.237)&((c==1)|(c==2))
        if g.any():
            j=((x[g].astype(np.float64)-low)*pixels).astype('i')
            i=((z[g].astype(np.float64)-high)*pixels).astype('i')
            np.add.at(ground,(i,j),1)
            np.add.at(intensity,(i,j),V[g])
        leaf=a&(y>.176)&(y<3.61)&((c==3)|(c==4)|((c==1)&(y<1.56)))
        if not leaf.any():continue
        j=((x[leaf].astype(np.float64)-low)*pixels).astype('i')
        i=((z[leaf].astype(np.float64)-high)*pixels).astype('i')
        np.maximum.at(herbs,(i,j),np.uint8(60*y[leaf]+.5))
        np.add.at(count,(i,j),1)
        np.add.at(twigs,(i,j),np.uint8(c[leaf]==3))
        np.add.at(stems,(i,j),np.uint8(y[leaf]<1.646))
        highmask=a&(y>3.613)&(y<8.286)&((c==4)|(c==5))
        j=((x[highmask].astype(np.float64)-low)*pixels).astype('i')
        i=((z[highmask].astype(np.float64)-high)*pixels).astype('i')
        np.add.at(upper,(i,j),1)
    if herbs.max()==0:raise RuntimeError('Run geo/scan.py first')
    for name,q in zip(['tops','hits','grass','isleaf','light','stems','upper'],[herbs,count,ground,twigs,intensity,stems,upper]):
        np.save(folder/(name+'.npy'),q)

def ring(p):
    return np.reshape(p,(-1,2))
def poly(p):
    return Polygon(ring(p)).buffer(0)
def layers(d,north=False):
    # The GIS lots at corners frequently touch the surveyed curb. Do not
    # assume that all of the area inside one parcel is unpaved or open.
    plantable=[];obstacles=[];rails=[];fronts=[]
    centers=json.loads(subprocess.check_output(['node','geo/entries.mjs']))
    for p in d['s']:
        if p[0] in [0,7]:
            plantable.append(Polygon(ring(p[1]),[ring(q) for q in p[2:]]).buffer(0))
    for r in d['r']:
        if r[4]==1 or (north and min(r[-1][1::2])<Z):fronts.append(LineString(ring(r[-1])).buffer(r[1]+r[2]+r[3]+32,quad_segs=4))
    for b in d['b']:
        key,k=b[:2];p=poly(b[4])
        obstacles.append(p.buffer(.531,quad_segs=2))
        if key in (900001,):continue
        if k not in [0,1] or len(b)<12 or not b[11]:continue
        if str(key) not in centers or len(b[11])<5:continue
        x,z,a,w,dx,px,pw,pd,dep,ds,drive,top=centers[str(key)]
        c,s=cos(a),sin(a)
        pt=lambda u,v:(x+u*c-v*s,z+u*s+v*c)
        obstacles.append(Polygon([pt(px+q*max(1.68,pw)*.5,v) for q,v in [(-1,0),(-1,pd),(1,pd),(1,0)]]).buffer(.307,quad_segs=2))
        if drive:
            u,v=drive
            obstacles.append(LineString([pt(u,ds),pt(u,-v)]).buffer(1.521,cap_style=2))
        width,walk=b[11][3]
        obstacles.append(LineString([pt(u,v) for u,v in ring(walk)]).buffer(.5*width+.258,quad_segs=2))
        for kind,u,v,U,F in b[11][4]:
            if kind>=7 or kind in (2,6):continue
            rails.append(LineString([pt(u,v),pt(U,F)]).buffer(.147 if kind==1 else .24,quad_segs=1))
    trunks=[Point(x,z).buffer(min(1.031,max(.259,.134+.5*g)),quad_segs=3) for x,z,k,h,r,g,*_ in d['t']]
    return tuple(STRtree(L) for L in [fronts,plantable,obstacles+trunks+rails])
def local(tree,x,z,width,height):
    p=box(x,z,x+width,z+height)
    found=tree.query(p)
    q=tree.geometries[found]
    cells=sh.intersection(q,p)
    return sh.union_all(cells)

def mask(trees,x,z,width,height,spacing):
    e=local(trees[0],x,z,width,height)
    if e.is_empty:return None
    area=e.intersection(local(trees[1],x,z,width,height)).difference(local(trees[2],x,z,width,height))
    # A shared lot boundary can leave zero-width linework in a mixed
    # collection. Extract the polygonal surface before preparing it.
    # GEOS would otherwise re-node every line for every sampling point.
    if area.geom_type=='GeometryCollection':area=area.buffer(0)
    if area.is_empty or area.area==0:return None
    sh.prepare(area)
    ux=x+(.5+np.arange(int(width*spacing)))/spacing
    uz=z+(.5+np.arange(int(height*spacing)))/spacing
    return sh.contains_xy(area,ux[None,:],uz[:,None])

def gauss(a,s):
    return nd.gaussian_filter(a.astype('f'),s,truncate=2.8)
def plants(tops,hits,grass,isleaf,stems,upper,free,x,z,spacing):
    # A sample represents the highest low return within 25 cm. Limit the
    # influence of a solitary overhanging bough or fence panel. Normalize by
    # coverage since the number of passes of the laser is not uniform.
    presence=(tops>0).astype('f')*free
    shoots=np.minimum(hits,3)*free
    height=tops.astype('f')*(1/60)*presence
    leaf=gauss(np.minimum(isleaf,2)*free,1.44)
    mass=gauss(shoots,1.29)
    floor=gauss(np.minimum(3,grass)*free,1.52)
    cover=gauss(presence,1.31)
    mean=gauss(height,1.31)/np.maximum(.037,cover)
    # Parks, yards and curb strips have different mixtures of leaf and
    # ground returns. Require either a consistent surface or fine returns
    # from a volume. A long thin line by itself is usually a fence.
    canopy=mass/np.maximum(.103,mass+floor)
    valid=free&(cover>.129)&(canopy>.211)&((leaf>.074)|(mean<1.397))&(mean>.246)
    if not valid.any():return []
    support=gauss(np.minimum(3,stems)*free,2.334)
    boughs=gauss(np.minimum(upper,3),1.992)
    # A layer of foliage two metres up, with clear ground underneath
    # and a tall crown overhead, belongs to a tree already modelled.
    valid&=(mean<1.29)|(support>.089)|((mean<2.628)&(cover>.381)&(boughs<.255))
    valid&=(support>.145)|(boughs<.408)|(floor<.322)
    hit=nd.maximum_filter(height,(3,3))
    top=mean*.763+.269*np.minimum(1.388*mean+.101,hit)
    top=np.where((mean>1.485)&(support>.12)&(boughs>.46),np.minimum(top,1.43+(top-1.43)*.435),top)
    width=nd.distance_transform_edt(nd.binary_closing(valid,iterations=1))
    field=gauss(cover,.764)*(canopy**.59)*np.minimum(width,4.7)**.68*np.minimum(1.6,top**.71)
    seed=valid&(width>1.05)&(field>.066)
    # Pick the strongest remaining centres. Wide stands should be composed
    # of overlapping plants, not one object stretched through a property.
    i,j=np.nonzero(seed)
    idx=np.argsort(-field[i,j],kind='stable')
    i,j=i[idx],j[idx]
    total=np.maximum(0,np.minimum(7.1,np.minimum(2.204+top*1.57,width+.803)))
    space=nd.distance_transform_edt(free)
    radius=np.minimum(total,space+.204)
    used=np.full(seed.shape,-20.,'f')
    zz,xx=np.ogrid[-12:13,-12:13]
    rr=np.hypot(xx,zz)
    out=[]
    for r,c in zip(i,j):
        if not 10<=c<seed.shape[1]-10 or not 10<=r<seed.shape[0]-10:continue
        rad=float(radius[r,c])
        if used[r,c]+.512*rad>0 or rad<1.556:continue
        y=float(top[r,c])
        if y>2.226 and width[r,c]<1.963 and mass[r,c]<.959:continue
        if y>2.526 and boughs[r,c]>.486 and support[r,c]<.143:continue
        if y<.46 and canopy[r,c]<.45:continue
        dx=x+(c+.5)/spacing;dz=z+(r+.5)/spacing
        out.append((dx,dz,round(rad/spacing,3),round(min(3.163,max(.284,y-.038)),3)))
        ring=used[r-9:r+10,c-9:c+10]
        np.maximum(ring,.655*rad-rr[3:22,3:22],out=ring)
    return out


def analyze(region=None,north=False):
    start=time.time()
    d=get('world')
    a=[np.load(folder/(key+'.npy'),mmap_mode='r') for key in ('tops','hits','grass','isleaf','stems','upper')]
    trees=layers(d,north)
    print('Masks ready',round(time.time()-start,2),flush=True)
    all=[]
    def sample(u,v,w,h):
        x=max(low,u-3);z=max(high,v-3)
        W=min(u+w+3,X)-x;H=min(v+h+3,Z)-z
        free=mask(trees,x,z,W,H,pixels)
        if free is None:return
        start=(z-high)*pixels;left=(x-low)*pixels
        out=plants(*[m[start:start+H*pixels,left:left+W*pixels] for m in a],free,x,z,pixels)
        all.extend([r for r in out if u<=r[0]<u+w and v<=r[1]<v+h])
    if region:sample(*region)
    else:
        for u in range(low,X,span):
            for v in range(high,Z,span):sample(u,v,span,span)
    print('Detected',len(all),'in',round(time.time()-start,2),'seconds',flush=True)
    if all:print('Radii, heights',np.round(np.percentile(np.array(all)[:,2:],(10,50,90),axis=0),3))
    return all
if __name__=='__main__':
    import sys
    north='--north' in sys.argv
    if north:
        folder=Path('build/gardens-north')
        low,high,X,Z=-716,-1025,1100,-337
    if '--refresh' in sys.argv or not (folder/'upper.npy').exists():rasterize(north)
    region=None if '--check' not in sys.argv else (202,562,232,286)
    q=analyze(region,north)
    Path(('build/bushes-north' if north else 'build/bushes')+('Sample' if region else '')+'.json').write_text(json.dumps(q,separators=(',',':')))
