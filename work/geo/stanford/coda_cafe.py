"""Voyager, the first-floor study tables and the outdoor court seating."""
from math import cos, pi, sin

import numpy as np
from PIL import Image, ImageDraw

from coda import (
    birch, cream, glass, label, lamp, level, model, north, pane, sash, seats,
    silver, south, trim, wood)
from pieces import along, strip, typeset

steel = 'brushed metal'
white = (232,226,208)
ink = (46,46,41)
yellow = (237,184,42)
red = (175,47,42)
top = level+1.017
across = (0.,-1.)

tabletop = level+seats['tabletop']


def chair(p,q,u,outside):
    """Bent shells, a flared base and four powder-coated legs."""
    r = np.array([u[1],-u[0]])
    shell = yellow if outside else birch
    feet = (184,134,28) if outside else sash
    material = steel if outside else wood
    def at(a,b,h):
        i,j = q+along(r,a,b)
        return (i,level+h,j)
    p.box(q,.461,.439,level+seats['height']-.044,.044,shell,r,material)
    for a in (-1,1):
        for b in (-1,1):
            p.tube(at(a*.222,b*.238,.001),at(a*.17,b*.158,.432),
                   .013,feet,5,end_radius=.019,caps=False,finish=steel)
        p.tube(at(a*.166,-.134,.378),at(a*.186,-.249,.748),
               .014,feet,5,caps=False,finish=trim)
    # Three facets turn the sides of the back toward the seat.
    for a,b in ((-.238,-.135),(-.135,.135),(.135,.238)):
        def rail(h,d):
            return [at(x,d+.85*x*x,h) for x in (a,b)]
        l,r0 = rail(.584,-.236)
        l1,r1 = rail(.841,-.282)
        p.face((l,r0,r1,l1),shell,material)
        top_l,top_r = rail(.841,-.305)
        p.face((l1,r1,top_r,top_l),shell,material)


def cup(p,q,y,color):
    p.pole(q,y,.122,.033,color,10,end_radius=.045,caps=False,finish=trim)
    p.pole(q,y+.117,.012,.048,white,10,finish=trim)
    p.pole(q,y+.129,.008,.042,cream,10,finish=trim)


def laptop(p,q,u):
    """Unbranded study laptop, with the screen turned toward the chair."""
    r = np.array([u[1],-u[0]])
    h = tabletop+.001
    p.box(q,.331,.226,h,.013,silver,r,trim)
    p.box(q,.283,.113,h+.013,.003,ink,r,trim)
    x,z = q+.099*u
    a = (x,h+.019,z)
    b = (x+.068*u[0],h+.22,z+.068*u[1])
    for side,color in ((.001,ink),(-.003,silver)):
        face = []
        for (i,y,j),s in ((a,-1),(a,1),(b,1),(b,-1)):
            v = (i,j)+along(r,s*.167,-side)
            face.append((v[0],y,v[1]))
        p.face(face,color,trim)


def parasol(p,q):
    """Open fabric canopy pinned through the outdoor table's center."""
    x,z = q
    p.pole(q,tabletop,2.271,.03,silver,8)
    top = level+2.964
    def at(i,r,h):
        return x+r*cos(i*pi/4.),top-h,z+r*sin(i*pi/4.)
    for i in range(8):
        rim = at(i,1.451,.493),at(i+1,1.451,.493)
        p.face((at(i,.021,0),*rim,at(i+1,.021,0)),(226,217,191),'canvas')
        p.face((*rim,at(i+1,1.449,.543),at(i,1.449,.543)),(196,185,151),'canvas')
        p.tube((x,top-.027,z),rim[0],.014,silver,5,caps=False,finish=trim)
        p.tube((x,top-.527,z),at(i,.677,.254),.011,silver,5,caps=False,finish=trim)


def tables_and_chairs(p):
    # Each row is a table center and the bearings of its chairs. Keep the
    # seat geometry in the same layout as the seated and arriving visitors.
    for j,(x,z,chairs) in enumerate(seats['tables']):
        outside = j>=2
        q = np.array([x,z])
        base = red if outside else silver
        p.pole(q,level,.052,.289,base,12,finish=steel)
        p.pole(q,level+.049,.67,.045,base,8,caps=False,finish=steel)
        p.pole(q,tabletop-.042,.042,.48,red if outside else white,24,
               finish=steel if outside else wood)
        for angle,_,_ in chairs:
            u = np.array([cos(angle),sin(angle)])
            chair(p,q+seats['offset']*u,-u,outside)
        if j in (2,4,7,9):
            cup(p,q+(.22,.127),tabletop,cream)
        if j in (3,8,11):
            parasol(p,q)
        if j in seats['laptops']:
            angle = chairs[0][0]
            u = np.array([cos(angle),sin(angle)])
            laptop(p,q+.251*u,-u)
    for x,z,width,depth in ((-14.06,-8.285,1.326,5.807),(2.804,-8.33,.858,8.16)):
        p.box((x,z),width,depth,tabletop-.051,.051,white,finish=wood)
        for a in (-1,1):
            t = z+a*(depth/2-.219)
            for s in (-1,1):
                p.box((x+s*(width/2-.139),t),.064,.073,level,.726,silver)
            p.box((x,t),width-.152,.081,level+.608,.102,silver)
        for a in (-1,1) if x<0 else (-1,):
            for i in range(5 if x<0 else 6):
                t = z+1.146*(i-(2 if x<0 else 2.5))
                q = np.array([x+a*(width*.5+.262),t])
                u = np.array([-a,0.])
                chair(p,q,u,False)
                if i==2 and a<0:
                    laptop(p,q+.472*u,u)
                if i==3:
                    cup(p,q+.661*u,tabletop,(197,158,109))


def sign(p,x,z,y,w,h,lines):
    paper = Image.new('RGB',(720,round(720*h/w)),ink)
    for line,bounds in lines:
        typeset(paper,line,bounds,cream,'Arial Bold',4)
    key = lines[0][0]
    p.palette(key,paper,label)
    p.box((x,z),.075,w+.052,y-.022,h+.044,ink)
    p.run((x,z),across,w,y,h,key,.041)


def booth(p,x,z,d):
    """High-backed gray reading booth with a sliding timber tablet."""
    def block(dx,dz,w,depth,h,t,rgb,finish='woven fabric'):
        p.box((x+dx*d,z+d*dz),w,depth,level+h,t,rgb,finish=finish)
    felt = (113,117,114)
    block(0,.59,1.24,.87,0,.114,sash,steel)
    block(0,.18,1.4,.145,.071,1.298,felt)
    block(0,.291,1.197,.154,.463,.453,(161,161,147))
    block(0,.577,1.216,.658,.099,.291,felt)
    block(0,.608,1.227,.624,.388,.088,(167,167,154))
    for s in (-1,1):
        block(s*.664,.655,.094,1.087,.112,1.257,felt)
        block(s*.662,1.125,.097,.26,.114,.809,felt)
    block(.584,1.106,.034,.083,.503,.231,silver,steel)
    block(.312,1.068,.601,.334,.727,.043,birch,wood)
    block(-.549,.643,.119,.582,.47,.177,felt)


def whiteboard(p):
    # A few erasable strokes on the boards above the long study desk.
    im = Image.new('RGB',(640,320),(213,219,207))
    pen = ImageDraw.Draw(im)
    blue,red = (67,103,124),(155,74,61)
    pen.line(((51,43),(51,265),(352,265)),blue,3)
    rng = np.random.default_rng(116)
    for x in range(67,338,4):
        y = round(238-.592*(x-67)+rng.normal(0,21))
        pen.ellipse((x-3,y-3,x+3,y+3),fill=blue)
    pen.line(((59,243),(334,81)),red,4)
    typeset(im,'y = Ax + b',(402,86,176,40),blue,'Arial')
    typeset(im,'r = y - Ax',(415,161,152,36),red,'Arial')
    p.palette('board',im,label)
    for i,z in enumerate((-5.65,-8.32,-10.99)):
        p.box((3.205,z),.064,2.618,level+1.092,1.287,silver)
        p.box((3.178,z),.039,2.586,level+1.109,1.254,(213,219,207))
        if i==1:
            p.run((3.177,z),(0.,1.),2.538,level+1.119,1.234,'board',.023)
        p.box((3.12,z),.125,1.22,level+1.092,.021,silver,finish=trim)
        for s,color in enumerate((blue,red)):
            p.box((3.115,z+.18*s),.021,.141,level+1.113,.021,color,finish=trim)


def grinder(p,x,z):
    p.box((x,z),.319,.253,top,.071,ink)
    p.pole((x-.039,z),top+.05,.278,.102,sash,12)
    p.pole((x-.039,z),top+.312,.242,.068,(103,76,51),12,end_radius=.138)
    p.pole((x-.039,z),top+.552,.026,.142,ink,12)
    p.tube((x,top+.302,z),(x+.151,top+.235,z),.034,silver,8)


def pastry(p):
    x,z = -19.12,-11.283
    p.box((x,z),.579,1.522,top,.071,ink)
    p.box((x,z),.578,1.522,top+.483,.047,silver)
    for i in (-1,1):
        for j in (-1,1):
            p.box((x+i*.26,z+j*.732),.028,.028,top+.064,.438,silver)
        p.face(strip((x-.253,z+i*.73),(x+.253,z+i*.73),top+.063,.42),pane,glass)
    p.face(strip((x+.267,z+.726),(x+.267,z-.726),top+.063,.42),pane,glass)
    for j,h in enumerate((top+.082,top+.301)):
        p.box((x,z),.511,1.416,h,.016,(152,118,79),finish=wood)
        for i in range(5):
            q = (x,z+.273*(i-2))
            p.pole(q,h+.016,.064,.086,(151,84,39) if j else (195,123,52),9,
                   end_radius=.062,finish='pastry')
            p.pole(q,h+.08,.021,.064,(223,166,97),9,end_radius=.038,finish='pastry')


def coffee(p):
    # Counter faces the communal tables. A recessed toe and a timber lip
    # run the length of the dark serving side.
    z = -8.35
    p.box((-21.96,z),.09,10.75,level,3.515,ink,finish='plaster')
    p.box((-21.471,z),.876,10.225,level,.96,(88,80,67),finish=wood)
    p.box((-21.418,z),.998,10.356,level+.96,.059,white,finish='stone')
    p.box((-19.17,z),.62,9.45,level,.134,sash)
    p.box((-19.17,z),.769,9.54,level+.13,.831,(229,219,194),finish='stone')
    p.box((-19.17,z),.844,9.654,top-.064,.064,(207,203,187),finish='stone')
    for k in range(40):
        p.box((-18.773,z+(k-19.5)*.236),.041,.034,level+.132,.804,
              (171,146,107),finish=wood)
    for t in (-10.17,-6.41):
        p.box((-19.25,t),.033,.033,top+1.769,.81,sash)
    sign(p,-19.25,-8.29,top+1.201,4.49,.558,
         [('VOYAGER',(21,17,325,55)),('CRAFT COFFEE',(381,29,313,33))])
    sign(p,-19.208,-4.43,top+.148,.615,.17,[('PICK UP',(73,45,572,102))])
    p.pole((-19.208,-4.43),top,.171,.019,silver,7)
    for t,title,items in (
        (-12.07,'COFFEE',('Espresso','Pour over','Cappuccino','Latte')),
        (-10.26,'DESTINATIONS',('Tokyo','Manila','Lexington')),
        (-8.45,'TEA',('Matcha','Chai','Jasmine','Earl Grey')),
    ):
        lines = [(title,(46,47,516,53))]
        lines.extend((item,(46,157+66*i,289,33)) for i,item in enumerate(items))
        sign(p,-21.832,t,top+.575,1.627,1.034,lines)
    pastry(p)
    # Two grinders, the espresso machine, cups above the group heads
    # and a pair of service tablets.
    for t in (-7.78,-7.433):
        grinder(p,-19.217,t)
    p.box((-19.139,-8.79),.57,1.448,top,.104,silver)
    p.box((-18.964,-8.79),.223,1.449,top+.099,.356,ink)
    p.box((-19.14,-8.79),.603,1.467,top+.39,.156,sash)
    for t in np.linspace(-9.264,-8.303,3):
        p.pole((-19.338,t),top+.304,.091,.067,silver,9)
        p.tube((-19.327,top+.322,t),(-19.547,top+.293,t-.073),.022,ink,6)
        for a in (-1,1):
            cup(p,(-19.066,t+a*.073),top+.546,white)
    # The till faces the barista. The game locates the hand on the
    # touch surface, so keep the origin of the screen at the front face.
    till = seats['register']
    x, z = till['x'], till['z']
    y = level+till['y']
    for t in (-10.105,z):
        p.pole((x+.031,t),top,.18,.031,silver,6)
        p.box((x+.026,t),.045,till['width'],y-.5*till['height'],till['height'],ink)
        p.box((x+.003,t),.006,till['width']-.016,y-.085,.17,(44,55,57))
        for j in range(3):
            for k in range(4):
                p.box((x-.001,t-.0927+.0618*k),.002,.053,y-.068+.047*j,
                      .04,(116,156,151) if k < 3 else (193,127,76))
    for t in (-12.052,-10.321,-6.718,-5.379,-4.614):
        cup(p,(-21.276,t),top+.005,white)
    for t in (-4.16,-5.575):
        p.box((-21.324,t),.463,1.256,top+.599,.052,birch,finish=wood)
        for u in np.linspace(-.444,.444,5):
            p.box((-21.283,t+u),.126,.164,top+.656,.266,cream,finish=wood)
            p.box((-21.214,t+u),.015,.109,top+.738,.079,(110,123,126))


def furnish():
    p = model()
    # Wood baffles reveal parts of the concrete floorplate between the
    # linear pendant strips. The communal tables sit below this canopy.
    for i in range(42):
        x = -21.931+i*.267
        p.box((x,-8.31),.097,12.603,.453,.183,birch,finish=wood)
    for x in (-18.135,-14.05,1.785):
        for z in (-5.532,-11.12):
            for s in (-1,1):
                p.pole((x,z+s*1.893),.243,.399,.01,sash,5,caps=False,finish=trim)
            p.box((x,z),.141,4.427,.192,.095,sash)
            p.box((x,z),.113,4.393,.181,.022,(255,240,191),finish=lamp)
    coffee(p)
    for x in (-14.284,-12.684):
        booth(p,x,north+.081,1)
        booth(p,x,south-.081,-1)
    whiteboard(p)
    tables_and_chairs(p)
    yield from p.finish()
