"""Shopfronts in the ground-storey footprint at Tresidder Memorial Union.

Distances run from left to right as seen from each patio. Depth is positive
into the building. The four planes meet at the survey corners. Preserve the
folded concrete deck, side walls, stair footprint and upper gallery.
"""
import json
from pathlib import Path

import numpy as np
import shapely as sh

from old_union_site import bronze, local, point, trim, terrain
from pieces import along, strip


class Front:
    def __init__(self,left,right):
        self.start = np.array(left)
        run = np.subtract(right,left)
        self.length = np.linalg.norm(run)
        self.u = run/self.length
        self.back = along(self.u,0.,-1.)

    def at(self,x,d):
        return self.start+self.u*x+self.back*d

    def project(self,xyz):
        q = xyz[...,::2]-self.start
        return np.stack((np.einsum('...j,j->...',q,self.u),xyz[...,1],
                         np.einsum('...j,j->...',q,self.back)),axis=-1)


# In order from the Lagunita Drive stairs, around the two re-entrant
# corners to the north end of the dining room.
market = Front((-97.347,-142.832),(-97.26,-117.089))
coffee_plan = json.loads(Path(__file__).with_name('coho_seats.json').read_text())
west = Front(*coffee_plan['front'])
east = Front((-142.84,-84.769),(-96.911,-100.413))
dining = Front((-96.911,-100.413),(-60.244,-100.459))
patios = market,west,east,dining


def retain_front(name,v,ix):
    if name not in ('cancer_glass','lasuen_gray_metal','evgr_mullion','church_overnight_shadowglass',
                    'tresidder_eave','evgr_precast','tresidder_stucco'):
        return ix
    q = local(v['p'])
    # Remove entire triangles. The cladding crosses several bays and
    # touches the adjoining gable along one shared vertical edge.
    mask = np.zeros(len(ix),bool)
    for side in patios:
        x,y,d = side.project(q).T
        inside = (x>-.32)&(x<side.length+.32)&(d>-.02)&(d<.27)&(y<17.23)
        mask |= inside[ix].all(1)
    return ix[~mask]

# Bends in the occupied ground floor. The long wing climbs appreciably
# toward Lagunita. Break the shop floors at changes in grade rather than
# leaving a continuous sill through the uphill windows. Each tuple gives
# the right jamb, floor elevation, and optional centre of a paired door.
bays = {
    west: ((8.21,12.824,3.761),(15.78,12.856,10.133),(24.698,12.999,21.154),
           (32.753,13.255,None),(36.728,13.464,35.206),(39.485,13.676,None),
           (43.57,13.902,42.194),(48.388,14.215,None),(west.length,14.567,None)),
    east: ((7.319,14.398,1.278),(15.566,14.037,None),(21.459,13.477,16.799),
           (28.937,13.239,None),(34.912,13.035,32.058),(39.195,12.882,37.23),
           (44.968,12.871,43.446),(east.length,12.841,None)),
    dining: ((6.295,12.821,3.004),(12.223,12.805,None),(18.386,12.808,16.013),
             (25.133,12.799,None),(31.105,12.806,None),(dining.length,12.844,33.568)),
    market: ((6.44,12.965,None),(12.848,12.858,9.184),(19.727,12.817,15.845),
             (market.length,12.805,None)),
}


def sections(front):
    left = 0.
    for right,sill,door in bays[front]:
        yield left,right,sill,door
        left = right


class Bay:
    """A right-handed storefront frame, with heights above the local floor."""
    def __init__(self,p,front,x,y):
        self.p,self.front,self.x,self.floor = p,front,x,y
        self.u = front.u
        self.head = 17.183-y

    def at(self,x,d):
        return self.front.at(self.x+x,d)

    def pt(self,x,d,h):
        return point(self.at(x,d),self.floor+h)

    def box(self,x,d,h,w,t,r,colour,finish=trim,angle=0.):
        self.p.box(self.at(x,d),w,t,self.floor+h,r,colour,
                   self.u if not angle else along(self.u,np.cos(angle),np.sin(angle)),finish)

    def post(self,x,d,h,height,radius,colour,sides=8,finish=bronze,top=None):
        self.p.pole(self.at(x,d),self.floor+h,height,radius,colour,sides,
                    end_radius=top,finish=finish)

    def tube(self,a,b,radius,colour,sides=6,finish=bronze):
        self.p.tube(self.pt(*a),self.pt(*b),radius,colour,sides,finish=finish)

    def pane(self,x0,x1,d,h,top):
        assert top>h and x1>x0
        self.p.face(strip(self.at(x0,d),self.at(x1,d),self.floor+h,top-h),
                    (79,255,0),'clear glazing')

    def face(self,x0,x1,d,h,top,c,finish=trim):
        self.p.face(strip(self.at(x0,d),self.at(x1,d),self.floor+h,top-h),c,finish)


# Bronze storefront extrusions, dark lacquer frames and buff kick plates.
frame = (53,45,37)
edge = (87,73,57)
alloy = (148,128,102)
aluminium = (194,178,148)
wall = (220,185,135)
shade = (147,117,88)
soffit = (221,209,184)
dark = (61,49,40)
lit = 'gallery lamp_glass'
floor_depth = 7.976


# The through room occupies both sides of the wing. Keep the landing
# outside the two doors, but give it a single floor across the building.
def coffee(side,a):
    return ((side is west and 24.698 <= a < 36.728) or
            (side is east and 15.566 <= a < 28.937))


def floors(p):
    """Mask the terrain below the shop floors. Meet the existing patio paving."""
    grade = terrain()
    for side in patios:
        end = side.length
        # A narrow strip of grass used to run along the bottoms of all
        # the west windows. Stop at the existing gallery and planter beds.
        outer = 2.071 if side is west else .462
        apron = sh.Polygon([side.at(x,d) for x,d in (
            (0.,-outer),(end,-outer),(end,.035),(0.,.035))])
        if side is west:
            # Continue the route past the end of the old west paving to
            # the shop entrance. The return beyond is still lawn.
            apron = apron.union(sh.Polygon([side.at(x,d) for x,d in (
                (38.46,-1.53),(44.37,-1.53),(44.37,-4.591),(38.46,-4.591))]))
        grade.pave(p,apron,.128,None,'patio',5.88)
        grade.skirt(p,apron,.128,.14,(147,131,109))
        for a,b,y,door in sections(side):
            r = Bay(p,side,a,y)
            w = b-a
            c = (153,117,80) if side in (east,west) and 15.56<a<38.02 else (178,166,145)
            depth = .213 if coffee(side,a) else floor_depth
            r.box(.5*w,depth*.5+.038,-.842,w-.001,depth+.052,.842,c,'concrete')
            if door is None:
                continue
            # Small sloping landings bridge from the graded pavement to
            # the level sill, including both uphill jambs of each pair.
            span = min(1.296,door-a-.052,b-door-.052)
            near = side.at(door,-1.468)
            high = side.at(door,.015)
            for sign in (-1.,1.):
                off = side.u*(span*sign)
                start = near+off
                finish = high+off
                h = grade(start)+.135
                p.face((point(start,h),point(finish,y),
                        point(finish,y-.167),point(start,h-.064)),shade,'concrete')
            left,right = near-span*side.u,near+span*side.u
            p.face((point(left,grade(left)+.135),point(right,grade(right)+.135),
                    point(high+span*side.u,y),point(high-span*side.u,y)),(188,177,159),'concrete')


def door_pair(r,c,top,opened):
    """Recessed pairs with a single pane in each leaf and the sidelight above."""
    y = min(2.403,top-.206)
    for sign in (-1.,1.):
        r.box(c+sign*.973,.113,0.,.083,.168,top,frame,bronze)
        leaf = r
        if opened:
            # Swing both leaves about the original hinges. The glass,
            # pull and panic bar move as one piece, clear of the passage.
            x = c+sign*.932
            u = -r.front.back*sign
            start = r.at(x,.121)-x*u-along(u,0.,-.121)
            leaf = Bay(r.p,Front(start,start+u),0.,r.floor)
        center = c+sign*.482
        leaf.box(center,.127,.012,.943,.106,.165,edge,bronze)
        leaf.box(center,.126,.176,.956,.102,.074,frame,bronze)
        leaf.box(center,.125,y-.121,.945,.112,.121,frame,bronze)
        for j in (-1.,1.):
            leaf.box(center+j*.439,.124,.238,.082,.108,y-.349,frame,bronze)
        leaf.pane(center-.407,center+.407,.129,.246,y-.112)
        # Inside panic bar and outer pull with a real gap for the hand.
        leaf.box(center,.246,.997,.877,.052,.058,edge,bronze)
        pull = c+sign*.117
        for h in (.897,1.239):
            leaf.tube((pull,.085,h),(pull,-.039,h),.017,alloy,8)
        leaf.post(pull,-.038,.874,.389,.019,aluminium)
        for h in (.431,1.439,y-.217):
            leaf.post(c+.929*sign,.064,h,.106,.01,aluminium,6)
        leaf.box(center+sign*.249,.201,y-.112,.275,.073,.086,alloy,bronze)
    r.box(c,.09,y,1.942,.206,.108,edge,bronze)
    r.box(c,.021,y+.022,1.821,.061,.045,frame,bronze)
    r.pane(c-.943,c+.943,.088,y+.107,top)
    r.box(c,.092,.002,1.93,.209,.019,aluminium,bronze)
    r.box(c+.986,.023,.94,.067,.021,.168,frame,bronze)
    r.tube((c+.986,.016,1.026),(c+.986,-.002,1.026),.024,aluminium,10)


def windows(r,start,stop,rail):
    if stop<=start+.039:
        return
    w = stop-start
    n = max(1,round(w/1.387))
    inc = w/n
    r.box(start+w*.5,.077,.042,w,.106,.066,edge,bronze)
    r.box(start+w*.5,.077,rail,w,.106,.046,frame,bronze)
    for i in range(n):
        a = start+inc*i
        if i:
            r.box(a,.079,.082,.046,.119,r.head-.087,frame,bronze)
            r.box(a-.012,.012,.096,.014,.017,r.head-.111,edge,bronze)
        r.pane(a+.004,a+inc-.004,.084,.105,rail+.003)
        r.pane(a+.004,a+inc-.004,.084,rail+.037,r.head-.019)


def frontage(p):
    for side in patios:
        for i,(a,b,y,door) in enumerate(sections(side)):
            r = Bay(p,side,a,y)
            w = b-a
            # Allow the posts at changes in grade to cover the exposed
            # foundation right down to the surveyed pavement.
            end = i==len(bays[side])-1
            left = .086 if i==0 else .153
            right = w-(.082 if end else .15)
            r.box(w*.5,.081,-.754,w-.014,.124,.802,shade,'concrete')
            r.box(w*.5,.092,r.head-.022,w-.01,.244,.075,frame,bronze)
            if not i:
                r.box(.039,.08,-.513,.102,.165,r.head+.551,frame,bronze)
            if end:
                r.box(w-.044,.088,-.499,.11,.176,r.head+.523,frame,bronze)
            else:
                r.box(w,.177,-.773,.288,.397,r.head+.795,wall,'plaster')
                r.box(w,.191,-.027,.304,.428,.196,shade,'concrete')
            for x in (left,right):
                r.box(x,.075,-.021,.054,.133,r.head+.021,frame,bronze)
            rail = min(2.389,r.head-.245)
            if door is None:
                windows(r,left,right,rail)
                continue
            c = door-a
            windows(r,left,c-.977,rail)
            windows(r,c+.977,right,rail)
            door_pair(r,c,r.head-.013,coffee(side,a))
