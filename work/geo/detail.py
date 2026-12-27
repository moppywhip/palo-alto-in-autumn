"""Register public furniture, traffic controls and specimen trees against the playable streets."""
from base import *
from curbs import plant
from shapely import from_wkb
d=get('world')
trees=d['t']
records=get('nodes')
signals=[];stops=[];fixtures=defaultdict(list)
for x,z,t in records:
 if t.get('highway')=='traffic_signals' or t.get('crossing')=='traffic_signals':signals.append((x,z))
 if t.get('highway')=='stop':stops.append((x,z))
 if t.get('amenity')in('post_box','waste_basket','bicycle_parking','bench','drinking_water'):fixtures[t['amenity']].append([round(x,1),round(z,1)])
 if t.get('highway') in ('bus_stop','street_lamp'):fixtures[t['highway']].append([round(x,1),round(z,1)])
for j in d['i']:
 x,z,streets=j
 dists=[math.dist((x,z),t) for t in signals]
 signal=min(dists,default=100)<12
 stop=[]
 for i,(name,a,hw,k) in enumerate(streets):
  ux=math.cos(a);uz=math.sin(a)
  if any(-.6<ux*(X-x)+uz*(Z-z)<18 and abs(uz*(X-x)-ux*(Z-z))<2.7 for X,Z in stops):stop.append(i)
 j.extend([int(signal),stop])
d['features']=dict(fixtures)
from lytton import planting
planting(d)
# Match the actual planting stations and diameter readings. Municipal tree
# locations are at the centre of a strip, so move only the transverse offset.
import re
def feet(v):
 a=[float(e) for e in re.findall('[0-9.]+',v)]
 return float(np.mean(a))*.3048 if a else 0
trees[:]=[t for t in trees if not(t[6]==2 and -145<t[0]<683 and abs(t[1])<12)]
for x,z,sp,h,c,diameter,n,l in get('inventory'):
 if n!='UNIVERSITY AV' or abs(z)>14 or not(-145<x<680) or not sp or 'acant' in sp or 'tump' in sp:continue
 if min(abs(x-j)for j in [-85,0,85.4,170.85,256.35,342,427,512.5,597.55,683])<9.33:continue
 if any(abs(a-x)<2.38 and abs(b-z)<2.2 for a,b,*_ in trees):continue
 y=math.copysign(8.54 if abs(z)<10.1 else 8.686,z)
 if z<0 and 49<x<53:x=53.25
 if z>0 and 420<x<445:continue
 ht=max(7.7,feet(h))
 diam=min(.86,max(.175,feet(diameter)/12))
 r=min(7.82,max(ht*.323,feet(c)*.493))
 kind=0 if 'Platanus' in sp else 7 if 'Phoenix' in sp else 4 if 'Sequoia' in sp else 2
 trees.append([round(x,2),y,kind,round(ht,2),round(r,2),round(diam,2),2])
# Retain the public lot outlines and names to lay out striping and circulation.
lots=[]
for points,t in get('ways'):
 if t.get('amenity')!='parking' or t.get('parking','surface')!='surface':continue
 if len(points)<4 or not points[0]==points[-1]:continue
 g=Polygon(points).buffer(0)
 if g.geom_type!='Polygon' or g.area<92:continue
 x,z=g.centroid.coords[0]
 if not(-590<x<887 and -365<z<1463) or (-515<x<-235 and 779<z<993):continue
 lots.append([t.get('name','') if 'Lot' in t.get('name','') else '',[round(v,2) for pair in list(g.simplify(.11).exterior.coords)[:-1]for v in pair]])
d['lots']=lots
d['t']=trees
plant(d)
save('world',d)
print('street details',sum(map(len,d['features'].values())), 'signals',sum(j[3]for j in d['i']),'trees',len(trees))
