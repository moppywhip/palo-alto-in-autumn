"""Bing Concert Hall. Fit the interior to the surveyed precast ring.

The colonnade follows the plaza. The long axis of the room inside it
turns another twelve degrees. Keep heights on the survey datum even
where the main seating drops below the Arboretum terrain.
"""
from math import cos, pi, sin
import numpy as np
import shapely as sh
from boundary import clip_faces, pieces
from pieces import Pieces, unit

hall = 'buildings/w205182889-bing-concert-hall.glb'
front = 1.161635
skew = -.210062
door = -41.221
entry = 2.0746
level = 1.89
stage = -2.12
vestibule = .206
portals = ((2.087,2.177),(.788,.884),(-2.177,-2.087),(-.884,-.788))

# Extra surface treatments in mac/Bing.metal. Aisles use the campus
# landing code. Separate the body of a chair from its removable cushions
# so the head and camera can rest against the shell.
finishes = {
    'house trim': -18, 'house lamp_glass': -18, 'chair metal': -18,
    'bing landing': -29, 'aisle carpet': -37,
    'bing terrazzo': -27, 'beech relief': -28, 'cedar deck': -29,
    'bing_white_lobby_soffit': -40, 'bing slat': -41, 'bing weave': -42,
    'sand cast reflector': -30, 'bing concrete': -30,
    'bamboo leaves': -38, 'bamboo stem': -38, 'ornamental gravel': -39,
    'acoustic sail': -31, 'plaster relief': -32,
    'plush': -33, 'bent beech': -34, 'piano lacquer': -35,
    'bing timber': -36, 'chair pan': -36, 'chair frame': -36,
}


def rotation(a):
    c,s = cos(a),sin(a)
    return np.array(((c,0.,s),(0.,1.,0.),(-s,0.,c)))


plaza = np.array((-1281.7,0.,640.75))
facade = rotation(front)
centre = plaza + .14319*facade[0] + .00038*facade[2]
axis = rotation(front + skew)
axes = np.array([30.56,20.399])


def local(points):
    return np.einsum('...i,ji->...j',points-plaza,facade)


def seating(points):
    return np.einsum('...i,ji->...j',points-centre,axis)


def ring(a, inset=0.):
    return (axes-inset)*np.array((cos(a),sin(a)))


def arc(radius, n=144):
    return np.array([ring(a,radius) for a in np.arange(n)*(2*pi/n)])


def site(points):
    return centre[[0,2]] + np.einsum('...i,ij->...j',points,axis[::2,::2])


def lobby(points):
    return (points-[.14319,.00038]).dot(rotation(skew)[::2,::2].T)


# Cut beyond the visible aisle, under the slab in the light and sound
# locks. A vertex-only depression leaves diagonals through the front rows.
pit = sh.Polygon(site(arc(1.68)))
margin = sh.box(*pit.bounds).buffer(96.)
outside = margin.difference(pit)
sh.prepare(pit)


def excavate(v,ix):
    lo_x,lo_z,hi_x,hi_z = pit.bounds
    xyz = v['p']
    x,z = xyz[:,0],xyz[:,2]
    if not len(v) or x.min()>hi_x or x.max()<lo_x or z.min()>hi_z or z.max()<lo_z:
        return v,ix
    a,b = x[ix],z[ix]
    near = np.flatnonzero((a.min(1)<hi_x)&(a.max(1)>lo_x)&
                          (b.min(1)<hi_z)&(b.max(1)>lo_z))
    if not len(near):
        return v,ix
    t = xyz[ix[near]][:,:,[0,2]]
    inside = sh.contains_xy(pit,*t.transpose(2,0,1))
    whole = inside.all(axis=1)
    keep = np.ones(len(ix),bool)
    keep[near[whole]] = False
    other = near[~whole]
    mixed = other[sh.intersects(pit,sh.polygons(t[~whole]))]
    if not len(mixed):
        return v,ix[keep]
    keep[mixed] = False
    extra = clip_faces(v,ix[mixed],outside)
    indices = np.arange(len(v),len(v)+len(extra),dtype=ix.dtype).reshape(-1,3)
    return np.concatenate((v,extra)),np.concatenate((ix[keep],indices))


def retain(key,points,ix):
    """Keep the curved curtain wall and transoms. Replace the fixed leaves."""
    if key not in ('bing_anodized_dark_bronze','bing_pv_frame',
                   'bing_lobby_reflected_glass','bing_zinc_flashing'):
        return ix
    t = local(points)[ix]
    near = (abs(t[:,:,0]-door)<.20).all(axis=1)
    face = (abs(t[:,:,2]-entry)<6.27).all(axis=1)
    remove = near&face&(t[:,:,1].min(1)<8.16)
    if key=='bing_lobby_reflected_glass':
        # Operable door at the ticket windows. Retain the angled jambs,
        # and the two-storey panes flanking the ticket counters.
        at = t.mean(1)
        remove |= (at[:,0]<-37.)&(at[:,0]>-38.15)&(at[:,2]<-17.91)&(at[:,2]>-18.33)
    return ix[~remove]


def tile(p,shape,y,rgb,finish):
    """Horizontal polygon with upward normals. Allow re-entrant edges."""
    covered = 0.
    for tri in pieces(shape):
        area = .5*abs(np.linalg.det(tri[1:]-tri[0]))
        if area<1.e-10:
            continue
        covered += area
        a,b,c = tri
        if (b[0]-a[0])*(c[1]-a[1])>(c[0]-a[0])*(b[1]-a[1]):
            b,c = c,b
        p.face([(x,y,z) for x,z in (a,b,c,c)],rgb,finish)
    if abs(covered-shape.area)>.00001:
        raise ValueError(f'Incomplete {finish} at Bing. Expected {shape.area}, got {covered}')


def wall(p,a,b,low,high,rgb,finish,depth=.14):
    line = np.subtract(b,a)
    p.box(np.add(a,b)*.5,np.linalg.norm(line),depth,low,high-low,
          rgb,unit(line),finish)


def rail(p,a,b,h,r,rgb,finish='brushed metal'):
    p.tube((a[0],h,a[1]),(b[0],h,b[1]),r,rgb,caps=False,finish=finish)


def auditorium():
    return Pieces(centre,axis)


def atrium():
    return Pieces(plaza,facade)
