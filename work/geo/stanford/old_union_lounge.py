"""The visible part of the Old Union lounge, behind the three pairs of doors.

The tile, plaster, leather groups and staircase are from the post-renovation
description. The positions of furniture, lights and stairs are estimates.
The model terminates at the passages leading to the rest of the building.
"""
import math

import numpy as np

from old_union_entry import portals
from old_union_site import bronze, point, trim
from pieces import along


# The top of the surveyed soil rises to 11.145 under the rear seating.
# Lay the bed continuously beneath the joints to mask grass there.
sill = 11.166
paint = (218,175,115)
lime = (235,214,179)
marble = 'veined stone'
walnut = (88,52,33)
elm = (155,97,53)
skirt = (112,77,49)
steel = (78,65,54)
lamp = 'gallery lamp_glass'


def floor(p):
    # Continuous joints with cut tiles at the intersecting corridors.
    rng = np.random.default_rng(580)
    width = .603
    p.box((0,-85.616),13.376,15.788,sill-.132,.125,(141,124,102),finish='concrete')
    for side in (-1,1):
        p.box((9.249*side,-83.643),5.136,3.822,sill-.126,.125,(192,161,126),finish=marble)
    for i in range(-11,11):
        for j in range(26):
            x = (i+.5)*width
            z = -77.811-(j+.5)*width
            border = j in (2,22) or i in (-10,9)
            c = (142,99,69) if border else (214,185,153)
            c = np.clip(np.array(c)+rng.integers(-6,7),0,255)
            r = (width-.004)*.5
            p.face(((x-r,sill,z+r),(x+r,sill,z+r),(x+r,sill,z-r),(x-r,sill,z-r)),c,marble)


def casing(p):
    # Inner returns around the three deep arches. These close the gaps
    # between the portals when looking diagonally through the glass.
    spans = [(-6.68,-6.284),(-3.620,-1.384),(1.361,3.6),(6.254,6.68)]
    for a,b in spans:
        p.box(((a+b)*.5,-77.945),b-a,.272,sill,4.544,paint,finish=trim)
        p.box(((a+b)*.5,-78.089),b-a,.026,sill,.146,skirt,finish='wood')
    for x,v,r,y in portals:
        top = y+r
        p.box((x,v-.119),r*2+.017,.223,top,15.72-top,paint,finish=trim)
    for side in (-1,1):
        for a,b in ((-81.75,-77.974),(-93.7,-85.54)):
            x = 6.623*side
            p.box((x,(a+b)*.5),.17,b-a,sill,4.581,paint,finish=trim)
            p.box((x-.096*side,(a+b)*.5),.04,b-a,sill,.168,skirt,finish='wood')
        # Recess the side corridors. The left passage leads to
        # the elevator and The Axe and Palm.
        for z in (-81.743,-85.561):
            p.box((9.154*side,z),5.243,.145,sill,4.571,paint,finish=trim)
        p.box((11.826*side,-83.643),.196,3.868,sill,4.571,(172,137,90),finish=trim)
        p.box((6.626*side,-83.647),.182,3.77,sill+3.153,1.42,paint,finish=trim)
        p.box((9.171*side,-83.65),5.281,3.86,sill+3.107,.11,lime,finish=trim)
        p.box((6.554*side,-83.65),.134,3.89,sill+3.051,.08,skirt,finish='wood')
        for z in (-81.839,-85.475):
            p.box((6.567*side,z),.147,.104,sill,3.052,skirt,finish='wood')
        # Square piers with stepped stone feet at the edges of the lounge.
        for z in (-80.241,-86.43,-91.05):
            for h,w,t,c in ((-.01,.526,.213,skirt),(.202,.467,.083,lime),(.281,.412,3.658,paint),
                           (3.932,.479,.09,lime),(4.018,.618,.164,lime),(4.18,.71,.068,elm)):
                p.box((side*3.167,z),w,w,sill+h,t,c,finish=trim)
    p.box((0,-93.53),13.298,.168,sill,7.521,paint,finish=trim)
    # Leave the headroom over the stair well at the rear. The lower
    # soffit begins above the first six steps.
    p.box((0,-81.69),13.257,8.421,15.704,.127,lime,finish=trim)
    for lo,hi in ((-6.62,-2.67),(2.67,6.62)):
        p.box(((lo+hi)*.5,-89.696),hi-lo,7.647,15.704,.127,lime,finish=trim)
    for side in (-1,1):
        p.box((2.753*side,-89.676),.166,7.69,15.77,2.931,lime,finish=trim)
    p.box((0,-89.651),5.41,7.757,18.677,.128,lime,finish=trim)
    p.box((0,-85.933),5.443,.147,16.551,2.207,paint,finish=trim)
    for z in (-79.433,-81.684,-83.927,-86.182,-88.43,-90.682,-92.924):
        # Rows of recessed luminous slots visible through the fanlights.
        split = z< -86.10
        spans = ((-6.55,-2.69),(2.69,6.55)) if split else ((-6.55,6.55),)
        for a,b in spans:
            p.box(((a+b)*.5,z),b-a,.193,15.377,.37,(194,157,105),finish=trim)
        for x in ((-5.083,5.083) if split else (-5.083,-.67,.67,5.083)):
            p.box((x,z),.86,.152,15.357,.048,(82,61,42),finish=bronze)
            p.box((x,z),.815,.099,15.348,.012,(247,214,155),finish=lamp)


def cushion(p,c,u,w,d,h,rise,cloth,base=sill):
    # The piping follows the curved section of each upholstered edge.
    q = np.array([c+along(u,w*.5*x,d*.5*z) for x,z in
                  ((.90,1),(-.90,1),(-1,.81),(-1,-.81),(-.90,-1),(.90,-1),(1,-.81),(1,.81))])
    knots = ((.848,0.),(.982,.183),(1.,.767),(.959,.916),(.825,1.))
    last = None
    for scale,t in knots:
        ring = np.array([point(c+scale*(a-c),base+h+rise*t) for a in q])
        if last is not None:
            for j in range(8):
                p.face((last[j-1],ring[j-1],ring[j],last[j]),cloth,trim)
        last = ring
    for j in (1,3,5):
        p.face(ring[[0,j+2,j+1,j]],cloth,trim)


def seat(p,c,angle,count,colour,base=sill):
    u = np.array([math.cos(angle),math.sin(angle)])
    c = np.array(c)
    def at(x,z):
        return c+along(u,x,z)
    span = count*.604
    seam = np.array(colour)-[15,12,8]
    for side in (-1,1):
        for z in (-.321,.314):
            p.box(at(side*(span*.5+.044),z),.071,.071,base-.01,.159,walnut,u,'wood')
        cushion(p,at(side*(span*.5+.093),.003),u,.202,.86,.135,.476,seam,base)
        cushion(p,at(side*(span*.5+.093),.014),u,.214,.866,.607,.083,colour,base)
    p.box(c,span+.197,.751,base+.114,.074,walnut,u,'wood')
    p.box(c,span+.023,.812,base+.178,.105,seam,u,trim)
    for i in range(count):
        x = .604*(i-(count-1)*.5)
        cushion(p,at(x,.085),u,.602,.667,.275,.152,colour,base)
        cushion(p,at(x,-.303),u,.609,.245,.267,.572,colour,base)


def conversation(p):
    # Two distinct leather seating groups leave the centre entrance and
    # the cross passage clear. Tables have an inset lip and low stretcher.
    red,umber,russet = (126,58,40),(89,55,42),(156,86,51)
    seat(p,(-4.886,-81.094),.027,3,red)
    seat(p,(-6.03,-79.704),-1.509,1,umber)
    seat(p,(5.026,-80.873),-.094,2,russet)
    seat(p,(3.929,-79.643),-1.767,1,umber)
    seat(p,(6.002,-79.747),1.442,1,red)
    seat(p,(-4.398,-87.756),1.502,3,umber)
    seat(p,(5.112,-87.625),.016,3,red)
    for x,z in ((-4.832,-79.763),(4.961,-79.748),(-5.572,-87.788),(4.936,-86.10)):
        for dx in (-.443,.443):
            for dz in (-.211,.211):
                p.box((x+dx,z+dz),.053,.053,sill,.357,walnut,finish='wood')
        for w,d,h,t,c in ((.918,.428,.112,.026,walnut),(.989,.516,.312,.068,walnut),
                          (1.152,.634,.379,.038,elm),(1.086,.569,.415,.006,(127,73,40))):
            p.box((x,z),w,d,sill+h,t,c,finish='wood')


def stair(p):
    # The grand stair is seen in the distance through the centre doors.
    x,z = -1.299,-85.041
    w,rise,run = 2.412,(16.54-sill)/32,.297
    landing = sill+17*rise
    turn = z-16.5*run
    p.box((x+1.299,turn-.963),w+2.598,1.926,landing-.203,.203,(174,137,99),finish=marble)
    for cx,cz,start,sign,count in ((x,z,sill,-1,17),(x+2.598,turn+.5*run,landing,1,15)):
        for j in range(count):
            h,t = start+j*rise,cz+sign*j*run
            p.box((cx,t),w,run-.001,h-.057,rise+.055,(189,157,123),finish=marble)
            p.box((cx,t-sign*.009),w+.014,run+.013,h+rise-.044,.044,(152,102,65),finish='wood')
        lo,hi = cx-w*.5,cx+w*.5
        z0,z1 = cz-sign*run*.5,cz+sign*run*(count-.5)
        y0,y1 = start-.249,start+count*rise-.236
        p.face(((lo,y0,z0),(hi,y0,z0),(hi,y1,z1),(lo,y1,z1)),lime,trim)
        for edge in (lo,hi):
            p.face(((edge,y0,z0),(edge,y1,z1),(edge,y1+.234,z1),(edge,y0+.234,z0)),paint,trim)
        for side in (-1,1):
            a = cx+side*(w*.5-.037)
            for j in range(count):
                y,t = start+(j+1)*rise,cz+sign*j*run
                p.pole((a,t),y-.04,1.022,.024,steel,7,finish=bronze)
            p.tube((a,start+.99,cz-sign*run),(a,start+1.05+rise*count,cz+sign*(count-.64)*run),
                   .044,walnut,10,finish='wood')
    p.box((x+2.598,turn+15*run+.827),w+.064,1.654,16.392,.148,lime,finish=marble)
    for side in (-1,1):
        for j in range(3):
            p.box((side*2.644,-90.082),.073,6.441,16.164+.313*j,.082,elm,finish='wood')
        # Softly lit plaster and rail beyond the landing.
        p.box((side*1.273,-93.391),1.74,.129,15.956,.048,walnut,finish='wood')
        p.box((side*1.273,-93.404),1.581,.144,15.873,.071,(232,185,119),finish=lamp)


def lounge(p):
    casing(p)
    conversation(p)
    stair(p)
