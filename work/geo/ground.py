from base import *
import shapely as geo
from shapely.affinity import translate,rotate,scale
import sys
A=box(-835,-545,1100,1840)
if __name__=='__main__':
 city=[]
 for pts,r in read('BuildingRoof',['GID','NAME']):
  if len(pts)<3 or not Polygon(pts).intersects(A):continue
  for g in geo.get_parts(Polygon(pts).buffer(0)):
   if g.area>9:city.append([list(g.exterior.coords),r.GID,r.NAME if r.NAME!='unk' else ''])
 trees=[]
 for pts,r in read('TreeData',['ONSTREET','SPECIES','HEIGHTCODE','CANOPYWIDT','DIAMETERBR','ACTIVE','CONDITIONR','GROWSPACE','PRIVATE']):
  if A.contains(Point(pts[0])) and r.ACTIVE and r.HEIGHTCODE and 'Vacan' not in r.SPECIES:
   trees.append([*pts[0],r.SPECIES,r.HEIGHTCODE,r.CANOPYWIDT,r.DIAMETERBR,r.ONSTREET,r.GROWSPACE])
 print(len(city),len(trees),Counter(t[3] for t in trees),Counter(t[2] for t in trees).most_common(20))
 save('city',city);save('inventory',trees)
 for n in ['RoadEdge','LandUse']:
  lines=[]
  for pts,r in read(n,['GID'] if n=='RoadEdge' else ['GID','DESIGNATIO']):
   if LineString(pts).intersects(A):
    lines.append([list(LineString(pts).simplify(.055).coords),r.GID,r.DESIGNATIO if n=='LandUse' else ''])
  save(n,lines)
