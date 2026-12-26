"""Register public furniture, traffic controls and specimen trees against the playable streets."""
from base import *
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
# The tops recorded in the inventory sit in the middle of the planting strip.
for a in trees:
 x,z,ty,h,r,dia,k=a
 if k==2 and (x<8 or x>33.4):
  a[1]=math.copysign(9.14,z)
  a[4]=round(r*1.044,2)
 if k==1 and (x>330 and abs(z)<12 or -85<x<680 and abs(z)<10):
  a[1]=math.copysign(max(abs(z),8.87),z)
# Not all of the mature sycamores are present in the roof scan.
trees.extend([[16.96,-9.11,0,15.26,5.99,.48,2],[21.2,38.56,5,7.32,2.84,.21,1],[150.4,9.1,0,16.34,6.23,.51,2],[188.4,-9.1,0,13.73,5.542,.405,2]])
# The sycamore in front of the theatre is kept on the curb side of its entry.
trees.extend([[52.58,-9.036,0,16.02,5.37,.41,2]])
d['t']=trees
save('world',d)
print('street details',sum(map(len,d['features'].values())), 'signals',sum(j[3]for j in d['i']),'trees',len(trees))
