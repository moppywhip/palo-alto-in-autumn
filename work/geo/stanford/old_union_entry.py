"""Three arched entrances facing the Old Union fountain, in the Claw frame.

Keep the surveyed soffits, reveals and recessed thresholds. The doors
share a single room behind the glass. See references/oldUnion.md.
"""
import numpy as np
import shapely as sh

from old_union_site import local, bronze, trim
from old_union_carvings import trim_mask, frieze, fittings
from pieces import strip
from streetscape import faces


building = 'buildings/w30775809-old-union.glb'
# Centre, depth at the back of the reveal, clear radius, spring line.
portals = ((-4.954,-77.685,1.335,13.195),(-.013,-77.798,1.375,14.02),
           (4.928,-77.691,1.335,13.195))
sill = 11.14
joinery = (52,40,31)
jamb = (174,132,97)
glass = 'clear glazing'


def survey(material,xyz,ix):
    name = material.get('name','')
    if name in ('old_union_door','old_union_iron','old_union_entry_glass',
                'old_union_neutral_sash'):
        x,y,z = local(xyz).T
        old = (abs(x)<6.38)&(y<15.48)&(z< -77.52)&(z> -77.92)
        ix = ix[~old[ix].all(axis=1)]
        if name=='old_union_neutral_sash':
            # Retain the measured mullions and glass above the balcony.
            material = {**material,'name':'old_union_window_glass'}
    if name=='old_union_trim':
        q = local(xyz)
        ix = ix[~(trim_mask(q)[ix].all(axis=1)|frieze(q)[ix].all(axis=1))]
    if name in ('old_union_plaster','old_union_trim'):
        colour = [.692,.461,.297] if name=='old_union_plaster' else [.798,.606,.432]
        pbr = dict(material['pbrMetallicRoughness'],baseColorFactor=[*colour,1.])
        material = {**material,'pbrMetallicRoughness':pbr}
    return ix,material


def sheet(p,shape,v,colour,finish):
    for a in faces(shape):
        b,c = a[1:]-a[0]
        if b[0]*c[1]<b[1]*c[0]:
            a = a[::-1]
        p.face([(x,y,v) for x,y in a[[0,1,2,2]]],colour,finish)


def reveal(p,shape,v,depth):
    # In the side recesses a flat lintel fits just below a curved crown.
    sheet(p,shape,v,jamb,trim)
    sheet(p,shape,v-depth,(213,175,127),trim)
    for a in sh.get_parts(shape):
        loop = np.asarray(a.exterior.coords)
        for (x,y),(q,h) in zip(loop,loop[1:]):
            p.face(((x,y,v),(x,y,v-depth),(q,h,v-depth),(q,h,v)),jamb,trim)


def opening(p,c,v,r,y,middle):
    a = np.linspace(0.,np.pi,37)
    def arc(radius):
        return np.column_stack((c+radius*np.cos(a),y+radius*np.sin(a)))
    head = 14.023
    width = 1.123 if middle else 1.051
    # An unbroken arched fanlight spans the central pair. Both side
    # entries terminate in the plaster above their two rectangular leaves.
    profile = sh.Polygon([(c-r-.011,sill),(c+r+.011,sill),*arc(r+.011)])
    gap = sh.box(c-width,sill-.02,c+width,head)
    if middle:
        inner = arc(1.115)
        gap = sh.union(gap,sh.Polygon(inner))
        fan = arc(1.023)
        sheet(p,sh.Polygon(fan),v-.078,(85,255,0),glass)
        for i in range(1,len(inner)):
            aa,bb = inner[i-1:i+1]
            d,e = fan[i-1:i+1]
            at = lambda q,z: (q[0],q[1],z)
            for back in (v-.022,v-.128):
                p.face((at(aa,back),at(bb,back),at(e,back),at(d,back)),joinery,'wood')
            p.face((at(d,v-.022),at(e,v-.022),at(e,v-.128),at(d,v-.128)),
                   (72,54,39),'wood')
    reveal(p,sh.difference(profile,gap),v+.006,.178)
    p.box((c,v-.078),2*width,.153,head-.161,.162,(50,37,28),finish='wood')
    p.box((c,v+.007),2*width-.018,.022,head-.185,.038,(83,62,43),finish=bronze)
    p.box((c,v-.093),2*width,.22,sill-.032,.047,(129,115,93),finish='metal')
    for side in (-1,1):
        leaf(p,c,v,width,head,side)
    # The small vertical actuator on the accessible entry sits out of
    # the door swing. The metal backing is drilled clear of the return.
    if middle:
        x = c-width-.11
        p.box((x,v),.082,.038,12.08,.219,(66,56,48),finish=bronze)
        p.tube((x,12.194,v+.018),(x,12.194,v+.026),.033,(164,156,139),12,finish=bronze)


def leaf(p,c,v,width,head,side):
    # Thin bronze stops, tall panes, broad kick plates and paired pulls.
    outer = c+side*width
    top = head-.161
    p.box((outer-.042*side,v-.073),.087,.136,sill+.016,top-sill-.017,joinery,finish='wood')
    p.box((c+side*.057,v-.074),.11,.112,sill+.022,top-sill-.026,joinery,finish='wood')
    p.box((c+side*(width-.143),v-.081),.116,.127,sill+.021,top-sill-.025,joinery,finish='wood')
    x = c+side*(width-.086)*.5
    span = width-.31
    p.box((x,v-.078),span,.109,sill+.021,.318,(53,39,31),finish='wood')
    p.box((x,v-.078),span,.104,top-.08,.077,(52,39,31),finish='wood')
    for h in (sill+.338,top-.104):
        p.box((x,v-.074),span+.006,.089,h,.026,(112,83,56),finish=bronze)
    for s in (-1,1):
        p.box((x+s*(span-.026)*.5,v-.074),.026,.089,sill+.367,
              top-sill-.473,(89,69,50),finish=bronze)
    p.face(strip((x-span*.5,v-.087),(x+span*.5,v-.087),sill+.35,top-sill-.446),
           (82,255,0),glass)
    # The push bar belongs to the inside face, behind the glazing.
    p.box((x,v-.171),span+.126,.04,12.083,.057,(98,83,66),finish=bronze)
    pull = c+side*.069
    p.box((pull,v-.009),.048,.021,12.036,.308,(88,69,51),finish=bronze)
    for y in (12.066,12.316):
        p.tube((pull,y,v-.003),(pull,y,v+.071),.014,(105,88,67),8,finish=bronze)
    p.pole((pull,v+.069),12.049,.284,.016,(133,111,84),10,finish=bronze)
    for y in (11.432,12.412,13.558):
        p.pole((outer-.081*side,v-.009),y,.104,.013,(118,95,65),8,finish=bronze)


def entrance(p):
    fittings(p)
    for i,portal in enumerate(portals):
        opening(p,*portal,i==1)
