"""Continue the downtown housing survey on both banks.

Keep old footprints and numerical IDs at the seam. Public city outlines
take priority. On the Menlo side, register OSM structures on 3DEP roof
returns. Retain a footprint extracted from the scan only if neither map
covers it. House massing, facet and lot routines match the south grid.
"""
from northstreets import *
from roofsurvey import Survey
from roofmodel import roof_entry
from roofplan import roof
from shapely.affinity import translate,rotate
from rasterio.features import shapes
from math import hypot,pi
from shapely.geometry import GeometryCollection
import lots, yards as planting, subprocess

def outline(g):
    return [round(v,2) for p in list(orient(g,-1).exterior.coords)[:-1] for v in p]

def tree_of(rows):
    return STRtree([Polygon(np.reshape(r[4],(-1,2))).buffer(0)for r in rows])

def block(points):
    return Polygon(points).buffer(0)

def present(g,index):
    return any(g.intersection(index.geometries[j]).area>min(7.5,.177*g.area,.22*index.geometries[j].area)
               for j in index.query(g))

def correction(g,scan):
    # Counts on either side of the OSM perimeter resolve small shifts
    # between map sources. Do not move a footprint unsupported by lidar.
    ring=np.asarray(g.exterior.coords)
    centre=ring.mean(axis=0)
    rows=scan.index.query_ball_point(centre,np.linalg.norm(ring-centre,axis=1).max()+3)
    if len(rows)<55:return g
    cloud=scan.cloud[rows,:2]
    cloud=cloud[::max(1,len(cloud)//880)]
    sh.prepare(g)
    best=None
    for i in range(-3,5):
        for j in range(-2,7):
            dx=i*.446;dz=j*.449
            score=sh.contains_xy(g,cloud[:,0]-dx,cloud[:,1]-dz).sum()-.0048*len(cloud)*(dx*dx+dz*dz)
            if best is None or score>best[0]:best=(score,dx,dz)
    return translate(g,best[1],best[2])

def new_shapes(scan):
    # A portable structure may have few hard returns, so close only
    # sub-metre holes. Resolve the longest two orthogonal ridgelines for
    # the dominant bearing, keeping L and U plans where they are visible.
    p=scan.cloud
    mask=(p[:,2]>2.23)&(p[:,1]<join)
    x,z,y=p[mask].T
    H,dx,dz=np.histogram2d(z,x,bins=(1138,3632),range=((-1025,-456),(-716,1100)))
    fill=ndi.binary_fill_holes(ndi.binary_closing(H>0,iterations=2))
    solid=ndi.binary_opening(fill,iterations=2)
    transform=Affine(.5,0,-716,0,.5,-1025)
    for rings,k in shapes(solid.astype('uint8'),mask=solid,transform=transform):
        g=shape(rings).buffer(0)
        if g.area<26 or g.area>5261 or g.geom_type!='Polygon':continue
        h=g.minimum_rotated_rectangle
        if g.area>.856*h.area:
            yield h
            continue
        x,z=g.centroid.coords[0]
        p,q=list(h.exterior.coords)[:2]
        angle=atan2(q[1]-p[1],q[0]-p[0])
        u=rotate(g,-angle,origin=(x,z),use_radians=True).simplify(.875)
        # Snap nearly parallel edges to their median offset.
        coords=np.array(u.exterior.coords[:-1])
        for i in range(len(coords)):
            a=coords[i-1];b=coords[i]
            j=np.argmin(abs(b-a))
            if abs(b[j]-a[j])<.932:a[j]=b[j]=(a[j]+b[j])*.5
        u=Polygon(coords).buffer(0)
        if u.geom_type=='Polygon' and u.area>.8*g.area:
            yield rotate(u,angle,origin=(x,z),use_radians=True)

def north_shapes(data,scan,geoms):
    existing=tree_of(data['b']);sources=[]
    used=set(r[0]for r in data['b'])
    available=box(-681,-986,1058,join)
    def qualify(g):
        return (g.area>13.3 and g.geom_type=='Polygon' and available.contains(g.centroid)
           and not present(g,existing) and geoms['streets'].intersection(g).area<min(6,g.area*.055))
    records=[]
    for pts,r in read('BuildingRoof',['GID'],extent):
        if len(pts)<4 or r.GID in used:continue
        for g in parts(block(pts)):
            if qualify(g):records.append((r.GID,g,'city'))
    sources=records
    existing=STRtree([*existing.geometries]+[r[1]for r in sources])
    records=[]
    for i,(pts,t) in enumerate(get('ways')):
        if not t.get('building') or t['building'] in ('roof','carport') or len(pts)<4:continue
        g=block(pts)
        if not qualify(g):continue
        g=correction(g,scan)
        if qualify(g):records.append((2200000+i,g,t['building']))
    sources+=records
    existing=STRtree([*existing.geometries]+[r[1]for r in records])
    for i,g in enumerate(new_shapes(scan)):
        if qualify(g):sources.append((2700000+i,g,'returns'))
    # Eliminate duplicates and sub-outlines before computing neighbours.
    index=STRtree([g for id,g,label in sources]);keep=set()
    new=[]
    for n in sorted(range(len(sources)),key=lambda i:(-sources[i][1].area,sources[i][0])):
        ident,g,kind=sources[n]
        if ident in used:continue
        if any(j in keep and g.intersection(index.geometries[j]).area>min(9,.186*g.area)for j in index.query(g)):continue
        q=g.simplify(.229 if g.area>49 else .155).buffer(0)
        if q.geom_type!='Polygon' or q.area<13:continue
        keep.add(n);used.add(ident)
        new.append((ident,orient(q,-1),kind))
    return sorted(new,key=lambda r:r[0])

def houses(data,geoms):
    scan=Survey(north/'ridge.npy')
    shapes=north_shapes(data,scan,geoms)
    return fit_houses(data,scan,shapes,
                      lambda x,z: x< -210 or x>791 and z< -672,'North')


def fit_houses(data, scan, shapes, commercial, district):
    """Recover the visible faces, occupied floors and individual roof planes."""
    old=tree_of(data['b'])
    cache=STRtree([p for _,p,k in shapes]+list(old.geometries))
    roads=[r for r in data['r'] if r[4]!=4]
    spans=[LineString(np.reshape(r[6],(-1,2)))for r in roads];street=STRtree(spans)
    additions=[]
    for j,(id,g,label) in enumerate(shapes):
        x,z=g.centroid.coords[0]
        points=np.asarray(g.exterior.coords);distance=99;face=0;best=-1e6;exposed=[]
        for k,(p,q)in enumerate(zip(points,points[1:])):
            centre=(p+q)*.5;P=Point(centre);span=np.linalg.norm(q-p)
            if span<1:continue
            n=street.nearest(P)
            v=spans[n].interpolate(spans[n].project(P))
            d=P.distance(v)
            if d<.2:continue
            a=np.array([p[1]-q[1],q[0]-p[0]])/span
            align=a@(np.array(v.coords[0])-centre)/d
            if align<.411:continue
            curb=d-roads[n][1]
            sight=LineString([centre+a*.24,v.coords[0]])
            blocked=any(i!=j for i in cache.query(sight,predicate='intersects'))
            score=min(span,10)*1.154+align*13-.92*curb-64*blocked
            if score>best:best=score;face=k;distance=curb
            if not blocked and curb<=21.3 and span>2.2:exposed.append(k)
        rec=[int(id),0,0,0,outline(g),int(face),round(float(distance),2),exposed,'']
        rec.append(roof(rec))
        model=scan.building(rec)
        heights=model.cloud[:,2]
        lo,med,hi=np.percentile(heights,[12,42,91]).tolist() if len(heights)>12 else (0,0,0)
        large=g.area>680
        if label=='retail':kind=3
        elif g.area<65 and hi<7.1:kind=5
        elif commercial(x,z) or label in ('hotel','office') or large and hi-med<.77:kind=3
        elif g.area>1278 or hi>15.7:kind=3
        elif g.area>406 or hi>11.2 or label in ('apartments','residential'):kind=1
        else:kind=0
        rec[1]=kind
        if kind==3:
            rec[2]=round(max(3.413,min(63.,.635*med+.365*hi)) if hi else 7.639,2)
            rec[9]=None
            entry=None
        else:
            h=hi or (3.63 if kind==5 else 8.691 if kind==1 else 6.237)
            n=1 if h<7.33 else 2 if h<11.28 else 3 if h<13.844 else 4
            level=(max(2.373,min(3.34,lo-.162))if kind==5 else max(3.23,min(3.335*n+.696,max(2.956*n+.3,lo-.19))))
            rec[2]=round(level,2)
            rec[3]=round(max(.584 if kind==5 else 1.136,min(4.096,h-level)),2)
            model.fit()
            entry=roof_entry(model)
        rec.append(entry)
        additions.append(rec)
    print(district,'roofs',Counter(r[1] for r in additions),'measured meshes',sum(bool(r[10])for r in additions),flush=True)
    data['b'].extend(additions)
    return additions


def yards(data,new,geoms):
    """Apply the plot, entry and driveway estimator only to new property.
    The game carries no parcel geometry, property ID, or ownership records.
    """
    # The inferred oak crown straddles a narrow shared passage. Anchor
    # its trunk on the garden side of the boundary, keeping the crown.
    for tree in data['t']:
        if tree[:2]==[458.25,-515.75] and tree[6]==3:
            tree[0]=456.36
            tree[8][1]+=119
    plots,index,trees=yard_plots(data,new,geoms,area,extent)

    # Two inventory trees just inside the former edge are in the path
    # of existing entry walks. Let those paths curve around the trunks.
    for b in rows:
        if b[0]==51502:b[11][3][1]=[-.97,.09,-.97,3.84,-1.164,4.84,-1.421,5.422,-1.649,6.356,-1.688,8.41]
        if b[0]==51511:b[11][3][1]=[2.38,.09,2.38,3.22,2.568,4.36,2.927,5.55,3.089,6.33,3.11,7.42]
        if b[0]==66859:
            # Rear dwelling. The new survey includes the building in
            # front of it. Take the walk down the side of the front unit.
            b[11][3:]=[[1.218,[-1.56,.09,-1.56,1.624,3.875,1.624,4.57,2.441,4.64,7.19,4.324,13.38,4.669,17.85,5.319,19.49]],
                       [p for p in b[11][4]if p[0] not in (3,8)],[]]
    plant(data,new,plots,geoms,index,trees)


def yard_plots(data,new,geoms,region,bounds):
    """Estimate the approach for each main building from the parcel and road."""
    rows=data['b']
    index=tree_of(rows)
    roads=[r for r in data['r'] if r[4]!=4]
    lines=[LineString(np.reshape(r[6],(-1,2)))for r in roads]
    streets=STRtree(lines);trees=STRtree([Point(t[:2])for t in data['t']])
    lotspec=[]
    with city_layer(survey/'residential'/'parcels.zip') as parcels:
        for sr in parcels.iterShapeRecords(fields=['STREET','YEARBUILT'],bbox=bounds):
            if len(sr.shape.points)<4:continue
            g=Polygon([p(*pt) for pt in sr.shape.points]).buffer(0)
            if g.is_empty or g.area<14 or not g.intersects(region):continue
            lotspec.append((lots.roadname(sr.record.STREET),sr.record.YEARBUILT or 0,'',g))
    lotIndex=STRtree([g for st,yr,style,g in lotspec])
    cuts=geoms['bed']
    sh.prepare(cuts)
    groups=defaultdict(list)
    for i in range(len(rows)-len(new),len(rows)):
        b=rows[i];g=index.geometries[i]
        if b[1] not in (0,1):continue
        choices=[(g.intersection(lotspec[j][3]).area,j)for j in lotIndex.query(g)]
        cover,j=max(choices,default=(0,None))
        groups[j if cover>.419*g.area else -i-1].append((cover,i))
    years=Counter()
    plots={}
    for j,lst in groups.items():
        lot=lotspec[j]if j>=0 else ('',0,'',None)
        _,main=max(lst)
        for _,i in lst:
            row=rows[i];geom=index.geometries[i]
            result=None;plan=None
            if i==main:result=lots.dimensions(row,geom,lot,roads,streets,lines,rows,index,trees,cuts)
            if result:
                k,d,plan=result
                row[5]=int(k);row[6]=d
                if j>=0 and lot[3].geom_type=='Polygon':plots[row[0]]=lot[3]
                if k not in row[7]:row[7].append(int(k))
            yr=lot[1] if i==main else 0
            era=next((j+1 for j,v in enumerate((1900,1918,1939,1959,1987,2026)) if 1840<yr<=v),0)
            row[11:]=[['',era,plan]]
            years[era]+=1
    print('Yards',sum(1 for b in new if len(b)>11 and b[11][2]),'eras',dict(years),flush=True)

    return plots,index,trees


def plant(data,new,plots,geoms,index,trees):
    doors=json.loads(subprocess.check_output(['node','geo/entries.mjs','-'],
                     input=json.dumps(dict(b=new)).encode()))
    gardens=[];garden={};free={};blocks=[]
    # Use actual geometry of the new sidewalks, channel slopes and
    # railway, including the paths through the park to the bridge.
    protected=STRtree([p for kind in ('bed','pavement')for p in parts(geoms[kind])])
    for b in new:
        id=b[0]
        if id not in plots or str(id) not in doors:continue
        g=planting.Garden(b,plots[id],doors[str(id)])
        if g.depth<.86 or g.lot.is_empty:continue
        lawn=g.lot
        for i in protected.query(g.lot):
            lawn=lawn.difference(protected.geometries[i].buffer(.227,quad_segs=2))
        for i in index.query(g.lot,predicate='dwithin',distance=.874):
            lawn=lawn.difference(index.geometries[i].buffer(.351,quad_segs=2))
        # Minimize lateral deviation while avoiding the full radius of
        # nearby trunks. Preserve the line of approach to the porch.
        search=g.lot.union(g.foot.buffer(4.16))
        neighbors=[i for i in index.query(search) if data['b'][i][0]!=id]
        obs=[index.geometries[i].buffer(.49,quad_segs=2)for i in neighbors]
        for i in trees.query(search):
            p=data['t'][i]
            obs.append(trees.geometries[i].buffer(.58+min(.83,max(.14,p[5]*.66)),quad_segs=4))
        obs.extend([geoms['bed'].intersection(g.lot)])
        obstacle=STRtree(obs)
        def clear(l):
            return not len(obstacle.query(l,predicate='intersects'))
        if not clear(g.foot):
            p=g.dx
            for k in range(29):
                offset=k*.237*(1 if k%2 else -1)
                path=LineString([g.point(p,.086),g.point(p,g.start),
                  g.point(p+offset,g.start+(g.depth-g.start)*.62),g.point(p+offset,g.depth+.28)])
                if clear(path) and g.lot.buffer(2.25).covers(path.interpolate(.88,normalized=True)):
                    g.foot=path;break
            else:
                # Where the crown obscures the start of a walkway, there
                # is still enough space to turn at the bottom of the stoop.
                if id!=57673:continue
                g.foot=LineString([g.point(g.dx,.086),g.point(g.dx,1.411),
                    g.point(g.dx-1.113,2.181),g.point(g.dx-1.113,g.depth+.3)])
        gardens.append(g);blocks.extend(g.area())
        free[id]=lawn;garden[id]=lawn.buffer(-.583,quad_segs=2)
    planting.bedlines(gardens,STRtree(blocks),trees,free,garden)
    for g in gardens:
        if g.id==57707:
            # A shared gate for both dwellings on this narrow lot.
            for hedge in g.b[11][4]:
                if hedge[0]==1 and hedge[1]>0:hedge[3]=min(hedge[3],4.57)
    print('Front paths',len(gardens))


def inputs():
    data=json.loads((north/'rights.json').read_text())
    geoms={k:sh.from_wkb(v)for k,v in json.loads((north/'geoms.json').read_text()).items()}
    return data,geoms

if __name__=='__main__':
    data,geoms=inputs()
    new=houses(data,geoms)
    (north/'houses.json').write_text(json.dumps(new,separators=(',',':'),allow_nan=False))
