"""Prepare actual public rights of way, entrances, planting strips and curb geometry.
The road and footway sets are meshed as continuous surfaces between blocks.
"""
from base import *
from curbs import avenue,pavers
import shapely as sh
from shapely.affinity import rotate,scale
from shapely.ops import linemerge
from shapely.geometry.polygon import orient
import gzip
import re
from PIL import Image,ImageDraw
from math import atan2,cos,sin,hypot,floor,ceil
from random import Random
rng=Random(181)
area=box(-806,-555,1102,1710)
def polycoords(g):
 return [round(a,2) for pt in list(g.coords)[:-1] for a in pt]
def linecoords(g):
 return [round(a,2) for pt in list(g.coords) for a in pt]
def pieces(g,typ='Polygon'):
 if g.is_empty:return
 if g.geom_type==typ:
  yield g
 elif hasattr(g,'geoms'):
  for x in g.geoms:yield from pieces(x,typ)
def smooth(g,r):
 return g.buffer(r,quad_segs=4).buffer(-r,quad_segs=4).simplify(.065)
def group(geoms):
 return unary_union(geoms).buffer(0)
def chunks(geom,step=76):
 for g in pieces(geom):
  x0,z0,x1,z1=g.bounds
  if x1-x0<step and z1-z0<step:
   yield g
   continue
  for x in range(floor(x0/step)*step,ceil(x1),step):
   for z in range(floor(z0/step)*step,ceil(z1),step):
    v=sh.clip_by_rect(g,x,z,x+step,z+step)
    if v.is_empty:continue
    yield from pieces(v if v.is_valid else v.buffer(0))
def patch(geom,kind,simp=.025,limit=76):
 for g in chunks(geom.simplify(simp),limit):
  if g.area<.03:continue
  g=orient(g,-1)
  surfaces.append([kind,polycoords(g.exterior)]+[polycoords(i) for i in g.interiors if Polygon(i).area>.1])
def closestreet(x,z):return paths[roadtree.nearest(Point(x,z))]
def rectangle(x,z,w,d,r=0):
 return rotate(box(x-w/2,z-d/2,x+w/2,z+d/2),r,use_radians=True)
def boardwalk(points,width):return LineString(points).buffer(width/2,cap_style=2,join_style=1)
def cross(x,z,w,d,a=0):
 u=(cos(a),sin(a));v=(-sin(a),cos(a))
 return [(x+u[0]*i+v[0]*j,z+u[1]*i+v[1]*j) for i,j in [(-w,-d),(w,-d),(w,d),(-w,d)]]
def loop(g):
 return [[round(x,2),round(z,2)] for x,z in g.coords]
surfaces=[]
ways=get('ways')
university='University Avenue'
alma='Alma Street'
emb='Embarcadero Road'
churchill='Churchill Avenue'
baypath=LineString([(-302,829.72),(-78,973.08)])
# Cut the sloped underpass out of the ground. The top deck of Alma and railway remain level.
under=baypath.buffer(10.56,cap_style=2)
# Downtown station underpass
avenueTunnel=LineString([(-303,0),(-96,0)])
station=avenueTunnel.buffer(10.56,cap_style=2)
holes=under.union(station)
paths=[];alley=[];sidestreet=[];wide=[];carriage=[];tips=defaultdict(list); details=[]
def isCenter(x,z):
 return ((-168<=x<522 and -157<z<288) or (-168<x<681 and -66<z<65) or (-160<x<180 and 278<z<440))
def road(n,pts,hw,strip,sw,cls=1,paint=1):
 g=LineString(pts).simplify(.1)
 if g.length<.65 or not area.intersects(g):return
 pts=list(g.coords)
 # cls 1 residential, 2 downtown, 3 arterial, 4 lane
 if cls==4:
  alley.append(g.buffer(hw,cap_style=2))
 else:
  carriage.append(g.buffer(hw,quad_segs=4))
  if strip<=0:wide.append(g.buffer(hw+sw,quad_segs=5))
  sidestreet.append(g.buffer(hw+sw+strip,quad_segs=4))
  for a,b in [(pts[0],pts[1]),(pts[-1],pts[-2])]:
   ang=atan2(b[1]-a[1],b[0]-a[0])
   key=next((k for k in tips if math.dist(a,k)<1.35),(round(a[0]*2)/2,round(a[1]*2)/2))
   tips[key].append([n,round(ang,4),hw,cls])
  paths.append([g,n,hw,strip,sw,cls,paint])
 details.append([n,hw,strip,sw,cls,paint,linecoords(g)])
# Prioritize pedestrian continuity on both sides of the busiest streets.
for n,block,cl,pt in get('roads'):
 seg=LineString(pt);x,z=seg.centroid.coords[0]
 if not area.intersects(seg):continue
 if n in (alma,'El Camino Real',churchill,'PAHS Driveway','Town and Country Village') or (n==emb and x<9) or (n==university and x<685) or 'Artl Ramp'==cl:continue
 if n in ('University Circle','none','Centennial Walk') or (x<-185 and z<155 and n not in ('Palm Drive','Quarry Road')):continue
 if 'Lane' in n or 'Private' in n or 'Court' in n or n in ('Valley Way','Hummingbird Way','Coastal Oak Avenue','Wells Avenue'):
  road(n,pt,2.35,0,0,4,0);continue
 if n=='Middlefield Road':road(n,pt,8.4,.9,2.1,3);continue
 if n==emb:road(n,pt,7,1.35,2,3);continue
 if n=='High Street' and 854<z<976:continue
 if n=='High Street' and z>840 and z<1000:continue
 if n=='High Street' and 830<pt[-1][1]<960 and pt[0][1]>=840:continue
 if n=='Kingsley Avenue' and x<0:continue
 if n=='Palm Drive' and x>-425:continue
 if isCenter(x,z):
  hw={'Bryant Street':6.55,'Emerson Street':6.25,'Waverley Street':6.3,'High Street':5.4,'Hamilton Avenue':5.7,'Ramona Street':4.85,'Kipling Street':4.75,'Florence Street':4.7,'Tasso Street':4.85}.get(n,5.45)
  if n=='Emerson Street':
   hw=6.06 if z<138 else 5.61
   road(n,pt,hw,0,9.16-hw,2)
  else:road(n,pt,hw,0,4.7,2)
 else:
  hw=6.6 if n in (university,'Lytton Avenue') else (4.25 if n in ['Scott Street','Tasso Street','Ramona Street','Gilman Street','Kipling Street'] else 5.42)
  road(n,pt,hw,1.42,1.94,1)
# Detect surveyed street intersections on University so zebra crossings and corner fixtures share endpoints
nodesX=[-96,-85.35,0,85.4,170.85,256.35,342,427,512.5,597.55,683]
for x,X in zip(nodesX,nodesX[1:]):
 road(university,[(x,0),(X,0)],7.62,0,3.9,2,2)
road(university,[(-485,18),(-397,10),(-303,0)],7,.5,3.2,3)
road('Palm Drive',[(-487,18),(-740,16)],6,2,3,3)
road('High Street',[(-85.32,843.5),(-85.35,968.4)],5.25,1.32,1.86,1)
road('Kingsley Avenue',[(-173,984),(-89,984),(-61,984)],5.25,1.15,1.95,1)
road('Kingsley Avenue',[(-61,984),(-35.2,981.88),(-.02,981.15)],5.25,1.15,1.95,1)
road('Kingsley Avenue',[(-.02,981.15),(33.23,983.72)],5.25,1.15,1.95,1)
road(emb,[(-78,973.08),(-56,986.5),(9.9,1013)],6.8,0,3.76,3)
road(emb,[(-536.5,672),(-489,701.9),(-377.7,771.2),(-302,829.72)],6.8,0,3.76,3)
road(alma,[(-173,-590),(-173,1810)],7.45,0,2.52,3)
road('El Camino Real',[(-303,-551),(-345,-239),(-380,0),(-414,233),(-452,433),(-493,698),(-551,1050),(-607,1404),(-663,1790)],14.6,1.2,2.5,3)
road(churchill,[(-608,1404),(-173,1404),(-.1,1404.3),(170.8,1404.4),(342.4,1404.6),(512.3,1404.5),(683,1404.5),(853,1404.6),(1110,1405)],5.62,1.38,2.05,1)
# Curved drop-off lane and sidewalks, local basis to the Tower front
road('Tower Drive',[(-378,771),(-395,802),(-412,814),(-440,826),(-460,846),(-469,887),(-477,933),(-486,984),(-512,996),(-541,990)],3.75,0,2.15,2,0)
road('Tower Drive',[(-478,936),(-501,932),(-523,920),(-530,911)],3.4,0,1.95,2,0)
road('Los Trancos Lane',[(-376,771),(-358,741),(-354,712)],3,0,1.85,4,0)
# Cyclist and pedestrian crossing access
passages=[boardwalk([(-67,991.1),(-82,980.2)],3.1),boardwalk([(-307,837),(-324,828),(-347,813),(-377,800),(-410,805)],2.85),boardwalk([(-204,75),(-204,670),(-205,1378),(-219,1392),(-290,1392)],3.3)]
pathsInParks=[];parkb=[];parking=[];courts=[];fields=[];rwy=[]
for pt,t in ways:
 g=LineString(pt)
 if not area.intersects(g):continue
 x,z=g.centroid.coords[0]
 if t.get('highway') in ('footway','path','cycleway','pedestrian') and t.get('footway')!='crossing' and not t.get('access')=='private':
  if ((179<x<337 and 430<z<497) or (244<x<301 and 565<z<620) or (320<x<434 and -424<z<-281) or (86<x<164 and -142<z<-88) or (-485<x<-211 and 915<z<1399) or (-478<x<-200 and 75<z<784) or (85<x<162 and 142<z<270)):
   pathsInParks.append(g.simplify(.15).buffer(1.16,quad_segs=4))
 if t.get('highway')=='service' and t.get('service')=='alley' and x>-172:alley.append(g.buffer(2.05,quad_segs=3))
 if len(pt)<4 or not g.is_closed:continue
 poly=Polygon(pt).buffer(0)
 if t.get('leisure')=='park' and t.get('name')!='Lytton Plaza':parkb.append(poly)
 if t.get('leisure')=='pitch':
  if t.get('sport') in ('basketball','tennis'):courts.append(poly)
  else:fields.append(poly)
 if t.get('amenity')=='parking' and t.get('parking') not in ('underground','multi-storey') and poly.area>90:
  if not (-515<x<-235 and 779<z<993):parking.append(poly)
# Paly campus paths and lawn
for line,width in [
 ([(-465,961),(-416,970),(-370,978),(-351,981),(-343,944),(-383,936)],3.1),
 ([(-390,954),(-391,976),(-402,1035),(-374,1045),(-352,979),(-260,995)],2.45),
 ([(-366,984),(-345,872),(-378,796)],3),
 ([(-316,839),(-275,891),(-236,930),(-204,932)],2.4),
 ([(-473,910),(-413,922),(-408,895),(-372,900)],2.4),
 ([(-422,818),(-416,852),(-433,896),(-453,910),(-457,932)],2.75),
 ([(-269,1020),(-242,1050),(-235,1130),(-204,1129)],3)
 ]:passages.append(boardwalk(line,width))
roadtree=STRtree([r[0] for r in paths])
# Smooth the union once so every crossing merges into its neighbors.
asphalt=smooth(group(carriage),3.65).intersection(area)
asphalt,guides=avenue(asphalt)
outer=smooth(group(sidestreet),1.72).intersection(area)
strip=smooth(asphalt.buffer(1.43,quad_segs=4).difference(asphalt),.17)
broad=group(wide)
walk=outer.difference(asphalt).difference(strip.difference(broad))
# Courtyard sites and broader commercial paving
plazas=group([box(6.1,7.5,35,42.1),box(427.5,8.1,441,39.5),box(90.8,146.2,161,230.5),rectangle(-456,961,44,6,.169)])
pavement=group([box(-161,-135,507,135),box(509,-66,675,66),box(-160,146,165,271),box(409,8,489,61)])
alleys=group(alley).difference(asphalt).intersection(area)
lawn=group(parkb)
basegrass=area.difference(asphalt).difference(holes)
# A broad continuous top surface below buildings and along commercial frontages
gravel=group(parking).difference(asphalt).difference(holes)
walk=walk.union(group(passages+pathsInParks)).difference(asphalt).difference(holes.difference(box(-183,-600,-163,1800)))
patch(basegrass,0)
patch(asphalt.difference(holes.difference(box(-183,-600,-163,1800))),1)
patch(walk,2)
patch(pavement.difference(asphalt).difference(lawn).difference(holes),3)
patch(plazas.difference(asphalt),4)
patch(alleys.difference(holes),5)
patch(gravel,6,.09)
patch(group(fields),7)
patch(group(courts),8)
patch(pavers(guides,walk),9)
# Shallow concrete curb and ash-toned gutter along every block
def lines(g):
 for p in pieces(g,'LineString'):
  l=[p.coords[0]];t=0
  for i in list(p.coords)[1:]:
   t+=math.dist(i,l[-1]);l.append(i)
   if t>=49:
    yield linecoords(LineString(l));l=[i];t=0
  if len(l)>1:yield linecoords(LineString(l))
curbs=list(lines(asphalt.boundary.difference(holes.buffer(.2).difference(box(-182,-590,-164,1840))).simplify(.095)))
# Named intersections, bearings and offset widths of the crossing roads
crossings=[]
for (x,z),lst in tips.items():
 if len(set(v[0] for v in lst))<2 or holes.distance(Point(x,z))<3:continue
 if not (-708<x<1010 and -510<z<1610):continue
 if any(v[0] in ('Tower Drive','El Camino Real') for v in lst):continue
 if any(abs(x-a)<5 and abs(z-b)<5 for a,b,*_ in crossings):continue
 crossings.append([x,z,lst])
for x,z,n,wid in [(-173,v,t,5.4) for v,t in [(-282,'Everett Avenue'),(-142,'Lytton Avenue'),(142,'Hamilton Avenue'),(282.4,'Forest Avenue'),(422.6,'Homer Avenue'),(563,'Channing Avenue'),(703,'Addison Avenue'),(843.5,'Lincoln Avenue'),(984,'Kingsley Avenue'),(1124,'Melville Avenue'),(1264,'Kellogg Avenue'),(1404,churchill)]]:
 if not any(abs(x-a)<4 and abs(z-b)<4 for a,b,*_ in crossings):crossings.append([x,z,[[alma,-1.5708,7.45,3],[alma,1.5708,7.45,3],[n,0,wid,1]]+([[n,3.1416,wid,1]] if n==churchill else [])])
for i in range(len(crossings)):
 x,z,lst=crossings[i]
 if abs(z)<1 and not any(v[0]==university for v in lst):lst.extend([[university,0,7.89,2],[university,3.1416,7.89,2]])
print('Rights of way',len(details),'crossings',len(crossings),'meshed surfaces',len(surfaces),'curbs',len(curbs))
world=dict(s=surfaces,r=details,i=crossings,k=curbs,edgeGuides=guides)
save('surface',world)
# Store Shapely geometry for subsequent siting
Path('geo/shapes.wkb').write_bytes(sh.to_wkb(sh.GeometryCollection([asphalt,basegrass,walk,plazas,gravel,holes,group(fields+courts),lawn,alleys])))
