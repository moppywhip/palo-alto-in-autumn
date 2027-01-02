"""The through café at Tresidder, in the frame of the west patio.

The two cross-aisle sills are surveyed separately. A strip of inclined wood
joins the counter aisle to the lower tables. Keep the stage on the east,
the leather chairs on the west and the long table against the north wall.
See references/oldUnion.md for the photographs and seating descriptions.
"""
from math import cos, sin, pi

import numpy as np

from old_union_site import point, bronze, trim
from pieces import along
from tresidder_site import Bay, west, east, lit, coffee_plan

low, high = coffee_plan['floor'], 13.481
stage = 13.455
cocoa = (73,42,30)
oak = (153,87,48)
honey = (190,122,65)
brown = (105,54,32)
latte = (232,208,169)
milk = (243,231,201)
ink = (38,36,36)
gold = (196,149,78)
marble = 'veined stone'
top = 17.058


def end_door():
    return west.project(np.array(point(east.at(16.799,.0),0.)))[::2]


def level(p,y=low):
    return Bay(p,west,0.,y)


def floor(p):
    # The west wing is filled about 20 cm higher than the exhibition end
    # of the café. Stop each slab short of the sills, behind the threshold.
    r = level(p)
    r.box(31.312,7.947,-.754,13.354,15.524,.691,cocoa,'wood')
    r.box(28.468,7.946,-.101,7.478,15.502,.094,brown,'wood')
    r.box(36.025,7.946,-.102,3.954,15.503,.306,brown,'wood')
    p.face(tuple(r.pt(*q) for q in ((32.204,.191,-.006),(34.053,.191,.206),
                                     (34.053,15.706,.206),(32.204,15.706,-.006))),oak,'wood')
    # Offset the end joints instead of repeating one tile across the room.
    rng = np.random.default_rng(1966)
    for i in range(82):
        d = .196+i*.189
        for a,b,y in ((24.738,32.205,0.),(34.052,37.849,high-low)):
            x = a
            while b-x>.002:
                stop = min(b,x+rng.uniform(1.72,3.32))
                if b-stop<.325:
                    stop = b
                rgb = np.array(oak)+rng.integers(-17,20)
                p.face((r.pt(x,d,y),r.pt(stop-.003,d,y),r.pt(stop-.003,d+.186,y),
                        r.pt(x,d+.186,y)),rgb,'wood')
                x = stop
    for d,t,y in ((1.49,2.536,13.424),(14.003,3.386,stage)):
        r.box(28.524,d,-.022,7.446,t,y-low+.022,oak,'wood')
        lip = d+(t*.5 if d<8 else -t*.5)
        r.box(28.531,lip,y-low-.045,7.459,.061,.041,honey,'wood')
    # The boards meet the changing slope by the end of the service aisle.
    for x in (32.249,34.012):
        y = .205*(x-32.204)/1.849
        r.box(x,7.951,y-.013,.041,15.484,.015,gold,bronze)


def shell(p):
    r = level(p)
    # Closed partitions between the bike repair area and the clothes shop.
    for x,d,depth in ((24.736,7.915,15.739),(37.958,8.006,15.68),
                      (36.853,3.995,7.733)):
        r.box(x,d,-.391,.174,depth,top-low+.43,latte,'plaster')
    r.box(37.405,7.879,-.388,1.184,.156,top-low+.414,latte,'plaster')
    r.box(31.281,7.917,top-low,13.237,15.743,.09,(59,47,40),'plaster')
    for i in range(7):
        d = .619+i*2.421
        r.box(31.289,d,top-low-.201,13.115,.128,.209,cocoa,'wood')
        r.box(31.29,d,top-low-.21,13.111,.201,.048,(86,68,53),'wood')
    for d in (4.345,9.62):
        r.post(24.995,d,0.,top-low,.152,(222,199,167),10,'plaster')
    for d in (1.558,7.232,14.253):
        # Golden skirting, dark dado rail and the oak panel below it.
        t = 2.651 if d<3 else 8.571 if d<10 else 2.902
        for h,w,z,c in ((0.,.088,.919,brown),(.087,.101,.097,cocoa),(.901,.14,.069,honey)):
            r.box(24.833,d,h,w,t,z,c,'wood')
    # Slender black pipes in the dark ceiling over the middle tables.
    for x in (25.69,29.619,32.636):
        r.tube((x,.246,3.434),(x,15.66,3.434),.053,ink,8)
    r.box(35.317,7.995,3.474,3.04,15.455,.324,(205,182,149),'plaster')


def pendant(r,x,d,h,size=1.,colour=ink):
    cap = h+.183*size
    r.post(x,d,cap,r.head-cap-.091,.012,ink,5)
    r.post(x,d,cap-.019,.131*size,.054*size,colour,8)
    r.post(x,d,h+.027,.166*size,.232*size,colour,12,bronze,.085*size)
    r.post(x,d,h,.033,.227*size,(255,223,165),12,lit)


def lighting(p):
    r = level(p)
    for i,x in enumerate((26.18,29.029,31.838,35.351)):
        for j,d in enumerate((1.633,4.883,7.758,10.82,14.424)):
            pendant(r,x,d,(2.445 if i!=3 else 2.731)+.051*((i+j)%3),1. if i!=3 else .79)
    # Strings are fixed at the beam ends. Droppers follow the same sag
    # as the cable instead of floating at the height of the high point.
    for k,x in enumerate((25.553,30.421,33.218)):
        for i in range(6):
            for j in range(10):
                t = j/9.
                v = (x,.619+(i+t)*2.421,3.501-(.142+.063*k)*4*t*(1-t))
                if j:
                    r.tube(prev,v,.009,ink,4)
                if j in (1,3,5,7):
                    a,b,h = v
                    r.post(a,b,h-.065,.068,.017,ink,5)
                    r.post(a,b,h-.111,.052,.029,(255,195,116),6,lit,.019)
                prev = v


def chair(r,x,d,a,i=0):
    """Dark curved backs, bent tube legs and a welt beneath the seat pad."""
    def xy(u,v):
        return x+u*cos(a)-v*sin(a), d+u*sin(a)+v*cos(a)
    def at(u,v,y):
        return (*xy(u,v),y)
    leather = ((78,59,45),(59,54,50),(120,61,39),(116,40,37),(64,64,50))[i%5]
    r.box(x,d,.391,.462,.458,.045,brown,'wood',-a)
    r.box(x,d,.435,.455,.461,.029,leather,trim,-a)
    for s in (-1.,1.):
        r.tube(at(-.209,s*.192,.016),at(-.181,s*.189,.443),.019,ink,5)
        r.tube(at(.19,s*.193,.012),at(.154,s*.188,.428),.02,ink,5)
        r.tube(at(-.19,s*.193,.224),at(.176,s*.192,.254),.013,ink,4)
        r.tube(at(-.18,s*.196,.405),at(-.253,s*.193,.792),.017,ink,6)
    for j in range(4):
        u = j*.121-.242
        v = u+.121
        def curve(t,h):
            return r.pt(*at(-.259+.59*t*t-.11*(h-.739),t,h))
        a1,b1 = .887-.91*u*u,.887-.91*v*v
        r.p.face((curve(u,.591),curve(v,.591),curve(v,b1),curve(u,a1)),leather,trim)
        r.p.tube(curve(u,a1),curve(v,b1),.013,ink,5,finish=bronze)


def cup(r,x,d,y,c=milk,handle=True):
    # Rolled china rim, dark coffee surface, small C-shaped handle.
    r.post(x,d,y,.102,.039,c,9,trim,.056)
    r.post(x,d,y+.102,.006,.059,c,10,trim)
    r.post(x,d,y+.109,.001,.051,(84,45,25),9,trim)
    if handle:
        for dx,h,X,H in ((.05,.09,.08,.083),(.08,.083,.081,.05),(.081,.05,.04,.031)):
            r.tube((x+dx,d,y+h),(x+X,d,y+H),.008,c,4,trim)


def books(r,x,d,y,a=0.):
    for i,c in enumerate(((118,44,36),(98,115,102))):
        for h,t,col in ((0.,.004,c),(.004,.032,milk),(.036,.005,c)):
            r.box(x,d,y+h,.201,.263,t,col,trim,a)
        y+=.041
        a-=.19


def worktop(r,x,d,y,a=.08):
    r.box(x,d,y,.342,.223,.014,(167,159,149),bronze,a)
    # Tilt the display away from its keyboard. Keep a short lower bezel.
    hinge = r.at(x,d)+along(r.u,-sin(a)*.102,cos(a)*.102)
    right = along(r.u,cos(a),sin(a))
    lid = hinge+along(right,0.,.084)
    for face,h,H,w,c,t in ((lid,0.,.219,.171,(107,108,107),0.),
                           (lid,.016,.208,.16,(154,188,198),-.004)):
        pts = []
        for q,s in ((h,-1),(h,1),(H,1),(H,-1)):
            pts.append(point(hinge+right*w*s+(face-hinge)*(q/.219)+along(right,0.,t),r.floor+y+.013+q))
        r.p.face(pts,c,trim)


def table(r,x,d,index):
    # Through-rails and eased undersides show up at a seated viewpoint.
    for dx in (-.38,.38):
        for dz in (-.334,.334):
            r.box(x+dx,d+dz,.004,.081,.085,.686,brown,'wood')
        r.box(x+dx,d,.242,.048,.669,.048,cocoa,'wood')
    r.box(x,d,.251,.759,.05,.055,cocoa,'wood')
    r.box(x,d,.658,.829,.723,.076,brown,'wood')
    r.box(x,d,.717,.958,.88,.032,cocoa,'wood')
    r.box(x,d,.746,.98,.905,.042,oak,'wood')
    for j in range(5):
        r.box(x-.388+j*.194,d,.788,.191,.897,.006,
              np.array(honey)-[26,24,19]+((j+index*3)%5)*5,'wood')
    for side in (-1.,1.):
        r.box(x+side*.49,d,.744,.022,.911,.055,(156,137,104),bronze)
    # Individual table settings, with room for hands along the edges.
    if index not in (2,4,5,6,8):
        cup(r,x-.234,d+.244,.794,((159,60,45),milk,milk)[index%3])
    if index in (0,3,7):
        worktop(r,x-.062,d-.092,.795,(1.57,.04,-1.57)[(0,3,7).index(index)])
    if index in (1,4):
        books(r,x+.187,d-.097,.794,-.232)
    if index == 6:
        r.post(x-.021,d+.081,.794,.143,.032,(133,81,48),7,trim,.043)
        for j in range(3):
            end = (x+.043*j-.07,d+.024*j+.069,1.027+j*.026)
            r.tube((x-.021,d+.081,.921),end,.004,(79,104,64),4,trim)
            r.post(*end,.034,.034,[(224,154,58),(242,193,77),(179,58,28)][j],6,trim,.017)


def places():
    for i,(x,d,chairs) in enumerate(coffee_plan['tables']):
        for j,(a,visitor,side) in enumerate(chairs):
            dx,dz = coffee_plan['reach']*cos(a),coffee_plan['reach']*sin(a)
            yield x-dx,d-dz,a,visitor,side,i*4+j


def tables(p):
    r = level(p)
    for i,(x,d,_) in enumerate(coffee_plan['tables']):
        table(r,x,d,i)
    for x,d,a,_,_,i in places():
        chair(r,x,d,a,i)


def lounge(p):
    from old_union_lounge import seat
    # The leather seating sits above the central group of tables, with
    # a coffee table and two scuffed armchairs looking into the room.
    r = level(p,13.424)
    yaw = np.arctan2(west.u[1],west.u[0])
    seat(p,r.at(26.62,.816),yaw+pi,3,(134,74,41),r.floor)
    seat(p,r.at(25.392,1.965),yaw-pi*.5-.12,1,(107,62,37),r.floor)
    seat(p,r.at(27.993,1.894),yaw+pi*.5+.125,1,(137,62,32),r.floor)
    r.box(26.669,1.998,.053,.593,.433,.283,cocoa,'wood')
    r.box(26.669,1.998,.336,1.187,.566,.056,brown,'wood')
    books(r,26.371,1.952,.393)
    cup(r,26.932,2.073,.393)
    # Window bar facing the patio, and brass-footed stools.
    r.box(29.505,.49,.972,2.444,.556,.077,oak,'wood')
    for x in (28.705,29.465,30.217):
        r.box(x,.367,.017,.055,.162,.956,ink,'wood')
        r.post(x,1.136,0.,.038,.188,ink,9)
        r.post(x,1.136,.036,.613,.037,gold,8)
        r.post(x,1.136,.626,.063,.183,brown,11,'wood')
        r.post(x,1.136,.36,.019,.132,ink,10)
    for x,d in ((31.478,1.62),(33.296,1.794)):
        r = level(p,13.424 if x<32. else 13.389)
        r.post(x,d,.0,.051,.247,ink,9)
        r.post(x,d,.049,.652,.045,ink,8)
        r.post(x,d,.697,.061,.401,oak,16,'wood')
        cup(r,x+.119,d-.037,.758)
        for s in (-1.,1.):
            chair(r,x,d+.685*s,-s*pi*.5,3 if s<0 else 0)
    # The long work table beside the northeast window. An L-shaped
    # olive sofa follows the two sides of the raised platform.
    r = level(p,stage)
    r.box(25.312,14.017,.704,.788,2.698,.071,oak,'wood')
    for d in (12.99,15.12):
        r.box(25.31,d,.0,.61,.101,.706,cocoa,'wood')
    for i,d in enumerate((13.139,13.989,14.869)):
        chair(r,26.03,d,pi,i+1)
    worktop(r,25.323,13.998,.775,1.57)
    books(r,25.313,13.112,.775)
    green = (84,94,61)
    seat(p,r.at(27.996,15.083),yaw,3,green,stage)
    seat(p,r.at(26.99,13.964),yaw-pi*.5,1,(83,91,60),stage)
    for x in (28.055,31.13):
        d = 13.206
        r.post(x,d,0.,.056,.214,ink,9)
        r.post(x,d,.051,.633,.043,gold,8)
        r.post(x,d,.681,.077,.393,milk,18,marble)
        chair(r,x+.634,d,-pi,3)
        cup(r,x-.12,d-.093,.758)
