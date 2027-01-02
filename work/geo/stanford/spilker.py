"""South gallery of the Spilker Building and east oak amphitheater.

Use Jane Stanford Way axes. The east end of the gallery is downhill.
The paving, the bases of the arches and the lawn share the same grade.
"""
import json
from pathlib import Path

import numpy as np
import shapely as sh

from boundary import clip_faces
import coda
import huang
from pieces import Pieces

hall = 'buildings/w81794794-spilker-engineering-and-applied-sciences.glb'
props = 'ground/seq-central-court-permanent-props.glb'
layout = json.loads(Path(__file__).with_name('spilker-seats.json').read_text())
assert layout['frame']==coda.seats['frame']
origin = coda.anchor*[1.,0.,1.]
axis = coda.axis
oak = layout['oak']
walk = 'garden walkway'
fine = 'gallery metal'


def city(xz):
    return np.asarray(xz)@axis[::2,::2]+origin[::2]


centre = city([-159.77577,170.65123])
west,east = -198.36,-111.61
back,front = 181.81,191.54
turn = -135.71
lawn_edge,end = 221.42,huang.north
profile = [west,-195.45,-179.,-155.,-143.,turn,-131.38,-128.54,-124.26,-116.47,east]
stations = sorted(profile+[u for u in huang.stations if turn<u<east])
depths = [back,185.71,187.15,front,196.,201.,206.,211.,216.,lawn_edge,end]
deck = 10.269
outline = ([(x,back) for x in stations]+[(east,z) for z in depths[1:]]+
           [(x,end) for x in stations[-2:4:-1]]+[(turn,z) for z in depths[-2:2:-1]]+
           [(x,front) for x in stations[4::-1]]+[(west,z) for z in depths[2:0:-1]])
cut = sh.Polygon(city(outline))
outside = sh.box(*cut.bounds).buffer(140.).difference(cut)


def grade(x,z):
    """Match the sloping east walk to the landings and oak rim."""
    high = np.interp(x,profile,[10.182,deck,deck,deck,10.237,9.913,
                                 9.732,9.617,9.441,9.105,8.909])
    apron = np.interp(x,profile,[10.172,10.166,10.145,10.113,10.099,9.91,
                                  9.735,9.611,9.433,9.092,8.89])
    left = np.interp(z,depths[3:-2],[9.91,10.048,10.078,10.036,9.974,9.94])
    right = np.interp(z,depths[3:-2],[8.89,8.982,9.11,9.19,9.228,9.316])
    slope = left+(right-left)*(x-turn)/(east-turn)
    # Survey returns show a single continuous walk to Huang. Share its
    # grade and the two breaks in its profile along the entire joint.
    blend = np.clip((z-216.)/(lawn_edge-216.),0.,1.)
    slope += blend*(huang.grade(x,end)-slope)
    # A cut point converted back from the city float32 mesh can fall
    # just beyond front. Only apply the east slope on the lawn side.
    on_lawn = (x>=turn-.001)&(z>front+.001)
    return np.where(on_lawn,slope,high+(apron-high)*np.clip((z-185.71)/(front-185.71),0.,1.))


def excavate(v,ix):
    """Keep both surveyed edges intact outside the L-shaped public way."""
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
    inside = ((x.max(1)>west)&(x.min(1)<east)&(z.max(1)>back)&(z.min(1)<end)&
              ((z.min(1)<front)|(x.max(1)>turn)))
    near = near[inside]
    keep = np.ones(len(ix),bool)
    keep[near] = False
    border = clip_faces(v,ix[near],outside)
    if not len(border):
        return v,ix[keep]
    p = border['p']
    seam = sh.distance(cut.boundary,sh.points(p[:,0],p[:,2]))<.00035
    u,_,w = coda.local(p[seam]).T
    p[seam,1] = grade(u,w)
    fresh = np.arange(len(v),len(v)+len(border),dtype=ix.dtype).reshape(-1,3)
    return np.concatenate((v,border)),np.concatenate((ix[keep],fresh))


projection = 4.60
skew = .004067


def gallery(material,v,ix):
    """The LiDAR line of the piers lies beyond the tile roof by 4.5 m.

    Extend only the terrace over the gallery. Preserve the return arches
    and the upper facade. The east opening is continuous with the lawn.
    """
    if material not in ('spilker_deck','spilker_stone','spilker_trim',
                        'spilker_leaf','spilker_rail','spilker_bronze'):
        return v,ix
    p = v['p']
    x,_,z = coda.local(p).T
    y = p[:,1]
    line = z+skew*(x+195.)
    if material=='spilker_bronze':
        # Extend only the projecting tips of the pergola rafters. The
        # bronze under them frames the windows of the west return.
        ends = (line>185.38)&(line<185.50)&(y>19.44)&(y<19.58)
        p[ends] += axis[2]*projection
        return v,ix
    if material=='spilker_deck':
        slab = (z>181.96)&(y<10.27)
        ix = ix[~slab[ix].all(1)]
    front_face = (line>184.90)&(y<15.728)
    if material in ('spilker_deck','spilker_leaf','spilker_rail'):
        front_face |= (line>184.36)&(y>=15.73)&(y<19.58)
    outward = front_face[ix].all(1)
    if not outward.any():
        return v,ix
    old = np.unique(ix[outward])
    copy = v[old]
    copy['p'] += axis[2]*projection
    plinth = y[old]<11.19
    copy['p'][plinth,1] += grade(x[old][plinth],z[old][plinth]+projection)-deck
    # The smaller side opening at the east end has its own threshold.
    # Its original underside can otherwise cross the approach at waist height.
    corner = (x> -117.25)&(z>182.)&(z<184.84)&(y>10.076)&(y<10.26)
    p[corner,1] = grade(x[corner],z[corner])-.047
    ix = ix.copy()
    ix[outward] = len(v)+np.searchsorted(old,ix[outward])
    return np.concatenate((v,copy)),ix


# The original radial stair has ten 15 cm risers. Its handrails can erase
# the only connecting cell on the rotated 62.5 cm path map. Bring the run
# to 1.50 m clear, easing the change into the adjacent curved stones.
forward = np.array([.17624,.98435])
side = np.array([forward[1],-forward[0]])


def widen(v):
    p = v['p']
    focus = city([oak['x'],oak['z']])
    nearby = np.flatnonzero((abs(p[:,0]-focus[0])<9.)&(abs(p[:,2]-focus[1])<9.))
    if not len(nearby):
        return
    x,z = (coda.local(p[nearby])[:,::2]-[oak['x'],oak['z']]).T
    along = forward[0]*x+forward[1]*z
    lateral = side[0]*x+side[1]*z
    pick = (abs(lateral)<1.63)&(along>4.305)&(along<7.98)
    offset = lateral[pick]
    amount = np.sign(offset)*.13*np.interp(abs(offset),[0.,.60,.71,1.63],[0.,1.,1.,0.])
    p[nearby[pick]] += amount[:,None]*(side[0]*axis[0]+side[1]*axis[2])


def lighting(v):
    """Keep the eastern lamp on its original pad as the lawn falls away."""
    x,_,z = coda.local(v['p']).T
    lamp = (abs(x+134.406)<.432)&(abs(z-211.684)<.432)
    v['p'][lamp,1] += grade(-134.406,211.684)-10.074


def stairs(mid):
    # Limit the landing classification to the radial stair. The five
    # concentric bench risers are 30 cm deep and remain solid edges.
    relative = mid[:,::2]-city([oak['x'],oak['z']])
    near = np.flatnonzero(np.sum(relative**2,axis=1)<7.8**2)
    x,z = (coda.local(mid[near])[:,::2]-[oak['x'],oak['z']]).T
    return near[(z>4.2)&(abs(side[0]*x+side[1]*z)<.762)]


def paving(p):
    import shriram
    p.palette('spilker',shriram.pavers(),walk,.92)
    for c,d in zip(depths,depths[1:]):
        for a,b in zip(stations,stations[1:]):
            if c>=front and a<turn:
                continue
            points = [(x,grade(x,z),z) for x,z in ((a,c),(a,d),(b,d),(b,c))]
            if front<=c<lawn_edge and a>=-128.54:
                p.face(points,(132,148,83),'grass')
            else:
                p.print_face(points,'spilker',(a-west)/4.88,(d-back)/4.88,
                             (b-west)/4.88,(c-back)/4.88)


def install(scene):
    import spilker_plaza
    f,p = Pieces(origin,axis),Pieces(origin,axis)
    paving(f)
    spilker_plaza.arcade(p)
    spilker_plaza.furnish(p)
    scene.overlay(None,f.finish(),'ground','Spilker arcade and east approach')
    scene.overlay(None,p.finish(),'buildings','Spilker entrances and oak courtyard')
    scene.overlay(None,spilker_plaza.bikes(),'buildings','Spilker bicycle parking')
