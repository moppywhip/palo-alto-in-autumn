from base import *
from PIL import Image,ImageDraw,ImageFont
font=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf',13)
def view(name,x0,z0,x1,z1,k,flags='wcteur'):
 im=Image.new('RGB',(int((x1-x0)*k),int((z1-z0)*k)),'#ede8d3')
 d=ImageDraw.Draw(im)
 def m(a,b):return ((a-x0)*k,(b-z0)*k)
 def mp(pts):return [m(*p) for p in pts]
 def text(x,z,s,c='#343139',a='mm'):d.text(m(x,z),str(s),anchor=a,fill=c,font=font)
 def target(g):return g.intersects(box(x0,z0,x1,z1))
 if 'r' in flags:
  for road,b,t,pts in get('roads'):
   g=LineString(pts)
   if target(g):
    d.line(mp(pts),'#ccc9bc',max(1,int((4 if 'Alley' in road else 12)*k)))
    if g.length>45:text(*g.interpolate(.5,normalized=True).coords[0],road)
 if 'w' in flags:
  for pts,t in get('ways'):
   if not target(LineString(pts)):continue
   if t.get('railway')=='rail': d.line(mp(pts),'black',max(1,int(2*k)))
   if t.get('highway') in ['footway','cycleway','steps','path','pedestrian','service']:
    d.line(mp(pts),'#b28c6a' if t['highway']!='service' else '#a8a499',max(1,int(k*1.8)))
   elif t.get('building'):d.line(mp(pts),'#cf684e',2)
   elif t.get('leisure')=='pitch':d.polygon(mp(pts),'#b7c694')
 if 'c' in flags:
  for pts,gid,n in get('city'):
   g=Polygon(pts)
   if target(g):
    d.polygon(mp(pts),'#b6ac96','#675f52')
    if k>=1.5 and g.area>70:text(g.centroid.x,g.centroid.y,gid)
 if 'e' in flags:
  for pts,gid,n in get('RoadEdge'):
   if target(LineString(pts)):d.line(mp(pts),'#266988',1)
 if 't' in flags:
  for x,z,sp,*a in get('inventory'):
   r=1.1;d.ellipse([m(x-r,z-r),m(x+r,z+r)],fill='#428840')
 if 'u' in flags:
  s=10 if k>3 else 50 if k>1 else 100
  for x in range(x0//s*s,x1,s):
   d.line([m(x,z0),m(x,z1)],'#bc9c7c');text(x,z0+10/k,x,'#a03515')
  for z in range(z0//s*s,z1,s):
   d.line([m(x0,z),m(x1,z)],'#bc9c7c');text(x0+20/k,z,z,'#a03515')
 im.save('test/'+name+'.png')
if __name__=='__main__':
 view('paly',-610,670,-60,1190,2.3)
 view('theatre',-100,-78,205,75,5)
 view('midtown',-160,105,800,960,1.25)
