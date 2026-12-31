"""Ground-floor passage on either side of the Grand Stair.

The paired passages turn to face each other beneath the upper landing.
After the reception desk, two sets of oak doors and a right-angle bend
lead to the stained panels at the end of Hohbach Hall.
"""
from math import cos, sin, sqrt, pi, tau

import numpy as np
from PIL import Image, ImageDraw

from green_library_east import link, garden, glass_wall
from green_library_escondido import outward, threshold, cement, steel
from green_library_hohbach import front, height, weave, paper, led
from green_library_inside import (
    first, last, aisle, half, entry, wall, leaf, pendant, office, book, monitor,
    lime, bisque, clay, brass_light)
from green_library_labels import plaque
from green_library_lane import specimen
from green_library_print import checker, book_row
from green_library_site import (
    Library, X, Z, at, tinted, bronze, brass, cardinal, chalk, cream, ebony,
    fine, glass, iron, lamp, landing, lettering, marble, metal, oak, pane,
    plaster, sand, satin, shadow, sienna, silk, stone, trim, walnut, wood)
from pieces import along, strip

inside=half+.212
turn=5.168
throat=last-turn
far=-48.51
wide=7.247
narrow=2.986
low=-54.741
high=-62.919
rear=-73.815
bend=-68.711
wall_y=11.432
east_y=9.776
post=1.128
sills=((-49.164,entry),(-65.854,threshold))
west=(-1.,0.)


def grade(z):
    f=max(0.,min(1.,(low-z)/(low-high)))
    return entry+(threshold-entry)*f


def floors():
    p=Library()
    p.palette('lobby',checker((149,83,64),(165,149,126)),landing,.32)
    p.palette('link',weave(),landing,.849)
    def tile(a,b,c,d):
        v=((a,grade(d),d),(b,grade(d),d),(b,grade(c),c),(a,grade(c),c))
        p.print_face(v,'lobby',a/3.296,-d/3.296,b/3.296,-c/3.296)
    tile(-aisle,-inside,last,first)
    tile(inside,aisle,last,first)
    tile(-aisle,aisle,throat,last)
    tile(-wide,wide,far,throat)
    tile(-narrow,narrow,low,far)
    tile(-narrow,narrow,high,low)
    tile(-narrow,narrow,rear,high)
    tile(narrow,link[0],rear,bend)
    p.mat((link[0]+glass_wall)*.5,(front+bend)*.5,glass_wall-link[0],bend-front,
          threshold,'link',repeat=((glass_wall-link[0])/7.302,(bend-front)/8.355),
          start=(0.,(front-bend)/8.355))
    yield from p.finish()


def print_panel(p,q,u,w,y,j):
    if 'ginkgo' not in p.maps:
        p.palette('ginkgo',specimen(),lettering)
    h=w*1.3125
    p.box(q,w+.071,.065,y-.035,h+.071,walnut,u,trim)
    p.box(q+along(u,.0,.037),w+.031,.013,y-.017,h+.031,brass,u,fine)
    a=q+along(u,-w*.5,.049)
    b=q+along(u,w*.5,.049)
    p.print_face(strip(a,b,y,h),'ginkgo',(j%4)*.25+.005,.002,(j%4)*.25+.245,.998)


def picture_rail(p,a,b,y):
    p.beam(a,b,y+.211,.141,.044,sienna,trim)
    p.beam(a,b,y+.355,.037,.058,oak,trim)
    p.beam(a,b,y+.945,.068,.032,sienna,trim)
    p.beam(a,b,y+1.015,.028,.048,oak,trim)


def doorway(p,x,z,width,y,top,label):
    """Oak door surround with a glazed head, deep jambs and high transom."""
    for sign in (-1,1):
        p.block(x+sign*(width+.066),z,.141,.286,y,2.573,oak,wood)
        for face in (-.167,.167):
            p.block(x+sign*(width+.058),z+face,.071,.052,y,2.593,sienna,wood)
    p.block(x,z,2.*width+.306,.337,y+2.358,.116,oak,wood)
    p.block(x,z,2.*width+.283,.233,y+2.464,top-y-2.464,cream,plaster)
    plaque(p,(x,z+.122),X,1.272,y+2.544,.237,label)
    plaque(p,(x,z-.122),west,1.26,y+2.541,.237,'west')


def doors():
    for z,y in sills:
        for s in (-1.,1.):
            p=Library()
            x=post*s*.5
            width=post-.021
            for j in (-1,1):
                p.block(x+j*(width*.5-.057),z,.114,.092,y+.018,2.321,sienna,wood)
            p.block(x,z,width-.228,.081,y+.018,.847,oak,wood)
            p.block(x,z,width-.228,.092,y+2.184,.155,sienna,wood)
            p.block(x,z,width-.226,.093,y+.849,.091,sienna,wood)
            p.face(strip((x-width*.5+.111,z),(x+width*.5-.111,z),y+.923,1.279),
                   pane,glass)
            for t in (-1,1):
                p.block(x,z+.048*t,width-.327,.022,y+.183,.517,walnut,trim)
                p.block(x,z+.064*t,width-.401,.018,y+.224,.436,sienna,trim)
                p.block(x,z+.043*t,width-.018,.018,y+.039,.096,brass,fine)
                for h in (.843,1.221):
                    p.block(.092*s,z+.092*t,.032,.096,y+h,.026,brass,fine)
                p.pole((.092*s,z+.151*t),y+.791,.471,.018,brass,6,finish=fine)
            yield from p.hinged((s*post,z),s)


def passage_arms(p):
    p.block(0.,(throat+last)*.5,2*aisle,turn,wall_y,.266,cream,plaster)
    wall(p,(-inside,last+.115),(inside,last+.115),entry,wall_y-entry)
    plaque(p,(0.,last-.034),west,1.577,8.414,.251,'lane')
    plaque(p,(0.,last-.034),west,.999,8.055,.192,'west')
    for s in (-1,1):
        x=aisle*s
        wall(p,(x,last),(x,first),entry,wall_y-entry)
        picture_rail(p,(s*inside,first),(s*inside,last),entry)
        picture_rail(p,(s*(aisle-.111),first),(s*(aisle-.111),last),entry)
        for j in range(3):
            z=-19.042-j*4.811
            print_panel(p,(s*(aisle-.139),z),(0.,s),1.055,7.997,j+(s>0))
            pendant(p,s*5.974,z,10.123,wall_y,.378)
            if j:
                p.block(s*5.97,z+2.462,4.524,.196,11.038,.397,bisque,plaster)
        def arc(a):
            return (s*(aisle-turn+turn*cos(a)),last-turn*sin(a))
        for j in range(10):
            a,b=arc(j*pi/20),arc((j+1)*pi/20)
            p.beam(a,b,entry,wall_y-entry,.225,lime,plaster)
            p.beam(a,b,entry,.348,.281,sienna,trim)
            p.beam(a,b,10.982,.327,.337,bisque,trim)
            p.beam(a,b,11.293,.149,.492,cream,trim)
        pendant(p,3.948*s,-33.082,10.173,wall_y,.387)
        # Both doorways through the side bays are fully open.
        p.block(5.971*s,first,4.454,.179,10.083,1.354,lime,plaster)
        p.block(5.971*s,first,4.454,.216,10.078,.095,bisque,plaster)
        plaque(p,(5.971*s,first+.093),X,1.415,10.385,.243,'east')
        plaque(p,(5.971*s,first-.093),west,1.36,10.385,.239,'west')
    for s in (-1,1):
        wall(p,(2.26*s,throat),(wide*s,throat),entry,wall_y-entry)
    p.vault((0.,throat),X,8.818,2.159,wall_y,.28,cream,n=16)
    p.arch((0.,throat),X,8.818,2.167,.133,sand,.221,-.204,trim,n=16)
    for s in (-1,1):
        p.block(2.235*s,throat,.176,.407,entry,2.057,sand,stone)


def reception(p):
    p.block(0.,(throat+far)*.5,2.*wide,throat-far,wall_y,.237,cream,plaster)
    for s in (-1,1):
        wall(p,(s*wide,far),(s*wide,throat),entry,wall_y-entry)
        wall(p,(s*narrow,far),(s*wide,far),entry,wall_y-entry)
        for z in (-39.028,-45.476):
            pendant(p,s*3.784,z,10.102,wall_y,.414)
        # Closed office leaves behind the public circulation desk.
        office(p,(s*(wide-.229),-43.284),(0.,s),entry,
               'Social Sciences' if s<0 else 'Library Offices')
        for z in (-38.676,-46.663):
            print_panel(p,(s*(wide-.135),z),(0.,s),1.117,8.139,(s>0)+(z< -40)*2)
    p.block(0.,throat-.213,4.925,.254,10.932,.529,lime,plaster)
    plaque(p,(0.,throat+.236),X,3.274,10.966,.331,'social')
    p.block(0.,far,5.981,.268,9.441,1.987,lime,plaster)
    plaque(p,(0.,far+.141),X,1.616,9.848,.312,'east')
    # Return on the desk faces the arrival path from upstairs.
    for a,b in (((-6.01,-39.144),(-3.418,-39.144)),
                ((-3.418,-39.144),(-2.653,-39.903)),
                ((-2.653,-39.903),(-2.653,-43.418))):
        p.beam(a,b,entry,.936,.48,sienna,wood)
        p.beam(a,b,entry,.159,.583,walnut,wood)
        p.beam(a,b,entry+.788,.112,.531,oak,wood)
        p.beam(a,b,entry+.924,.074,.676,(177,133,83),wood)
        p.beam(a,b,entry+.991,.062,.72,cream,marble)
    monitor(p,(-4.897,-39.13),west,entry+1.054)
    monitor(p,(-2.673,-41.604),Z,entry+1.054)
    book(p,(-3.809,-39.216),X,entry+1.054)
    plaque(p,(-4.672,-38.874),X,1.384,7.143,.25,'reference')
    plaque(p,(-2.378,-41.64),outward,1.397,7.143,.25,'jonsson')
    pendant(p,0.,-41.832,10.195,wall_y,.531)
    # Short paired wooden shelves for new arrivals.
    for j in range(2):
        z=-39.826-4.951*j
        x=4.08
        p.block(x,z,.622,3.053,entry,1.405,oak,wood)
        for k in range(4):
            y=entry+.057+.328*k
            p.block(x,z,.734,3.114,y,.047,sienna,wood)
            for s in (-1,1):
                book_row(p,(x+.343*s,z),(0.,-s),2.975,y+.049,.278,k,j+(s>0)*2)


def corridor(p):
    p.block(0.,(far+rear)*.5,2*narrow,far-rear,east_y,.226,lime,plaster)
    for x,z0,z1 in ((-narrow,rear,far),(narrow,bend,far)):
        wall(p,(x,z0),(x,z1),entry,east_y-entry)
    for s in (-1,1):
        for z,y in sills:
            p.block(s*(narrow+post+.071)*.5,z,narrow-post-.05,.221,
                    entry,east_y-entry,lime,plaster)
        for j,z in enumerate((-52.176,-56.293,-60.693,-63.61)):
            print_panel(p,(s*(narrow-.117),z),(0.,s),.877,grade(z)+.964,j+(s>0))
    for z,y in sills:
        doorway(p,0.,z,post,y,east_y,'east')
    for z in (-51.527,-55.237,-58.947,-62.657,-66.367,-70.077):
        p.block(0.,z,1.088,.153,east_y-.076,.088,bronze,fine)
        p.slab(0.,z,1.011,.106,east_y-.079,silk,lamp)
    wall(p,(-narrow,rear),(link[0],rear),threshold,east_y-threshold)
    wall(p,(narrow,bend),(glass_wall,bend),threshold,east_y-threshold)
    p.block((narrow+link[0])*.5,(bend+rear)*.5,link[0]-narrow,bend-rear,
            east_y,.182,lime,plaster)
    plaque(p,(.081,rear+.129),X,1.521,8.51,.291,'east')
    plaque(p,(5.415,bend-.116),west,1.579,8.562,.284,'west')
    p.block(5.003,-71.238,.194,1.229,east_y-.077,.083,aluminium,fine)
    p.slab(5.003,-71.238,.139,1.178,east_y-.084,led,lamp)


aluminium=(161,157,149)


def rosettes():
    """Twelve original star and leaf roundels. Small openings between the
    lead lines reveal the grove through the working window behind them.
    """
    im=Image.new('RGBA',(512,512),(0,0,0,0))
    d=ImageDraw.Draw(im)
    lead=(53,46,48,255)
    colors=((125,176,154),(75,122,158),(211,142,67),(177,76,64))
    for j,c in enumerate(colors):
        x=128*j
        d.rectangle((x+7,3,x+120,508),outline=lead,width=9)
        d.rectangle((x+10,6,x+117,505),outline=(160,56,52),width=4)
        for i in range(3):
            y=99+156*i
            a=c
            b=colors[(j+i+1)%4]
            for u in (-1,1):
                for v in (-1,1):
                    path=[(x+64,y),(x+64+47*u,y),(x+64+47*u,y+73*v),
                          (x+64,y+42*v)]
                    d.line(path,fill=lead,width=4)
                    d.line((x+64+21*u,y+33*v,x+64+32*u,y+67*v),fill=lead,width=2)
            d.ellipse((x+17,y-47,x+111,y+47),outline=lead,width=3)
            d.ellipse((x+20,y-44,x+108,y+44),outline=(207,163,86),width=8)
            for k in range(8):
                phi=k*tau/8+i*.179
                points=[]
                for t,r in ((-.377,19),(.0,43),(.377,19),(.0,8)):
                    points.append((x+64+r*cos(phi+t),y+r*sin(phi+t)))
                d.polygon(points,fill=a if k%2 else b,outline=lead,width=2)
                u=x+64+36.8*cos(phi)
                v=y+36.8*sin(phi)
                d.ellipse((u-3,v-3,u+3,v+3),fill=(229,213,167),outline=lead)
            d.ellipse((x+51,y-13,x+77,y+13),fill=(221,190,104),outline=lead,width=3)
            d.ellipse((x+58,y-6,x+70,y+6),fill=cardinal,outline=lead,width=2)
        for k in range(4):
            y=21+156*k
            d.line((x+17,y,x+110,y),fill=lead,width=3)
            for u in (-1,1):
                d.polygon(((x+64,y-7),(x+64+44*u,y),(x+64,y+7)),
                          fill=c,outline=lead,width=2)
    return im


def glass_case(p):
    x=link[0]
    z=.5*(front+rear)
    span=rear-front
    p.block(x,z,.161,span,threshold,east_y-threshold,white_wall,plaster)
    p.block(x+.24,z,.546,span-.063,threshold,.513,steel,metal)
    p.block(x+.239,z,.538,span-.05,east_y-.278,.271,white_wall,plaster)
    p.block(x+.411,z,.136,span-.146,east_y-.291,.026,silk,lamp)
    p.block(x+.482,z,.023,span-.109,threshold+.487,1.983,pane,glass)
    p.block(x+.27,z,.369,span-.044,8.236,.031,steel,metal)
    for s in (-1,1):
        p.block(x+.25,z+s*(span-.058)*.5,.501,.086,
                threshold,east_y-threshold,white_wall,plaster)
    for i in range(4):
        t=z+1.733-i*1.163
        print_panel(p,(x+.134,t),outward,.694,8.319,i)
        for j in range(3):
            book(p,(x+.25,t+.362*(j-1)),Z,7.543,.252,
                 (cardinal,ebony,walnut,tinted(oak,1.09))[(j+2*i)%4])


white_wall=(222,218,203)


def stained_glass(p):
    width=glass_wall-link[0]
    p.block((link[0]+glass_wall)*.5,(front+bend)*.5,
            width,bend-front,east_y,.224,paper,plaster)
    x=glass_wall
    a,b=garden
    for c,d in ((front,a),(b,bend)):
        p.block(x-.088,(c+d)*.5,.225,d-c,threshold,2.83,cement,stone)
    p.block(x-.017,(a+b)*.5,.068,b-a,threshold,2.798,pane,glass)
    p.block(x-.108,(a+b)*.5,.207,b-a,9.411,.42,cement,stone)
    p.palette('medals',rosettes(),lettering)
    p.maps['medals'].update(alphaMode='MASK',alphaCutoff=.437)
    for j in range(5):
        z=a+j*(b-a)/4
        p.block(x-.067,z,.135,.074,threshold,2.729,bronze,metal)
        if j<4:
            z+=(b-a)/8.
            face=strip((x-.149,z-.313),(x-.149,z+.313),7.155,2.103)
            p.print_face(face,'medals',(j+.009)*.25,.003,(j+.991)*.25,.997)
            for h in (7.12,9.29):
                p.block(x-.146,z,.029,.687,h,.032,bronze,fine)
    for h in (7.034,9.364):
        p.block(x-.048,(a+b)*.5,.188,b-a,h,.061,bronze,metal)
    p.wire((x-.327,8.058,a),(x-.327,8.058,b),.031,steel,metal,7)
    for z in (a,(a+b)*.5,b):
        p.pole((x-.327,z),threshold,1.064,.023,steel,7,finish=metal)
    for j in range(4):
        z=front+1.271+j*2.632
        p.pole((10.952,z),east_y-.028,.033,.089,bronze,9,finish=fine)
        p.pole((10.952,z),east_y-.033,.006,.068,led,9,finish=lamp)
        p.slab(9.281,z,.098,.462,east_y-.029,led,lamp)
    glass_case(p)
    plaque(p,(10.457,bend-.125),west,1.773,8.561,.273,'west')


def passage():
    p=Library()
    passage_arms(p)
    reception(p)
    corridor(p)
    stained_glass(p)
    yield from p.finish()
    yield from doors()
