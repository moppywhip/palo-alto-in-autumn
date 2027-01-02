"""Door surrounds, planting and the three red umbrellas at Varian."""
from math import cos, sin, sqrt

import numpy as np
from PIL import Image

import coda
from pieces import along, typeset
import varian as v
from varian_walks import approach, bank, rail

stone = (211,199,173)
limestone = (226,214,191)
dark = (72,62,55)
glass = (73,96,100)
metal = (156,151,139)
umber = (113,68,47)
teak = (165,114,72)
oak = (185,134,86)


def entry(p,pt,u,y,text,wide):
    """Recessed bronze pairs with kick plates, pull bars and jamb lights."""
    def box(a,b,w,d,h,k,color=dark,finish='bronze'):
        p.box(pt+along(u,a,b),w,d,y+h,k,color,u,finish)

    box(0.,0.,2.18,.064,0.,2.724,glass,'glass')
    for dx in (-1.076,0.,1.076):
        box(dx,.067,.092,.083,0.,2.792)
    for height,depth in ((0.,.17),(2.124,.126),(2.701,.094)):
        box(0.,.067,2.201,.094,height,depth)
    for i in (-1,1):
        box(i*1.174,.021,.106,.288,0.,2.788,stone,'limestone')
        box(i*.158,.228,.031,.034,.832,.514,metal,v.fine)
        for h in (.841,1.322):
            box(i*.158,.146,.027,.164,h,.03,metal,v.fine)
        box(i*1.489,.103,.13,.186,1.93,.381,metal,v.fine)
        box(i*1.489,.175,.106,.059,1.979,.287,(232,213,181),v.fine)
    box(1.399,.099,.141,.138,.959,.185,dark,v.fine)
    box(1.399,.178,.106,.032,1.,.095,metal,v.fine)
    box(0.,.071,wide+.28,.36,2.79,.454,limestone,'limestone')
    art = Image.new('RGB',(round(179*wide),85),limestone)
    typeset(art,text,(17,24,art.width-34,37),dark,spacing=6)
    p.palette(text,art,'gallery print')
    p.run(pt+along(u,0.,.26),u,wide,y+2.79,.454,text)


def entrances(p):
    entry(p,(v.entrance,151.213),(-1.,0.),6.91,'THE RUSSELL H. VARIAN LABORATORY OF PHYSICS',7.02)
    entry(p,(-26.373,175.622),(1.,0.),v.base,'VARIAN PHYSICS',3.023)
    entry(p,(-32.162,182.166),(0.,-1.),v.patio(-32.162),'PHYSICS',2.421)
    entry(p,(-26.581,215.227),(1.,0.),8.258,'PHYSICS AND ASTROPHYSICS',4.912)
    entry(p,(4.211,202.927),(0.,-1.),v.east_door,'452',1.03)
    for x in (-17.431,-8.52,.404):
        p.box((x,175.751),6.36,.283,8.035,.734,stone,finish='limestone')
    for x in (-53.33,-44.412,-35.5,-17.665,-8.746,.175):
        p.box((x,215.446),8.714,.307,7.876,1.096,stone,finish='limestone')
    # The low connector carries a second open-air walk between buildings.
    for x in (-50.983,-32.416):
        rail(p,[(x,12.42,z) for z in np.linspace(176.25,190.02,11)])
    for x,z,w,d in ((-28.62,186.08,2.51,1.38),(-23.09,184.24,1.43,1.43),
                    (-16.46,183.41,1.24,1.24),(-8.29,186.07,3.36,1.41),
                    (-2.85,183.94,1.31,1.31)):
        p.box((x,z),w,d,v.base-.026,.044,(120,103,74),finish='earth')
        for a in (-1,1):
            p.box((x+a*w/2,z),.044,d,v.base,.034,metal,finish=v.fine)
            p.box((x,z+a*d/2),w,.044,v.base,.034,metal,finish=v.fine)
    for a,b in ((-57.94,-30.16),(-22.98,-11.86),(-11.7,-.04)):
        corners = []
        for x,z in ((a,215.72),(a,217.39),(b,217.39),(b,215.72)):
            h = np.interp(z,[216.02,v.south],[v.arcade(x),v.palms(x)])
            corners.append((x,h+.019,z))
        p.face(corners,(116,99,71),'earth')


def chair(p,q,front):
    """Slatted hardwood armchair with a raked vertical back."""
    y = v.base+v.layout['height']
    u = (front[1],-front[0])
    for i in range(7):
        p.box(q+along(u,0.,(i-3)*.063),.445,.058,y-.029,.029,
              oak if i%3==1 else teak,u,'wood')
    for dx in (-.232,.232):
        for end in (-1,1):
            p.box(q+along(u,dx,end*.173),.041,.043,v.base,.639,teak,u,'wood')
        p.box(q+along(u,dx),.063,.503,v.base+.635,.031,oak,u,'wood')
        p.box(q+along(u,dx),.047,.404,v.base+.334,.082,umber,u,'wood')
    for i in range(7):
        x = (i-3)*.069
        a,b = q+along(u,x,-.205),q+along(u,x,-.296)
        p.tube((a[0],y,a[1]),(b[0],y+.426,b[1]),.031,teak,5,caps=False,finish='wood')
    p.box(q+along(u,0.,-.296),.508,.053,y+.37,.072,oak,u,'wood')


def parasol(p,q):
    """Red market shade with rectangular ribs and a vented crown."""
    h = v.base+3.27
    p.pole(q,v.base+v.layout['tabletop'],2.61,.042,metal,10,finish='bronze')
    corners = [(-3.02,-2.05),(0.,-2.05),(3.02,-2.05),(3.02,0.),(3.02,2.05),
               (0.,2.05),(-3.02,2.05),(-3.02,0.)]

    def at(i,r,y):
        a,b = corners[i%8]
        return q[0]+r*a,h+y,q[1]+r*b

    for i in range(8):
        a,b = at(i,1.,-.811),at(i+1,1.,-.811)
        canvas = (167,50,52) if i%2 else (157,46,47)
        p.face([at(i,.145,-.141),a,b,at(i+1,.145,-.141)],canvas,'canvas')
        p.face([at(i,.012,.032),at(i,.193,-.107),at(i+1,.193,-.107),
                at(i+1,.012,.032)],(181,63,61),'canvas')
        p.face([a,b,at(i+1,1.,-.887),at(i,1.,-.887)],(140,42,44),'canvas')
        p.tube((q[0],h-.053,q[1]),a,.019,metal,5,caps=False,finish=v.fine)
        p.tube((q[0],h-.806,q[1]),at(i,.48,-.43),.014,metal,5,caps=False,finish=v.fine)


def laptop(p,q,direction,height):
    u = np.array([-direction[1],direction[0]])
    p.box(q,.335,.223,height,.014,metal,u,v.fine)
    p.box(q,.305,.111,height+.014,.002,dark,u,v.fine)
    hinge = q-.109*direction
    for offset,color in ((.003,dark),(-.003,metal)):
        screen = []
        for side,top in ((-1,0),(1,0),(1,1),(-1,1)):
            x,z = hinge+u*(side*.166)+direction*(offset-.057*top)
            screen.append((x,height+.016+top*.218,z))
        p.face(screen,color,v.fine)


def tables(p):
    for i,(x,z,chairs) in enumerate(v.layout['tables']):
        q = np.array([x,z])
        h = v.base+v.layout['tabletop']
        for a in range(-7,8):
            w = sqrt(.535**2-(a*.069)**2)
            p.box((x,z+a*.069),w*2,.064,h-.044,.044,teak if a%3 else oak,finish='wood')
        p.pole(q,h-.082,.037,.406,umber,16,finish='wood')
        p.pole(q,v.base,.056,.275,dark,12,finish='bronze')
        p.pole(q,v.base+.055,v.layout['tabletop']-.13,.061,umber,8,finish='wood')
        for angle,_,_ in chairs:
            u = np.array([cos(angle),sin(angle)])
            chair(p,q+v.layout['offset']*u,-u)
        parasol(p,q)
        if i in v.layout['laptops']:
            angle = chairs[0][0]
            u = np.array([cos(angle),sin(angle)])
            laptop(p,q+u*.267,u,h+.001)
        else:
            p.pole(q+(.123,-.267),h,.121,.042,limestone,10,finish=v.fine)
            p.pole(q+(.123,-.267),h+.121,.013,.046,dark,10,finish=v.fine)


def planting(plant,keys):
    """Keep the mature canopies, planting the beds at their new grades."""
    a,b,c,d = v.cut.bounds
    near = np.flatnonzero((plant[:,0]>=a)&(plant[:,0]<=c)&
                          (plant[:,2]>=b)&(plant[:,2]<=d))
    if not len(near):
        return plant
    x,_,z = coda.local(plant[near,:3]).T
    keep = np.ones(len(plant),bool)
    # The palms have a broad paved crossing in front of the paired doors.
    apron = (x>=v.west)&(x<v.corner)&(z>v.apron)&(z<v.south)
    clear = (z<215.72)|(z>217.39)|((x> -30.16)&(x< -22.98))|(x>0.)
    keep[near[apron&clear&(plant[near,7]==keys['perennial_1'])]] = False
    t = np.clip((z-216.02)/(v.south-216.02),0.,1.)
    h = v.arcade(x)*(1.-t)+v.palms(x)*t
    plant[near[apron],1] = h[apron]-.024
    # The survey had hedge roots on the outer treads of the Lomita stair.
    # Set them in the soil outside the handrails before sampling the grade.
    # The north bed is level, the south bed slopes with the treads.
    hedge = np.isin(plant[near,7],[keys['hedge_'+str(i)] for i in range(3)])
    radius = np.hypot(plant[near,4],plant[near,5])*.47
    beside = hedge&(x>=v.lip)&(x<v.toe)
    for edge,side in ((v.start,-1.),(v.finish,1.)):
        distance = (z-edge)*side
        trim = beside&(distance>-.25)&(distance<radius)
        dz = side*(radius[trim]-distance[trim])
        plant[near[trim],:3] += dz[:,None]*v.axis[2]
        z[trim] += dz
        if side<0:
            # The first displaced shrub would coincide with the one at
            # the corner. Continue that row by half a crown instead.
            row = trim&(distance<0.)
            dx = radius[row]
            plant[near[row],:3] += dx[:,None]*v.axis[0]
            x[row] += dx
    # Beds on the lower side of the long ramp, beside the northern stairs.
    verge = (x>v.wall-.21)&(x<v.toe)&(z>v.first)&(z<v.start)
    move = verge&(x<v.wall+.365)
    plant[near[move],:3] += (v.wall+.365-x[move])[:,None]*v.axis[0]
    plant[near[verge],1] = approach(z[verge])-.031
    keep[near[(x>v.stair)&(x<v.wall-.21)&(z>v.first)&(z<v.start)]] = False
    # Preserve the hedge on both sides of the walk beneath the oaks,
    # keeping the crossing from the side stair open in the middle.
    offset = np.interp(z,[211.,215.],[0.,-1.11])
    path = hedge&(z>=v.back)&(z<221.4)&(x>9.84+offset)&(x<v.lip+.41+offset)
    u = np.where(x<11.82+offset,9.56+.17*np.cos(z),13.975+.138*np.sin(z))+offset
    plant[near[path],:3] += (u[path]-x[path])[:,None]*v.axis[0]
    x[path] = u[path]
    keep[near[hedge&(z>v.gate-.162)&(z<v.return_wall+.171)&(x>v.corner)&(x<v.toe)]] = False
    bed = (x>=v.corner)&(x<v.toe)&(z>=v.finish)&(z<v.south)
    h = bank(x,z)
    plant[near[bed],1] = h[bed]-.026
    court = (x>v.court)&(x<v.corner)&(z>v.link)&(z<v.back)
    plant[near[court],1] = v.patio(x[court])-.029
    north = (x>=v.west)&(x<v.corner)&(z>=v.north)&(z<151.92)
    h = v.via(x)+(v.sill(x)-v.via(x))*(z-v.north)/(151.92-v.north)
    plant[near[north],1] = h[north]-.032
    keep[near[north&(abs(x-v.entrance)<2.881)]] = False
    return plant[keep]
