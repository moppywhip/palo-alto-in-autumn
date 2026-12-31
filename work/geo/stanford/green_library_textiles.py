"""Four small displays on weaving and information in the Main Promenade.

All diagrams and objects are new. Show the relationship of a pattern to
its cards and threads through a leaf motif from the library court.
"""
from math import sin, cos, pi, tau
from functools import lru_cache
import numpy as np
from PIL import Image, ImageDraw

from green_library_escondido import outward, threshold, dark
from green_library_hohbach import (
    start, middle, front, back, window, height, depth, aluminium, paper, white,
    led, wall, charcoal, linen, bone)
from green_library_inside import book
from green_library_print import grain
from green_library_site import (
    X, Z, at, bronze, brass, carving, chalk, cardinal, ebony, fine, glass, iron,
    lamp, lettering, metal, oak, pane, plaster, satin, sienna, silk, tinted,
    trim, walnut, wood)
from pieces import along, strip, typeset

red=(166,40,56)
blue=(49,81,103)
indigo=(39,55,68)
parchment=(241,224,190)
peach=(225,147,97)
ink=(54,44,37)
print_sheet='Jacquard'
wall_edge=7.103
labels=(
    ('A page in silk','Lyon, 1883'),
    ('Warp and weft','The Jacquard loom'),
    ('Punched cards','One row at a time'),
    ('The shuttle','Threads in motion')
)


def leaf(d,x,y,r,a,c):
    u=np.array([cos(a),sin(a)])
    v=np.array([-sin(a),cos(a)])
    path=[]
    for s in (-1.,1.):
        side=[tuple((x,y)+u*t*r+v*s*sin(pi*t)*.264*r) for t in np.linspace(0,1,14)]
        path.extend(side if s<0 else side[::-1])
    d.polygon(path,fill=c)
    d.line(((x,y),tuple((x,y)+u*r*.889)),fill=tinted(c,1.37),width=2)
    for j in range(2,8):
        q=(x,y)+u*(j*.093)*r
        for s in (-1.,1.):
            d.line((tuple(q),tuple(q+u*.121*r+v*s*.148*r)),fill=tinted(c,1.137),width=1)


@lru_cache(maxsize=1)
def jacquard():
    """Two brocade grounds, a row of cards and four captions in one sheet."""
    im=Image.new('RGB',(640,640),parchment)
    d=ImageDraw.Draw(im)
    d.rectangle((0,0,639,117),fill=red)
    typeset(im,'Text Machines',(53,17,397,53),paper)
    typeset(im,'1883    /    2026',(57,81,184,17),parchment,spacing=9)
    for j in range(11):
        radius=7.1*j
        y=56+.383*(j-5)
        points=[(535+radius*cos(a),y+radius*.601*sin(a*.727)) for a in np.linspace(0,7*pi,69)]
        d.line(points,fill=(191+4*j,64+7*j,73+6*j),width=2)
    for j in range(2):
        x=320*j
        c=(indigo,red)[j]
        d.rectangle((x,122,x+319,389),fill=c)
        for k in range(8):
            r=k*3
            d.rectangle((x+7+r,129+r,x+312-r,382-r),outline=satin if k%3==0 else tinted(c,1.2))
        for k in range(6):
            a=k*tau/6+j*.25
            u=(x+160+41*cos(a),255+41*sin(a))
            leaf(d,*u,57,a,(satin,peach)[(j+k)%2])
            for s in (-1,1):
                leaf(d,*u,39,a+s*.787,(parchment,(145,173,162))[(j+k)%2])
        for k in range(12):
            a=k*tau/12-.235*j
            leaf(d,x+160,255,39,a,parchment if k%2 else peach)
        d.ellipse((x+154,249,x+166,261),fill=ink,outline=peach,width=2)
        for i in range(267):
            y=122+i
            for u in range(0,319,4):
                a=x+u+i%2
                h=im.getpixel((a,y))
                im.putpixel((a,y),tinted(h,.887 if i%2 else 1.034))
    d.rectangle((0,394,639,497),fill=(225,199,148),outline=ink,width=3)
    for i in range(62):
        for j in range(8):
            if (2*i+3*j)%7<2 or (i^j)%9==1:
                x=14+i*10
                y=405+11*j
                d.rectangle((x,y,x+4,y+7),fill=ink)
    for j,(title,caption) in enumerate(labels):
        x=320*(j%2)
        y=501+(j//2)*70
        d.rectangle((x,y,x+319,y+68),fill=paper)
        d.rectangle((x+5,y+8,x+12,y+57),fill=red)
        w=min(269,17*len(title))
        typeset(im,title,(x+24,y+8,w,26),red)
        typeset(im,caption,(x+26,y+44,11*len(caption),15),ink,'Arial')
    return grain(im,1883,3.3)


def sample(p,quad,area):
    if print_sheet not in p.maps:
        p.palette(print_sheet,jacquard(),lettering)
    p.print_face(quad,print_sheet,*np.divide(area,640.))


def textile(p,q,u,w,y,h,j):
    quad=strip(q+along(u,-w*.5),q+along(u,w*.5),y,h)
    x=320*(j%2)
    sample(p,quad,(x+2,124,x+318,387))


def ribbon(p,q,y,u,w):
    x,z=q
    def pt(a,b):
        return at(q+along(u,a*w,b*w),y)
    sample(p,(pt(-.5,.091),pt(.5,.091),pt(.5,-.091),pt(-.5,-.091)),(2,396,637,495))


def entrance_case(p):
    wall(p,(start,front),(start,-90.167))
    wall(p,(window[0],-90.167),(start,-90.167))
    a,b=-79.449,-89.384
    z=(a+b)*.5
    w=a-b
    p.block(7.366,z,.562,w,threshold,.295,bone,plaster)
    p.block(7.388,z,.648,w,9.483,.462,linen,metal)
    p.block(7.579,z,.109,w-.071,9.467,.017,led,lamp)
    p.block(7.662,z,.018,w,threshold+.295,9.49-threshold-.295,pane,glass)
    for i in range(7):
        t=a-w*i/6
        p.block(7.637,t,.084,.027,threshold+.294,2.196,aluminium,fine)
        if i in (0,6):
            p.block(7.362,t,.509,.066,threshold,depth,white,plaster)
    for h in (7.357,8.062):
        p.block(7.372,z,.505,w-.074,h,.036,aluminium,metal)
    x=wall_edge+.014
    z0=-82.665
    sample(p,strip((x,z0+2.919),(x,z0-2.919),8.33,1.021),(2,2,637,115))
    for j in range(3):
        z=-86.29-1.142*j
        textile(p,(x,z),outward,1.051,8.296,.981,j)
    for j in range(10):
        z=-79.959-.991*j
        book(p,(7.355,z),Z,7.397,.239,(cardinal,blue,linen)[j%3])
        ribbon(p,(7.393,z),8.102,Z,.684)
        if j%3==1:
            p.pole((7.326,z),7.447,.319,.094,oak,8,finish=trim)
            p.pole((7.326,z),7.484,.227,.114,red,10,finish=trim)


def frame(p,x,z,n):
    y=threshold
    p.block(x,z,.963,2.369,y,.071,(112,111,108),metal)
    p.block(x,z,1.049,2.441,y+.061,.772,paper,plaster)
    p.block(x,z,1.052,2.448,y+.831,.044,aluminium,metal)
    p.block(x,z,1.046,2.425,y+.865,.035,white,plaster)
    for s in (-1,1):
        p.block(x+s*.512,z,.012,2.411,y+.887,.736,pane,glass)
        p.block(x,z+s*1.212,1.025,.013,y+.887,.736,pane,glass)
        for t in (-1,1):
            p.block(x+s*.513,z+t*1.211,.015,.016,y+.896,.744,steel_tone,fine)
        # Paired angled cards visible through either side of each case.
        q=(x+.344*s,z+.775*s)
        u=(0.,-s)
        left=q+along(u,-.291)
        right=q+along(u,.291)
        letterbox=(at(left,y+.904),at(right,y+.904),
                   at(right+along(u,0.,-.033),y+1.031),at(left+along(u,0.,-.033),y+1.031))
        a=320*(n%2)
        b=501+(n//2)*70
        sample(p,letterbox,(a+2,b+2,a+318,b+66))
    p.slab(x,z,1.027,2.422,y+1.628,pane,glass)
    return y+.901


steel_tone=(167,165,151)


def silks(p,q,y):
    # Low book cradle with two sloping pages.
    x,z=q
    for s in (-1,1):
        x0=x+.009*s
        x1=x+.293*s
        page=((x0,y+.043,z+.232),(x1,y+.161,z+.232),
              (x1,y+.161,z-.232),(x0,y+.043,z-.232))
        p.face(np.subtract(page,(0,.011,0)),cardinal,trim)
        p.face(page,parchment,trim)
        for t in (-.204,.204):
            p.wire((x0,y+.012,z+t),(x1,y+.145,z+t),.009,bronze,fine,5)
        sample(p,np.add(page,(0,.003,0)),(2,126,317,387))
    for j in (-1,1):
        z1=z+.661*j
        p.block(x,z1,.163,.273,y,.247,peach,trim)
        textile(p,(x+.085,z1),outward,.271,y,.244,0)
        textile(p,(x-.085,z1),Z,.271,y,.244,1)
    ribbon(p,(x,z+.987),y+.005,X,.515)


def loom(p,q,y):
    x,z=q
    for s in (-1,1):
        for t in (-1,1):
            p.block(x+.223*s,z+.438*t,.039,.061,y,.596,oak,wood)
        p.block(x+.223*s,z,.031,1.071,y+.501,.057,walnut,wood)
        p.block(x+.221*s,z,.043,1.053,y+.076,.061,oak,wood)
        for h in (.171,.545):
            p.wire((x-.29,y+h,z+.449*s),(x+.291,y+h,z+.449*s),.039,oak,fine,7)
    for k in range(20):
        t=x+.019*(k-9.5)
        c=(red,parchment,blue,peach)[k%4]
        p.wire((t,y+.194,z-.453),(t,y+.194,z+.456),.003,c,trim,4)
        p.wire((t,y+.194,z+.456),(t,y+.581,z+.456),.003,c,trim,4)
    textile(p,(x,z+.467),X,.364,y+.197,.353,1)
    sample(p,((x-.181,y+.202,z-.041),(x+.181,y+.202,z-.041),
              (x+.181,y+.202,z-.449),(x-.181,y+.202,z-.449)),(3,125,315,386))
    for j in range(5):
        q=(x+.046*cos(1.424*j),z-.773+.04*sin(j*1.723))
        ribbon(p,q,y+.013*j+.009,(1.,0.),.436)


def cards(p,q,y):
    x,z=q
    p.block(x,z,.599,.711,y,.159,walnut,wood)
    for s in (-1,1):
        p.block(x+.221*s,z,.059,.489,y+.131,.416,iron,metal)
        p.wire((x-.294,y+.426,z+.162*s),(x+.291,y+.426,z+.162*s),.061,bronze,fine,9)
    for j in range(7):
        t=z+.223-j*.127
        h=y+.531-.411*max(0,j-3)/3
        d=.0 if j<3 else .134
        v=((x-.304,h,t),(x+.304,h,t),(x+.304,h-d,t-.112),(x-.304,h-d,t-.112))
        sample(p,v,(3,395,638,497))
    for j in range(3):
        p.block(x,z+.487+.159*j,.615,.114,y,.079,parchment,trim)
        ribbon(p,(x,z+.487+.159*j),y+.082,X,.618)


def shuttle(p,q,y):
    x,z=q
    for j,c in enumerate((indigo,red,satin,blue)):
        z1=z-.417+j*.274
        y1=y+.039+.093*(j%2)
        p.block(x,z1,.602,.151,y,y1-y,oak,wood)
        p.block(x,z1,.497,.131,y1,.035,walnut,wood)
        p.wire((x-.215,y1+.061,z1),(x+.215,y1+.061,z1),.052,c,trim,11)
        for s in (-1,1):
            p.wire((x+.186*s,y1+.072,z1),(x+.231*s,y1+.072,z1),.066,brass,fine,9)
    for s in (-1,1):
        p.pole((x,z+.743*s),y,.339,.121,walnut,10,finish=wood)
        p.pole((x,z+.743*s),y+.038,.267,.133,red if s>0 else parchment,10,finish=trim)


def gallery(p):
    entrance_case(p)
    for i,(maker,z) in enumerate(zip((silks,loom,cards,shuttle),
                                    (-92.947,-99.217,-107.737,-116.694))):
        y=frame(p,middle,z,i)
        maker(p,(middle,z),y)
