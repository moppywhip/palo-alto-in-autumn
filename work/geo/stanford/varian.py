"""Varian and Physics & Astrophysics, between Via Pueblo and the palms.

Coordinates use the CoDa frame with absolute game elevations. The low
side of the courtyard opens onto Lomita Mall opposite the Main Quad.
"""
import json
from pathlib import Path

import numpy as np
import shapely as sh

from boundary import clip_faces
import coda
from pieces import Pieces

lab = 'buildings/w232841932-varian-physics-laboratory.glb'
physics = 'buildings/w232841909-physics-and-astrophysics.glb'
layout = json.loads(Path(__file__).with_name('varian-seats.json').read_text())
assert layout['frame']==coda.seats['frame']
origin = coda.anchor*[1.,0.,1.]
axis = coda.axis
base = layout['base']


def city(xz):
    return np.asarray(xz)@axis[::2,::2]+origin[::2]


centre = city([-24.91,164.03])
north,south = 146.32,218.76
west,east = -58.11,21.65
corner = 4.
court = -32.67
link,back = 175.19,190.78
apron = 214.60
first,last = 151.56,154.44
start,finish = 176.46,181.94
toe = 16.45
lip = 13.397
stair,ramp,wall = 8.36,11.57,13.77
bottom,landing = 6.588,7.86
top,street = 8.096,6.976
east_door,east_walk = 8.442,7.462
gate,return_wall = 201.76,204.52
entrance = -34.765
walk = 'garden walkway'
fine = 'gallery metal'
outline = sh.union_all([
    sh.box(west,north,corner,151.92),
    sh.box(corner,north,east,south),
    sh.box(court,link,corner,back),
    sh.box(west,apron,corner,south)])
cut = sh.Polygon(city(np.asarray(outline.exterior.coords)))
outside = sh.box(*cut.bounds).buffer(160.).difference(cut)


def gallery(name,v):
    """Fit the courtyard to the returns at the two opposing walls.

    Keep the building ends on their own axes. The one-storey connector
    steps back to the courtyard, with its paved roof above the entrance.
    """
    p = v['p']
    x,_,z = coda.local(p).T
    if name==lab:
        # The east wing stops before the upper walk. Leave 4.3 m between
        # its frame and the ramp. The glass returns along this line.
        p[:] -= (2.42*np.clip((x-4.78)/4.86,0.,1.))[:,None]*axis[0]
        old = [151.25,177.54,177.67,187.04]
        new = [151.16,175.91,176.03,190.23]
        rise = (x> -51.2)&(x< -32.18)&(z>177.58)&(p[:,1]>11.5)
        p[rise,1] += .86
        # Street-side door in the lower storey. Lower its frame and glass
        # together while the upper windows stay in their original bays.
        door = (abs(x-entrance)<1.13)&(z<152.15)&(p[:,1]<10.53)
        p[door,1] -= 1.172
    else:
        old = [187.54,214.13]
        new = [190.28,215.63]
    p[:] += np.interp(z,old,np.subtract(new,old))[:,None]*axis[2]


def via(x):
    return np.interp(x,[west,-39.,-29.,-24.,-12.,0.,corner,ramp,east],
                     [6.904,6.724,6.535,6.465,6.341,6.352,6.39,6.405,6.433])


def palms(x):
    return np.interp(x,[west,-39.,-29.,-24.,-12.,0.,corner,toe,east],
                     [8.423,8.28,8.15,8.10,8.09,7.93,7.82,7.44,7.30])


def lomita(z):
    return np.interp(z,[north,first,159.,166.,start,finish,195.,211.,south],
                     [6.433,6.65,6.776,6.81,6.95,7.012,7.17,7.26,7.30])


def sill(x):
    return np.interp(x,[west,-39.,-31.,-12.,corner],[7.19,6.91,6.91,6.56,6.58])


def arcade(x):
    return np.interp(x,[west,-39.,-29.,-24.,-12.,0.,corner],
                     [8.447,8.347,8.258,8.258,8.22,8.06,7.939])


def patio(x):
    return np.interp(x,[court,-30.,-2.,corner],[8.317,base,base,top])


def verge(z):
    return np.interp(z,[north,first,last,link,start,finish,back,195.,
                        gate,return_wall,211.,apron,south],
                     [via(corner),bottom,landing,top,top,top,top,8.422,
                      east_door,east_door,8.417,arcade(corner),palms(corner)])


def perimeter(x,z):
    """Heights on the cut edges shared with the unmodified campus."""
    y = np.where(x<corner-.001,patio(x),verge(z))
    for line,func in ((north,via),(151.92,sill),(apron,arcade),(south,palms)):
        y = np.where(abs(z-line)<.001,func(x),y)
    y = np.where(abs(x-east)<.001,lomita(z),y)
    ends = np.interp(z,[north,151.92,apron,south],
                     [via(west),sill(west),arcade(west),palms(west)])
    return np.where(abs(x-west)<.001,ends,y)


def excavate(v,ix):
    """Clip the four connected walks without disturbing the central blocks."""
    if not len(ix):
        return v,ix
    a,b,c,d = cut.bounds
    x,_,z = v['p'].T
    if x.min()>c or x.max()<a or z.min()>d or z.max()<b:
        return v,ix
    u,w = x[ix],z[ix]
    near = np.flatnonzero((u.min(1)<c)&(u.max(1)>a)&(w.min(1)<d)&(w.max(1)>b))
    if not len(near):
        return v,ix
    x,_,z = np.moveaxis(coda.local(v['p'][ix[near]]),-1,0)
    x0,x1,z0,z1 = x.min(1),x.max(1),z.min(1),z.max(1)
    inside = (x0<east)&(x1>west)&(z0<south)&(z1>north)
    near = near[inside&((x1>corner)|(z0<151.92)|(z1>apron)|
                        ((x1>court)&(z1>link)&(z0<back)))]
    keep = np.ones(len(ix),bool)
    keep[near] = False
    border = clip_faces(v,ix[near],outside)
    if not len(border):
        return v,ix[keep]
    p = border['p']
    seam = sh.distance(cut.boundary,sh.points(p[:,0],p[:,2]))<.00035
    u,_,w = coda.local(p[seam]).T
    p[seam,1] = perimeter(u,w)
    fresh = np.arange(len(v),len(v)+len(border),dtype=ix.dtype).reshape(-1,3)
    return np.concatenate((v,border)),np.concatenate((ix[keep],fresh))


def install(scene):
    import varian_walks
    import varian_court
    floor,edges,chairs = (Pieces(origin,axis) for _ in range(3))
    varian_walks.build(floor,edges)
    varian_court.entrances(edges)
    varian_court.tables(chairs)
    scene.overlay(None,floor.finish(),'ground','Varian court stairs and ramp')
    scene.overlay(None,edges.finish(),'buildings','Varian and Physics entrances')
    scene.overlay(None,chairs.finish(),'buildings','Physics courtyard furniture')
