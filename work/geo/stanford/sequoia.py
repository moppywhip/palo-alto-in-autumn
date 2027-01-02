"""Sequoia Hall, in the CoDa axes between Jane Stanford Way and Varian.

The source shell wraps the grove-facing stair, upper band of windows and
door into a single blank wall. Reconstruct both wings around that corner
from the survey eaves, retaining the existing neighborhood and the tree
positions. Y values are absolute game elevations.
"""
import json
from pathlib import Path

import numpy as np
import shapely as sh

from boundary import clip_faces
import coda
from pieces import Pieces, along

hall = 'buildings/w232841930-sequoia-hall.glb'
layout = json.loads(Path(__file__).with_name('sequoia-seats.json').read_text())
assert layout['frame']==coda.seats['frame']
origin = coda.anchor*[1.,0.,1.]
axis = coda.axis
base = layout['base']
landing = base+.294
back = 5.882
entrance = np.array([8.042,104.608])
across = -np.sqrt(.5)*np.ones(2)
front = along(across,0.,1.)
door = entrance-1.76*front
rear = np.array([9.385,135.17])
well = np.array([10.97,97.44])
jacaranda = np.array([-7.67,119.33])
walk = 'garden walkway'
fine = 'gallery metal'


def city(xz):
    return np.asarray(xz)@axis[::2,::2]+origin[::2]


def entry(x,z):
    return entrance+along(across,x,z)


centre = city([-10.,117.])
west,east = -39.11,16.64
north,south = 91.16,141.32
outer = np.array([[west,north],[east,north],[east,south],[west,south]])
cut = sh.Polygon(city(outer))
outside = sh.box(*cut.bounds).buffer(160.).difference(cut)
# Surface changes along the tree line and approaches. The short central
# interval on the south is the low landing against the granite plinth.
path = [west,-36.48,-34.75,-30.,-24.,-17.,-9.42,-5.23,-2.87,0.,
        5.05,7.8,10.97,12.72,15.58,east]
depths = [north,93.12,94.74,98.08,100.23,106.64,108.34,111.34,
          115.79,119.07,128.15,130.58,134.75,137.06,138.2,south]
lawn = (-34.75,119.07,-9.42,128.15)
# Heights of the cross streets and the two level courts. Keep the same
# control points at the cut edge and on the new paving.
profiles = np.array([
    [5.98,5.95,5.94,5.91,5.81,5.74,5.68,5.61,5.55,5.52,5.51,5.53,5.52,5.51,5.44,5.432],
    [6.15,6.13,6.08,5.92,5.78,5.74,5.73,5.69,5.66,5.61,*([base]*5),5.423],
    [6.37,6.28,6.09,5.93,5.83,5.78,5.75,5.72,5.69,5.63,*([base]*5),5.45],
    [6.33,6.19,6.03,5.91,5.87,5.87,5.87,5.87,5.84,5.81,*([base]*5),5.535],
    [6.49,6.23,6.04,5.91,5.86,5.84,5.84,5.84,5.84,5.84,5.8,5.78,5.73,5.70,5.69,5.71],
    [6.63,6.43,6.12,6.01,5.99,5.98,5.97,5.95,5.93,5.91,5.9,5.9,5.9,5.91,5.92,5.934],
    [6.59,6.46,6.31,6.18,6.12,6.08,6.05,6.04,6.04,6.02,back,back,back,5.978,6.097,6.117],
    [6.60,6.48,6.40,6.29,6.20,6.12,6.10,6.09,6.08,6.09,6.18,6.246,6.246,6.251,6.238,6.231],
    [6.56,6.54,6.46,6.37,6.27,6.21,6.14,6.12,6.12,6.13,6.16,6.22,6.286,6.307,6.288,6.284]])
levels = [north,94.74,100.23,106.64,115.79,128.15,137.06,138.20,south]


def grade(x,z):
    x,z = np.broadcast_arrays(x,z)
    # Carry the low landing all the way in to the Via Pueblo doorway.
    z = np.where((z>=134.75)&(z<137.06),137.06,z)
    i = np.searchsorted(path,x).clip(1,len(path)-1)
    j = np.searchsorted(levels,z).clip(1,len(levels)-1)
    u,w = np.asarray(path),np.asarray(levels)
    r = np.clip((x-u[i-1])/(u[i]-u[i-1]),0.,1.)
    t = np.clip((z-w[j-1])/(w[j]-w[j-1]),0.,1.)
    a = profiles[j-1,i-1]*(1.-r)+profiles[j-1,i]*r
    b = profiles[j,i-1]*(1.-r)+profiles[j,i]*r
    return a*(1.-t)+b*t


def excavate(v,ix):
    if not len(ix):
        return v,ix
    a,b,c,d = cut.bounds
    x,_,z = v['p'].T
    if x.min()>c or x.max()<a or z.min()>d or z.max()<b:
        return v,ix
    u,w = x[ix],z[ix]
    affected = (u.min(1)<c)&(u.max(1)>a)&(w.min(1)<d)&(w.max(1)>b)
    if not affected.any():
        return v,ix
    border = clip_faces(v,ix[affected],outside)
    if not len(border):
        return v,ix[~affected]
    p = border['p']
    seam = sh.distance(cut.boundary,sh.points(p[:,0],p[:,2]))<.00035
    u,_,w = coda.local(p[seam]).T
    p[seam,1] = grade(u,w)
    fresh = np.arange(len(v),len(v)+len(border),dtype=ix.dtype).reshape(-1,3)
    return np.concatenate((v,border)),np.concatenate((ix[~affected],fresh))


def install(scene):
    import sequoia_hall
    import sequoia_walks
    floor,building,fixtures = (Pieces(origin,axis) for _ in range(3))
    sequoia_hall.build(building)
    sequoia_walks.build(floor,fixtures)
    scene.overlay(None,building.finish(),'buildings','Sequoia Hall')
    scene.overlay(None,floor.finish(),'ground','Jacaranda Courtyard and Sequoia approaches')
    scene.overlay(None,fixtures.finish(),'buildings','Sequoia rails and bench')


def train_tree(models,row):
    """Clear the bench view under the sequoia's lowest boughs."""
    name,h,r,levels = models[int(row[7])]
    result = []
    for src,index in levels:
        v = src.copy()
        # Extend the stem to 2 m as the first dense returns in the survey
        # suggest. Keep the root, spread and tip in place for both meshes.
        y = v['p'][:,1]
        stem = y<=h*.08
        scale = np.where(stem,.137/.08,.863/.92)
        y[:] = np.where(stem,y*scale,h+(y-h)*scale)
        normal = v['n'][:,:3].astype(float)
        normal[:,1] /= scale
        v['n'][:,:3] = np.rint(126*normal/np.linalg.norm(normal,axis=1,keepdims=True))
        result.append((v,index))
    row[7] = len(models)
    models.append((name+' by the bench',h,r,result))


def planting(plant,keys,models):
    """Restore the two named specimens and match the adjacent borders."""
    a,b,c,d = cut.bounds
    ix = np.flatnonzero((plant[:,0]>a)&(plant[:,0]<c)&
                        (plant[:,2]>b)&(plant[:,2]<d))
    if not len(ix):
        return plant
    x,_,z = coda.local(plant[ix,:3]).T
    k = (x>west)&(x<east)&(z>north)&(z<south)
    ix,x,z = ix[k],x[k],z[k]
    tags = plant[ix,7]

    def specimen(pt,tag,height,radius):
        at = np.hypot(x-pt[0],z-pt[1])<.055
        match = ix[at]
        _,h,r,_ = models[keys[tag]]
        plant[match,7] = keys[tag]
        plant[match,3] = height/h
        plant[match,4:6] *= (radius/r)/np.linalg.norm(plant[match,4:6],axis=1,keepdims=True)
        return match

    for i in specimen(well,'giant_sequoia_1',14.6,2.83):
        train_tree(models,plant[i])
    specimen(jacaranda,'quad jacaranda',8.14,3.68)
    # The vines had been on the old west face of the south wing.
    vine = (tags==keys['vine_0'])&(x>-5.7)&(z>129.)
    x[vine] += 1.898
    move = (tags==keys['strap_grass_1'])|(tags==keys['groundcover_3'])
    ring = np.flatnonzero(move&(np.hypot(x-well[0],z-well[1])<3.6))
    angle = np.arange(len(ring))*2.399963
    radius = np.linspace(.658,1.39,len(ring))
    x[ring],z[ring] = well[0]+radius*np.cos(angle),well[1]+radius*np.sin(angle)
    plant[ix,0],plant[ix,2] = city(np.column_stack([x,z])).T
    plant[ix,1] = grade(x,z)-.029
    return plant
