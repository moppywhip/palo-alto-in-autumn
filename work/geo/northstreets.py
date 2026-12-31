"""Join the north end of the University grid to Palo Alto Avenue and the creek."""
from base import *
from math import atan2,cos,sin,floor,ceil
from shapely.geometry.polygon import orient
import shapely as sh
from scipy.spatial import cKDTree
from scipy import ndimage as ndi
from rasterio.features import rasterize
from affine import Affine
from channel import north,encode,shape_paths,left,top,coords,smooth
import markings

extent=(6074000,1983500,6089200,1995200)
join=-456
area=box(-806,-1024,1102,join)
south=box(-2000,join,2000,2500)
avenue='Palo Alto Avenue'
camino='El Camino Real'
alma='Alma Street'
middle='Middlefield Road'
railPath=[(-170.04,-576.7),(-165.36,-581.2),(-163.71,-585.0),(-164.51,-587.81),(-167.21,-592.55),
 (-169.0,-597.86),(-169.62,-603.8),(-169.46,-611.61),(-171.19,-617.1),(-176.54,-629.09),
 (-178.11,-636.15),(-178.24,-643.8),(-177.69,-652.84),(-174.7,-667.56),(-172.31,-672.4),
 (-173.38,-678.2),(-174.38,-683.3),(-173.45,-687.0)]
almaExit=[(-167,-714),(-166.09,-718.26),(-166.55,-721.52),(-168.85,-731.19),(-168.91,-739.4),
 (-170.48,-748.28),(-169.15,-755.1),(-168.89,-761.04),(-169.55,-766.6),(-161.03,-773.01)]
willowPath=[(293.94,-723.47),(299.56,-723.35),(302.21,-722.61),(305.07,-722.04),(307.28,-722.47)]
willowExit=[(341.04,-729.97),(346.12,-731.42),(358.28,-734.6),(363.41,-737.02),(381.2,-750.)]
# Surface materials on the paved public approaches. The actual deck
# surface is independent so the lower path can cross below it.
walks=[(railPath,3.21,15),(almaExit,3.08,2),(willowPath,3.33,15),(willowExit,3.51,15),
 ([(-169.55,-766.6),(-176.0,-775.19),(-177.96,-947.04),(-178.5,-1030)],2.38,18),
 ([(-169.61,-611.56),(-174.42,-606.62),(-177.42,-606.13),(-181.42,-607.07),(-186.85,-611.5)],2.05,2)]
def parts(g,kind='Polygon'):
    if g.is_empty:return
    if g.geom_type==kind:yield g
    elif hasattr(g,'geoms'):
        for p in g.geoms:yield from parts(p,kind)
def flat(g,loop=False):
    pts=list(g.coords)
    if loop:pts=pts[:-1]
    return [round(v,3) for p in pts for v in p]
def patch(shapes,g,kind,*,seams=None):
    if g.is_empty:return
    for poly in parts(g.simplify(.018)):
        x,z,X,Z=poly.bounds
        if X-x<64 and Z-z<64:
            add(shapes,poly,kind)
            continue
        for l in range(floor(x/64)*64,ceil(X),64):
            for t in range(floor(z/64)*64,ceil(Z),64):
                low,high=t,t+64
                if seams and (l,kind) in seams:
                    # A divided block can have different driveway widths
                    # on either side of the same street.
                    breaks=next((m for lo,hi,m in seams[l,kind] if lo<=x<hi),{})
                    low,high=breaks.get(t,t),breaks.get(t+64,t+64)
                chunk=sh.clip_by_rect(poly,l,low,l+64,high)
                if chunk.is_empty:continue
                for s in parts(chunk if chunk.is_valid else chunk.buffer(0)):add(shapes,s,kind)
def add(shapes,g,kind):
    if g.area<.002:return
    p=orient(g,-1)
    shapes.append([kind,flat(p.exterior,True)]+[flat(u,True)for u in p.interiors if Polygon(u).area>.006])
def crop(data,key,idx):
    # Preserve the indices used by the existing ramps and driveway cuts.
    clips=data.get(idx,{})
    clipped=[];renumbered={};serial=[]
    for n,o in enumerate(data[key]):
        p=o[1] if key=='s' else o
        zs=p[1::2]
        if max(zs)<=join:continue
        # The independent Quad and University Circle surveys address
        # surfaces by index in the unextended city. Store the old index
        # at each discontinuity, including split surfaces at the seam.
        shift=len(clipped)-n
        if shift!=(serial[-1][1] if serial else 0):serial.append([n,shift])
        if str(n) in clips:renumbered[str(len(clipped))]=clips[str(n)]
        if min(zs)>=join:clipped.append(o);continue
        if key=='s':
            shape=Polygon(np.reshape(o[1],(-1,2)),[np.reshape(h,(-1,2))for h in o[2:]])
            for g in parts(shape.buffer(0).intersection(south)):add(clipped,g,o[0])
        else:
            g=LineString(np.reshape(o,(-1,2))).intersection(south)
            for c in parts(g,'LineString'):
                if c.length>.01:clipped.append(flat(c))
    data[key]=clipped;data[idx]=renumbered
    data.setdefault('surveyShift',{})[key]=serial

def smooth_union(parts,r):
    return unary_union(parts).buffer(r,quad_segs=4).buffer(-r,quad_segs=4).simplify(.043)
def paving(line,width):return line.buffer(width/2,quad_segs=4)
def roadset(data):
    roads=[];tips=defaultdict(list)
    def road(name,pts,h,strip,walk,kind=1,mark=1,append=True):
        g=LineString(pts).simplify(.078)
        if g.length<.3:return
        if append:data['r'].append([name,h,strip,walk,kind,mark,flat(g)])
        roads.append([name,h,strip,walk,kind,mark,g])
        if kind==4:return
        p=list(g.coords)
        for (x,z),(X,Z) in [(p[0],p[1]),(p[-1],p[-2])]:
            if z>join-8 or z< -925 or not (-655<x<953):continue
            key=next((k for k in tips if math.hypot(k[0]-x,k[1]-z)<2.1),(round(x,2),round(z,2)))
            tips[key].append([name,round(atan2(Z-z,X-x),4),h,kind])
    old=data['r']
    data['r']=[]
    for row in old:
        name,h,strip,sw,kind,mark,L=row
        if min(L[1::2])>=join:
            data['r'].append(row);continue
        if max(L[1::2])<=join:continue
        if name==camino:
            L[:2]=[-315.79,-456]
        elif name==alma:
            L[:2]=[-173,-569.7]
        data['r'].append(row)
        road(name,np.reshape(L,(-1,2)),h,strip,sw,kind,mark,False)
    for pts,r in read('TC_ROAD',['ROADNAME','ROADTYPE'],extent):
        g=LineString(pts);name=r.ROADNAME
        if not g.intersects(area) or g.bounds[3]>join-.01:continue
        if name in (camino,'Sand Hill Road','none') or r.ROADTYPE=='Artl Ramp':continue
        if name==avenue and max(a for a,b in pts)<-179:continue
        if name==avenue and pts[0][0]<-229 and pts[-1][0]<-160:
            # Median ends at the level crossing. A single centre line here
            # leaves space for the gates and the park-side bike path.
            road(avenue,[(-303.31,-708.15),(-284.34,-703.0),(-278.6,-694.1),
             (-263.45,-672.1),(-202.42,-609.13),(-183.34,-588.67),(-176.26,-578.94),(-173,-569.7)],5.41,0,2.41,2)
        elif name==avenue:road(name,pts,4.69,1.14,1.61)
        elif name==middle:road(name,pts,5.78 if g.centroid.y> -652 else 8.13,.29,1.815,3)
        elif name in ('Lane 33','Service Road'):road(name,pts,2.18,0,0,4,0)
        elif name=='Ruthven Avenue' and pts[0][0]<512:road(name,pts,4.66,1.16,1.75)
        elif name=='Tasso Street':road(name,pts,4.25,1.42,1.94)
        elif name=='Poe Street':road(name,pts,4.72,1.11,1.52)
        elif name=='Willow Road':road(name,pts,7.362,1.11,1.95,3)
        elif name in ('Shopping Center Way','London Plane Way','Pistache Place'):
            # These drives terminate at the outside carriageway.
            if g.length>23:road(name,pts,4.16,.05,1.72,1,0)
        elif name in ('Willow Place','Creek Drive','East Creek Drive','East Creek Place'):
            road(name,pts,4.067,.55,1.49,1,0)
        else:road(name,pts,5.42,1.42,1.94)
    road(camino,[(-315.79,-456),(-322.06,-497),(-317.88,-585.72),(-313.64,-632.47),
                 (-309.48,-685.2),(-305.2,-712.81),(-301.86,-746.72),(-299.41,-786.04),(-295.94,-855.51),(-291.3,-1029)],16.92,.14,2.684,3)
    road('Sand Hill Road',[(-309.48,-685.2),(-357.94,-689.08),(-441.5,-701.92),(-530.93,-716.25),(-576.03,-718.03),(-610.14,-712.1),(-656.62,-692.18),(-746.65,-643.01)],10.71,1.179,2.367,3)
    return roads,tips


def junctions(data,tips):
    data['i']=[j for j in data['i'] if j[1]>=join]
    signals=[];stops=[]
    for x,z,t in get('nodes'):
        if t.get('highway')=='traffic_signals':signals.append([x,z])
        if t.get('highway')=='stop':stops.append([x,z])
    g=np.load(north/'ground.npy',mmap_mode='r')
    a=g[g['value']>1500]
    bright=np.column_stack([a['x'],a['z'],a['value']])
    ix=cKDTree(bright[:,:2])
    for (x,z),arms in tips.items():
        names={k[0] for k in arms}
        if len(names)<2 or z>join:continue
        if any(s in names for s in (camino,'Pistache Place','Shopping Center Way','Service Road')):continue
        if x>790 and z< -609:continue
        if x< -268 and z< -705:continue
        sig=int(any(math.hypot(x-X,z-Z)<12 for X,Z in signals))
        stop=[];pt=bright[ix.query_ball_point([x,z],32)];pt[:,:2]-=[x,z]
        for j,arm in enumerate(arms):
            name,a,h,kind=arm
            ux=cos(a);uz=sin(a)
            if any(-.6<ux*(X-x)+uz*(Z-z)<18 and abs(uz*(X-x)-ux*(Z-z))<2.74 for X,Z in stops):stop.append(j)
            w=next(k[2]for k in arms if k[0]!=name)
            u,v,r=markings.strip(pt,a,w,h)
            rec=markings.arm(x,z,h,a,u,v,r,w)
            if rec:arm.append(rec)
        data['i'].append([x,z,arms,sig,stop])

def generate(data):
    # Clip at a tile seam. Crosswalk/driveway detail south of the seam
    # keeps its original indices in the parallel cut tables.
    crop(data,'s','cutwalk');crop(data,'k','cutcurb')
    roads,tips=roadset(data)
    junctions(data,tips)
    carriage=[];outer=[];side=[];lanes=[]
    for name,h,strip,sw,kind,mark,g in roads:
        if kind==4:lanes.append(g.buffer(h,cap_style=2));continue
        carriage.append(paving(g,h*2))
        outer.append(paving(g,2*(h+sw+strip)))
        side.append(paving(g,2*(h+strip)))
    asphalt=smooth_union(carriage,3.65)
    # Some of the measured corners have a park strip on one street only.
    walk=smooth_union(outer,1.72).difference(smooth_union(side,3.43)).difference(asphalt)
    apron=[];lot=[];park=[];field=[]
    for path,w,k in walks:
        apron.append([paving(LineString(path),w),k])
    for path,t in get('ways'):
        g=LineString(path)
        if not g.intersects(area):continue
        x,z=g.centroid.coords[0]
        if t.get('highway') in ('footway','cycleway','pedestrian','path') and t.get('access')!='private' and not t.get('bridge') and t.get('footway')!='crossing':
            if x< -210 or (x>382 and not (744<x<868 and -735<z<-549)) or (z<-710 and -163<x<190):
                walk=walk.union(paving(g,2.04))
        if g.is_closed and len(path)>3:
            p=Polygon(path).buffer(0)
            if t.get('leisure')=='park':park.append(p)
            if t.get('leisure')=='pitch':field.append(p)
            if t.get('amenity')=='parking' and t.get('parking') not in ('underground','multi-storey') and p.area>51:lot.append(p)
    # At the end of Willow Place the short parking bay faces the creek.
    pull=Polygon([(355.95,-733.66),(376.96,-745.15),(380.28,-740.04),(357.44,-726.99)])
    lot.append(pull)
    track=LineString([(-194,-1024),(-194.12,-602),(-196.45,-521),(-202.15,-454)])
    tracks=track.buffer(4.47)
    drive=unary_union(lanes).intersection(area).difference(asphalt)
    parking=unary_union(lot).intersection(area).difference(asphalt)
    walk=walk.difference(asphalt).intersection(area)
    surface=asphalt.intersection(area)
    trail=unary_union([p for p,k in apron])
    pavement=unary_union([surface,walk,parking,drive,trail,tracks])
    crossing=unary_union([LineString([(-301.86,-746.72),(-299.41,-786.04)]).buffer(21.53,cap_style=2),
                         LineString([(806.11,-643.32),(818.47,-596.47)]).buffer(11.23,cap_style=2),
                         box(-199.21,-717.72,-188.94,-687.62)])
    P=np.load(north/'line.npy')
    D=np.load(north/'depth.npy')
    # Hold the road flat, but retain the deep channel below the bridges.
    obstacles=pavement.difference(crossing)
    dist=ndi.distance_transform_edt(1-rasterize([(obstacles,1)],out_shape=D.shape,transform=Affine(.5,0,left-.25,0,.5,top-.25),all_touched=True,dtype='uint8'))*.5
    D*=smooth(.33,2.35,dist)
    paths=shape_paths(D)
    D*=smooth(.33,1.045,dist)
    # The peripheral terraces flatten out beyond the near Menlo bank.
    z,_=coords()
    D*=smooth(-456,-486,z)
    np.save(north/'streetDepth.npy',D)
    data['channel'],cut=encode(D,P)
    data['channel']['paths']=paths
    turf=area.difference(surface).difference(cut)
    for geom,mat in [(turf,0),(surface,1),(walk,2),(drive,5),(parking,6),(unary_union(field).intersection(area),7)]:
        patch(data['s'],geom,mat)
    for p,k in apron:
        patch(data['s'],p.difference(asphalt).intersection(area),k)
    edge=asphalt.boundary.intersection(area)
    for line in parts(edge.simplify(.078),'LineString'):
        if line.length<.12:continue
        prev=None;q=[];length=0
        for p in line.coords:
            if prev:length+=math.dist(prev,p)
            q.append(p);prev=p
            if length>48:
                data['k'].append(flat(LineString(q)));q=[p];length=0
        if length>.09:data['k'].append(flat(LineString(q)))
    return dict(pavement=pavement,streets=surface,grass=turf,curb=edge,bed=cut,park=unary_union(park),pitch=unary_union(field),tracks=tracks,walk=walk,trail=trail)

if __name__=='__main__':
    original=north/'initial.json'
    if not original.exists():
        if 'channel' in get('world'):raise RuntimeError('Start with the downtown surface')
        original.write_bytes(Path('geo/world.json').read_bytes())
    data=json.loads(original.read_text());geoms=generate(data)
    (north/'rights.json').write_text(json.dumps(data,separators=(',',':'),ensure_ascii=False))
    (north/'geoms.json').write_text(json.dumps({k:g.wkb_hex for k,g in geoms.items()}))
    print('Mapped streets',len(data['r']),len(data['s']),len(data['k']),len(data['i']))

