"""Shriram upper entrances, lower garden walls and open two-flight stair."""
from math import ceil

import numpy as np
from PIL import Image

from pieces import typeset, along
from shriram import (
    west, east, north, south, left, right, base, deck, walk, fine)

sand = (218,207,186)
concrete = (192,183,165)
reveal = (142,131,113)
bronze = (92,63,49)
glass = (72,93,98)
steel = (108,113,109)
bright = (177,180,172)
joint = (112,101,84)
landing = 7.977
start,turn,second,lip = 195.91,202.34,204.37,208.69
# The railing sits inboard of the cast stringer. Keep the stringer in
# the stair footprint in plan. A rail perched on the very edge leaves
# a diagonal shortcut between the walk below and the top landing.
inset = .258


def bay(p,center,direction,width,y,doors=False):
    """Red-bronze frames, transom and sidelights. +depth faces the garden."""
    def block(offset,w,z,d,b,h,color=bronze,finish='bronze'):
        here = center+along(direction,offset,z)
        p.box(here,w,d,y+b,h,color,direction,finish)

    block(0.,width,.017,.041,0.,3.59,glass,'glass')
    for h,t in ((0.,.134),(2.47,.107),(3.55,.111)):
        block(0.,width,.059,.068,h,t)
    if not doors:
        block(0.,width,.069,.083,.30,.096)
        block(0.,width+.15,.094,.198,.06,.225,sand,'limestone')
    posts = [-width*.5,width*.5]
    if doors:
        posts.extend([-1.02,1.02])
        block(0.,.109,.092,.10,0.,2.47)
        for sign in (-1,1):
            block(sign*.508,.928,.082,.091,0.,.213)
            block(sign*.131,.037,.216,.035,.83,.537,bright,fine)
            for h in (.843,1.34):
                block(sign*.131,.027,.15,.143,h,.029,bright,fine)
        # The low square power-door control on the adjoining jamb.
        block(width*.5+.253,.134,.087,.048,.93,.168,steel,fine)
        block(width*.5+.253,.092,.113,.016,.957,.096,bright,fine)
    else:
        posts.extend([-width/6.,width/6.])
    for i in posts:
        block(i,.091,.058,.094,0.,3.623)


def wall(p,a,b,stations,entries):
    """Cast spandrel and rhythmic piers below the existing arches."""
    a,b = np.array(a),np.array(b)
    length = np.linalg.norm(b-a)
    direction = (b-a)/length
    p.box((a+b)*.5+along(direction,0.,-.087),length,.174,
          base-.065,deck-base+.065,concrete,direction,'concrete')
    for i,(u,v) in enumerate(zip(stations,stations[1:])):
        here = a+along(direction,(u+v)*.5)
        bay(p,here,direction,v-u-.735,base,i in entries)
        stripe = a+along(direction,u,.006)
        p.box(stripe,.016,.022,base,deck-base,joint,direction,fine)
        if i%2==0:
            p.box(stripe,.136,.14,base+2.36,.178,steel,direction,fine)
            p.box(stripe+along(direction,0.,.066),.118,.055,base+2.376,
                  .144,(247,224,176),direction,'gallery lamp_glass')


def plaque(p):
    """Two lines on the shallow ashlar band over the west doors."""
    label = Image.new('RGB',(1024,112),sand)
    ink = (74,57,49)
    typeset(label,'SHRIRAM CENTER',(267,10,490,43),ink,spacing=14)
    typeset(label,'BIOENGINEERING & CHEMICAL ENGINEERING',(18,65,988,34),ink,spacing=9)
    p.palette('shriram name',label,'gallery print')
    # Face east. The label is over the pier between the two sets of doors.
    p.run((-268.953,202.28),(0.,-1.),3.916,14.774,.428,'shriram name')


def return_arch(p):
    """Close the bay from the garden arcade to the outermost corner pier."""
    inner,outer = -269.654,-268.974
    spring,soffit = 13.70,15.382
    p.box((-269.314,213.382),.68,1.06,deck,soffit-deck,sand,finish='limestone')
    p.box((-269.314,213.382),.766,1.137,10.93,.10,concrete,finish='limestone')
    # Same rise and raised limestone trim as the adjoining segmental arches.
    curve = np.linspace(-1.,1.,17)
    z = 215.712+1.8*curve
    y = spring+.95*(1.-curve**2)
    for a,b,h,k in zip(z,z[1:],y,y[1:]):
        for x in (inner,outer):
            p.face([(x,h,a),(x,k,b),(x,soffit,b),(x,soffit,a)],sand,'limestone')
        p.face([(inner,h,a),(inner,k,b),(outer,k,b),(outer,h,a)],concrete,'limestone')
        x = outer+.025
        p.face([(x,h,a),(x,k,b),(x,k+.22,b),(x,h+.22,a)],(236,222,197),'limestone')
    p.box((outer+.026,215.71),.071,4.658,15.27,.10,concrete,finish='limestone')


def arcade(p):
    # The north and west window axes follow the column spacing upstairs.
    wall(p,(west,north),(east,north),[0.,4.781,9.69,14.601,east-west],{0})
    wall(p,(west,south),(west,north),[0.,2.89,8.43,13.97,19.52,south-north],{3})
    wall(p,(east,north),(east,south),[0.,5.24,10.55,15.86,21.17,south-north],{0})
    # The south retaining wall is the back of the planter, returning at
    # the stair. The side windows stop shy of this corner.
    p.box(((west+east)*.5,south+.097),east-west,.194,base-.066,
          deck-base+.066,sand,finish='limestone')
    for x in np.linspace(west,east,12)[1:-1]:
        p.box((x,south-.003),.017,.015,base,deck-base,joint,finish=fine)
    p.box(((west+east)*.5,south-.014),east-west,.029,base+.05,
          .178,reveal,finish='concrete')
    # Upper public thresholds. The source supplies the gallery floors,
    # openings, frames and stone spandrels but no door leaves or handles.
    for z in (193.96,205.05):
        bay(p,(-272.005,z),(0.,-1.),3.864,deck,True)
    bay(p,(-287.87,210.41),(1.,0.),3.776,deck,True)
    for x in (-261.62,-241.98,-222.34):
        bay(p,(x,182.618),(1.,0.),3.267,deck,True)
    plaque(p)
    # Continue the gallery slab out to the projected southern colonnade.
    p.box((-290.62,215.587),43.31,4.962,15.382,.331,sand,finish='limestone')
    return_arch(p)
    for x in np.linspace(-312.26,-268.98,9)[:-1]:
        p.box((x+.283,215.30),.018,4.334,15.378,.008,reveal,finish=fine)
        center = (x+2.705,215.46)
        p.pole(center,15.341,.046,.171,bronze,12,finish=fine)
        p.pole(center,15.329,.014,.139,(252,231,193),12,finish='gallery lamp_glass')
    for x in (-312.064,-269.186):
        guard(p,(x,213.15),(x,217.852),15.716,15.716)
    guard(p,(-312.064,217.852),(-269.186,217.852),15.716,15.716)


def guard(p,a,b,h,k):
    """Steel cap, square stanchions, intermediate rail and thin cables."""
    a,b = np.array(a),np.array(b)
    n = ceil(np.linalg.norm(b-a)/1.52)
    for u in np.linspace(0.,1.,n+1):
        pos = a+u*(b-a)
        y = h+u*(k-h)
        p.box(pos,.046,.046,y-.047,1.111,steel,finish='steel')
        p.box(pos,.106,.106,y,.026,steel,finish=fine)
    for level in range(1,10):
        y = level*.106
        p.tube((a[0],h+y,a[1]),(b[0],k+y,b[1]),.015 if level==5 else .009,
               steel,6,caps=False,finish='steel' if level==5 else fine)
    p.tube((a[0],h+1.063,a[1]),(b[0],k+1.063,b[1]),.034,bright,8,
           finish='steel')


def slab(p,a,b,h,k):
    """Exposed inclined soffit and concrete stringers over the lower path."""
    shade = (169,160,143)
    p.face([(left-.081,h-.307,a),(right+.081,h-.307,a),(right+.081,k-.307,b),
            (left-.081,k-.307,b)],shade,'concrete')
    for x,sign in ((left,-1),(right,1)):
        x0 = x+.081*sign
        inner = x-sign*(inset+.047)
        p.face([(inner,h-.165,a),(inner,k-.165,b),(inner,k+.053,b),(inner,h+.053,a)],
               concrete,'concrete')
        p.face([(x0,h-.307,a),(x0,k-.307,b),(x0,k+.053,b),(x0,h+.053,a)],
               concrete,'concrete')
        p.face([(inner,h+.053,a),(inner,k+.053,b),(x0,k+.053,b),(x0,h+.053,a)],
               sand,'concrete')
        if a in (start,second):
            p.face([(inner,h-.307,a),(x0,h-.307,a),(x0,h+.053,a),(inner,h+.053,a)],
                   concrete,'concrete')


def flight(f,p,a,b,low,high,count):
    run = (b-a)/(count-1)
    step = (high-low)/count
    for i in range(count):
        z = a+run*i
        y = low+step*(i+1)
        f.face([(left,y-step,z),(left,y,z),(right,y,z),(right,y-step,z)],
               concrete,walk)
        if i<count-1:
            platform(f,z,z+run,y)
        # Flush cast-in dark inserts at the leading edges.
        p.face([(left+.315,y+.003,z+.034),(left+.315,y+.003,z+.067),
                (right-.315,y+.003,z+.067),(right-.315,y+.003,z+.034)],
               joint,fine)
    slab(p,a,b,low+step,high)
    if a==second:
        p.face([(left-.081,low-.307,a),(right+.081,low-.307,a),
                (right+.081,low+step-.307,a),(left-.081,low+step-.307,a)],
               concrete,'concrete')
    for x in (left+inset,right-inset):
        guard(p,(x,a),(x,b),low+step,high)
        # Lower hand grasp, projecting beyond the flight with turned ends.
        inside = x+(.132 if x<left+.5 else -.132)
        for z,h in ((a,low+step),(b,high)):
            p.tube((x,h+.811,z),(inside,h+.863,z),.017,steel,6,caps=False)
        path = [(inside,low+.889,a-.273),(inside,low+step+.889,a-.273),
                (inside,low+step+.889,a),(inside,high+.889,b),
                (inside,high+.889,b+.271),(inside,high+.766,b+.271)]
        for u,v in zip(path,path[1:]):
            p.tube(u,v,.021,bright,8,caps=False)


def platform(f,a,b,y):
    f.face([(left,y,a),(left,y,b),(right,y,b),(right,y,a)],sand,walk)


def stair(f,p):
    flight(f,p,start,turn,base,landing,22)
    flight(f,p,second,lip,landing,deck,15)
    for a,b,y in ((turn,second,landing),(lip,south,deck)):
        platform(f,a,b,y)
        slab(p,a,b,y,y)
        for x in (left+inset,right-inset):
            guard(p,(x,a),(x,b),y,y)
    for x in (left+.063,right-.063):
        p.box((x,(turn+second)*.5),.19,.31,base,landing-base-.26,concrete,
              finish='concrete')
    # The guard follows only the edge of the drop, ending at the stair.
    points = [(left+inset,south+.083),(west-.088,south+.083),
              (west-.088,north-.084),(east+.088,north-.084),
              (east+.088,south+.083),(right-inset,south+.083)]
    for a,b in zip(points,points[1:]):
        guard(p,a,b,deck,deck)
