from base import *
import osmium
mx,my=trans.transform(x0,y0,direction="INVERSE")
nodes=[];ways=[]
class Collector(osmium.SimpleHandler):
 def node(self,n):
  if n.tags and abs(n.location.lon-mx)<.035 and abs(n.location.lat-my)<.035:
   x,z=ll(n.location.lon,n.location.lat)
   if -1130<x<1400 and -690<z<2020 and (any(k in n.tags for k in ['name','amenity','railway','highway','shop','historic','leisure','tourism','public_transport','natural'])):
    nodes.append([x,z,dict(n.tags)])
 def way(self,w):
  if not w.tags or len(w.nodes)<2:return
  v=w.nodes[0]
  if not v.location.valid() or abs(v.lon-mx)>.042 or abs(v.lat-my)>.036:return
  x,z=ll(v.lon,v.lat)
  if not (-1250<x<1480 and -910<z<2280):return
  pts=[ll(n.lon,n.lat) for n in w.nodes if n.location.valid()]
  if len(pts)<2:return
  ways.append([pts,{k:v for k,v in w.tags if k in ['amenity','name','addr:housenumber','addr:street','building','building:levels','building:colour','building:material','building:part','roof:shape','highway','service','tunnel','bridge','layer','parking','landuse','leisure','railway','natural','waterway','access','height','place','surface','footway','tourism','historic','shop','barrier','man_made','sport']}])
Collector().apply_file(str(src/'paloalto.osm.pbf'),locations=True)
print(len(nodes),len(ways));save('nodes',nodes);save('ways',ways)
