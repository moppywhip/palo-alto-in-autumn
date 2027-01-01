"""Memorial Court between the Main Quad and the Oval.

Metres in the church frame. x is measured from the centre of the arch,
d increases towards Palm Drive. See references/memorialCourt.md for the
registrations of the buildings, LiDAR, paving and planting.
"""
from math import hypot, sqrt

import numpy as np
import shapely as sh

import court_stone
from boundary import clip_faces
from memorial import anchor, axes
from streetscape import Flatwork, curve

centre = -1.214
crossing = 147.62
# The low stone threshold at either side of the court drifts by 2 cm
# between the south and north ends. Lap 5 cm underneath it on both sides.
ground_origin = anchor + centre*axes[0]
inverse = np.linalg.inv(axes).T
edge = 19.706
walk = 1.777
crosswalk = 1.136
south = 111.013
north = 185.002
landing = 190.879
# The court drains away from the colonnade. Match the surveyed lip on
# both flanks and run the last bay down to the top of the Oval steps.
section = np.array([(south,7.043), (120.,7.047), (128.,7.039), (150.,6.998),
                    (164.,6.975), (179.,7.001), (183.51,6.981),
                    (187.24,6.921), (landing,6.917)])


def local(p):
    return np.einsum('...i,ji->...j',p-ground_origin,inverse)


def city(xd):
    return np.einsum('...i,ij->...j',np.asarray(xd),axes[::2,::2]) + ground_origin[::2]


def height(x,d):
    return np.interp(d,*section.T)


def footprint():
    lawn = sh.box(-edge,south,edge,north)
    mouth = sh.box(-6.087,north,6.087,landing)
    return lawn.union(mouth)


# One cut, shared by the grass, panels, path markings and isolated strips
# belonging to the adjacent tile. The earlier grass and paving surfaces
# had separate footprints and did not share edges.
plan = footprint()
cut = sh.Polygon(city(plan.exterior.coords))
outside = sh.box(*cut.bounds).buffer(160.).difference(cut)
sh.prepare(cut)


def excavate(node,v,ix):
    if node not in (3,143,161,171,388,1007,1085,1090,1533,1536,1545,1546) or not len(ix):
        return v,ix
    x0,z0,x1,z1 = cut.bounds
    xyz = v['p']
    x,z = xyz[:,0],xyz[:,2]
    if x.min()>x1 or x.max()<x0 or z.min()>z1 or z.max()<z0:
        return v,ix
    x,z = x[ix],z[ix]
    near = np.flatnonzero((x.min(1)<x1)&(x.max(1)>x0)&(z.min(1)<z1)&(z.max(1)>z0))
    if not len(near):
        return v,ix
    t = xyz[ix[near]][:,:,[0,2]]
    hit = sh.intersects(cut,sh.polygons(t))
    if not hit.any():
        return v,ix
    keep = np.ones(len(ix),bool)
    keep[near[hit]] = False
    # Clip even faces with three interior vertices. A chord can leave
    # the footprint where the two arcades meet the narrow gateway.
    extra = clip_faces(v,ix[near[hit]],outside)
    indices = np.arange(len(v),len(v)+len(extra),dtype=ix.dtype).reshape(-1,3)
    return np.concatenate((v,extra)),np.concatenate((ix[keep],indices))


def bed(s,t):
    # Four triangular rose beds at the crossing. Leave the 3.55 m
    # processional way and the entire crosswalk open.
    p = np.array([(walk+.053,crosswalk+.053),(7.94,crosswalk+.053),
                  (walk+.053,7.09)])
    return sh.Polygon(p*[s,t]+[0.,crossing]).buffer(-.234,quad_segs=4).buffer(.234,quad_segs=4)


def roses(x,y,z,tags,keys):
    """Fit each of the original rose plants to its bed and this grade."""
    if 'rose_carpet_0' not in keys:
        return
    near = np.flatnonzero((tags==keys['rose_carpet_0']) &
                          (abs(x+1834.)<17.) & (abs(z-634.)<17.))
    p = local(np.column_stack((x[near],y[near],z[near])))
    u,d = p[:,0],p[:,2]-crossing
    for s in (-1,1):
        for t in (-1,1):
            pick = np.flatnonzero((u*s>0)&(d*t>0)&(abs(u)<9.)&(abs(d)<8.))
            count = len(pick)
            if not count:
                continue
            # Staggered rows parallel to the two paths, with the original
            # size, variety, rotation and an irregular boundary at the hypotenuse.
            n = int(np.ceil((sqrt(1+8*count)-1)*.5))
            rows = np.array([(i,j) for i in range(n) for j in range(n-i)])
            rng = np.random.default_rng(1678+s*2+t)
            rows = rows[rng.choice(len(rows),count,replace=False)]
            rows = (rows+rng.uniform(-.13,.13,rows.shape))/max(1,n-1)
            p[pick,0] = s*(walk+.366+4.86*rows[:,0])
            p[pick,2] = crossing+t*(crosswalk+.362+4.61*rows[:,1])
            p[pick,1] = height(*p[pick,::2].T)-.057
            world = p[pick]@axes+ground_origin
            x[near[pick]],y[near[pick]],z[near[pick]] = world.T


def strip(a,b,r):
    return sh.LineString([a,b]).buffer(r,cap_style='flat')


def paths():
    # The two pairs of diagonals differ in slope and in width. Intersect
    # their true offsets, including the little landings around the beds.
    runs = [sh.box(-walk,110.,walk,184.),sh.box(-20.,crossing-crosswalk,20.,crossing+crosswalk),
            sh.box(-20.,183.18,20.,192.),sh.box(-20.,110.,20.,112.46)]
    for start,slope in ((129.01,.911),(166.81,.943)):
        for sign in (-1,1):
            runs.append(strip((-21.,start-sign*21.*slope),(21.,start+sign*21.*slope),
                              1.109/hypot(1.,slope)))
    # The southern walk splays outward to meet the large church arch.
    # At the Oval end the corners turn towards the smaller side portals.
    for sign in (-1,1):
        a = curve((walk,115.56),(walk,112.84),(8.23,114.13),(9.49,112.21))
        b = curve((walk,179.94),(walk,183.41),(5.21,181.42),(6.38,183.4))
        for arc in (a,b):
            runs.append(sh.Polygon(np.vstack(([0.,arc[0,1]],arc,[0.,arc[-1,1]]))*[sign,1.]))
        runs.append(strip((sign*19.494,111.),(sign*19.494,184.),.386))
        lo,hi = sorted([sign*12.74,sign*20.])
        runs.append(sh.box(lo,180.94,hi,184.))
    walks = sh.union_all(runs).intersection(plan)
    return plan.difference(plan.difference(walks).buffer(-.147,quad_segs=3).buffer(.147,quad_segs=3))


# Separate measurements of the cobbles and the apron across the narrow
# strip of grass. The stone rows on the apron follow the diagonal walk.
centre_pad = np.array([10.583,129.005])
centre_apron = np.array([7.222,132.289])
pad_axes = np.array([[-1.,-1.],[-1.,1.]])/sqrt(2.)
apron_axes = np.array([[-.753,-.658],[-.658,.753]])


def rectangle(at,frame,w,h):
    return sh.Polygon(np.array([[-1.,-1.],[1.,-1.],[1.,1.],[-1.,1.]])*[w,h]@frame+at)


pad = rectangle(centre_pad,pad_axes,3.313,3.341)
apron = rectangle(centre_apron,apron_axes,2.877,1.139)


class Court(Flatwork):
    def __init__(self):
        super().__init__(*ground_origin[::2],0.)
        self.basis = axes[::2,::2]

    def finish(self,shape,name,color):
        x0,z0,x1,z1 = shape.bounds
        for a,b in zip(section[:-1,0],section[1:,0]):
            if z0<b and z1>a:
                part = shape.intersection(sh.box(-21.,a,21.,b))
                if part.area>1.e-8:
                    self.surface(part,height,name,color)

    def paving(self):
        paving = paths()
        setts = pad.union(apron)
        soil = sh.union_all([bed(s,t) for s in (-1,1) for t in (-1,1)])
        grass = plan.difference(paving).difference(setts).difference(soil)
        self.finish(grass,'court lawn',0x668d50)
        self.finish(soil,'planting earth',0x594739)
        # Follow each construction joint around the crossings. The old
        # world-axis concrete texture put diagonal cuts across every path.
        charts = {'court setts':(centre_pad,pad_axes),'court apron':(centre_apron,apron_axes)}
        rest = paving.difference(setts)

        def panels(name,area,at,frame):
            nonlocal rest
            charts[name] = (at,frame)
            self.finish(rest.intersection(area),name,0xffffff)
            rest = rest.difference(area)

        panels('crosswalk',sh.box(-20.,crossing-crosswalk,20.,crossing+crosswalk),
               [0.,crossing],np.eye(2)[::-1])
        for s in (-1,1):
            diagonal = []
            for x in (129.01,166.81):
                diagonal.append(strip((-21.,x-s*21.*.928),(21.,x+s*21.*.928),1.316))
            mask = sh.union_all(diagonal).intersection(sh.box(-19.,112.66,19.,181.04))
            mask = mask.difference(sh.box(-walk,110.,walk,183.))
            panels('diagonal '+str(s),mask,[0.,129.01],
                   np.array([[-s*.928,1.],[1.,s*.928]])/hypot(1.,.928))
        panels('court path',plan,[0.,crossing-crosswalk],np.eye(2))
        self.finish(pad,'court setts',0xffffff)
        self.finish(apron,'court apron',0xffffff)
        for pos,n,ix,color,material in self.write():
            if material['name'] in charts:
                court_stone.apply(material,local(pos)[:,::2],*charts[material['name']])
            # The church frame has opposite handedness to the street.
            yield pos,-n,ix[:,::-1],color,material


def paving():
    return Court().paving()
