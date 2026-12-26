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
# Replace sparse points around the square with the landscape architect's planting plan.
trees[:]=[t for t in trees if not (8.1<t[0]<33.33 and 7<t[1]<40.6)]
for x,z,ty,h,r in [(11.72,9.2,0,13.84,5.22),(18.9,9.1,0,15.35,6.19),(25.9,13.17,2,9.63,3.39),(30.82,13.3,1,10.12,3.68),(10.73,25.81,2,13.61,4.15),(14.54,28.69,1,10.82,3.13),(19.11,25.35,1,9.43,3.08),(23.47,21.36,2,10.12,3.45),(27.54,17.73,1,10.95,3.15),(30.37,23.13,1,11.23,3.4),(26.46,28.36,6,11.3,3.74),(22.21,32.39,1,10.83,3.24),(10.58,34.88,3,12.74,5.16),(31.37,32.21,0,15.71,4.45)]:
 trees.append([x,z,ty,h,r,round(h*.031,2),2 if z<11 else 1])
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
trees.append([21.2,38.56,5,7.32,2.84,.21,1])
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
