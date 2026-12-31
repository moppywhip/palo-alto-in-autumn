"""West Portal, circulation desk, Grand Stair and Peterson galleries.

The lower floor passes beneath the continuous upper gallery at the west
end of the staircase. Only the flight itself changes floor levels. Both
levels use the multi-storey walkway detail in CampusWalk.
"""
from math import cos, sin, pi, tau

import numpy as np

from green_library_print import checker
from green_library_site import (
    Library, X, Z, at, arches, door, entry, upper, rotunda, tinted, brass,
    bronze, carving, cardinal, chalk, cream, ebony, fine, glass, iron,
    landing, lamp, lettering, marble, metal, oak, pane, plaster, sand, satin,
    shadow, sienna, silk, stone, trim, walnut, wood)
from pieces import along, strip

lime=(230,213,180)
bisque=(216,194,158)
clay=(166,99,73)
brass_light=(231,190,119)
sash=(91,66,43)
return_wall=-12.815
first=-16.49
flights=(11,11,11)
run=.362
rise=(upper-entry)/sum(flights)
pause=1.365
last=first-run*sum(flights)-pause*(len(flights)-1)
half=3.53
aisle=8.204
across=5.86
lane_wall=-16.578
south_wall=13.739
far=-53.238
left=-28.56
near=-12.86
end=-66.788


def steps():
    z=first
    index=0
    for j,count in enumerate(flights):
        for k in range(count):
            h=entry+rise*(index+1)
            d=run+(pause if k==count-1 and j<len(flights)-1 else 0.)
            yield index,h,z,d
            z-=d
            index+=1


def floors():
    p=Library()
    p.palette('lobby',checker((149,83,64),(165,149,126)),landing,.32)
    p.palette('marquetry',checker((173,105,81),(215,189,151)),landing,.238)
    def tile(key,lo,hi,a,b,h,scale):
        p.mat(.5*(lo+hi),.5*(a+b),hi-lo,b-a,h,key,repeat=((hi-lo)/scale,(b-a)/scale),
              start=(lo/scale,-b/scale))
    tile('lobby',-16.35,16.34,return_wall,door,entry,3.296)
    tile('lobby',-aisle,aisle,first,return_wall,entry,3.296)
    for j,h,z,d in steps():
        p.slab(0.,z-d*.5,2*half,d,h,tinted((167,117,86),.984+.027*sin(j*8.)),landing)
        p.face(strip((-half,z),(half,z),h-rise,rise),(147,106,81),landing)
    # Solid faces in the slots either side of the stair. The joint along
    # each axis uses one continuous chart through the four passages.
    def upstairs(x0,x1,z0,z1):
        tile('marquetry',x0,x1,z0,z1,upper,6.12)
    upstairs(-aisle,aisle,first,return_wall)
    upstairs(-aisle,-half,last,first)
    upstairs(half,aisle,last,first)
    upstairs(-aisle,aisle,far,last)
    for a,b in ((lane_wall,-aisle),(aisle,south_wall)):
        upstairs(a,b,rotunda-across,rotunda+across)
    yield from p.finish()


def line(p,a,b,h,y,c,kind=trim):
    p.face(strip(a,b,y,h),c,kind)


def wall(p,a,b,y,height,c=lime,thickness=.202,base=True):
    p.beam(a,b,y,height,thickness,c,plaster)
    if base:
        p.beam(a,b,y,.304,thickness+.075,(145,104,75),wood)
        p.beam(a,b,y+.304,.056,thickness+.096,sand,trim)
    for high,h,depth,k in ((height-.39,.061,.049,bisque),
                           (height-.30,.171,.148,cream),
                           (height-.129,.117,.237,chalk)):
        p.beam(a,b,y+high,h,thickness+depth,k,trim)


def leaf(p,q,u,w,base,h):
    """Fixed panel doors for the offices outside the playable rooms."""
    p.box(q,w,.125,base,h,walnut,u,wood)
    for s in (-1,1):
        p.box(q+along(u,s*(.5*w-.036),.068),.073,.049,base,h,oak,u,trim)
    for r in (.41,1.52):
        d=.582 if r<1 else 1.207
        p.box(q+along(u,0.,.072),w-.292,.02,base+r-d*.5,d,sienna,u,trim)
        for sign in (-1,1):
            p.box(q+along(u,0.,.077),w-.191,.024,base+r+sign*d*.5,.039,oak,u,trim)
            p.box(q+along(u,sign*(w-.232)*.5,.077),.046,.024,base+r-d*.5,d,oak,u,trim)


def office(p,q,u,y,title):
    # Walnut casing with an arched fanlight.
    for s in (-1,1):
        x=q+along(u,.588*s,.0)
        leaf(p,x,u,1.162,y,2.293)
        p.box(q+along(u,1.23*s),.157,.231,y,2.399,sienna,u,wood)
        p.box(q+along(u,.146*s,.136),.036,.054,y+.797,.446,satin,u,fine)
    p.box(q,2.622,.209,y+2.297,.118,oak,u,wood)
    p.fan(q,u,y+2.397,1.101,(121,119,98),trim)
    p.arch(q,u,y+2.397,1.106,.181,sienna,.116,-.02,wood)
    p.arch(q,u,y+2.397,1.117,.036,satin,.126,kind=trim)
    for j in range(1,6):
        a=j*pi/6.
        t=q+along(u,1.103*cos(a),.036)
        p.wire(at(q+along(u,0.,.036),y+2.4),at(t,y+2.4+1.103*sin(a)),.014,bronze)
    p.sign(q+along(u,0,.126),u,1.713,y+2.53,title,title,tint=ebony,ink=satin,h=.249)


def pendant(p,x,z,bottom,top,r=.508):
    """Milk glass drum lamp with brass seams and finial."""
    p.pole((x,z),bottom+.203,top-bottom-.194,.016,bronze,6,finish=fine)
    p.pole((x,z),bottom,.259,r,silk,16,finish=lamp)
    for h in (0.,.168,.261):
        p.pole((x,z),bottom+h-.021,.037,r+.009,brass,16,caps=False,finish=fine)
    p.pole((x,z),bottom-.131,.149,.043,bronze,8,end_radius=.101,finish=fine)


def standard(p,q,y,top,r=.354):
    """Moulded bases, taper and curling water leaves on plaster shafts."""
    p.lathe(q,((r*1.38,y),(r*1.38,y+.118),(r*1.282,y+.136),
               (r*1.24,y+.24),(r*1.105,y+.29),(r*1.121,y+.357),
               (r*1.01,y+.391),(r*.899,top-.699),(r*.95,top-.649),
               (r*.944,top-.602),(r*1.184,top-.407),(r*1.43,top-.169)),
            cream,plaster,14)
    p.box(q,r*2.884,r*2.884,top-.171,.102,lime,X,carving)
    p.box(q,r*3.134,r*3.134,top-.075,.078,chalk,X,carving)
    for j in range(10):
        a=tau*j/10
        u=(cos(a),sin(a))
        lo=q+along(u,r*.902)
        mid=q+along(u,r*1.13)
        up=q+along(u,r*1.399)
        for s in (-1.,1.):
            p.face((at(lo,top-.627),at(mid+along(u,0.,s*r*.269),top-.402),
                    at(up,top-.198),at(mid+along(u,r*.13),top-.308)),
                   chalk if s>0 else sand,carving)
        p.pole(up,top-.265,.076,.045,cream,5,end_radius=.066,caps=False,finish=carving)


def monitor(p,q,u,y):
    p.box(q,.28,.208,y,.023,iron,u,trim)
    p.box(q,.061,.073,y,.356,iron,u,trim)
    p.box(q,.568,.062,y+.161,.345,iron,u,trim)
    p.box(q+along(u,0.,.034),.526,.01,y+.183,.298,(67,85,98),u,trim)
    p.box(q+along(u,0.,.202),.418,.139,y+.008,.02,iron,u,trim)


def book(p,q,u,y,w=.267,c=cardinal):
    p.box(q,w,w*1.358,y,.043,c,u,trim)
    p.box(q+along(u,.005),w-.011,w*1.301,y+.005,.031,chalk,u,trim)
    for x in (-.3,.26):
        p.box(q+along(u,x*w),.004,w*1.29,y+.044,.003,tinted(c,1.37),u,trim)
    p.box(q+along(u,0.,-.232*w),w*.443,w*.068,y+.044,.002,satin,u,trim)


def desk(p):
    # A low octagon between the two check lanes, with a break for staff
    # on the inner side. Every face gets the same recessed oak panelling.
    verts=((-2.03,-5.323),(2.03,-5.323),(3.25,-6.16),(3.25,-7.663),
           (2.03,-8.502),(.43,-8.502),(-.43,-8.502),(-2.03,-8.502),
           (-3.25,-7.663),(-3.25,-6.16),(-2.03,-5.323))
    for i,(a,b) in enumerate(zip(verts,verts[1:])):
        if i==5:
            continue
        v=np.subtract(b,a)
        d=np.linalg.norm(v)
        u=v/d
        q=np.add(a,b)*.5
        p.box(q,d,.271,entry,.98,(139,83,45),u,wood)
        for h,w,t,c in ((.02,.412,.156,walnut),(.178,.344,.058,oak),
                       (.819,.323,.072,sienna),(.982,.41,.071,oak),
                       (1.047,.443,.035,(192,143,90))):
            p.box(q,d+.095,w,entry+h,t,c,u,wood)
        for side in (1.,-1.):
            p.box(q+along(u,-.139,side*.287),d+.063,.49,entry+.731,.062,
                  (155,111,71),u,wood)
        panels=max(2,round(d/.644))
        for k in range(panels):
            x=d*((k+.5)/panels-.5)
            p.box(q+along(u,x,.144),d/panels-.088,.035,entry+.278,.488,sienna,u,trim)
            p.box(q+along(u,x,.151),d/panels-.155,.053,entry+.319,.403,oak,u,trim)
    for x in (-1.455,1.414):
        monitor(p,(x,-7.998),X,entry+.796)
        for j in range(3):
            book(p,(x+.479,-8.455),(.974,.227),entry+1.083+j*.046,.22,
                 ((76,107,94),(96,72,53),cardinal)[j])
        p.block(x,-5.34,.33,.178,entry+1.084,.043,bronze,trim)
        p.block(x,-5.34,.027,.03,entry+1.109,.171,brass,fine)
        p.sign((x,-5.34),X,.468,entry+1.209,'help','Information',
               tint=cream,ink=ebony,h=.13)
    p.sign((0.,-5.166),X,1.716,entry+.35,'welcome','Green Library',tint=walnut,
           ink=satin,h=.37)
    for sign in (-1,1):
        for dx in (3.701,6.116):
            x=dx*sign
            p.block(x,-7.02,.336,1.29,entry,.916,sand,metal)
            p.block(x,-7.02,.348,1.34,entry+.898,.118,(101,91,76),metal)
            p.block(x,-6.703,.211,.343,entry+1.013,.028,iron,trim)
            p.block(x,-6.604,.104,.041,entry+1.041,.007,(95,171,105),trim)
        # Short gate wings leave a 1.45 m clear passage in each lane.
        x=sign*4.119
        p.block(x,-7.32,.525,.036,entry+.192,.593,pane,glass)
        p.block(x,-7.32,.52,.041,entry+.794,.029,brass,fine)


def foyer():
    p=Library()
    # Warm checkerboard hall, low-pitched arcade and flanking offices.
    depth=door-return_wall
    mid=(return_wall+door)*.5
    p.block(0.,mid,32.63,depth,11.072,.189,cream,plaster)
    for sign in (-1,1):
        wall(p,(sign*16.091,return_wall),(sign*16.091,door),entry,4.302)
        wall(p,(sign*aisle,return_wall),(sign*16.091,return_wall),entry,4.302)
        wall(p,(sign*aisle,first),(sign*aisle,return_wall),entry,4.841)
        office(p,(sign*15.862,mid),(0.,sign),entry,'Library Offices')
        office(p,(sign*12.41,return_wall+.224),X,entry,'Staff')
        x=sign*6.743
        for z in (-3.029,-10.881):
            standard(p,(x,z),entry,10.442,.291)
        p.block(x,mid,.876,depth,10.409,.733,bisque,plaster)
        for z in (-4.69,-9.206):
            pendant(p,sign*11.338,z,10.225,11.08,.433)
        for z in (-4.41,-9.742):
            pendant(p,sign*5.373,z,10.127,11.08,.444)
        for j in range(2):
            q=(sign*12.19,-4.78-j*5.068)
            p.block(*q,2.455,.551,entry+.376,.109,sienna,wood)
            for dx in (-1.04,1.04):
                p.block(q[0]+dx,q[1],.147,.468,entry,.415,walnut,wood)
            p.block(*q,2.42,.553,entry+.455,.088,(108,124,95),trim)
    for mid in arches:
        p.sign((mid,door-.324),(-1.,0.),.507,entry+3.536,'exit','EXIT',
               tint=(56,101,86),ink=chalk,h=.189)
    for x in (-14.23,14.2):
        p.sign((x,door-.292),(-1.,0.),1.51,8.272,'directions','BING WING',
               ('Lane Reading Room','Level   2'),bronze,satin)
    p.block(0.,return_wall,16.508,.428,10.83,.924,cream,plaster)
    # Side openings and a wide, low elliptical arch framing the stair.
    for s in (-1,1):
        x=3.612*s
        standard(p,(x,return_wall),entry,9.548,.305)
        p.block(x,return_wall,1.001,.604,9.471,1.61,lime,plaster)
        p.vault((s*5.998,return_wall),X,9.155,1.891,11.133,.488,cream)
    for j in range(20):
        def arch(t):
            a=pi*t/20
            x=3.186*cos(a)
            y=9.492+1.285*sin(a)
            return ((x,y,return_wall+.283),(x,11.1,return_wall+.283),
                    (x,11.1,return_wall-.283),(x,y,return_wall-.283))
        a,b=arch(j),arch(j+1)
        for i,k in ((0,1),(2,3),(3,0)):
            p.face((a[i],a[k],b[k],b[i]),cream,plaster)
    for s in (-1,1):
        p.sign((s*3.612,return_wall+.316),X,.939,9.696,'gallery 2',
               'LEVEL  2',('Lane Reading Room',),bronze,satin)
        p.block(s*5.863,first,.1,.35,entry,4.894,bisque,plaster)
        wall(p,(s*3.473,first-.124),(s*aisle,first-.124),entry,4.901)
        office(p,(s*5.893,first+.124),X,entry,'Stacks')
        # Raised mullioned reveals at the foot of the grand flight.
        p.block(s*7.927,return_wall,.571,.61,entry,3.885,lime,plaster)
    pendant(p,0.,-6.906,10.242,11.077,.785)
    desk(p)
    yield from p.finish()


def rail(p,q,u,length,y):
    """Gallery guard, turned posts and a continuous walnut handrail."""
    for t,h,b,c in ((0.,.122,.223,sand),(.125,.085,.172,cream),
                   (.951,.094,.151,bronze),(1.043,.068,.165,walnut)):
        p.box(q,length,b,y+t,h,c,u,wood if t>1 else plaster)
    count=round(length/.179)
    for j in range(count):
        t=length*((j+.5)/count-.5)
        if j%7==0:
            p.box(q+along(u,t),.153,.142,y+.195,.768,sienna,u,wood)
        else:
            p.box(q+along(u,t),.039,.039,y+.194,.777,bronze,u,fine)


def flight_trim(p):
    for s in (-1.,1.):
        x=half*s
        p.block(x+.105*s,(first+last)*.5,.212,first-last,entry,upper-entry,cream,plaster)
        rail(p,(x+.105*s,(first+last)*.5),Z,first-last,upper)
        # Stainless steel posts return at the two broad pauses.
        previous=None
        for j,h,z,d in steps():
            q=(x-s*.247,z-.062)
            t=(q[0],h+.928,q[1])
            if previous is not None:
                p.wire(previous,t,.036,(174,164,141),metal,8)
                p.wire(np.subtract(previous,(0.,.053,0.)),
                       np.subtract(t,(0.,.053,0.)),.019,silk,lamp,6)
            if j%3==0 or d>run or j==32:
                p.pole(q,h,.923,.027,(156,145,121),7,finish=metal)
                p.pole(q,h,.039,.073,bronze,8,finish=fine)
            previous=t
            if d>run or j==32:
                previous=(q[0],h+.928,z-d+.06)
                p.wire(t,previous,.036,(174,164,141),metal,8)
                p.pole((previous[0],previous[2]),h,.923,.027,(159,147,121),
                       7,finish=metal)
        p.block(x-.109*s,first-.111,.251,.264,entry,1.093,sand,marble)
        p.block(x-.109*s,first-.111,.284,.291,entry+1.072,.094,sienna,wood)
    rail(p,(0.,first+.13),X,half*2+.42,upper)
    for j,h,z,d in steps():
        p.block(0.,z-.027,half*2,.065,h-.014,.018,(214,195,162),trim)
        p.slab(0.,z-.089,half*2,.018,h+.003,(110,73,55))
        for x in (-3.256,3.256):
            p.slab(x,z-.5*d,.319,d,h+.003,(206,186,151))
    for a,b in ((-aisle,-half),(half,aisle)):
        p.block((a+b)*.5,(last+first)*.5,b-a,first-last,11.439,.274,cream,plaster)
    p.block(0.,(first+return_wall)*.5,2*aisle,return_wall-first,
            11.304,.403,cream,plaster)


def stair_hall():
    p=Library()
    flight_trim(p)
    # The public gallery continues across the landing and around the well.
    wall(p,(-aisle,return_wall+.13),(aisle,return_wall+.13),upper,8.484)
    office(p,(0.,return_wall-.124),(-1.,0.),upper,'Special Collections')
    p.block(0.,(return_wall+rotunda+across-.431)*.5,2*aisle,
            return_wall-rotunda-across+.431,20.17,.376,lime,plaster)
    for s in (-1,1):
        x=s*aisle
        wall(p,(x,rotunda+across),(x,return_wall),upper,8.476)
        axis=(0.,s)
        for j in range(5):
            z=-15.52-4.589*j
            standard(p,(s*4.097,z),upper,18.148)
            # Daylight along the high inner face of each light court.
            y=upper+3.149
            p.block(x-s*.145,z,2.85,.195,y,3.58,(189,180,148),plaster,axis)
            p.block(x-s*.26,z,2.592,.073,y+.116,3.385,(216,214,197),trim,axis)
            for k in range(-2,3):
                p.block(x-s*.307,z+.491*k,.027,.072,y+.098,3.398,bronze,fine,axis)
            for k in range(7):
                p.block(x-s*.293,z,2.653,.061,y+.07+k*.577,.031,bronze,fine,axis)
            if j<4:
                p.block(s*4.079,z-2.295,1.126,4.614,18.145,.612,cream,plaster)
            p.block(s*4.079,z,1.104,.839,18.75,1.467,lime,plaster)
            if j>0:
                pendant(p,s*5.965,z+1.027,16.634,20.168,.448)
    for j in range(6):
        z=-13.591-j*4.523
        p.block(0.,z,2*aisle,.324,19.697,.582,bisque,plaster)
        p.block(0.,z,2*aisle,.419,19.784,.164,cream,carving)
    for x in (-3.114,0.,3.114):
        p.block(x,-24.621,.233,23.53,19.978,.211,cream,carving)
    for j in range(3):
        pendant(p,0.,-19.232-5.859*j,17.201,20.13,.643)
    yield from p.finish()
