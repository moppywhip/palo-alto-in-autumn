"""Dining along the two faces of Tresidder Memorial Union."""
import numpy as np

from green_library_garden import hoop, bicycle, Library
from old_union_court import panel, letter, lit
from old_union_site import (axis, origin, point, radial, circle, terrain, stone, iron,
                            trim, bronze, timber)
from pieces import along, strip, unit


# The two-storey south wing turns on this axis, midway along the east patio.
south = np.array([.946401,-.322994])
north = np.array([.00336,.999994])
sand = (185,161,124)
wine = (136,29,47)


def columns(p):
    for i,q in enumerate(((-124.079,-111.498),(-118.939,-113.252),
                          (-108.66,-116.76),(-103.521,-118.513),
                          (-129.219,-109.744),(-134.36,-107.99),
                          (-100.30,-134.51))):
        q = np.array(q)
        d = -south if i<6 else north
        a = unit(d+along(d,0.,1.))
        y = terrain()(q)+.132
        h = 15.969-y
        p.box(q,.372,.372,y-.09,h+.101,wine,a,trim)
        p.box(q,.389,.389,y-.107,.17,(133,120,101),a,trim)
        for k in range(4):
            u = along(a,np.cos(k*np.pi*.5),np.sin(k*np.pi*.5))
            span = strip(q+along(u,-.185,.188),q+along(u,.185,.188),y+.065,h-.065)
            name = i if k%2==0 else 7
            p.print_face(span,'wrap',(name+.014)/8.,.002,(name+.986)/8.,.998)


def placard(p,q,d,which,y):
    # Freestanding folding menu boards, set back from the entrance.
    for side in (-1.,1.):
        u = d*side
        a,b = q+along(u,0.,.23),q+along(u,0.,.018)
        for k in (-1.,1.):
            p.beam(point(a+u*.285*k,y-.051),point(b+u*.285*k,y+.934),
                   u,.043,.036,sand,'wood')
        p.box(b,.64,.047,y+.914,.052,timber,d,'wood')
        low = q+along(u,0.,.215)
        high = q+along(u,0.,.033)
        face = (point(low-.274*u,y+.103),point(low+.274*u,y+.103),
                point(high+.274*u,y+.913),point(high-.274*u,y+.913))
        p.print_face(face,'boards',which*.5+.002,.003,which*.5+.498,.996)


def storefronts(p):
    columns(p)
    # One illustration per lit bay. Leave the others as the original
    # reflective glass. In particular the long clerestories stay dark.
    for a,b,y,h,v in (
        ((-120.013,-109.092),(-124.789,-107.462),13.041,15.985,3),
        ((-125.855,-107.098),(-130.460,-105.527),13.880,16.094,1),
        ((-108.747,-112.937),(-113.769,-111.223),12.848,15.792,2),
        ((-97.084,-129.653),(-97.064,-123.863),12.848,15.792,2),
        ((-97.127,-142.524),(-97.108,-136.995),12.870,15.814,1),
        ((-125.396,-90.942),(-120.266,-92.689),13.233,16.177,1),
        ((-130.995,-89.035),(-126.216,-90.663),13.847,16.391,1),
        ((-113.914,-94.853),(-109.030,-96.516),12.910,15.854,2),
        ((-96.604,-100.639),(-91.139,-100.632),12.848,15.792,2),
        ((-84.381,-100.654),(-79.176,-100.648),12.848,15.792,3)):
        panel(p,a,b,y+.058,h-.051,v,.019)
    # Small fascia boards in the shadow of the balcony.
    for q,d,y,w,text in (((-134.314,-87.904),south,16.383,3.061,3),
                         ((-122.831,-91.815),south,15.738,1.763,4),
                         ((-133.79,-104.369),-south,16.131,3.061,3),
                         ((-128.157,-106.313),-south,15.687,1.692,4)):
        r = q+along(d,0.,.168)
        for side in (-1.,1.):
            bracket = q+along(d,w*.357*side,.083)
            p.box(bracket,.064,.153,y,.239,iron,d,bronze)
        p.box(r,w+.309,.067,y-.092,.446,iron if text==3 else (108,49,32),d,'wood')
        letter(p,r+along(d,0.,.036),d,text,w,y,.25)
    for q,d,side in (((-125.62,-108.36),-south,0),((-121.44,-110.07),-south,1),
                     ((-98.338,-129.38),north,0),((-125.407,-89.38),south,1)):
        placard(p,np.array(q),d,side,terrain()(q)+.104)
    # The two-line lettering on the opaque wall by the Oak Lounge.
    letter(p,(-155.237,-101.457),south,6,2.246,16.118,.276)
    letter(p,(-155.237,-101.457),south,7,2.196,15.882,.143)
    for x,z in ((-104.358,-116.224),(-110.72,-115.487),
                 (-123.947,-110.122),(-129.176,-108.312)):
        p.pole([x,z],16.511,.391,.011,iron,5,finish=bronze)
        p.pole([x,z],16.449,.123,.187,(92,53,34),8,end_radius=.068,finish=bronze)
        p.pole([x,z],16.394,.063,.117,(239,183,95),8,end_radius=.178,finish=lit)


def fuchsia(p,q,y,seed):
    rng = np.random.default_rng(seed)
    p.pole(q,y-.077,.483,.412,sand,12,end_radius=.541,finish=stone)
    p.pole(q,y+.385,.073,.563,(194,175,142),12,finish=stone)
    p.pole(q,y+.457,.01,.504,(73,58,42),12,finish=trim)
    for j,d in enumerate(circle(28)):
        u = np.array([-d[1],d[0]])
        a = q+d*rng.uniform(.318,.516)
        h = rng.uniform(.492,.639)
        b = a+d*.129
        green = (59+rng.integers(0,42),rng.integers(87,130),56)
        p.face((point(q,y+.461),point(a-.166*u,y+h),point(b,y+h-.086),
                point(a+.171*u,y+h-.048)),green,'yucca leaf')
        if j%4==1:
            p.face((point(a-.148*u,y+h),point(a+.152*u,y+h),
                    point(b+.091*u,y+.232),point(b-.093*u,y+.159)),green,'yucca leaf')
        for k in range(2):
            c = ((213,85,88),(244,222,196),(179,135,184))[(seed+k)%3]
            t = a+k*.088*u-d*rng.uniform(.033,.187)
            p.face((point(t-.052*u,y+h-.024),point(t-.037*d,y+h+.077),
                    point(t+.052*u,y+h-.018),point(t+.081*d,y+h+.023)),c,trim)


def fieldstone(p,q,r,start,stop):
    # Two staggered courses on the shallow arc by the tables. Follow
    # the slope on both faces of the wall so no stones hover at the kerb.
    rng = np.random.default_rng(551)
    grade = terrain()
    count = int((stop-start)*r/.382)
    a = np.linspace(start,stop,count+1)
    for row in range(2):
        seam = a.copy()
        seam[1:-1] += rng.uniform(-.012,.014,count-1)+row*.034
        for left,right in zip(seam,seam[1:]):
            mid = (left+right)*.5
            d = radial(mid+np.pi/2)
            at = q+radial(mid)*(r+rng.uniform(-.017,.024))
            y = grade(at)
            shade = rng.choice([(112,100,86),(149,133,121),(111,102,87),
                                (84,83,78),(151,116,95),(144,132,110),(129,116,93)])
            p.box(at,r*(right-left)+.007,.265,y+.204*row-.041,.277,shade,d,'stone')
        if row==0:
            continue
        for left,right in zip(a[::2],a[2::2]):
            mid = (left+right)*.5
            at = q+radial(mid)*r
            y = grade(at)
            p.box(at,r*(right-left)+.027,.292,y+.433,.069,
                  (158,144,126),radial(mid+np.pi/2),stone)


def garden(p):
    grade = terrain()
    fieldstone(p,np.array([-124.62,-145.57]),4.719,-1.406,1.265)
    fieldstone(p,np.array([-97.665,-82.275]),3.829,-2.832,.493)
    for i,q in enumerate(((-120.408,-142.219),(-110.763,-118.943),
                          (-99.288,-122.446),(-94.503,-91.486))):
        fuchsia(p,np.array(q),grade(q)+.118,24+i)
    # Low bowls follow the curve below the spiral. Leave its foot open.
    for i,a in enumerate(np.linspace(-3.4,-1.911,5)):
        q = np.array([-115.886,-116.715])+3.022*radial(a)
        fuchsia(p,q,grade(q)+.123,53+i)
    for centre,d in (((-101.116,-132.262),north),((-98.456,-96.728),south)):
        for i,body in enumerate(((84,113,119),(57,104,84),(98,89,74))):
            q = centre+along(d,.574*(i-1))
            y = grade(q)+.109
            p.box(q,.537,.497,y-.049,.897,body,d,'painted metal')
            p.box(q,.557,.556,y+.829,.163,(66,62,57),d,bronze)
            p.box(q+along(d,0.,.279),.401,.009,y+.867,.084,(27,28,26),d,trim)
            p.box(q+along(d,0.,.249),.202,.009,y+.632,.134,(189,190,169),d,trim)


def bikes():
    # Use the same rails, locks and bicycle models as the library racks.
    p = Library()
    p.axis,p.origin = axis,origin
    colours = ((52,70,96),None,(186,150,115),(134,54,56),None,(44,98,91))
    for i,c in enumerate(colours):
        q = np.array([-135.55,-78.286])+.816*i*south
        height = terrain()(q)+.123
        hoop(p,q,along(south,0.,1.),height)
        if c:
            u = radial(1.245+.039*np.sin(7.244*i))
            bicycle(p,q+along(u,.024,.116),u,height,c,urban=i%2==0)
    yield from p.finish()
