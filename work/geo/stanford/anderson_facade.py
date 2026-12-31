"""Exterior glazing and portals under the cantilever at 314 Lomita.

The open campus map supplies the folded concrete, zinc box returns and
the outside of the lantern. Inside each zinc box only some bays are
transparent. The opaque panels at both ends hide the hanging walls.
"""
import numpy as np
import shapely as sh

from anderson_plan import (base, parapet, door, front, room, point_on, wall, rail,
    bay, south, perimeter, lobby, soffit, gallery, iron, satin, white, ivory,
    drip, glass, pane, zinc, plaster)
from pieces import along, strip, unit


arcade = unit(base[5]-base[4])
side_door = point_on(base[[4,5]],1,-58.49)
entries = ((door,front,1.093),(side_door,arcade,.934))
lining = np.asarray(sh.Polygon(parapet).buffer(-.706,join_style='mitre').exterior.coords)[:-1]


def operated():
    """Opposing leaves open onto the forecourt and the south arcade."""
    p = room()
    head = lobby+2.396
    for centre,u,w in entries:
        v = along(u,0,1)
        p.box(centre,2*w+.096,.151,head,.083,drip,u,zinc)
        p.box(centre,2*w,.192,lobby-.018,.024,satin,u,zinc)
        p.box(centre+.108*v,.244,.066,head+.008,.082,(25,27,26),u,zinc)
        p.face(strip(centre-w*u,centre+w*u,head+.048,soffit-head-.048),pane,glass)
        for sign in (-1.,1.):
            pivot = centre+sign*w*u
            leaf = room()
            mid = centre+.5*sign*w*u
            pull = centre+sign*.128*u
            leaf.face(strip(centre,pivot,lobby+.046,head-lobby-.096),pane,glass)
            for a in (centre+sign*.023*u,pivot-sign*.023*u):
                leaf.box(a,.046,.069,lobby+.012,head-lobby-.028,drip,u,zinc)
            for low,h in [(lobby+.016,.124),(head-.104,.106)]:
                leaf.box(mid,w-.057,.068,low,h,drip,u,zinc)
            # Cylindrical outside pull, panic bar and top and bottom pins.
            leaf.pole(pull+.129*v,lobby+.763,.954,.018,satin,10)
            a,b = pull+.03*sign*u,pivot-.103*sign*u
            rail(leaf,a-.127*v,b-.127*v,lobby+.979,.024,satin)
            for y in (.803,1.673):
                rail(leaf,pull+.13*v,pull,lobby+y,.014,satin)
            for t in (a,b):
                rail(leaf,t-.127*v,t,lobby+.979,.022,satin)
            for y in (.034,2.234):
                leaf.pole(pivot,lobby+y,.105,.021,satin)
            leaf.box(mid+.036*v,.063,.012,lobby+1.422,.042,(233,230,212),u,zinc)
            yield from leaf.hinged(pivot,sign)
    yield from p.finish()


def lites(p,a,b,n=None):
    """Single panes into the lobby and the study rooms."""
    u = unit(b-a)
    n = n or round(np.linalg.norm(a-b)/1.48)
    for point in np.linspace(a,b,n+1):
        p.box(point,.052,.164,lobby-.045,soffit-lobby+.049,drip,u,zinc)
        p.box(point+along(u,0,.087),.031,.018,lobby+.031,soffit-lobby-.089,
              (55,57,58),u,zinc)
    p.face(strip(a,b,lobby+.015,soffit-lobby-.015),pane,glass)
    for y0,y1 in ((lobby-.059,lobby+.064),(soffit-.065,soffit)):
        wall(p,a,b,y0,y1,.161,drip,zinc)


def ashlar(p,a,b,colour=(216,191,155)):
    length = np.linalg.norm(b-a)
    u = unit(b-a)
    v = along(u,0,1)
    wall(p,a-.091*v,b-.091*v,2.14,soffit,.181,colour,'cast stone')
    wall(p,a,b,2.816,lobby+.037,.024,(50,48,45),zinc)
    wall(p,a,b,soffit-.034,soffit,.014,(141,122,98),'cast stone')
    for mark in np.linspace(a,b,1+round(length/1.525))[1:]:
        p.box(mark,.015,.006,lobby,soffit-lobby,(110,91,71),u,'cast stone')


def exterior(p):
    a,b,c,d,e,f = base
    w = entries[0][2]
    lites(p,a,door-w*front,3)
    lites(p,door+w*front,a+20.73*front,10)
    ashlar(p,a+20.73*front,b)
    # Round concrete supports just inside the dark east mullions.
    for dist in (2.74,9.03,14.93,20.28):
        at = a+along(front,dist,-.608)
        p.pole(at,lobby,.082,.267,iron,24,finish=zinc)
        p.pole(at,lobby+.072,soffit-lobby-.072,.255,white,28,finish=plaster)
    for x,z in ((68.26,-33.),(68.88,-42.35),(69.04,-53.58),(90.93,-40.78)):
        p.pole((x,z),lobby,.085,.191,iron,18,finish=zinc)
        p.pole((x,z),lobby+.081,soffit-lobby-.081,.184,ivory,20,finish=plaster)
    cut = point_on(base[[1,2]],1,-30.824)
    g = point_on(base[[1,2]],1,-42.772)
    ashlar(p,b,cut)
    lites(p,cut,g,8)
    ashlar(p,g,c)
    ashlar(p,c,d)
    ashlar(p,d,e)
    w = entries[1][2]
    ashlar(p,e,side_door-w*arcade)
    lites(p,side_door+.934*arcade,side_door+1.48*arcade,1)
    ashlar(p,side_door+1.48*arcade,f)
    first = point_on(base[[5,0]],1,-39.45)
    last = point_on(base[[5,0]],1,-30.875)
    lites(p,f,first,10)
    ashlar(p,first,last)
    lites(p,last,a,5)
    # Service entry and ribbed loading door facing the rear lane.
    u = unit(e-d)
    v = along(u,0,1)
    for at,w,h in [(d+u*6.79,5.94,3.067),(d+u*12.372,1.072,2.369),
                   (d+u*22.08,1.81,2.292)]:
        at = at+v*.026
        p.box(at,w+.183,.073,2.48,h+.09,(91,76,58),u,zinc)
        p.box(at+.042*v,w,.036,2.493,h,(172,151,117),u,zinc)
        if w>3:
            for y in np.arange(2.53,2.38+h,.090):
                p.box(at+.065*v,w,.012,y,.014,(135,115,81),u,zinc)
        else:
            rail(p,at+.098*v+.34*u,at+.098*v+.191*u,3.646,.019,iron)
            p.box(at+.07*v,.042,.047,3.52,.239,iron,u,zinc)


def picture_windows(p):
    # The lining sits between the gallery and the very irregular back of
    # the folded facade. Overlap the inner corners so no light leaks past.
    start = gallery-.007
    for i,(a,b) in enumerate(perimeter(lining)):
        u = unit(b-a)
        v = along(u,0.,1.)
        a = a-.106*u
        b = b+.106*u
        if i not in (0,4):
            wall(p,a,b,start,12.63,.176)
            wall(p,a,b,start,start+.052,.19,(174,162,145),zinc)
            continue
        frame = bay if i==0 else south
        fst,lst = frame
        # On the east side the guest looks through six narrow lights.
        # The southern window opens a long view back toward Cantor.
        l,r = (4.021,14.608) if i==0 else (1.231,12.786)
        lo,hi = fst+u*l,fst+u*r
        depth = np.dot(v,fst-a)
        wall(p,a,lo-v*depth,start,12.63,.176)
        wall(p,hi-v*depth,b,start,12.63,.176)
        wall(p,lo-v*depth,hi-v*depth,11.394,12.63,.176)
        wall(p,lo-v*depth,hi-v*depth,start,start+.174,.176)
        wall(p,lo-v*(depth+.055),hi-v*(depth+.055),start+.155,start+.207,.325,ivory)
        for start_pt,end_pt in ((fst,lo),(hi,lst)):
            wall(p,start_pt-.024*v,end_pt-.024*v,6.908,11.493,.043,(37,44,54),zinc)
        # Corrugated zinc uprights on the blank panels behind the glass.
        for end_pt in (lo,hi):
            wall(p,end_pt+.012*v,end_pt-v*(depth+.081),start,11.444,.069,iron,zinc)
        p.face(strip(lo,hi,6.933,4.548),(73,255,2),glass)
        for q in np.linspace(lo,hi,7 if i==0 else 9):
            p.box(q-.055*v,.074,.159,start+.044,4.12,(55,54,52),u,zinc)
        for y in (start+.176,11.362):
            wall(p,lo,hi,y,y+.061,.113,iron,zinc)
