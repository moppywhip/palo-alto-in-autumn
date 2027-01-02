"""Palm beds, terrace planting, bicycles and shared outdoor seats."""
from math import cos, sin, pi

import numpy as np

import coda
from green_library_garden import bicycle
from green_library_site import Library
from shriram import (
    axis, base, bed_shift, city, deck, east, fine, grade, layout,
    left, north, origin, ranks, rows, south, west)

edge = (193,181,159)
cap = (218,207,187)
soil = (121,95,70)
wood = (153,101,64)
timber = (128,84,51)
height = layout['height']
# Crowns above the 2020 LiDAR ground plane, in the order of the stone beds.
heights = ((16.7,16.7,15.7,15.,14.7,15.6,15.1,15.8,15.9,14.8,14.5,15.5),
           (15.7,16.2,15.9,14.7,15.,15.,15.,15.2,15.3,15.5,16.3,15.8))
trees = ((-262.69,194.15,8.64),(-262.46,200.46,8.12),(-262.69,206.91,7.58),
         (-257.69,194.61,8.08),(-257.28,200.68,9.34),(-257.52,206.75,9.62))
small = ((-234.35,215.74),(-234.35,220.05))


def palm_box(p,x,z):
    """Square precast seat curb, inset seam, four cap pieces and soil."""
    y = grade(x,z)
    p.box((x,z),2.61,2.61,y-.148,.482,edge,finish='concrete')
    p.box((x,z),2.60,2.60,y+.334,.017,(107,96,81),finish='concrete')
    p.box((x,z),1.971,1.971,y+.351,.029,soil,finish='earth')
    for side in (-1,1):
        p.box((x+side*1.149,z),.324,2.623,y+.351,.067,cap,finish='concrete')
        p.box((x,z+side*1.149),1.968,.324,y+.351,.067,cap,finish='concrete')


def seat(p,x,z,y,back):
    """Timber benches above, slatted sitting edge below. Sit facing +x."""
    w = 1.88 if back else 2.42
    for i in range(7):
        color = wood if i%3 else (164,111,71)
        p.box((x+.076*(i-3),z),.067,w,y+height-.037,.037,color,finish='wood')
    if back:
        for sign in (-1,1):
            q = z+sign*(w*.5-.05)
            for a in (x-.208,x+.197):
                p.box((a,q),.068,.061,y-.011,.66,timber,finish='wood')
            p.box((x-.011,q),.678,.082,y+.633,.058,wood,finish='wood')
        for q in np.linspace(z-.845,z+.845,18):
            p.box((x-.259,q),.053,.062,y+height,.413,timber,finish='wood')
        p.box((x-.259,z),.081,w+.05,y+.854,.098,wood,finish='wood')
        for a in (x-.239,x+.228):
            p.box((a,z),.059,w,y+.325,.103,timber,finish='wood')
    else:
        p.box((x-.041,z),.508,w-.023,y+.019,.409,(85,64,49),finish='wood')
        for j in range(6):
            p.box((x+.234,z),.039,w,y+.027+j*.067,.057,timber,finish='wood')


def furnish(p):
    for z in rows:
        for x in ranks:
            palm_box(p,x,z)
    for name in ('terrace','promenade'):
        group = layout[name]
        for z,_,_ in group['rows']:
            seat(p,group['x'],z,group['base'],name=='promenade')
    # Raised planting behind the sitting edge and two narrow strips
    # outside the top rails. Leave the full landing clear.
    p.box((-266.412,200.49),1.626,18.92,base,.39,timber,finish='wood')
    p.box((-266.412,200.49),1.605,18.85,base+.39,.017,soil,finish='earth')
    p.box((east+.73,(north+south)*.5),1.254,south-north,deck,.012,soil,finish='earth')
    p.box(((west+left)*.5,south+.74),left-west,1.26,deck,.012,soil,finish='earth')
    for x,z,_ in trees:
        p.box((x,z),1.915,1.915,base,.016,soil,finish='earth')
    for x,z in small:
        p.box((x,z),1.59,1.59,10.198,.018,soil,finish='earth')


def bikes():
    p = Library()
    p.origin,p.axis = origin,axis
    for i,(x,z,angle,paint) in enumerate((
        (-309.22,222.734,.073,(39,57,63)),(-287.33,222.715,pi-.087,(124,47,37)),
        (-277.28,228.716,.115,(78,113,97)),(-263.97,228.71,pi+.086,(148,61,47)))):
        bicycle(p,np.array([x,z]),(cos(angle),sin(angle)),grade(x,z),paint,i%2==0)
    yield from p.finish()


def planting(plant,keys,models,bounds):
    """Replace the inventory date palms with the documented fan palms.

    Three existing crowns straddle the court at two different grades.
    Fit the six surveyed crowns and low planting to the exposed soil.
    """
    a,b,c,d = bounds
    focus = city([-276.,209.])
    if a>focus[0]+53 or c<focus[0]-53 or b>focus[1]+61 or d<focus[1]-61:
        return plant
    ids = np.flatnonzero((abs(plant[:,0]-focus[0])<53)&(abs(plant[:,2]-focus[1])<61))
    x,_,z = coda.local(plant[ids,:3]).T
    terrace = (x>west)&(x<east)&(z>north)&(z<south)
    palms = (x> -319.)&(x< -249.)&(z>219.9)&(z<231.1)
    keep = np.ones(len(plant),bool)
    keep[ids[terrace|palms]] = False
    # Preserve the flower strip and move it with its concrete tray.
    bed = (x> -237.26)&(x< -235.68)&(z>208.09)&(z<221.93)
    plant[ids[bed],:3] -= axis[0]*bed_shift+axis[1]*.054
    rng = np.random.default_rng(4060)
    extra = []

    def add(name,x,y,z,h,r):
        X,Z = city([x,z])
        if not (a<=X<c and b<=Z<d):
            return
        key = keys[name]
        _,high,wide,_ = models[key]
        yaw = rng.uniform(-pi,pi)
        extra.append([X,y,Z,h/high,cos(yaw)*r/wide,sin(yaw)*r/wide,
                      rng.uniform(.86,1.036),key])

    for i,z in enumerate(rows):
        for j,x in enumerate(ranks):
            add('mexican_fan_palm_'+str((j+2*i)%3),x,grade(x,z)+.321,z,
                heights[i][j],rng.uniform(1.83,2.225))
    for i,(x,z,h) in enumerate(trees):
        add('columnar_deciduous_'+str(i%2),x,base-.048,z,h,rng.uniform(1.74,2.09))
        for j in range(8):
            t = pi*j/4.
            add('bunchgrass_'+str(j%3),x+.718*cos(t),base-.03,z+.718*sin(t),
                rng.uniform(.257,.47),rng.uniform(.23,.346))
    for i,(x,z) in enumerate(small):
        add('young_tree_'+str(i),x,10.177,z,4.58-i*.32,1.48)
    for i,z in enumerate(np.linspace(191.61,209.41,29)):
        add('india_hawthorn_'+str(i%3),-266.46,base+.313,z,
            rng.uniform(.82,1.23),rng.uniform(.69,.856))
    for i,z in enumerate(np.linspace(north+.46,south-.43,36)):
        add('shrub_evergreen_'+str(i%3),east+.735,deck-.058,z,
            rng.uniform(.43,.63),rng.uniform(.54,.726))
    for i,x in enumerate(np.linspace(west+.48,left-.47,23)):
        add('shrub_native_'+str(i%3),x,deck-.057,south+.747,
            rng.uniform(.41,.59),rng.uniform(.53,.72))
    if not extra:
        return plant[keep]
    return np.concatenate((plant[keep],np.array(extra,dtype=plant.dtype)))
