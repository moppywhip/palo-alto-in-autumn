"""Covered counter and outdoor study tables at 571 Escondido Mall.

The curved roof and the end walls are the original campus survey.
The operating shutters, canopy, service bays and furniture fit those
openings. The terrace meets the high landing of the library steps.
"""
from math import cos, sin, tau

import numpy as np
import shapely as sh
from PIL import Image, ImageDraw

from green_library_court import patch
from green_library_escondido import dark, steel, high, outward, ramp_edge, recycle
from green_library_print import grain
from green_library_site import (
    Library, X, Z, at, survey, seats, tinted, brass, bronze, chalk,
    fine, glass, iron, landing, lamp, lettering, metal, oak, pane,
    satin, sienna, stone, trim, walnut, wood)
from pieces import along, strip, typeset

garnet=(125,38,42)
hot=(196,54,45)
chalkboard=(49,49,42)
paper=(245,232,207)
zinc=(161,163,151)
frame=(42,46,42)
mesh='perforated table'
table_radius=.461
spindle=.794
end=-105.002
rear=-114.955
centre=(end+rear)*.5
front=65.74
counter_height=8.602
beam=9.918
tree_wells=((58.651,-99.422,.815),(67.761,-95.009,.913),
            (69.058,-101.716,1.164),(69.052,-105.79,.938))


def patio_height(xz):
    x,z=xz.T
    w=np.minimum(np.clip((x-55.994)/3.073,0.,1.),np.clip((z+119.019)/2.238,0.,1.))
    ground=survey().sample(xz)
    return np.maximum(ground+.023,high*w+(1.-w)*(ground+.04))


def walks():
    roots=sh.union_all([sh.Point(x,z).buffer(r,quad_segs=6)for x,z,r in tree_wells])
    pad=sh.box(55.994,-119.019,74.577,ramp_edge)
    pad=pad.difference(roots)
    inner=pad.buffer(-.142,quad_segs=4)
    yield from patch(inner,'aggregate',1.,height=patio_height,size=2.063)
    yield from patch(pad.difference(inner),'lip',1.,height=patio_height,size=2.063)
    p=Library()
    p.slab(64.389,centre,1.868,end-rear,7.825,(105,94,81),landing)
    yield from p.finish()


def lettering_sheet():
    # Type for the short end sign and the two counter bays.
    im=Image.new('RGB',(512,512),garnet)
    d=ImageDraw.Draw(im)
    d.line((16,112,496,112),fill=(224,171,111),width=2)
    typeset(im,'Coupa Café',(48,22,412,73),paper,'Georgia',spacing=3)
    for k,text in enumerate(('Order','Pick up')):
        typeset(im,text,(k*256+44,133,168,43),paper,'Arial',spacing=7)
    d.rectangle((0,201,511,511),fill=chalkboard)
    for i,(label,lines) in enumerate((('Coffee',('Marrón','Cappuccino','Cold brew','Chai latte')),
                                      ('Chocolate',('Spicy Maya','Abuela','Mocha','Chai cocoa')))):
        x=256*i
        d.rectangle((x+4,205,x+251,508),outline=(170,134,90),width=2)
        typeset(im,label,(x+34,224,188,33),satin)
        d.line((x+29,272,x+226,272),fill=(195,145,110),width=2)
        for j,text in enumerate(lines):
            length=min(194,15*len(text))
            typeset(im,text,(x+(256-length)//2,301+48*j,length,23),paper)
    return grain(im,572,2.01)


def board(p,q,u,w,h,y,region,base=garnet):
    if 'coffee' not in p.maps:
        p.palette('coffee',lettering_sheet(),lettering)
    p.box(q,w+.023,.06,y-.011,h+.022,base,u,trim)
    a=q+along(u,-.5*w,.034)
    b=q+along(u,.5*w,.034)
    p.print_face(strip(a,b,y,h),'coffee',*np.divide(region,512.))


def canopy(p):
    """A folded-up bank of shutters projects over the steel counter."""
    width=end-rear
    z0=end+.281
    z1=rear-.281
    for i in range(3):
        a,b=(end,-108.886,-111.978,rear)[i:i+2]
        p.block(front+.013,(a+b)*.5,.156,a-b,beam,.48,garnet,metal)
    for z in (end,-108.886,-111.978,rear):
        p.block(front+.093,z,.141,.112,7.764,2.705,frame,metal)
        p.wire((front+.076,10.665,z),(67.922,10.24,z),.028,steel,metal,6)
    # Three canvas bays curve away from a black steel leading edge.
    sections=((65.705,9.989),(66.171,10.084),(66.786,10.148),
              (67.549,10.159),(68.382,10.09))
    for i in range(len(sections)-1):
        x,y=sections[i]
        t,h=sections[i+1]
        for s,a,b in ((1.,z0,z1),(-1.,z1,z0)):
            p.face(((x,y+s*.017,a),(t,h+s*.017,a),(t,h+s*.017,b),(x,y+s*.017,b)),
                   (232,229,213),trim)
        for z in (z0,end,-108.886,-111.978,rear,z1):
            p.wire((x,y-.023,z),(t,h-.023,z),.046,frame,metal,6)
    p.block(68.388,centre,.089,width+.711,10.023,.136,frame,metal)
    p.block(67.472,centre,.057,width+.582,10.052,.078,frame,metal)
    for z in (-106.927,-110.412,-113.427):
        p.block(66.681,z,.098,1.546,10.052,.084,frame,fine)
        p.block(66.681,z,.067,1.497,10.047,.014,(241,219,163),lamp)
    for z,region in ((-106.956,(2,118,254,196)),(-113.421,(258,118,510,196))):
        for zz in (z-.351,z+.351):
            p.pole((66.781,zz),9.753,.372,.014,frame,5,finish=fine)
        board(p,(66.781,z),outward,.983,.291,9.526,region)
    # From the library landing the name is on the short end of the kiosk.
    board(p,(62.995,-104.661),X,3.434,.769,9.977,(2,4,510,116))
    board(p,(68.448,centre),outward,2.844,.572,9.794,(2,4,510,116))
    for dz in (-1.,1.):
        p.wire((68.39,10.117,centre+dz),(68.46,10.316,centre+dz),.026,frame,metal,6)


def cup(p,q,y,scale=1.,lid=True):
    def lathe(coords,c):
        p.lathe(q,[(r*scale,h*scale)for r,h in coords],c,trim,9,y)
    lathe(((.033,0.),(.046,.114),(.045,.117)),paper)
    lathe(((.036,.024),(.042,.086)),garnet)
    if lid:
        lathe(((.048,.112),(.049,.122),(.045,.123),(.042,.132),(0.,.132)),(246,243,231))
    else:
        lathe(((.044,.107),(.0,.107)),(76,47,35))


def burr(p,q):
    # Hopper, grinding chamber and the dosing fork.
    y=counter_height
    p.box(q,.194,.243,y,.045,dark,X,metal)
    p.pole(q,y+.042,.29,.077,steel,9,finish=metal)
    p.lathe(q,((.054,.332),(.121,.453),(.12,.563),(.0,.562)),walnut,trim,10,y)
    p.pole(q,y+.553,.03,.125,dark,10,finish=trim)
    p.pole(q+along(X,.089),y+.131,.122,.059,iron,8,finish=fine)
    p.box(q+along(X,.128),.13,.057,y+.071,.012,zinc,X,fine)


def espresso(p,q):
    x,z=q
    y=counter_height
    p.block(x,z,.576,.797,y,.113,frame,metal)
    p.block(x+.056,z,.42,.763,y+.105,.291,(150,46,46),metal)
    p.block(x,z,.554,.811,y+.318,.144,steel,metal)
    p.block(x+.277,z,.013,.76,y+.368,.041,(207,168,103),fine)
    for s in (-1,1):
        zz=z+.185*s
        p.pole((x-.202,zz),y+.245,.116,.061,dark,8,finish=fine)
        p.wire((x-.202,y+.278,zz),(x-.382,y+.278,zz+.041),.019,dark)
        p.wire((x-.243,y+.324,z+.315*s),(x-.299,y+.102,z+.371*s),.013,steel)
        cup(p,(x-.202,zz),y+.113,.74,False)
    for j in range(5):
        v=(x+.053,z-.274+.137*j)
        p.pole(v,y+.461,.091,.051,paper,8,end_radius=.042,finish=trim)


def pastry(p,q):
    # A curved glass case. Each shelf has a shallow tray of buns.
    x,z=q
    w=1.103
    y=counter_height
    p.block(x,z,.53,w,y,.054,frame,metal)
    profile=((.264,0.),(.258,.216),(.196,.348),(.101,.414),(-.276,.434))
    for j in range(len(profile)-1):
        a,h=profile[j]
        b,t=profile[j+1]
        p.face(((x+a,y+h,z+w*.5),(x+a,y+h,z-w*.5),(x+b,y+t,z-w*.5),
                (x+b,y+t,z+w*.5)),pane,glass)
        for s in (-1,1):
            p.wire((x+a,y+h,z+s*w*.5),(x+b,y+t,z+s*w*.5),.012,zinc)
    for j in range(2):
        h=y+.058+.153*j
        p.block(x-.018,z,.388,w-.041,h,.016,steel,trim)
        for k in range(6):
            q=(x+.018-.044*j,z-.424+.169*k)
            c=(193,122,58)if (k+j)%3 else (133,74,43)
            p.lathe(q,((.061,.017),(.076,.043),(.057,.074),(.0,.089)),c,trim,8,h)
            p.box(q,.101,.029,h+.075,.012,(222,174,104),X,trim)


def service(p):
    width=end-rear
    y=counter_height
    p.block(63.424,centre,.13,width,7.81,2.22,(99,61,40),wood)
    p.block(64.434,centre,2.16,width,9.943,.055,steel,metal)
    for z in (end,rear):
        p.block(64.528,z,2.33,.057,7.816,2.251,(139,103,68),wood)
    p.block(63.681,centre,.61,width,7.87,.771,(96,93,78),metal)
    p.block(front-.247,centre,.697,width,7.555,1.009,steel,metal)
    p.block(front-.174,centre,.937,width+.061,8.522,y-8.522,zinc,metal)
    # Vertical stainless returns, black kick and a shadow below the lip.
    p.block(front+.108,centre,.051,width,7.563,.116,frame,metal)
    for j in range(12):
        z=end-width*(j+.5)/12
        p.block(front+.118,z,.031,width/12-.015,7.68,.792,
                tinted(zinc,.903+.051*sin(j*91.05)),fine)
    p.block(front+.158,centre,.07,width,8.467,.052,frame,fine)
    for z in (-110.432,-106.993):
        board(p,(63.536,z),outward,2.008,1.021,8.785,(2,201,510,510),frame)
    for z in (-113.478,-108.923):
        p.block(63.623,z,.278,1.287,9.052,.057,oak,wood)
        for k in range(7):
            q=(63.653,z-.496+.16*k)
            p.pole(q,9.109,.181,.048,(114+7*k,62+6*k,41),7,finish=trim)
            p.pole(q,9.286,.081,.024,frame,6,finish=trim)
            p.pole(q,9.14,.091,.05,(225,200,153),7,finish=trim)
    # Touch display, payment terminal and napkin box in the order bay.
    p.block(65.594,-106.383,.32,.231,y,.031,dark,metal)
    p.block(65.594,-106.383,.051,.071,y,.279,dark,metal)
    p.block(65.594,-106.383,.073,.381,y+.164,.255,dark,metal)
    p.block(65.631,-106.383,.009,.337,y+.19,.211,(79,113,105),trim)
    p.block(65.888,-106.005,.182,.104,y,.077,frame,fine)
    p.block(65.888,-106.005,.119,.086,y+.077,.006,(100,145,139),trim)
    p.block(65.541,-114.38,.146,.271,y,.124,tinted(zinc,.87),metal)
    p.block(65.541,-114.38,.028,.178,y+.124,.046,paper,trim)
    pastry(p,(65.627,-108.06))
    espresso(p,(65.524,-110.063))
    burr(p,(65.509,-109.396))
    burr(p,(65.513,-110.76))
    for j in range(4):
        cup(p,(65.883,-112.738-.214*j),y,.947+.04*(j%3))
    for j in range(3):
        q=(65.648,-111.261-.143*j)
        p.pole(q,y,.176,.043,paper,9,end_radius=.054,finish=trim)
        for k in range(4):
            p.pole(q,y+.156+k*.015,.013,.054,paper,8,end_radius=.048,
                   caps=False,finish=trim)


def parasol(p,q):
    y=high
    p.pole(q,y+.698,1.984,.023,frame,8,finish=metal)
    p.pole(q,y+2.666,.064,.047,(99,79,52),7,finish=fine)
    for j in range(8):
        a=j*tau/8
        b=(j+1)*tau/8
        def point(t,r,h):
            return at(q+along((cos(t),sin(t)),r),y+h)
        a1=point(a,1.291,2.175)
        b1=point(b,1.291,2.175)
        top=at(q,y+2.676)
        p.face((a1,point(a,.467,2.529),point(b,.467,2.529),b1),
               tinted(garnet,.959+.09*cos(5*a)),trim)
        p.face((point(a,.467,2.529),top,top,point(b,.467,2.529)),
               tinted(hot,.834),trim)
        p.face((point(a,1.291,2.064),point(b,1.291,2.064),b1,a1),
               tinted(garnet,.837),trim)
        p.wire(at(q,y+2.633),a1,.014,(89,65,49),fine,5)
        p.wire(at(q,y+2.125),point(a,.531,2.474),.013,frame,fine,5)


def chair(p,q,u):
    # The back rises from the rear legs and curves out around the sitter.
    y=high
    def point(x,z,h):
        return at(q+along(u,x,z),y+h)
    for s in (-1.,1.):
        for t in (-1.,1.):
            p.wire(point(.228*s,.211*t,-.055),point(.194*s,.152*t,.465),
                   .016,frame,metal,5)
        p.wire(point(.199*s,-.159,.429),point(.211*s,-.212,.884),.018,frame,metal,5)
    p.box(q,.448,.441,y+.431,.035,(74,75,68),u,mesh)
    for j in range(5):
        a=(j-2.5)*.4
        b=a+.4
        def rail(t,h):
            return point(.213*t,-.263+.061*t*t,h-.038*t*t)
        p.wire(rail(a,.923),rail(b,.923),.019,frame,fine,5)
        for h in (.638,.731,.824):
            p.face((rail(a,h),rail(b,h),rail(b,h+.041),rail(a,h+.041)),dark,trim)


def tables(p):
    for i,(x,z,theta,left,right,covered) in enumerate(seats['patio']):
        q=(x,z)
        u=(cos(theta),sin(theta))
        p.lathe(q,((.295,.0),(.272,.051),(.069,.086),(.048,.116),
                   (.048,.688),(.123,.723)),frame,metal,10,high)
        p.pole(q,high+.726,.047,table_radius,(72,74,69),16,finish=mesh)
        if covered:
            parasol(p,q)
        for s,style in ((-1,left),(1,right)):
            direction=(-u[0]*s,-u[1]*s)
            chair(p,q+along(u,.0,spindle*s),direction)
            if style:
                cup(p,q+along(u,.198*s,s*.224),high+.774,.916)
            if (s>0 and i%3==1) or (s<0 and i%3==2):
                pos=q+along(u,0.,s*.262)
                p.box(pos,.29,.197,high+.773,.017,(117,72,57),u,trim)
                p.box(pos,.282,.179,high+.789,.004,paper,u,trim)
                p.box(pos+along(u,-.031),.014,.173,high+.793,.007,frame,u,fine)


def kiosk():
    p=Library()
    canopy(p)
    service(p)
    tables(p)
    recycle(p,68.198,-115.817,high)
    yield from p.finish()
