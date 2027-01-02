"""Huang Engineering Center, east terrace and public arcades.

Use the CoDa axes and game elevations. 3DEP and the campus access plan
distinguish the upper route past the rotunda, an auditorium-level court,
ten seats in the lawn, and the five deeper tree beds to either side.
The campus terrain alone interpolates a single slope through all four.
"""
import json
from pathlib import Path

import numpy as np
import shapely as sh

from boundary import clip_faces
import coda
from pieces import Pieces

hall = 'buildings/w81794792-huang-engineering-center.glb'
layout = json.loads(Path(__file__).with_name('huang-seats.json').read_text())
assert layout['frame']==coda.seats['frame']
origin = coda.anchor*[1.,0.,1.]
axis = coda.axis
base = layout['base']
terraces = layout['terraces']
rise = terraces['rise']
spacing = terraces['spacing']
count = len(terraces['seats'])
toe = terraces['front']
lip = toe+count*spacing
top = base+count*rise

# Public ways, then the edge of the lower court and its planting strips.
west,east = -165.20,-101.82
north,south = 221.72,270.96
portal,arcade = -148.20,-120.74
wall,bridge = 229.84,264.96
approach,threshold = 259.18,264.63
near,grass,trees,far = 235.44,240.26,251.10,263.00
deck = 10.346
apron = 4.955
walk = 'garden walkway'
stone = (197,183,154)
concrete = (201,190,170)
turf = (116,139,70)
metal = (83,84,79)


def city(xz):
    return np.asarray(xz)@axis[::2,::2]+origin[::2]


def model():
    return Pieces(origin,axis)


def across(x):
    return deck-.043*np.maximum(np.asarray(x)-arcade,0.)


def edge(z):
    return np.interp(z,[north,wall,near,grass,trees,far,bridge,south],
                     [9.304,9.36,9.42,9.34,9.29,9.48,across(east),across(east)])


def grade(x,z):
    """Keep the three through walks level where they meet the old mesh."""
    high = np.interp(x,[west,-148.,-136.,-126.,-116.,east],
                     [10.107,10.095,10.044,9.843,9.58,9.304])
    high = high+(deck-high)*np.clip((z-approach)/(threshold-approach),0.,1.)
    return np.where(z>bridge-.001,across(x),
                    np.where(x>east-.001,edge(z),high))


stations = [west,portal,-136.,-126.,-116.,east]
depths = [north,wall,near,grass,trees,far,bridge,south]
outline = ([(x,north) for x in stations]+[(east,z) for z in depths[1:]]+
           [(arcade,south),(west,south),(west,threshold),(west,approach)])
# Use the survey building centre for inclusion in cropped district tests.
centre = city([-160.96417,270.53094])
garden = city([-135.,246.])
cut = sh.Polygon(city(outline))
outside = sh.box(*cut.bounds).buffer(160.).difference(cut)


def excavate(v,ix):
    """Replace the ground and paths within the terrace, stitching the rim."""
    if not len(ix):
        return v,ix
    a,b,c,d = cut.bounds
    x,_,z = v['p'].T
    if x.min()>c or x.max()<a or z.min()>d or z.max()<b:
        return v,ix
    xx,zz = x[ix],z[ix]
    near = np.flatnonzero((xx.min(1)<c)&(xx.max(1)>a)&
                          (zz.min(1)<d)&(zz.max(1)>b))
    if not len(near):
        return v,ix
    local = coda.local(v['p'][ix[near]])
    u,t = local[:,:,0],local[:,:,2]
    inside = (u>west)&(u<east)&(t>north)&(t<south)
    keep = np.ones(len(ix),bool)
    keep[near] = False
    # Include triangles that span the boundary with all corners outside.
    border = ix[near[~inside.all(axis=1)]]
    rim = clip_faces(v,border,outside)
    if not len(rim):
        return v,ix[keep]
    p = rim['p']
    seam = sh.distance(cut.boundary,sh.points(p[:,0],p[:,2]))<.00035
    u,_,t = coda.local(p[seam]).T
    p[seam,1] = grade(u,t)
    fresh = np.arange(len(v),len(v)+len(rim),dtype=ix.dtype).reshape(-1,3)
    return np.concatenate((v,rim)),np.concatenate((ix[keep],fresh))


def passage(name,v,ix):
    """Reopen the way below the glazed link and through the end arches.

    Eight return faces are continuous from paving to spring line despite
    the carved arches either side. Keep those arches, the spandrels and
    the gallery upstairs. The closed rotunda stays behind the new doors.
    """
    if name not in ('huang_ashlar','huang_atrium','huang_bronze'):
        return v,ix
    p = v['p']
    x,_,z = coda.local(p).T
    y = p[:,1]
    if name=='huang_ashlar':
        ends = (z[ix].max(1)>270.7)&(z[ix].min(1)>265.22)&(z[ix].min(1)<265.7)
        ends &= (np.abs(y[ix].min(1)-10.33)<.012)&(np.abs(y[ix].max(1)-14.)<.012)
        assert ends.sum()==16
        # The end piers also supply corners of the lower retaining wall.
        # Isolate their faces so the lower courses stay on the same plane.
        lintel = v[ix[ends]].reshape(-1)
        h = lintel['p'][:,1]
        h[h<11.] = 13.64
        ix = ix.copy()
        ix[ends] = np.arange(len(v),len(v)+len(lintel)).reshape(-1,3)
        v = np.concatenate((v,lintel))
    else:
        side = (x>-161.)&(x<-148.3)&(z>258.9)&(z<270.71)
        if name=='huang_bronze':
            # The long sill spans all the mullions.
            ends = (np.ptp(z[ix],axis=1)>7.)&(y[ix].max(1)<10.4)
            ends &= side[ix].all(1)
            side &= z>265.65
            side[ix[ends]] = True
        y[side&(y>10.24)&(y<10.4)] += 3.356
    return v,ix


def planting(x,y,z,keep):
    """Keep the surveyed crowns, with trunks and perennials on actual beds."""
    ids = np.flatnonzero((abs(x-garden[0])<39.)&(abs(z-garden[1])<42.))
    a,_,b = coda.local(np.column_stack((x[ids],y[ids],z[ids]))).T
    # The hawthorn row runs a little beyond the cut into the eastern
    # crossing. Return its last plants to the gap above the north doors.
    row = (b>230.12)&(b<230.56)
    extend = row&(a> -110.5)&(a< -101.25)
    a[extend] = -140.35+(a[extend]+109.83)*.89
    inside = (a>west)&(a<east)&(b>north)&(b<south)
    ids,a,b = ids[inside],a[inside],b[inside]
    # The plane tree stands on the final lawn. The valley oak grows in
    # the turf two seats downhill, just ahead of the southern tree bed.
    u = (abs(a+109.9)<.22)&(abs(b-242.2)<.20)
    a[u],b[u] = -108.64,244.46
    oak = (abs(a+116.2)<.18)&(abs(b-250.)<.20)
    hawthorn = (a>portal+.19)&(a< -110.5)&(b>230.12)&(b<230.56)
    b[hawthorn] = wall-.52
    x[ids],z[ids] = city(np.column_stack((a,b))).T
    bank = ((b>wall+.33)&(b<near-.27))|((b>trees+.38)&(b<far-.24))
    cell = np.floor((a-toe)/(spacing*2.)).clip(0,4)
    offset = (a-toe)%(spacing*2.)
    bed = (a>toe)&(a<lip)&bank&(offset>.26)&(offset<spacing*2.-.12)
    keep[ids[~(bed|u|oak|hawthorn)]] = False
    y[ids[bed]] = base+2.*rise*(cell[bed]+1)-.075
    y[ids[u]] = top-.056
    y[ids[oak]] = base+7*rise-.056
    y[ids[hawthorn]] = grade(a[hawthorn],wall)+.037


def panel(p,a,b,c,d,y,color,finish=walk):
    """Up-facing tile. y can also give the four grades, NW, SW, SE, NE."""
    h,i,j,k = (y,y,y,y) if np.ndim(y)==0 else y
    p.face([(a,h,c),(a,i,d),(b,j,d),(b,k,c)],color,finish)


def paving(p):
    """Upper walks around the sunken court and the east stair landing."""
    for i,(a,b) in enumerate(zip(stations,stations[1:])):
        ys = [grade(a,north),grade(a,wall),grade(b,wall),grade(b,north)]
        panel(p,a,b,north,wall,ys,(204+i%2,192+i%2,167))
    panel(p,west,portal,wall,approach,[10.107,10.107,10.095,10.095],concrete)
    panel(p,west,portal,approach,threshold,[10.107,deck,deck,10.095],concrete)
    panel(p,west,portal,threshold,bridge,deck,concrete)
    panel(p,-193.93,west,threshold,south,deck,(201,188,164))
    panel(p,-198.68,-193.93,265.72,270.06,[10.16,10.16,deck,deck],concrete)
    panel(p,west,arcade,bridge,south,deck,(201,188,164))
    panel(p,arcade,east,bridge,south,[deck,deck,across(east),across(east)],concrete)
    for a,b in zip(depths[1:-2],depths[2:-1]):
        h = top if a<far else across(lip)
        j = top if b<far else across(lip)
        color,finish = (turf,'grass') if a in (grass,trees) else (concrete,walk)
        panel(p,lip,east,a,b,[h,j,edge(b),edge(a)],color,finish)


def install(scene):
    import huang_arcade
    import huang_garden

    floor,structure,chairs = model(),model(),model()
    paving(floor)
    huang_garden.terrace(floor,structure)
    huang_arcade.court(floor,structure)
    huang_arcade.furnish(chairs)
    scene.overlay(None,floor.finish(),'ground','Huang stairs and terrace')
    scene.overlay(None,structure.finish(),'buildings','Huang arcades')
    scene.overlay(None,chairs.finish(),'buildings','Huang patio tables')
