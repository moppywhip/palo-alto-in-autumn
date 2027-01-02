"""The two glazed entrances and the cross-directional stair in the Hive."""
from math import ceil

import numpy as np
from PIL import Image, ImageDraw

from coda import (
    bay, birch, ceiling, centre, cream, glass, label, lamp, landing, left,
    level, model, north, pane, right, sash, silver, south, trim, wood)
from pieces import strip, typeset

red = (163,31,39)
edge = (121,20,26)
chalk = (215,211,197)
frame = 'powder coated metal'
# Register the two lower galleries with the transoms. Pull the last
# floor down from the upper mullion to leave headroom under the roof.
floors = (level,.89,4.79,8.34)
west,east = -10.66,-1.024
back,front = -12.345,-4.19
start,end = -10.33,-6.205
half = .941
flights = ((west,east),(east,west),(west,east))
steps = 22
decks = (
    (-22.1,west,north,south),(east,3.39,north,south),
    (west,east,north,back),(west,east,front,south),
)


def portal(p,z,side):
    head = level+2.49
    # The source has seven rows of painted glass. Use real mullions and
    # leave the two central lights clear below the first transom.
    lights = (level,head,.89,2.86,4.79,6.73,8.72,ceiling)
    for j in range(11):
        x = left+j*bay
        sill = head if j==5 else level-.07
        p.box((x,z),.074,.139,sill,ceiling-sill,sash)
    for h in lights[1:]:
        p.box((centre,z),right-left,.123,h-.03,.061,sash)
    for s in (-1,1):
        p.box((centre+s*3.*bay,z),bay*4,.123,level-.03,.061,sash)
    for j in range(10):
        x = left+j*bay
        sill = head if j in (4,5) else level
        p.face(strip((x+.011,z),(x+bay-.011,z),sill,ceiling-sill),pane,glass)
    p.box((centre,z),bay*2,.211,head-.045,.138,silver)
    p.box((centre,z+side*.116),.234,.079,head-.051,.109,(31,32,31))
    p.box((centre,z),bay*2,.215,level-.03,.036,silver)
    for s in (-1,1):
        door = model()
        pivot = centre+s*(bay-.054)
        mid = (centre+pivot)*.5
        pull = centre+s*.132
        door.face(strip((centre,z),(pivot,z),level+.047,head-level-.089),pane,glass)
        for x in (centre+s*.031,pivot-s*.024):
            door.box((x,z),.052,.075,level+.015,head-level-.076,sash)
        for y,h in ((level+.015,.134),(head-.16,.107)):
            door.box((mid,z),bay-.082,.069,y,h,sash)
        # Stainless D pulls and the horizontal bar on the lobby side.
        door.pole((pull,z+side*.132),level+.725,.922,.018,silver,8)
        for y in (level+.827,level+1.545):
            door.tube((pull,y,z),(pull,y,z+side*.129),.015,silver,6)
        h = level+1.013
        bar = z-side*.118
        door.tube((pull,h,bar),(pivot-s*.096,h,bar),.027,silver,8)
        for x in (pull,pivot-s*.096):
            door.tube((x,h,bar),(x,h,z),.019,silver,6)
        yield from door.hinged((pivot,z),s*side)


def facades():
    p = model()
    plaque = Image.new('RGB',(600,215),(65,69,66))
    typeset(plaque,'CoDa',(30,24,173,82),cream,'Arial Bold')
    typeset(plaque,'Computing and Data Science',(31,125,532,39),cream,'Arial')
    typeset(plaque,'389  JANE STANFORD WAY',(32,179,241,16),cream,'Arial',12)
    p.palette('name',plaque,label)
    for z,side in ((north,-1),(south,1)):
        yield from portal(p,z,side)
        x = centre+side*1.5*bay
        p.box((x,z+side*.061),1.105,.055,level+1.28,.41,sash)
        p.run((x,z),(side,0.),1.074,level+1.292,.382,'name',.093)
    yield from p.finish()


def walk():
    p = model()
    for h in floors[1:]:
        for a,b,z,t in decks:
            p.face(((a,h,t),(b,h,t),(b,h,z),(a,h,z)),chalk,landing)
    # Each tread ends on the same slanted stringer. The risers stay
    # parallel to the ends of the opening on all three flights.
    for j,(a,b) in enumerate(flights):
        for k in range(steps):
            h = floors[j]+(floors[j+1]-floors[j])*(k+1)/steps
            points = []
            for i,s in ((k,1),(k+1,1),(k+1,-1),(k,-1)):
                points.append((a+(b-a)*i/steps,h,start+(end-start)*i/steps+half*s))
            p.face(points if b>a else points[::-1],(206,182,147),landing)
    yield from p.finish()


def perforations():
    """Original binary rows of open slots on the red stair sides."""
    im = Image.new('RGBA',(600,240),(*red,255))
    dots = ImageDraw.Draw(im)
    for j,code in enumerate(b'CO DA 389 '):
        for k in range(40):
            x,y = 15*k+7,24*j+12
            length = 8 if (code>>(7-k%8))&1 else 3
            dots.rounded_rectangle((x-3,y-length,x+3,y+length),3,fill=(*red,0))
    return im


def stair(p,j):
    a,b = flights[j]
    lo,hi = floors[j:j+2]
    direction = 1 if a<b else -1
    def at(t,h,s=0.):
        return (a+t*(b-a),h,start+t*(end-start)+s)
    for k in range(steps):
        x = k/steps
        low = lo+(hi-lo)*x
        top = lo+(hi-lo)*(k+1)/steps
        p.face((at(x,low,-half),at(x,low,half),at(x,top,half),at(x,top,-half)),
               (180,137,92),wood)
        p.box((a+x*(b-a)+.013*direction,start+x*(end-start)),.026,2*half,
              top-.008,.012,(91,78,62),finish=trim)
    p.face((at(0,lo-.194,-half),at(1,hi-.194,-half),
            at(1,hi-.194,half),at(0,lo-.194,half)),red,frame)
    for s in (-1,1):
        def side(low,high,out=0.):
            z = s*(half+out)
            return [at(0,lo+low,z),at(1,hi+low,z),at(1,hi+high,z),at(0,lo+high,z)]
        p.face(side(-.198,.247),red,frame)
        p.print_face(side(.238,1.131),'red screen',right=4.)
        p.face(side(1.122,1.166),edge,frame)
        for k in range(9):
            x = k/8
            y = lo+x*(hi-lo)
            p.tube(at(x,y+.953,s*half),at(x,y+.953,s*(half-.09)),.016,red,5,caps=False)
            if k in (0,4,8):
                p.tube(at(x,y+.17,s*half),at(x,y+1.158,s*half),.018,edge,6)
        for h,r,shift,color in ((.953,.024,-.09,silver),(1.164,.021,0.,red)):
            p.tube(at(0,lo+h,s*(half+shift)),at(1,hi+h,s*(half+shift)),r,color,8)


def railing(p,a,b,y):
    n = ceil(np.linalg.norm(np.subtract(b,a))/1.18)
    for q in np.linspace(a,b,n+1):
        p.pole(q,y,1.06,.024,cream,6,caps=False)
    for h,r in ((.13,.019),(1.06,.032)):
        p.tube((a[0],y+h,a[1]),(b[0],y+h,b[1]),r,cream,7,caps=False)
    p.face(strip(a,b,y+.101,.937),pane,glass)


def suspended_glass(p):
    """Five glass supports for Fathom, clear of the interleaved flights.

    Model the suspension and frosted glass only. The painted imagery and
    the interactive projections are outside the scope of the model.
    """
    for x,z,y,w,h,frost in (
        (-8.433,-4.803,4.591,2.511,2.307,171),
        (-5.362,-4.719,7.763,2.239,2.102,93),
        (-3.034,-4.699,3.813,2.901,2.416,138),
        (-7.582,-11.847,7.281,3.436,3.318,131),
        (-4.296,-11.763,5.817,2.531,2.217,181),
    ):
        a,b = (x-w*.5,y,z),(x+w*.5,y,z)
        c,d = (x+.021,y-h,z),(x-.021,y-h,z)
        p.face((a,b,c,d),(79,255,frost),glass)
        for start,end in ((a,b),(b,c),(d,a)):
            p.tube(start,end,.014,silver,5,caps=False,finish=trim)
        for i in (-1,1):
            u = x+i*w*.398
            p.pole((u,z),y,ceiling-y,.006,silver,5,caps=False,finish=trim)
            p.box((u,z),.061,.058,y-.082,.121,sash,finish=trim)


def gallery(p,j):
    h = floors[j]
    for a,b,z,t in decks:
        p.box(((a+b)*.5,(z+t)*.5),b-a,t-z,h-.242,.23,chalk,finish='plaster')
    for z in (back,front):
        railing(p,(west,z),(east,z),h)
    for x in (west,east):
        spans = [(back,front)]
        if x==flights[j-1][1]:
            # Arriving and departing stair openings occupy opposite ends
            # of each landing. Only the approach is open at the top.
            spans = [(back,end-half),(end+half,front)]
            if j<len(flights):
                spans[:1] = [(back,start-half),(start+half,end-half)]
        for lo,hi in spans:
            railing(p,(x,lo),(x,hi),h)
    # Oak-lined reveals and a frosted office frontage behind the rail.
    pitch = (south-north)/8.
    high = (floors[j+1]-.24 if j<len(floors)-1 else ceiling)-h
    for x,sign in ((-14.36,1),(3.183,-1)):
        for i in range(8):
            z = north+pitch*(i+.5)
            color = (81,92,91) if i%3 else (129,145,140)
            p.box((x,z),.111,pitch,h,high,color,finish='smoked glass')
            p.box((x+.08*sign,z-.5*pitch),.206,.086,h,high,birch,finish=wood)
            if i%3==1:
                u = x+.125*sign
                p.pole((u,z+.608),h+.77,.603,.014,silver,6)
                for t in (.819,1.321):
                    p.box((x+.081*sign,z+.608),.103,.024,h+t,.019,silver)
        p.box((x+.081*sign,(south+north)*.5),.128,south-north,h+high-.123,.123,
              birch,finish=wood)
    for z in (north+.89,south-.89):
        p.box((-5.36,z),14.26,.047,h+.008,.894,cream,finish='plaster')
        p.box((-5.36,z),14.31,.149,h+.895,.046,birch,finish=wood)


def room():
    p = model()
    p.palette('red screen',perforations(),frame,.65)
    p.maps['red screen'].update(alphaMode='MASK',alphaCutoff=.49)
    for i in range(3):
        stair(p,i)
        gallery(p,i+1)
    suspended_glass(p)
    # Baffles and narrow recessed light bars along the long axis.
    for x in np.linspace(-13.84,3.21,64):
        p.box((x,-8.3),.084,12.759,ceiling-.11,.105,birch,finish=wood)
    for z in (-11.56,-8.32,-5.08):
        p.box((-4.43,z),14.337,.081,ceiling-.14,.03,(244,230,186),finish=lamp)
    # Close the sides of the occupied route, leaving the survey intact
    # on the outside of both wings.
    for z in (north+.008,south-.008):
        p.box((-15.98,z),12.242,.119,level-.02,ceiling-level,
              (215,206,184),finish='plaster')
    p.box((3.294,-8.31),.131,12.889,level-.04,ceiling-level+.07,
          (225,221,204),finish='plaster')
    p.box((-22.077,-8.31),.146,12.889,level-.04,ceiling-level+.07,
          (205,186,156),finish='plaster')
    # A low timber platform follows the inaccessible underside of the
    # first flight. Leave the axis across the two courts clear.
    for i in range(2,10):
        x = west+.267+.525*i
        z = start+(end-start)*(x-west)/(east-west)
        h = min(.754,.207*i-.199)
        p.box((x,z),.523,2.041,level-.015,h,(169,115,72),finish=wood)
    yield from p.finish()
