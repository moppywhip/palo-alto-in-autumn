from pathlib import Path
import pyproj,json,math,os
from citylayers import city_layer
from shapely.geometry import LineString,Polygon,box,Point,shape,MultiPoint
from shapely import STRtree
from shapely.ops import unary_union
from collections import Counter,defaultdict
import numpy as np
from random import Random
src=Path(os.environ['GIS'])
survey=Path(os.environ['SURVEY'])
trans=pyproj.Transformer.from_crs(4326,2227,always_xy=True)
# Local origin at University & Emerson, x toward the bay, z toward south Palo Alto
x0,y0=6078969.7,1988677.
theta=math.atan2(1990430.0-y0,6080406-x0)
co,si=math.cos(theta),math.sin(theta)
unit=1200/3937
def p(x,y):return ((co*(x-x0)+si*(y-y0))*unit,(si*(x-x0)-co*(y-y0))*unit)
def lidar_xy(x,y):
 """Register Web Mercator 3DEP samples (already projected to CA zone 3)
 to the street and lot layers. See register.py for independent checks."""
 u,v=p(x,y)
 return u,v+1.04
def ll(a,b):return p(*trans.transform(a,b))
def read(n,fields,bbox=(6076100,1981000,6088100,1993400)):
 with city_layer((survey if n=='RoadEdge' else src)/(n+'.zip')) as r:
  for sr in r.iterShapeRecords(fields=fields,bbox=bbox):
   yield [p(*v) for v in sr.shape.points],sr.record
def fmt(pt):return '('+','.join(str(round(v,1)) for v in pt)+')'
def save(name,data):
 payload=json.dumps(data,separators=(',',':'),ensure_ascii=False,allow_nan=False)
 dest=Path('geo')/(name+'.json')
 tmp=dest.with_suffix('.json.tmp')
 tmp.write_text(payload,encoding='utf-8')
 tmp.replace(dest)
def get(name):return json.load(open('geo/'+name+'.json'))
if __name__=='__main__':
 print(trans.transform(x0,y0,direction="INVERSE"),theta*180/math.pi)
 roads=[]
 for pts,r in read('TC_ROAD',['ROADNAME','ADDRESSBLO','ROADTYPE']):
  g=LineString(pts)
  if g.intersects(box(-950,-650,1250,2200)):
   roads.append([r.ROADNAME,r.ADDRESSBLO,r.ROADTYPE,list(g.simplify(.06).coords)])
   if g.distance(Point(0,0))<2 or (r.ROADNAME in ('Emerson Street','Bryant Street','Embarcadero Road') and (abs(pts[0][0])<500 and pts[0][1]>=0) and (pts[0][1]<1400 or r.ROADNAME=='Embarcadero Road')):
    print(r.ROADNAME,r.ADDRESSBLO,fmt(pts[0]),fmt(pts[-1]))
 print(len(roads))
 save('roads',roads)
