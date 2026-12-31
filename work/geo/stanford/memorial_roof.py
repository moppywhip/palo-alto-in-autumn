"""Open trusses and curved fir-lined roofs of the four arms.

The inner skin follows the pitches of the campus roof. Dimensions and
members are reconstructed from views from the nave and choir.
"""
from math import sin, cos, pi, tau, sqrt
import numpy as np

from pieces import strip, along, unit
from memorial_room import (Room, X, line, pairs, point, crossing, pier, apsis, wings,
                           gold, limestone, shade, brass, walnut, mahogany, oak, pitch,
                           sand, fir, detail, metal, timber, carved)
from memorial_arch import rosette, gilt, great

board='fir boards'
milk='memorial lamp_glass'
plaster='drum plaster'
bronze=(87,57,35)
frame=(60,35,23)


def beam(p,a,b,w,d,c=walnut,material=timber):
    """A rectangular rafter with both ends cut square to the grain."""
    a,b=np.array(a),np.array(b)
    v=unit(b-a)
    left=np.array([-v[2],0.,v[0]]) if abs(v[1])<.9999 else np.array([1.,0.,0.])
    left=unit(left)
    up=unit(np.cross(v,left))
    ring=[s*w*.5*left+t*d*.5*up for s,t in [(-1,-1),(1,-1),(1,1),(-1,1)]]
    p.face(a+ring,c,material)
    p.face(b+ring[::-1],c,material)
    for i in range(4):
        q,r=ring[i-1],ring[i]
        p.face([a+q,b+q,b+r,a+r],c,material)


def pendant(p,q,y,top,k=1.):
    """Gilt ribs cradle six round opal shades and the lower glass bowl."""
    def lamp(colour,path,c,n=24):
        p.lathe(q,[(k*r,y+k*h) for r,h in path],colour,c,n)
    lamp((249,216,152),[(.002,-1.113),(.18,-1.094),(.295,-1.03),
                         (.382,-.952),(.405,-.82),(.393,-.43)],milk)
    lamp(bronze,[(.398,-.91),(.46,-.865),(.455,-.793),(.413,-.764),(.446,-.734),
                 (.551,-.508),(.646,-.471),(.672,-.391),(.792,-.294),
                 (.771,.412),(.76,.556),(.822,.611),(.777,.692),
                 (.695,.725),(.65,.686),(.117,.873),(.098,.968)],metal)
    lamp((255,221,167),[(.444,-.756),(.555,-.505)],milk)
    for a in line(0.,tau*11/12,11):
        u=(cos(a),sin(a))
        def pin(r,h):
            return point(q+along(u,k*r),y+k*h)
        p.tube(pin(.449,-.796),pin(.576,-.461),.027*k,bronze,5,caps=False,finish=metal)
        p.tube(pin(.822,.62),pin(.112,.945),.024*k,brass,5,caps=False,finish=metal)
        p.tube(pin(.124,.95),pin(.034,1.571),.013*k,bronze,4,caps=False,finish=metal)
    for i in range(6):
        a=i*tau/6+pi/6
        u=(cos(a),sin(a))
        centre=q+along(u,.784*k)
        v=(u[1],-u[0])
        p.arc(centre,v,y+.122*k,.312*k,.071*k,.038*k,brass,metal,
              -.061*k,tau,n=16)
        p.arc(centre,v,y+.122*k,.002*k,.314*k,.024*k,(249,223,169),milk,end=tau,n=16)
        # A second sliver of light around the rim reads from directly below.
        p.arc(centre,v,y+.122*k,.269*k,.024*k,.055*k,(234,189,107),metal,end=tau,n=16)
    lamp(brass,[(.005,-1.292),(.086,-1.215),(.045,-1.149),(.155,-1.116),(.18,-1.077)],metal)
    p.pole(q,y+.84*k,top-y-.84*k,.042*k,bronze,8,caps=False,finish=metal)
    for f in (.25,.666):
        h=y+(top-y)*f
        p.lathe(q,[(.049*k,h-.122),(.103*k,h),(.106*k,h+.06),(.056*k,h+.091)],brass,metal,12)


def truss(p,z):
    # Twin corbels spring from each wall, with a raised tie at the centre.
    for s in (-1,1):
        x=7.37*s
        def timber_at(a,h,b,j,w,d,c=walnut):
            beam(p,(a*s,h,z),(b*s,j,z),w,d,c)
        p.block(x,z,.46,.655,12.95,.9,walnut,timber)
        p.block(6.534*s,z,2.04,.527,13.601,.394,walnut,timber)
        p.block(6.481*s,z,2.11,.632,13.953,.095,brass,metal)
        p.block(5.694*s,z,.41,.527,13.286,.968,oak,timber)
        for side in (-1,1):
            q=(5.696*s,z+.266*side)
            rosette(p,q,(side,0.),13.684,.187,.012,brass)
        timber_at(7.336,13.65,.0,19.166,.41,.58)
        timber_at(7.19,13.41,.0,18.82,.454,.068,oak)
        timber_at(5.694,14.,3.011,16.069,.326,.27)
        timber_at(7.315,12.879,5.66,13.794,.346,.33)
        timber_at(3.875,16.59,1.633,15.946,.281,.209,oak)
        beam(p,(5.575*s,14.194,z),(5.575*s,14.829,z),.227,.239,oak)
    p.block(0.,z,6.366,.34,15.83,.37,oak,timber)
    p.block(0.,z,6.539,.384,15.827,.051,brass,metal)
    p.block(0.,z,.322,.304,15.647,3.344,walnut,timber)
    for side in (-1,1):
        for x in (0.,-2.843,2.843):
            rosette(p,(x,z),(side,0.),16.016,.164,.198,brass)
    p.rod((-6.54,z),(6.54,z),13.715,.044,frame,metal)
    p.block(0,z,.22,.22,13.615,.201,brass,metal)


def nave_ceiling(p):
    gable=crossing+pier+.605
    rear=27.925
    for s in (-1,1):
        # Leave a cove for the line of light between the tops of the
        # columns and the splayed soffit below the clerestory roof.
        p.block(s*7.706,(gable+rear)*.5,.564,rear-gable,13.12,.611,frame,timber)
        p.block(s*7.272,(gable+rear)*.5,.351,rear-gable,13.137,.197,mahogany,timber)
        p.block(s*7.416,(gable+rear)*.5,.35,rear-gable,13.332,.119,(241,160,85),milk)
        def soffit(x,z,d=0.):
            return (x*s,19.423-.763*x-d,z)
        p.face([soffit(0.,gable),soffit(7.883,gable),soffit(7.883,rear),
                soffit(0.,rear)],fir,board)
        for x in (2.92,5.64,7.35):
            beam(p,soffit(x,gable,.084),soffit(x,rear,.084),.23,.25,mahogany)
        for z in line(gable,rear,24):
            beam(p,soffit(.036,z,.01),soffit(7.493,z,.01),.085,.15,frame)
        for z,bottom,colour in ((gable+.115,15.33,sand),(rear-.106,12.601,pitch)):
            # Separate the triangular gable ends from the outer tiled roof.
            extent=5.455 if bottom>13.42 else 7.81
            p.face([(0.,bottom,z),(extent*s,bottom,z),soffit(extent,z,-.143),
                    soffit(0.,z,-.143)],colour,timber)
    p.block(0,(gable+rear)*.5,.39,rear-gable,19.085,.37,mahogany,timber)
    for z in (3.37,8.81,14.252,19.69,25.13):
        truss(p,z)
    for z in (3.37,11.532,19.69):
        pendant(p,np.array((0.,z)),10.726,19.13,1.014)


def fan_roof(p,at,u,r,run):
    """Barrel ends and the half-cones joining them over the galleries."""
    toward=(-u[1],u[0])
    def local(x,d):
        return at+along(u,x,d)
    def level(x):
        return 18.502-.822*x
    def edge(a,w=r,drop=0.):
        return point(local(w*cos(a),-w*sin(a)),level(w)-drop)
    def rake(x,z,d=0.):
        return point(local(x,z),level(abs(x))-d)
    for a,b in pairs(line(0.,pi,14)):
        p.face([edge(a,.12),edge(a),edge(b),edge(b,.12)],fir,board)
        p.face([edge(a,r,.31),edge(b,r,.31),edge(b),edge(a)],frame,timber)
        for x in (.67,3.156,5.91,r-.023):
            beam(p,edge(a,x,.148),edge(b,x,.148),.237,.237,mahogany)
        for t in (a,(a+b)*.5):
            beam(p,edge(t,.0,.08),edge(t,r,.08),.127,.186,walnut)
    for a in line(0.,pi,7):
        beam(p,edge(a,.0,.309),edge(a,r,.309),.345,.45,walnut)
        beam(p,edge(a,r,.261),edge(a,3.367,1.176),.228,.213,oak)
        beam(p,edge(a,6.8,.462),edge(a,5.62,1.958),.168,.179,mahogany)
        beam(p,edge(a,5.62,1.911),edge(a,5.62,.29),.184,.179,mahogany)
        p.pole(local(5.634*cos(a),-5.634*sin(a)),11.853,1.375,.102,walnut,8,finish=timber)
    p.lathe(at,[(.105,17.06),(.45,17.407),(.68,17.822),(.64,18.586)],oak,timber,24)
    for s in (-1,1):
        p.face([rake(0.,0.),rake(s*r,0.),rake(s*r,run),rake(0.,run)],fir,board)
        p.face([rake(s*r,0.),rake(s*r,run),rake(s*r,run,.34),rake(s*r,0.,.34)],frame,timber)
        for x in (0.,3.09,5.647,r-.006):
            if s<0 and not x:continue
            beam(p,rake(s*x,0.,.11),rake(s*x,run,.11),.241,.245)
        for z in line(0.,run,4 if run<5 else 7):
            beam(p,rake(0.,z,.074),rake(s*r,z,.074),.113,.139,frame)
        peak=run-.077
        p.face([point(local(0.,peak),15.212),point(local(s*4.082,peak),15.212),
                rake(s*4.082,peak,-.134),rake(0.,peak,-.134)],mahogany,timber)
    for z in (0.,run-.69):
        for s in (-1,1):
            beam(p,rake(0.,z,.36),rake(s*r,z,.36),.395,.426,walnut)
            beam(p,rake(0.,z,.436),point(local(s*3.433,z),15.291),.354,.356,oak)
            beam(p,point(local(5.038*s,z),12.204),point(local(7.585*s,z),11.851),.26,.32)
            beam(p,point(local(5.117*s,z),12.184),rake(5.117*s,z,.451),.258,.306)
            beam(p,rake(s*7.429,z,.227),point(local(5.094*s,z),12.376),.227,.316,oak)
        p.block(*local(0.,z),6.63,.38,15.179,.292,walnut,timber,u)
        p.rod(local(-6.44,z),local(6.44,z),12.463,.049,frame,metal)
        p.pole(local(0.,z),12.319,3.072,.058,bronze,8,finish=metal)


def pendentives(p):
    """Develop the four winged figures over the curved triangular panels.

    Each side shares its end vertices with the next. Each of the two
    halves of the wing meets on the seam over the corner pier.
    """
    from memorial_art import picture, mosaic
    # Left wing, right wing, head, cloud. Each study is a different figure.
    studies=[('drum', (553,369), [(83,206),(175,338),(94,281),(28,339)]),
             ('drum', (553,369), [(478,153),(408,6),(464,57),(535,43)]),
             ('archangels',(978,652),[(297,28),(438,67),(358,51),(322,136)]),
             ('archangels',(978,652),[(541,67),(673,28),(614,49),(650,134)])]
    for side in range(4):
        a=side*.5*pi
        u=(cos(a),sin(a))
        for sign in (-1.,1.):
            name,scale,uv=studies[(side+int(sign<0))%4]
            key=picture(p,name,mosaic)
            L,R,C,B=np.asarray(uv)/scale
            def curve(t,v):
                b=t*sign*pi*.25
                ca,sa=cos(b),sin(b)
                spring=great+sqrt(max(.0,6.662**2-min(6.562,6.957*abs(sa)/ca)**2))
                phi=v*.5*pi
                r=6.639+(6.975/ca-6.639)*(1.-sin(phi))
                y=spring+(15.864-spring)*sin(.868*phi)
                xyz=point((0.,crossing)+along(u,r*sa,r*ca),y)
                tip=R if sign>0 else L
                top=C+(tip-C)*(1-t)
                base=B+(tip-B)*(1-t)
                color=(1.-v)*base+v*top
                return xyz,color
            for t,s in pairs(line(0.,1.,18)):
                for h,k in pairs(line(0.,1.,10)):
                    pts=[curve(t,h),curve(s,h),curve(s,k),curve(t,k)]
                    p.art[key].append(tuple(zip(*(pts if sign>0 else pts[::-1]))))


def dome(p):
    q=(0.,crossing)
    pendentives(p)
    p.lathe(q,[(6.87,15.321),(6.594,15.402),(6.544,15.572),(6.479,15.606),
               (6.416,15.694),(6.379,15.809),(6.433,15.916),(6.496,16.024),
               (6.413,16.079),(6.445,16.191),(6.619,16.269),(6.789,16.383),
               (6.804,16.534),(6.704,16.541),(6.71,16.667),(6.998,16.816),
               (7.,19.014),(6.883,19.216),(6.757,19.276),(6.681,19.447),
               (6.749,19.525),(6.741,19.62),(6.47,19.737),(6.392,19.837),
               (6.491,19.939),(6.48,20.076),(6.233,20.127),(6.145,20.26)],
            limestone,plaster,96)
    for y,r in ((15.614,6.478),(15.999,6.449),(16.483,6.771),(19.361,6.716),
                (19.931,6.433),(20.225,6.157)):
        p.band(q,r,y,.086,gold,metal,n=96)
    for i in range(96):
        a=tau*i/96
        def trim(b):
            return (q[0]+6.971*cos(b),q[1]+6.971*sin(b))
        gilt(p,strip(trim(a+tau/96),trim(a),16.93,.464),i*2/3.,(i+1)*2/3.)
        v=(sin(a),-cos(a))
        if i%4==0:
            # Small gold roundels recall the row picked out in light.
            t=trim(a)
            p.arc(t,v,18.275,.001,.418,.112,(252,216,135),milk,end=tau,n=20)
            p.arc(t,v,18.275,.409,.111,.144,gold,metal,.006,tau,n=20)
            rosette(p,t,v,18.275,.411,.179,brass)
        q2=q+along(v,0.,6.445)
        p.block(*q2,.25,.121,19.616,.159,shade,carved,v)
    # The lantern rests inside the taller exterior slate roof. The
    # radial ribs frame a much brighter leaded disc at its centre.
    p.lathe(q,[(6.178,20.16),(6.061,20.383),(5.602,20.747),(4.809,21.17),
               (4.06,21.506),(3.22,21.766),(2.852,21.821),(2.714,21.998)],
            (180,173,133),plaster,96)
    p.lathe(q,[(3.273,21.652),(3.005,21.62),(2.881,21.537),(2.79,21.549),
               (2.63,21.733),(2.712,21.86),(2.573,22.135)],brass,metal,96)
    p.lathe(q,[(2.588,22.096),(2.512,22.186),(1.61,22.267),(.192,22.331)],
            (214,232,249),milk,96)
    for i in range(32):
        a=tau*i/32
        def at(r):
            return np.add(q,(cos(a)*r,sin(a)*r))
        p.tube(point(at(.027),22.234),point(at(2.712),22.091),.034,brass,6,
               caps=False,finish=metal)
        if not i%2:
            p.tube(point(at(3.006),21.616),point(at(5.831),20.33),.033,gold,6,
                   caps=False,finish=metal)
    p.lathe(q,[(.009,21.614),(.157,21.824),(.297,21.924),(.27,22.369)],bronze,metal,20)


def hammerbeams(p,at,u):
    """Short carved beam ends and the iron ties radiating from the collar."""
    y=12.142
    def here(t,d):
        return at+along(u,cos(t)*d,-sin(t)*d)
    p.lathe(at,[(.002,y-.246),(.104,y-.187),(.111,y-.124),(.216,y-.082),
                (.219,y+.087),(.114,y+.164),(.073,y+.356)],bronze,metal,16)
    p.lathe(at,[(.151,y-.151),(.174,y-.113),(.223,y-.082),
                (.222,y-.04)],brass,metal,20)
    for t in line(0.,pi,7):
        sideways=along(u,sin(t),cos(t))
        for d,r in ((4.71,.055),(4.88,.088),(5.041,.113)):
            g=here(t,d)
            p.pole(g,y-.068,.147,r,bronze,8,finish=metal)
        p.rod(at,here(t,5.047),y,.03,bronze,metal,7)
        g=here(t,6.33)
        p.box(g,.523,3.146,y-.187,.473,mahogany,sideways,timber)
        p.box(g,.576,2.97,y-.217,.048,walnut,sideways,timber)
        for d,h in ((4.862,.054),(5.61,.089),(6.783,.027)):
            p.box(here(t,d),.555,.093,y-.214,.538,bronze,sideways,metal)
            p.pole(here(t,d),y-.273,h+.037,.131,brass,10,finish=metal)
        p.box(here(t,5.241),.304,.529,y+.224,.943,walnut,sideways,timber)
        beam(p,point(here(t,4.927),y+.266),point(here(t,5.514),13.525),.17,.22,oak)
        beam(p,point(here(t,7.543),10.68),point(here(t,6.354),y-.184),.33,.316,mahogany)
        p.box(here(t,7.311),.651,.478,11.316,.563,oak,sideways,timber)
        face=here(t,4.792)
        rosette(p,face,sideways,y+.052,.181,.092,brass,9)
        for k in (-1.,1.):
            off=(-sideways[1]*k,sideways[0]*k)
            rosette(p,here(t,5.219),off,y+.047,.197,.283,brass,10)
        p.box(here(t,5.239),.413,.608,12.962,.083,brass,sideways,metal)


def sanctuary_spots(p):
    # Pin spots set into the lower order of the arch. Their black housings
    # are set slightly behind its reveal when viewed from the nave.
    for i,t in enumerate(line(.407,pi-.407,28)):
        u=(cos(t),sin(t))
        def at(r,z):
            return np.array((r*u[0],great+r*u[1],crossing-pier-z))
        a,b=at(6.675,.47),at(6.523,.594)
        p.tube(a,b,.066,frame,8,finish=detail)
        p.tube(b,at(6.504,.608),.055,(250,223,172) if i%3!=1 else pitch,
               8,finish=milk if i%3!=1 else detail)
    for side in (-1.,1.):
        # Short consoles underneath the tie ends at the arch.
        g=np.array((side*6.124,-18.267))
        p.block(*g,1.142,.382,11.769,.409,mahogany,timber)
        p.block(*g,1.164,.433,11.804,.049,oak,timber)
        rosette(p,g,X,11.967,.164,.204,brass)
        p.rod(g,(0.,apsis),12.094,.023,bronze,metal)


def ceilings():
    p=Room()
    nave_ceiling(p)
    fan_roof(p,(0.,apsis),X,7.88,crossing-pier-.525-apsis)
    hammerbeams(p,(0.,apsis),X)
    sanctuary_spots(p)
    for s,w in wings:
        hammerbeams(p,(s*w,crossing),(0.,s))
        fan_roof(p,(s*w,crossing),(0.,s),7.835,w-pier-.525)
        pendant(p,(11.863*s,crossing),9.664,18.2,.755)
    dome(p)
    yield from p.finish()
