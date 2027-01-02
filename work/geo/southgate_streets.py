"""Restore the five Southgate streets where the first map met the survey.

The old 10.84 m-wide roads changed width over nine metres, although
the corresponding City RoadEdge tangents continue through that point.
Keep the Churchill crossings and the surveyed junctions at Miramonte.
"""
from math import floor
import numpy as np
import shapely as sh
from shapely.ops import polygonize, nearest_points

from approach_fit import surfaces as pavement
from parkcircle import area, surface, line
from ramps import flatten, parts
from southscan import feet_bounds
from southstreets import road_edges, reconnect, old_sections, curbs

left, right, north, join, south = -560., -222., 1415.42, 1529.32, 1573.
curb_window = sh.box(left,north,right,join)
window = sh.box(left,north,right,south)
strip, width = 1.798, 1.512
avenues = {'Mariposa Avenue','Castilleja Avenue','Madrono Avenue',
           'Escobita Avenue','Portola Avenue','Manzanita Avenue'}


def survey():
    """Use the connected City curb chains through the Manzanita junctions."""
    extent = sh.box(left,1424,right,1540)
    edges = road_edges(extent,feet_bounds(extent))
    reconnect(edges,.31,-1,extent)
    rings = sh.union_all([*edges,extent.boundary],grid_size=.001)
    cells = list(polygonize(rings))
    # The Manzanita component includes the four cross streets.
    asphalt = [p for p in cells if sh.contains_xy(p,-247.47,1480) or
                                     sh.contains_xy(p,-395,1485)]
    if len(asphalt)!=2 or not 5050<sum(g.area for g in asphalt)<5160:
        raise ValueError('Open curb chain around Manzanita')
    return sh.union_all(asphalt)


def cross(z):
    return sh.LineString([(left,z),(right,z)])


def intervals(g,z):
    return sorted((p.bounds[0],p.bounds[2])
                  for p in parts(g.intersection(cross(z)),'LineString')
                  if p.length>.05)


def splice(data,kind,g,old,new):
    """Fade in the new width, leaving a tangent at both joins."""
    incoming = old_sections(data,kind,cross(old),0)
    outgoing = intervals(g,new)
    if len(incoming)!=len(outgoing):
        raise ValueError((kind,old,incoming,outgoing))
    sign = 1 if new>old else -1
    tangents = intervals(g,new+sign)
    outer = old_sections(data,kind,cross(old-sign*.71),0)
    if len(outer)!=len(incoming) or len(tangents)!=len(outgoing):
        raise ValueError('Side street within Southgate join')
    pieces = []
    for prev,start,stop,nxt in zip(outer,incoming,outgoing,tangents):
        # Cubic Hermite interpolation, including the bearing of Madrono.
        def curve(i):
            a,b=start[i],stop[i]
            d=abs(old-new)
            m=(a-prev[i])*d/.71
            n=(nxt[i]-b)*d
            return [((1-t)**2*((1+2*t)*a+m*t)+t*t*((3-2*t)*b-n*(1-t)),
                     old+t*(new-old)) for t in np.linspace(0,1,10)]
        pieces.append(sh.Polygon(curve(0)+list(reversed(curve(1)))))
    core=g.intersection(sh.box(left,new if new>old else north,right,south if new>old else new))
    return sh.union_all([core,*pieces],grid_size=.0001)


def geometry(data):
    # The southern half of the block already has the actual roadway.
    # Continue the verge beside it without a tile seam through the
    # drives at 1508 Escobita or 1550 Mariposa.
    index=pavement(data,1)
    box=sh.box(left,join,right,south+6)
    lower=sh.union_all(index.geometries[index.query(box)]).intersection(box)
    asphalt=sh.union_all([survey().intersection(curb_window),lower],grid_size=.0001)
    # Dissolve the old 64 m grid vertices too. Otherwise a straight
    # opening straddling z=1536 is seen as two lengths of short curb.
    asphalt=asphalt.simplify(.0038)
    walk=asphalt.buffer(strip+width,quad_segs=5).difference(
         asphalt.buffer(strip,quad_segs=5))
    # Buffering the north cut would close the road. Start the connection
    # past the cap, still before the corners of the first driveways.
    asphalt=splice(data,1,asphalt,north,1425.)
    walk=splice(data,2,walk,north,1425.)
    walk=splice(data,2,walk,south,south-9.)
    return asphalt.intersection(window),walk


def tiles(kind,g):
    # Keep the ground local for the streamer's 64 m pages. Split the
    # longer sides again to retain the reserved surface indices.
    for x in range(floor((left-7)/32)*32+7,int(right),32):
        for z in range(floor((north-17)/32)*32+17,int(south),32):
            clipped = g.intersection(sh.box(x,z,x+32,z+32),grid_size=.0001)
            for piece in parts(clipped,'Polygon'):
                if piece.area>.0001:
                    yield surface(kind,piece)


def patch(data,key,new):
    """Replace only rows in the clip. Retain all references elsewhere."""
    target = data[key]
    clip = window if key=='s' else curb_window
    surfaces=key=='s'
    links=data['cutwalk' if surfaces else 'cutcurb']
    slots=[]
    for i,row in enumerate(target):
        p=row[1] if surfaces else row
        if min(p[::2])>=right or max(p[::2])<=left or min(p[1::2])>=south or max(p[1::2])<=north:
            continue
        g=area(row) if surfaces else line(row)
        if not g.is_valid:
            g=g.buffer(0)
        if g.is_empty and not clip.covers(line(p)):
            continue
        if not g.is_empty and (not g.intersects(clip) or g.touches(clip)):
            continue
        if str(i) in links or surfaces and row[0] not in (0,1,2):
            raise ValueError(('Protected surface',key,i))
        slots.append(i)
        outside=g.difference(clip,grid_size=.0001)
        if surfaces:
            new.extend(surface(row[0],q) for q in parts(outside,'Polygon') if q.area>.0001)
        else:
            new.extend(flatten(q.coords) for q in parts(outside,'LineString') if q.length>.003)
    if len(slots)>len(new):
        raise ValueError(('Check street subdivisions',key,len(slots),len(new)))
    for i,row in zip(slots,new):
        target[i]=row
    target.extend(new[len(slots):])


def boulevards(data,road,walk):
    """Retain the City's longitudinal station on each planting strip.

    TreeData's address offsets are constant even along a bend, placing
    the trunks in the narrower road's sidewalk. Move only the perpendicular
    offset, preserving the inventory type, age and spacing along the curb.
    """
    for t in data['t']:
        x,z=t[:2]
        if not left<x<right or not north<z<south:
            continue
        p=sh.Point(x,z)
        if t[6]!=1 and p.distance(walk)>.12+float(t[5])*.53:
            continue
        q=nearest_points(road,p)[0]
        d=p.distance(q)
        if not .34<d<3.65:
            continue
        # At the two transitions use the actual local strip width.
        setback=min(1.798,max(1.20,q.distance(walk)))
        if d<setback-max(.454,.53*t[5]+.12):
            continue
        u=(np.array(p.coords[0])-q.coords[0])/d
        X,Z=q.coords[0]+u*setback*.503
        t[:2]=[round(float(X),3),round(float(Z),3)]
    # The lane paths and road markings share the surveyed cross section.
    for row in data['r']:
        if row[0] in avenues and row[6][0]<-218 and row[6][1]<1530:
            row[1:4]=[3.798,strip,width]
    for x,z,arms,*rest in data['i']:
        for arm in arms:
            if arm[0] in avenues and left<x<right and 1400<z<1530:
                arm[2]=3.798


def fit(data):
    road,walk=geometry(data)
    surfaces=[row for kind,g in [(0,window.difference(road)),(1,road),(2,walk)]
              for row in tiles(kind,g)]
    # Removing the north/south clip edges leaves open curbs at both ends.
    kerbs,_=curbs(road,sh.union_all([cross(north),cross(join)]),curb_window)
    boulevards(data,road,walk)
    patch(data,'s',surfaces)
    patch(data,'k',kerbs)
