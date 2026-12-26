from base import *
from shapely.geometry.polygon import orient
from shapely.affinity import rotate,scale
from shapely.ops import nearest_points
from scipy.ndimage import maximum_filter,gaussian_filter,maximum_position,label
from scipy.spatial import cKDTree
import re,gzip,shapely as sh
import time
from math import sin,cos,atan2,hypot,pi
from PIL import Image,ImageDraw
data=get('surface')
asphalt,basegrass,walk,plazas,gravel,holes,fields,lawn,alleys=sh.from_wkb(Path('geo/shapes.wkb').read_bytes()).geoms
for f in (asphalt,walk,plazas,gravel,holes,fields,lawn,alleys):sh.prepare(f)
area=box(-780,-500,1060,1670)
main=[r for r in data['r'] if r[4]!=4]
roads=[LineString(list(zip(r[-1][::2],r[-1][1::2]))) for r in main]
rtree=STRtree(roads)
def nearest(p):
 i=rtree.nearest(p);g=roads[i]
 return main[i],g,g.interpolate(g.project(p))
def coords(p):return [round(v,2)for point in list(p.exterior.coords)[:-1] for v in point]
lidar=np.load('geo/heights.npz')
s=int(lidar['s']); ox=int(lidar['ox']);oz=int(lidar['oz'])
top=lidar['roof'];leaves=lidar['trees']
def sample(g):
 a,b,c,d=g.bounds
 x=max(0,round((a-ox)*s));z=max(0,round((b-oz)*s))
 sub=top[z:round((d-oz)*s),x:round((c-ox)*s)]
 if not sub.size:return 0,0
 i,j=np.where(sub>2.1)
 if len(i)<7:return 0,0
 keep=sh.contains_xy(g,(x+j+.5)/s+ox,(z+i+.5)/s+oz)
 if sum(keep)<7:return 0,0
 return np.percentile(sub[i[keep],j[keep]],[37,91]).tolist()
def bounds(x,z):return area.contains(Point(x,z))
special=0
footprints=[]
def add(id,poly,kind=None,h=None,tag=''):
 if poly.area<14 or poly.is_empty or poly.geom_type!='Polygon':return
 g=poly.simplify(.34 if poly.area>45 else .16).buffer(0)
 if g.geom_type!='Polygon' or not g.is_valid or not g.intersects(area):return
 footprints.append((id,orient(g,-1),kind,h,tag))
# Updated, individual building volumes to replace several combined municipal roof outlines.
skip=[64448,59698,59414,59645,59400,67712,59384]
for pts,id,name in get('city'):
 if id in skip:continue
 p=Polygon(pts)
 if p.area<14 or not p.intersects(area):continue
 x,z=p.centroid.coords[0]
 if 281<x<311 and 650<z<693:continue
 # Keep the principal walking corridors at full width.
 if 8<z<48 and -150<x<676:p=p.intersection(box(-500,11.43,750,120))
 if -56<z<-8 and -150<x<676:p=p.intersection(box(-500,-120,750,-11.43))
 if -212<x<-165 and -340<z<1450:continue
 if x<-180 and z<40 and z>-25:continue
 if p.is_empty:continue
 if p.intersects(holes):p=p.difference(holes.buffer(.15))
 if p.geom_type=='MultiPolygon':p=max(p.geoms,key=lambda g:g.area,default=None)
 if p is None or p.is_empty:continue
 if p.intersection(asphalt).area>p.area*.06:continue
 if id in (64447,64446):add(id,p,3,13)
 else:add(id,p,None,None,name)
for id,x,z,X,Z,h,kind,tag in [
 # Frontages measured from the downtown parcels, City roof polygons and 3DEP.
 (1001,9.16,-26.34,24.4,-11.48,6.28,2,''),
 (1002,24.4,-41.89,47.28,-11.47,6.08,2,''),
 (1003,47.28,-42.45,54.88,-11.66,10.65,6,'theatre'),
 (1004,54.88,-42.46,62.5,-11.49,6.16,2,''),
 (1005,62.5,-41.86,77.74,-11.46,6.13,2,''),
 (1006,9.15,-72.4,37.68,-57.2,10.26,2,''),
 (1007,9.15,-57.2,38.41,-41.89,6.88,2,''),
 (1008,9.15,-41.89,24.39,-26.34,8.53,2,''),
 (1011,93.85,-42,113.7,-12.3,9.25,2,''),
 (1012,94.4,11.95,126.9,40,12.45,2,'gothic'),
 (1013,94.3,40.04,125,71.5,15.9,2,'ramona'),
 (1014,250,12.75,264.7,66.1,8.5,2,'glass'),
 (1015,408,12.3,429.1,36.65,6.55,2,''),
 (1016,441,12.3,462.95,31,6.5,2,''),
 (1017,427,37,442,58,9,2,''),
 (1018,463,12.3,501.2,29.2,24.8,2,'hotel'),
 (1019,522,-52,588,-15.6,9.5,2,''),
 (1020,543,-54.5,579,-20,69,3,'highrise'),
 (1021,282.5,674.3,292.8,689,6.8,0,''),
 (1022,297.5,674.35,308.2,689.05,7.25,0,'addison'),
 (1023,293.6,663.2,298.2,669.8,2.45,5,'garage'),
 (1024,294,658.15,298.35,661.9,2.5,5,''),(1025,302.4,662.1,309,665.9,2.5,5,'')
 ]:add(id,box(x,z,X,Z),kind,h,tag)
# Extra campus & transit outlines where older roof maps are sparse
ways=get('ways')
cur=STRtree([f[1]for f in footprints])
for pts,t in ways:
 if not 'building' in t or len(pts)<4:continue
 g=Polygon(pts).buffer(0);x,z=g.centroid.coords[0]
 if not (-755<x<-215 and -430<z<1550):continue
 if -510<x<-366 and 791<z<1004:continue
 if abs(z)<28 and x>-391:continue
 if any(footprints[i][1].intersection(g).area>g.area*.12 for i in cur.query(g)):continue
 if g.area<65 or g.area>12000 or g.intersection(asphalt).area>4:continue
 special+=1
 add(900000+special,g,4 if z>775 and x>-539 else 3)
# special geometry separately meshed in game
tower=Polygon(next(pts for pts,id,n in get('city') if id==59414))
add(59414,tower,6,9.2,'tower')
polys=[f[1] for f in footprints]
btree=STRtree(polys)
build=[];signs=[];t0=time.time()
for j,(id,g,kind,h,tag) in enumerate(footprints):
 rng=Random(id)
 x,z=g.centroid.coords[0];c=g.centroid;area1=g.area
 if not bounds(x,z):continue
 low,high=sample(g)
 frontSides=[];face=0;best=-1e7;ds=99;street=''
 # Which edges actually face the public way? Avoid windows and porches across common walls.
 for i,(a,b) in enumerate(zip(list(g.exterior.coords)[:-1],list(g.exterior.coords)[1:])):
  length=math.dist(a,b)
  if length<1.5:continue
  m=Point((a[0]+b[0])/2,(a[1]+b[1])/2)
  d=(-(b[1]-a[1])/length,(b[0]-a[0])/length)
  R,center,q=nearest(m);distance=m.distance(q)
  if not distance:continue
  aligned=(d[0]*(q.x-m.x)+d[1]*(q.y-m.y))/distance
  if aligned<.64:continue
  curb=distance-R[1]
  score=min(length,10)*1.16+aligned*12-curb*.93+(8 if R[0]=='University Avenue' else 0)
  test=LineString([(m.x+d[0]*.24,m.y+d[1]*.24),q])
  blocked=any(i1!=j for i1 in btree.query(test,predicate='intersects'))
  if blocked:score-=70
  if score>best:best=score;face=i;ds=curb;street=R[0]
  if not blocked and curb<=16.5 and length>=3:frontSides.append(i)
 if kind is None:
  if -180<x<683 and -63<z<66:kind=2 if (frontSides or abs(z)<40) else 3
  elif -553<x<-205 and 790<z<1394:kind=4
  elif -488<x<-206 and 435<z<775:kind=2
  elif x<-184:kind=3
  elif z>1300 and 266<x<470 and area1>500:kind=4
  elif area1<64 and high<7.5:kind=5
  elif -160<x<522 and -174<z<280:kind=2 if (frontSides and z<183 and x<261) else (3 if area1>220 or high>10.5 else 1)
  elif area1>450 or high>12.75:kind=1 if area1<1270 and high<15 else 3
  else:kind=0
 if kind in [0,1]:
  if h is None:h=(high or (8.4 if area1>152 and rng.random()<.7 else 5.15))
  n=1 if h<7.25 else (2 if h<11.2 else 3)
  if kind==1 and h>=13.2:n=4
  rise=max(1.18,min(4.15,h-3.1*n-.55))
  eave=(rng.uniform(3.15,3.9) if n==1 else n*rng.uniform(2.87,3.23)+.54)
 elif kind==5:
  eave=h or rng.uniform(2.47,3.1);rise=rng.uniform(.65,1.5)
 elif kind==4:
  eave=h or max(4.5,(low or 8.1)-.23);rise=min(4,max(1.2,high-eave))
 else:
  eave=h or max(4.75,min(76,low*.6+high*.4 if low else 5+rng.choice([0,0,3,6,8])))
  rise=0
 # Clip tags to authored identifiers only, no parcel or owner information.
 build.append([id,kind,round(eave,2),round(rise,2),coords(g),face,round(ds,2),frontSides,tag if id<1050 or id==59414 else ''])
print(len(build),'built forms',Counter(b[1] for b in build),round(time.time()-t0,2),'sec')
data['b']=build
save('bldgs',build)
# The inventory supplies species and approximate planting points. Re-seat any
# geocoded points in traffic lanes in their neighboring planting strip.
trees=[];tblock=defaultdict(list);rng=Random(365)
def nearby(x,z,r):
 for i in range(math.floor((x-r)/10),math.floor((x+r)/10)+1):
  for j in range(math.floor((z-r)/10),math.floor((z+r)/10)+1):
   for q in tblock[i,j]:
    if (q[0]-x)**2+(q[1]-z)**2<r*r:yield q
def measure(label):
 a=[float(v) for v in re.findall('[0-9.]+',label)]
 return np.mean(a)*.3048 if a else 0
def tree(x,z,typ,ht,r,dbh=.35,k=0,space=3.45):
 if not(-755<x<1055 and -490<z<1655) or (-207<x<-183):return
 if any(True for _ in nearby(x,z,space)):return
 p=Point(x,z)
 if asphalt.contains(p) or not holes.disjoint(p) or fields.contains(p) or alleys.contains(p):return
 if len(btree.query(p,predicate='dwithin',distance=(1 if k==1 else 1.82))):return
 if (-471<x<-402 and 913<z<998) or (279<x<311 and 651<z<703):return
 if (-304<x<-60 and 807<z<1000) and holes.distance(p)<.85:return
 if k==0 and (walk.contains(p) or gravel.contains(p) or plazas.contains(p) or (-164<x<680 and abs(z)<20)):return
 t=[round(x,1),round(z,1),typ,round(ht,1),round(r,1),round(dbh,2),k]
 trees.append(t);tblock[math.floor(x/10),math.floor(z/10)].append(t)
# species families 0 sycamore, 1 sweetgum, 2 gold, 3 oak, 4 redwood, 5 broadleaf evergreen, 6 maple, 7 palm
for x,z,sp,h,c,d,n,l in sorted(get('inventory'),key=lambda a:measure(a[3]),reverse=True):
 if not sp or any(s in sp.lower() for s in ['dead','obsolete','stump','vacant','planting','remove']) or h=='-1':continue
 if not bounds(x,z):continue
 if n=='UNIVERSITY AV' and -140<x<682 and abs(z)<14:continue
 pt=Point(x,z)
 a,g,q=nearest(pt);w=a[1];dist=pt.distance(q)
 if a[0]=='University Avenue' and -159<x<680 and abs(z)<15:continue
 if dist<.01:continue
 if dist<w+3.2:
  rad=w+(.73 if a[2]>0 else .94)
  x=q.x+(x-q.x)*rad/dist;z=q.y+(z-q.y)*rad/dist
 if abs(z)<11 and -138<x<674:continue
 if dist>w+10 and not lawn.contains(pt):continue
 genus=sp.split(' ')[0]
 typ=0 if genus=='Platanus' else 1 if genus in ['Liquidambar','Pistacia','Pyrus','Nyssa','Sapium','Prunus','Lagerstroemia'] else 2 if genus in ['Ginkgo','Betula','Tilia','Fraxinus','Ulmus','Celtis','Liriodendron'] else 4 if genus in ['Sequoia','Pinus','Cupressus','Cedrus','Sequoiadendron','Calocedrus','Picea','Pseudotsuga','Thuja'] else 6 if genus in ['Acer','Quercus'] and 'agrifolia' not in sp and 'ilex' not in sp else 7 if genus in ['Washingtonia','Phoenix','Syagrus','Trachycarpus'] else 3 if genus in ['Quercus','Eucalyptus'] else 5
 H=max(4.8,measure(h))*rng.uniform(.96,1.15)
 if typ==4:H=max(10,H*1.16)
 r=max(2.0,min(measure(c)/2.0 if c else 9,H*(.39 if typ!=4 else .2)))
 r=max(r,H*(.318 if typ!=4 else .15))*rng.uniform(.96,1.18)
 if typ==7:r=rng.uniform(2.1,3.6)
 try:dia=float(re.split('[^0-9.]',d)[0])*.0254
 except:dia=.32
 dia=min(max(dia,H*.027),min(.96,H*.055))
 tree(x,z,typ,H,r,dia,1,4.05)
# University plane trees. Leave gaps around marquees, curb ramps and the plaza fountain.
for side,xs in [(-1,[-143,-130,-118,-106,-74,-59,-44,-29,-16,14,26.5,37,64.45,74,98,112,126,140,156,184,199,212,227,241,269,283,298,314,327,357,371,386,403,414,440,451,465,481,498,528,541,555,568,581,611,625,639,655,670]),(1,[-144,-128,-113,-100,-72,-59,-43,-30,-15,15,29,42,57,71,99,115,129,143,156,184,198,213,226,241,268,281,297,309,324,356,370,385,399,414,448,462,479,498,526,539,555,568,582,610,624,639,654,669])]:
 for i,x in enumerate(xs):
  z=(8.67 if x<512 else 7.87)*side
  H=rng.uniform(11.5,16.7)
  tree(x,z,0,H,rng.uniform(5.35,7.32),rng.uniform(.39,.65),2,3.5)
street_count=len(trees)
# Fill the private canopy from the lidar peaks outside of recorded rights of way.
blur=gaussian_filter(maximum_filter(leaves,size=4),sigma=2.7)
peaks=(maximum_filter(blur,size=15)==blur)&(blur>4.15)
ii,jj=np.where(peaks)
for k in np.argsort(-blur[ii,jj]):
 i=ii[k];j=jj[k];x=ox+j/s;z=oz+i/s
 h=float(blur[i,j])
 if not 4.1<h<45 or (-166<x<685 and -145<z<326 and not lawn.contains(Point(x,z))):continue
 if not (-747<x<1050 and -475<z<1650):continue
 if -208<x<-183 or abs(z-1022-.64*x)<16 and -347<x<-83:continue
 if h>18:typ=rng.choice([3,4,4,4,3,4])
 else:typ=rng.choice([0,1,2,2,1,3,3,5,5,6,4])
 r=min(8.4,max(1.95,h*rng.uniform(.315,.47) if typ!=4 else h*rng.uniform(.14,.235)))
 tree(x,z,typ,h*1.03,r,max(.19,min(1.15,h*.034)),0,3.8+r*.49)
# Supplement sparse peripheral areas, parkland and landscaped parts of campus.
for q in range(7200):
 x=rng.uniform(-745,1045);z=rng.uniform(-469,1645)
 if x>-173 and not (x>700 or z>1190 or z<-195 or lawn.contains(Point(x,z))):continue
 if -170<x<690 and abs(z)<180:continue
 if -493<x<-235 and 750<z<1050:continue
 H=rng.uniform(6,23)
 ty=rng.choice([3,3,1,4,4,5,6,2,0])
 r=H*(.185 if ty==4 else .37)
 tree(x,z,ty,H,r,H*.035,0,7+r*.5)
# Campus allée and plaza specimen trees
for x,z,typ,H,r in [(18,33,2,10,4.8),(29.5,21.8,0,14,5.1),(13,20.8,6,10.4,4.3),(-367,805,3,16,7),(-392,806,2,13,5),(-457,872,6,13,6),(-481,887,3,14,7),(-495,939,4,24,4),(-496,959,6,13.5,6),(-500,975,2,12,4),(-468,895,0,16,6),(-422,909,4,23,3),(-481,966,2,15,6),(-482,913,1,14,6),(-456,838,2,15,6)]:
 tree(x,z,typ,H,r,H*.035,1,4)
print('Trees',len(trees),'public',street_count,Counter(t[2] for t in trees))
data['t']=trees
save('trees',trees)
# Match a business to its appropriate visible shop, ignoring data for on-street amenities.
poi=[]
for x,z,t in get('nodes'):
 if -185<x<685 and -230<z<426 and 'name'in t and not t.get('highway') and (t.get('shop') or t.get('amenity') in ('cafe','restaurant','fast_food','bar','ice_cream','bank','bakery','bookshop')):
  if len(t['name'])<29:poi.append([round(x,1),round(z,1),t['name']])
data['shops']=poi
save('world',data)
print('Map prepared',len(poi),'commercial POIs',len(gzip.compress(Path('geo/world.json').read_bytes())),'bytes')
