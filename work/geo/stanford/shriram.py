"""West entrance to Science and Engineering Quad, along Shriram and Y2E2.

Jane Stanford Way axes. Heights are in game metres. An open lower court
sits between the L-shaped colonnade and the two ranks of palms. Replace
the sloping ground across *both* levels before laying the stair.
"""
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw
import shapely as sh

from boundary import clip_faces
import coda
from pieces import Pieces

hall = 'buildings/w307364465-shriram-center-for-bioengineering-chemical-engineering.glb'
yang = 'buildings/w81794793-yang-yamazaki-environment-energy-building.glb'
props = 'ground/seq-central-court-permanent-props.glb'
layout = json.loads(Path(__file__).with_name('shriram-seats.json').read_text())
assert layout['frame']==coda.seats['frame']
origin = coda.anchor*[1.,0.,1.]
axis = coda.axis
base = layout['terrace']['base']
deck = 10.276
walk = 'garden walkway'
fine = 'gallery metal'

# The cast edges meet the survey piers. The two flights of stairs run
# south, ending on a level landing just short of the palm walk.
west,east = -268.86,-248.60
north,south = 185.71,210.71
left,right = -253.77,-250.05

# Outside perimeter, including the narrow arcade that continues east.
street,facade = -321.60,-312.28
corner,join,exit = -272.46,-243.70,-207.92
back,front,side,end = 182.29,188.64,209.66,236.16
crossings = [side,214.,217.,219.55,225.,228.2,231.84,233.,end]
ranks = [-316.10,-309.15,-302.14,-297.24,-292.28,-287.21,
         -282.19,-277.31,-270.30,-263.91,-257.10,-250.25]
rows = [221.03,230.36]


def city(xz):
    return np.asarray(xz)@axis[::2,::2]+origin[::2]


# Include the whole approach whenever the parent building was loaded.
centre = city([-262.99213,177.15949])
rim = [(street,side),(corner,side),(corner,back),(exit,back),
       (exit,front),(join,front),(join,end),(street,end)]
cut = sh.Polygon(city(rim))
outside = sh.box(*cut.bounds).buffer(170.).difference(cut)
applies = (0,114,1007,1604)


def grade(x,z):
    """Blend the arcade into Via Ortega at one end and the quad at the other."""
    alley = np.interp(z,crossings,[9.843,9.935,9.975,10.015,10.084,10.138,
                                  10.282,10.348,10.492])
    paving = np.interp(z,[214.,219.55,231.84,end],[deck,10.174,10.174,10.255])
    upper = paving+(alley-paving)*np.clip((facade-x)/(facade-street),0.,1.)
    return upper+(10.205-deck)*np.clip((x+210.04)/(exit+210.04),0.,1.)


def excavate(v,ix):
    """Retain the survey outside the L, including cuts across edge triangles."""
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
    # Keep the original indices on untouched faces in the concave corners.
    u,_,t = np.moveaxis(coda.local(v['p'][ix[near]]),-1,0)
    overlap = ((u.max(1)>street)&(u.min(1)<exit)&(t.min(1)<end)&(t.max(1)>back)&
               ((u.max(1)>corner)|(t.max(1)>side))&((u.min(1)<join)|(t.min(1)<front)))
    replace = near[overlap]
    keep = np.ones(len(ix),bool)
    keep[replace] = False
    border = clip_faces(v,ix[replace],outside)
    if not len(border):
        return v,ix[keep]
    p = border['p']
    seam = sh.distance(cut.boundary,sh.points(p[:,0],p[:,2]))<.00035
    u,_,t = coda.local(p[seam]).T
    p[seam,1] = grade(u,t)
    extra = np.arange(len(v),len(v)+len(border),dtype=ix.dtype).reshape(-1,3)
    return np.concatenate((v,border)),np.concatenate((ix[keep],extra))


# Move the long planted strip behind the benches. The light on the same
# prop mesh is separate. The planting pass moves the actual plants too.
bed_shift = 3.54


def planter(v):
    x,_,z = coda.local(v['p']).T
    bed = (x> -237.84)&(x< -235.4)&(z>207.7)&(z<222.1)
    v['p'][bed] -= axis[0]*bed_shift


def arcade(name,material,v,ix):
    """Set the two porticoes on their surveyed lines, about 15.2 m apart.

    Extend the colonnades and their soffits, leaving the inside glazing,
    floors, main roofs and remaining wings in place. The south arch of
    Shriram's short return meets the last pier of the extended gallery.
    The new guard follows the actual drop and stops at both gallery ends.
    """
    p = v['p']
    if name==hall:
        if material=='shriram_trim':
            # Three floating bars previously crossed the public doorways.
            y = p[ix,1]
            bars = (y.min(1)>10.90)&(y.max(1)<11.04)
            assert bars.sum()==36
            ix = ix[~bars]
        x,_,z = coda.local(p).T
        if material in ('shriram_glass','shriram_bronze','shriram_trim'):
            # The final window continues beyond its return and across
            # the covered path. Stop the jamb at the inner corner.
            endwall = (x> -273.72)&(x< -269.64)&(z>210.12)&(z<210.349)
            endwall &= (p[:,1]>10.06)&(p[:,1]<13.75)
            p[endwall] -= (x[endwall,None]+273.711)*.625*axis[0]
        if material in ('shriram_stone','shriram_trim'):
            # Copy only the outward arches. Their corners also occur
            # on the ends of the *upper* wall, which stays put.
            outside = (z>212.699)&(p[:,1]<15.725)
            arches = outside[ix].all(1)
            vertices = np.unique(ix[arches])
            gallery = v[vertices]
            gallery['p'] += axis[2]*4.66
            ix = ix.copy()
            ix[arches] = len(v)+np.searchsorted(vertices,ix[arches])
            v = np.concatenate((v,gallery))
    if name==yang:
        _,_,z = coda.local(p).T
        p[(z<239.61)&(p[:,1]<18.09)] -= axis[2]*3.24
    return v,ix


def pavers():
    """Square warm-grey units with small shifts of tone at the joints."""
    rng = np.random.default_rng(4060)
    sheet = Image.new('RGB',(512,512),(153,143,128))
    pen = ImageDraw.Draw(sheet)
    for i in range(0,512,32):
        for j in range(0,512,32):
            v = rng.integers(-7,8)
            color = (206+v,196+v,174+v)
            pen.rectangle((i+1,j+1,i+31,j+31),fill=color)
            pen.line((i+1,j+2,i+1,j+30),fill=(216+v,205+v,183+v))
    return sheet


def paving(f):
    f.palette('shriram',pavers(),walk,.92)

    def patch(a,b,c,d,y=None):
        h,i,j,k = [grade(x,z) if y is None else y
                   for x,z in ((a,c),(a,d),(b,d),(b,c))]
        scale = .305*16
        f.print_face([(a,h,c),(a,i,d),(b,j,d),(b,k,c)],'shriram',
                     (a-west)/scale,(d-north)/scale,(b-west)/scale,(c-north)/scale)

    for a,b in zip(crossings,crossings[1:]):
        patch(street,facade,a,b)
    for a,b in zip([214.,219.55,231.84],[219.55,231.84,end]):
        patch(facade,join,a,b)
    patch(facade,corner,side,214.)
    patch(corner,west,back,214.)
    patch(west,east,back,north)
    patch(west,east,south,214.)
    patch(east,join,back,214.)
    patch(join,-210.04,back,front)
    patch(-210.04,exit,back,front)
    patch(west,east,north,south,base)
    # The original flower strip was an opening in the square. These four
    # survey corners share its slight rotation and the fall of the paving.
    f.print_face([(-237.4142,10.2174,207.898),(-237.3850,10.2100,221.898),
                  (-235.5850,10.2077,221.8942),(-235.6142,10.2149,207.8942)],
                 'shriram',0.,14/4.88,1.8/4.88,0.)


def install(scene):
    import shriram_court
    import shriram_garden

    f,p = Pieces(origin,axis),Pieces(origin,axis)
    paving(f)
    shriram_court.arcade(p)
    shriram_court.stair(f,p)
    shriram_garden.furnish(p)
    scene.overlay(None,f.finish(),'ground','Shriram stair and west promenade')
    scene.overlay(None,p.finish(),'buildings','Shriram garden and entrance')
    scene.overlay(None,shriram_garden.bikes(),'buildings','Shriram bicycles')
