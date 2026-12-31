"""Lane Reading Room, renovated layout with study tables and monitor bays.

The north wall uses the iron sash and the actual brick arches of the
survey. Match their irregular first bay. On the south continue the rhythm
with shallow blind niches, stopping on both sides of the door.
"""
from math import cos, sin, pi, tau

import numpy as np
from PIL import Image, ImageDraw

from green_library_inside import lane_wall, left, near, end, book, lime, bisque, sash
from green_library_print import book_row, carpet, grain
from green_library_site import (
    Library, X, Z, at, upper, rotunda, lane, bay, first_bay, seats, tinted, brass,
    bronze, carving, cardinal, chalk, cream, ebony, fine, glass, iron,
    landing, lamp, lettering, metal, oak, pane, plaster, sand, satin,
    sienna, silk, trim, walnut, wood)
from pieces import along, strip

windows=(first_bay,)+tuple(-20.20909-bay*i for i in range(10))
width=lane_wall-left
length=near-end
middle=.5*(near+end)
top=20.425
birch=(191,142,90)
honey=(185,129,73)
leather=(189,111,63)
moss=(93,107,83)
ink=(38,40,37)


def floors():
    p=Library()
    p.palette('lane carpet',carpet(),landing,.982)
    p.mat(lane,middle,width,length,upper,'lane carpet',
          repeat=(width/2.087,length/2.087))
    yield from p.finish()


def north_wall(p):
    # The old opaque glazing began at x = -28.898. Leave the sash outside
    # the clear sheet so both the windows and their reflections show it.
    x=-28.896
    rear=.5*(x+left)
    r=1.5905
    z0=near
    for z in windows:
        size=z0-z-r
        p.block(rear,z0-size*.5,left-x,size,upper,top-upper,lime,plaster)
        p.block(rear,z,left-x,2*r,upper,12.45-upper,cream,plaster)
        p.vault((rear,z),Z,17.1,r,top,left-x,lime,plaster,16)
        p.face(strip((x,z+r),(x,z-r),12.45,4.65),pane,glass)
        p.fan((x,z),(0.,-1.),17.1,r,pane,glass,16)
        # An interior safety bar tied to the steel tension rods.
        for s in (-1,1):
            p.block(left+.024,z+s*(r+.04),.113,.087,upper+2.309,3.066,
                    cream,carving)
        z0=z-r
    p.block(rear,(z0+end)*.5,left-x,z0-end,upper,top-upper,lime,plaster)
    p.block(left+.043,middle,.044,length,14.884,.031,iron,fine)
    for z in windows[1::2]:
        p.block(lane,z,.035,width,18.871,.036,bronze,fine,Z)


def specimen():
    """Original dark botanical plates in the proportions of the gilt frames."""
    ink=(52,54,44)
    im=Image.new('RGB',(1024,336),ink)
    d=ImageDraw.Draw(im)
    rng=np.random.default_rng(2025)
    for j in range(4):
        x=j*256
        for i in range(38):
            c=tinted(ink,rng.uniform(.76,1.23))
            t,b=rng.integers(2,192),rng.integers(2,268)
            d.rectangle((x+t,b,x+t+60,b+66),fill=c)
        d.rectangle((x+6,6,x+249,329),outline=(163,116,59),width=5)
        d.rectangle((x+14,14,x+241,321),outline=ebony,width=6)
        d.line((x+104,308,x+141,187,x+131,113,x+127,61),brass,width=4)
        for k in range(9):
            a=pi+j*.096+(-1 if k%2 else 1)*rng.uniform(.651,1.45)
            u=np.array((sin(a),cos(a)))
            l=rng.uniform(46,83)
            q=np.array((124+x,100+19*k))
            v=np.array((-u[1],u[0]))
            tone=tinted((191,139,63),rng.uniform(.42,1.16))
            for s in (-1,1):
                path=[tuple(q+u*l*t+v*s*sin(pi*t)*l*.337)for t in np.linspace(0.,1.,10)]
                d.polygon(path,tinted(tone,1.13 if s>0 else .77))
                for a0 in (.3,.45,.6,.75):
                    r=q+u*l*a0
                    d.line((tuple(r),tuple(r+v*s*l*.178+u*l*.129)),brass)
            d.line((tuple(q),tuple(q+u*l)),satin,width=1)
    return grain(im,2024,5.8)


def south_wall(p):
    p.palette('studies',specimen(),lettering)
    front=rotunda+5.86
    back=rotunda-5.86
    for a,b in ((front,near),(end,back)):
        p.block(lane_wall,(a+b)*.5,.202,b-a,upper,top-upper,lime,plaster)
    p.block(lane_wall,rotunda,.202,front-back,18.883,top-18.883,lime,plaster)
    for j,z in enumerate(windows):
        if j in (5,6):
            continue
        x=lane_wall-.103
        q=(x,z)
        p.arch(q,Z,17.1,1.536,.129,lime,.093,0.,plaster,n=14)
        for s in (-1.,1.):
            p.block(x-.047,z+1.598*s,.096,.131,14.04,3.06,lime,carving)
        p.block(x-.047,z,.096,1.019,14.653,1.395,walnut,wood)
        p.block(x-.093,z,.058,.997,14.675,1.345,brass,trim)
        p.print_face(strip((x-.126,z-.479),(x-.126,z+.479),14.707,1.288),
                     'studies',(j%4+.012)*.25,.01,(j%4+.988)*.25,.99)
        p.block(x-.045,z,.047,.659,14.402,.122,bronze,fine)
        p.block(x-.073,z,.017,.422,14.453,.009,satin,trim)
    # The projecting clock is visible from both ends of the room.
    z=rotunda+2.727
    q=(lane_wall-.955,z)
    y=14.797
    p.block(lane_wall-.46,z,.88,.186,y-.122,.244,sienna,wood)
    p.arch(q,X,y,.306,.064,walnut,.109,-.109,wood,stop=tau,n=24)
    for s in (-1.,1.):
        v=(q[0],q[1]+s*.087)
        p.fan(v,X,y,.31,chalk,trim,12)
        for i in range(12):
            a=i*pi/12.
            b=(i+1)*pi/12.
            p.face((at(v,y),at((v[0]+.311*cos(a),v[1]),y-.311*sin(a)),
                    at((v[0]+.311*cos(b),v[1]),y-.311*sin(b)),at(v,y)),chalk,trim)
            t=i*tau/12.
            p.block(q[0]+.244*cos(t),v[1]+.01*s,.021,.012,y+.244*sin(t)-.017,
                    .034,iron,trim)
        for a,r in ((.627,.189),(2.583,.158)):
            p.wire((q[0],y,v[1]+s*.017),
                   (q[0]+r*cos(a)*s,y+r*sin(a),v[1]+s*.017),.011,bronze,fine,5)


def end_wall(p,z,s):
    u=(s,0.)
    x0=lane
    p.block(x0,z-.103*s,width,.206,upper,top-upper,lime,plaster)
    for d in (-2.034,2.034):
        q=(x0+d,z+.072*s)
        r=1.522
        # End windows look onto a light court. Use the daylight glass
        # in GreenLibrary.metal, independent of the warm bowl pendants.
        p.face(strip(q+along(u,-r),q+along(u,r),14.024,3.277),
               (191,200,206),trim)
        p.fan(q,u,17.301,r,(191,200,206),trim)
        p.arch(q,u,17.301,r-.016,.109,cream,.211,-.051,carving)
        for t in (-1.,1.):
            p.box(q+along(u,t*(r+.036),.073),.112,.247,14.01,3.303,
                  bisque,u,carving)
        for j in range(-3,4):
            dx=.432*j
            p.box(q+along(u,dx,.057),.033,.048,14.04,
                  3.27+(r*r-dx*dx)**.5,iron,u,fine)
        for j in range(10):
            dy=.462*j
            p.box(q+along(u,0.,.046),2.*(r*r-max(0.,dy-3.258)**2)**.5,
                  .049,14.06+dy,.024,bronze,u,fine)


def bowl(p,q,y):
    p.lathe(q,((.016,-.04),(.163,.042),(.219,.123),(.252,.348),
               (.389,.397),(.417,.502),(.07,.553)),silk,lamp,12,y)
    p.lathe(q,((.233,.32),(.279,.353),(.26,.398)),bronze,fine,12,y)
    p.lathe(q,((.389,.472),(.441,.479),(.439,.536),(.413,.546)),iron,fine,12,y)
    p.pole(q,y-.134,.131,.024,brass,7,end_radius=.067,finish=fine)
    for x in (-.257,.257):
        p.pole((q[0]+x,q[1]),y+.507,top-y-.511,.011,bronze,5,caps=False,finish=fine)


def ceiling(p):
    p.block(lane,middle,width,length,top,.234,bisque,plaster)
    # Restored laid-glass light. The opal panes sit above deep cross beams
    # painted to resemble the heavy square timbers of the early room.
    w=8.202
    z0=windows[0]-bay*.5
    z1=windows[-1]+bay*.5
    p.block(lane,(z0+z1)*.5,w,z0-z1,top-.037,.106,(181,197,206),trim)
    for s in (-1,1):
        for dx in (4.139,4.916,5.703):
            p.block(lane+s*dx,middle,.132,length,top-.337,.345,(177,147,110),plaster)
    for j in range(23):
        x=lane+(j-11)*w/22
        p.block(x,(z0+z1)*.5,.034,z0-z1,top-.09,.063,(134,143,137),carving)
    for j in range(9*9):
        p.block(lane,z0-j*bay/9,w,.041,top-.097,.066,(146,153,145),carving)
    for j in range(4):
        x=lane+(j-1.5)*w/3
        p.block(x,(z0+z1)*.5,.264,z0-z1,top-.468,.468,bisque,plaster)
        p.block(x,(z0+z1)*.5,.312,z0-z1,top-.489,.109,(191,164,127),trim)
    for j in range(12):
        z=windows[0]+bay*(.5-j)
        p.block(lane,z,width,.302,top-.547,.567,(186,159,128),plaster)
        p.block(lane,z,width,.354,top-.538,.124,bisque,trim)
        p.block(lane,z,width,.406,top-.428,.074,cream,trim)
    for z in windows:
        for s in (-1.,1.):
            bowl(p,(lane+s*4.025,z),17.12)
    # The cables and slim metal rods cross at the long direction of the room.
    for dx in (-4.28,-3.77,3.77,4.28):
        p.block(lane+dx,middle,.016,length,18.85,.017,bronze,fine)


def shelf(p,q,u,w,index,rows=7,both=False):
    """Full-height bookcases with a line of light behind the cornice."""
    d=.624 if both else .446
    h=.154+rows*.311
    p.box(q,w,d-.113,upper,h,walnut,u,wood)
    p.box(q,w,d,upper,.163,sienna,u,wood)
    p.box(q,w+.043,d+.049,upper+h,.063,honey,u,wood)
    p.box(q,w+.096,d+.116,upper+h+.056,.041,birch,u,wood)
    count=max(1,round(w/1.099))
    for j in range(count+1):
        a=q+along(u,w*(j/count-.5))
        p.box(a,.055,d,upper+.144,h-.097,birch,u,wood)
    if not both:
        a=q+along(u,0.,-.058)
        p.box(a,.155,.126,upper+h+.111,.049,silk,u,lamp)
    for side in ((-1.,1.) if both else (1.,)):
        v=np.array(u)*side
        for j in range(rows):
            y=upper+.154+j*.311
            # The shelf boards and their cast shadows stand off the spines.
            a=q+along(v,0.,d*.5-.041)
            p.box(a,w,.081,y,.026,honey,v,trim)
            b=q+along(v,0.,d*.5-.027)
            for i in range(count):
                x=w*((i+.5)/count-.5)
                book_row(p,b+along(v,x),v,w/count-.051,y+.022,.294,j,index+i)
    if not both:
        for s in (-1.,1.):
            p.box(q+along(u,w*s*.262,d*.5+.007),w*.288,.012,upper+.037,
                  .062,(103,76,51),u,trim)


def room():
    p=Library()
    north_wall(p)
    south_wall(p)
    end_wall(p,near,-1.)
    end_wall(p,end,1.)
    ceiling(p)
    for j,z in enumerate(windows):
        z=min(near-2.412,max(end+2.407,z))
        shelf(p,(left+.226,z),(0.,-1.),4.716 if j<2 else 4.839,j*22)
        if j not in (5,6):
            shelf(p,(lane_wall-.323,z),Z,4.714 if j<2 else 4.836,44+j*9)
        else:
            t=rotunda+(3.428 if j==5 else -3.428)
            shelf(p,(lane_wall-.323,t),Z,2.476,117+j*8)
    for s in (-1,1):
        for j in (-1,1):
            x=lane+j*2.694
            z=near-.232 if s<0 else end+.232
            shelf(p,(x,z),(s,0.),5.323,22+j*8+s*12)
    for j,z in enumerate((-20.62,-37.386,-46.994,-58.472)):
        for s in (-1,1):
            shelf(p,(lane+s*2.637,z),X,2.922,j*19+s*4,rows=3,both=True)
    yield from p.finish()


def lampshade(p,q,y,small=False):
    z=.514 if small else .603
    p.pole(q,y,.058,.117,bronze,9,end_radius=.077,finish=fine)
    p.pole(q,y+.041,z,.018,iron,6,caps=False,finish=fine)
    # Ivory linen shades and rolled hems over the bronze stem.
    r=.178 if small else .227
    p.lathe(q,((0.,z-.133),(r,z-.126),(r*.49,z+.084),(.0,z+.084)),
            silk,lamp,10,y)
    p.lathe(q,((r,z-.137),(r+.001,z-.121)),sienna,trim,10,y)
    p.pole(q,y+z+.076,.062,.02,brass,6,end_radius=.009,finish=fine)


def solid_chair(p,q,u,h):
    # Tapered oak legs, shallow upholstered pad and curved splat.
    for dx in (-.196,.196):
        for dz in (-.173,.178):
            a=q+along(u,dx,dz)
            p.box(a,.042,.047,upper,h+.008,honey,u,wood)
        p.box(q+along(u,dx,-.201),.043,.063,upper+h-.041,.466,birch,u,wood)
    p.box(q,.476,.474,upper+h-.061,.079,honey,u,wood)
    p.box(q,.449,.443,upper+h+.014,.056,(151,89,58),u,trim)
    for dx in (-.073,.073):
        p.box(q+along(u,dx,-.222),.099,.031,upper+h+.022,.34,birch,u,trim)
    p.box(q+along(u,0.,-.213),.487,.061,upper+h+.349,.113,birch,u,wood)


def task_chair(p,q,u,h=.443,c=leather):
    # Upholstered swivel chairs, useful contrast to the straight joinery.
    for j in range(5):
        a=j*tau/5
        v=(cos(a),sin(a))
        t=q+along(v,.293)
        p.box(q+along(v,.149),.309,.038,upper+.062,.022,ink,v,trim)
        p.box(t,.054,.045,upper,.068,iron,v,trim)
    p.pole(q,upper+.058,h-.063,.041,bronze,6,finish=metal)
    p.box(q,.477,.456,upper+h-.053,.08,c,u,wood)
    p.box(q+along(u,0.,-.202),.057,.045,upper+h,.275,ink,u,wood)
    p.box(q+along(u,0.,-.218),.44,.106,upper+h+.146,.247,c,u,wood)
    for s in (-1,1):
        p.box(q+along(u,s*.23,-.11),.026,.056,upper+h,.184,bronze,u,trim)
        p.box(q+along(u,s*.23,-.05),.042,.283,upper+h+.174,.034,walnut,u,trim)


def lounge(p,q,u):
    # Roll the cushions over a few shallow bevels. The central box and
    # back carry collision. Curved hems are only a few millimetres thick.
    p.box(q,.892,.756,upper+.089,.298,leather,u,wood)
    p.box(q,.654,.631,upper+.349,.119,(208,134,77),u,wood)
    p.box(q+along(u,0.,-.307),.657,.158,upper+.388,.431,leather,u,wood)
    for s in (-1.,1.):
        t=q+along(u,.388*s)
        p.box(t,.132,.829,upper+.331,.25,leather,u,wood)
        for d in (-.26,.263):
            p.box(t+along(u,0.,d),.081,.081,upper,.136,walnut,u,trim)
        p.wire(at(t+along(u,0.,-.395),upper+.562),
               at(t+along(u,0.,.395),upper+.562),.08,(196,116,69),trim,8)
        p.box(t+along(u,0.,.394),.142,.043,upper+.293,.308,
              (171,94,51),u,trim)
        t=q+along(u,.332*s,-.312)
        p.wire(at(t,upper+.364),at(t+along(u,0.,-.022),upper+.794),
               .012,(144,75,45),trim,5)
    p.wire(at(q+along(u,-.328,-.329),upper+.805),
           at(q+along(u,.328,-.329),upper+.805),.079,(199,122,69),trim,8)


def table(p,q,u,w,d):
    for i in (-1,1):
        for j in (-1,1):
            p.box(q+along(u,i*(w*.5-.103),j*(d*.5-.109)),.087,.09,upper,.72,
                  honey,u,wood)
        p.box(q+along(u,0.,i*(d*.5-.132)),w-.167,.051,upper+.582,.141,
              honey,u,wood)
        p.box(q+along(u,i*(w*.5-.135)),.042,d-.169,upper+.597,.126,
              honey,u,wood)
    p.box(q,w,d,upper+.695,.053,honey,u,wood)
    p.box(q,w+.023,d+.023,upper+.733,.039,birch,u,wood)
    # Narrow end caps across the grain and brass power grommets.
    for i in (-1,1):
        p.box(q+along(u,i*(w*.5-.074)),.008,d,upper+.772,.002,sienna,u,trim)
        t=q+along(u,i*w*.301)
        p.box(t,.164,.089,upper+.772,.009,bronze,u,trim)
        p.box(t,.142,.057,upper+.782,.003,ink,u,trim)


def page(p,q,u,y,color):
    """An open book with two splayed signatures, text blocks and ribbon."""
    p.box(q,.454,.288,y,.012,color,u,trim)
    p.box(q,.442,.271,y+.011,.044,cream,u,trim)
    for s in (-1.,1.):
        def pt(x,z):
            h=.056+.017*sin(x*pi/.226)
            return at(q+along(u,x*s,z),y+h)
        for i in range(4):
            a=i*.055
            b=a+.055
            p.face((pt(a,-.136),pt(b,-.136),pt(b,.136),pt(a,.136)),chalk,trim)
        for j in range(8):
            z=-.061+.018*j
            a=.048
            b=.171-(.032 if j==7 else 0.)
            p.face((pt(a,z),pt(b,z),pt(b,z+.002),pt(a,z+.002)),bronze,trim)
    p.box(q+along(u,0.,.069),.008,.223,y+.057,.004,cardinal,u,trim)


def stations(p,q):
    # High worktops on telescoping steel legs at both ends of Lane.
    frame=(191,190,177)
    screen=(48,56,59)
    for dx in (-1.236,1.236):
        t=q+along(X,dx)
        p.box(t,.06,1.371,upper+.016,.049,frame,X,metal)
        p.box(t,.095,.108,upper+.046,1.038,frame,X,metal)
    p.box(q,2.727,1.286,upper+.977,.063,oak,X,wood)
    p.box(q,2.694,.063,upper+.746,.943,(146,145,137),X,trim)
    for side in (-1,1):
        for j in (-1,1):
            t=q+along(X,j*.68,side*.219)
            p.box(t,.615,.047,upper+1.215,.368,ink,X,trim)
            p.box(t+along(X,0.,side*.024),.585,.011,upper+1.23,.333,screen,X,trim)
            p.box(t+along(X,0.,-side*.079),.064,.192,upper+1.307,.041,ink,X,trim)
            p.box(t+along(X,0.,side*.255),.419,.155,upper+1.043,.015,ink,X,trim)
            p.box(t+along(X,.287,side*.244),.05,.081,upper+1.04,.027,ink,X,trim)

def chairs(p):
    # Rows also drive the people and free places. u is the width of a
    # chair and the left normal of u points from its back to the desk.
    for kind,x,z,dx,dz,_,_ in seats['lane']:
        pt=(x,z)
        u=(dz,-dx)
        if kind=='lounge':
            lounge(p,pt,u)
        elif kind=='oak':
            solid_chair(p,pt,u,.426)
        elif kind=='swivel':
            task_chair(p,pt,u)
        elif kind=='screen':
            task_chair(p,pt,u,.707,(114,118,113))
            p.pole(pt,upper+.269,.026,.195,bronze,9,finish=fine)
        else:
            raise ValueError(kind)


def furnishings():
    p=Library()
    # The restored reference shelving makes small rooms within the long
    # volume. Leave the route opposite the clock completely open.
    for s in (-1,1):
        for z in (-16.682,-62.383):
            stations(p,(lane+s*2.48,z))
        for z in (-29.173,-51.124):
            q=(lane+s*2.439,z)
            u=(0.,s)
            p.box(q,.764,.707,upper+.087,.388,sienna,u,wood)
            p.box(q,.827,.734,upper+.441,.067,birch,u,wood)
            lampshade(p,q,upper+.511)
            book(p,q+along(u,-.236,.041),u,upper+.511,.202,moss)
        # Side desks face one another across the room. One pair is
        # equipped for consulting oversize material just inside the door.
        for k,z in enumerate((-23.413,-34.305,-55.654)):
            q=(lane+s*3.599,z)
            table(p,q,Z,2.684,1.223)
            for d in (-.869,.869):
                lampshade(p,q+along(Z,d),upper+.773,True)
            if k==1 and s<0:
                page(p,q+along(Z,.64,.305),Z,upper+.775,cardinal)
            elif k==0 and s>0:
                page(p,q+along(Z,.659,-.305),Z,upper+.775,moss)
            else:
                book(p,q+along(Z,.628,-.298),Z,upper+.775,.238,moss)
            if k==2 and s<0:
                page(p,q+along(Z,-.642,-.284),Z,upper+.775,ebony)
    for j,z in enumerate((-25.288,-32.587,-54.318)):
        q=(lane,z)
        table(p,q,X,2.703,1.412)
        lampshade(p,q,upper+.773)
        page(p,q+along(X,.729,.379),(.985,.173),upper+.775,moss)
        for k in range(3):
            t=.211*cos(k*3.)
            book(p,q+along(X,-.675,-.366),(cos(t),sin(t)),upper+.776+.044*k,
                 .249,(cardinal,moss,ebony)[k])
    # The window end directly across from the arch gives a long view
    # down both sides of the reading room.
    for j in (-1,1):
        q=(lane-3.652,rotunda+2.211*j)
        table(p,q,X,2.303,1.216)
        lampshade(p,q,upper+.773)
        page(p,q+along(X,-.487,.298*j),(j,0.),upper+.774,cardinal)
    chairs(p)
    yield from p.finish()
