"""Fountain Court, west of the Bing Wing.

The two ends of the paver walk line up with the Quad arch and library
doors. The short brick bar below the stairs has separate wings for cycle
parking. The bypass follows the curved footpath between the two lawns.
"""
from math import sin, cos, pi, tau, sqrt

import numpy as np
import shapely as sh
from PIL import Image, ImageDraw

from green_library_print import setts
from green_library_site import (
    Library, X, Z, axis, origin, at, fountain, tinted, survey, brass,
    bronze, carving, chalk, cream, fine, iron, landing, lamp, lettering,
    metal, oak, sand, shadow, stone, trim, walnut, wood)
from pieces import along, strip, typeset, panels
from streetscape import faces

floor=6.217
rim=9.81
water='library water glass'
spill=7.775
bath=6.461
pool=2.848


def court_level(xz):
    """Blend across the level stair foot, then climb gently to the seats."""
    x,z=np.atleast_2d(xz).T
    current=survey().sample(xz)
    centre=np.interp(z,[6.27,10.28,13.55,22.06,44.16],
                     [6.092,6.011,5.981,floor,floor])
    weight=np.minimum(np.clip((z-3.5)/2.77,0.,1.),
                      np.clip((17.-abs(x))/3.,0.,1.))
    weight=np.minimum(weight,np.clip((46.36-z)/1.32,0.,1.))
    return np.maximum(current+.046,(current+.054)*(1.-weight)+weight*centre)


def patch(zone,key,scale,y=0.,height=court_level,size=1.94):
    """Split before projecting so no long triangle bridges a bend in grade.

    Keep a single UV chart for the cutouts, with separate thin vertical
    skirts along the boundary. The last centimetre overlaps the old path.
    """
    if zone.is_empty:
        return
    # The shape can contain planting islands as well as a middle path.
    x0,z0,x1,z1=zone.bounds
    a,b=np.mgrid[x0:x1:size,z0:z1:size]
    cells=sh.box(a,b,a+size,b+size).ravel()
    cells=sh.intersection(cells,zone)
    triangles=np.asarray([t for cell in cells for t in faces(cell)])
    if not len(triangles):
        return
    a,b,c=triangles.transpose(1,0,2)
    fix=(b[:,0]-a[:,0])*(c[:,1]-a[:,1])>(b[:,1]-a[:,1])*(c[:,0]-a[:,0])
    triangles[fix]=triangles[fix,::-1]
    points=triangles.reshape(-1,2)
    v=np.column_stack((points[:,0],height(points)+y,points[:,1])).reshape(-1,3,3)
    u=np.cross(v[:,1]-v[:,0],v[:,2]-v[:,0])
    n=u/np.maximum(1.e-16,np.linalg.norm(u,axis=1)[:,None])
    p=Library()
    if key=='setts':
        p.palette(key,setts((175,150,126)),landing,.81)
    if key=='brick':
        p.palette(key,setts((163,106,82),False),landing,.76)
    if key in p.maps:
        look={**p.maps[key],'uv':points/scale}
        color=(255,255,255)
    else:
        look=dict(name=landing)
        color={'asphalt':(116,109,103),'aggregate':(189,169,144),
               'lip':(208,190,157)}[key]
    yield (np.einsum('ij,jk->ik',v.reshape(-1,3),axis)+origin,
           np.repeat(np.einsum('ij,jk->ik',n,axis),3,axis=0),
           np.arange(len(points)).reshape(-1,3),color,look)
    # At the lawn edges, a short concrete return hides the underlying
    # slope. Keep a clean joint where the inset brick meets the border.
    for piece in sh.get_parts(zone):
        if piece.geom_type!='Polygon':
            continue
        edge=np.asarray(piece.exterior.segmentize(.9).coords)
        ys=height(edge)+y
        for j in range(len(edge)-1):
            a,b=edge[j:j+2]
            p.face((at(a,ys[j]-.43),at(b,ys[j+1]-.43),
                    at(b,ys[j+1]-.008),at(a,ys[j]-.008)),
                   (153,136,112),carving)
    yield from p.finish()


def apron():
    # Reach the porch without crossing the strip of planting under the
    # paired shafts. The axial way and the rounded court share one grade.
    roundel=sh.Point(fountain).buffer(rim,quad_segs=32)
    cross=sh.box(-13.14,6.27,13.14,10.26)
    axial=sh.box(-3.149,10.26,2.829,44.78)
    main=sh.union_all((roundel,cross,axial))
    border=main.difference(main.buffer(-.214,join_style='mitre'))
    yield from patch(border,'lip',1.)
    inside=main.difference(border)
    yield from patch(inside.intersection(cross),'brick',1.718)
    yield from patch(inside.difference(cross),'setts',1.575)
    # The two curving approaches are shared with the Hoover foot circuit.
    lane=sh.LineString(((-32.51,44.92),(-31.69,40.25),(-31.02,37.37),
                        (-29.56,33.81),(-26.27,29.73),(-20.43,24.15),
                        (-14.49,19.87),(-8.32,16.96),(-3.23,15.51),
                        (2.66,15.33),(8.64,16.16),(14.28,18.42),
                        (19.79,21.85),(24.83,25.98),(28.65,30.06),
                        (31.22,33.27),(32.29,37.76),(32.47,44.92)))
    hoof=lane.buffer(2.043,quad_segs=8,cap_style='flat')
    curb=hoof.difference(hoof.buffer(-.155))
    yield from patch(curb.difference(main),'lip',1.)
    # Small asphalt bays behind the parked bicycles.
    bays=sh.union_all([sh.box(-26.,2.16,-16.27,10.26),
                       sh.box(16.25,2.84,27.09,10.26)])
    apron=sh.union_all((sh.box(-26.,8.49,29.8,10.26),
                        sh.box(-16.16,6.27,16.16,10.17),
                        sh.box(-13.8,9.84,13.8,14.11),bays))
    grey=sh.union_all((hoof.difference(curb),apron))
    yield from patch(grey.difference(main),'asphalt',1.)
    yield from patch(sh.box(-35.73,10.41,-25.94,12.97).union(
                     sh.box(-26.51,8.49,-25.98,12.97)).difference(grey).difference(
                     sh.box(-36.,9.,-33.38,12.60)),'aggregate',1.)


def ring(q,r,t):
    return q+r*np.array((cos(t),sin(t)))


def bench_wall(p):
    """Two arcs of cast stone seating with segmented caps and end panels."""
    paper=(225,211,182)
    ink=(128,107,82)
    im=Image.new('RGB',(320,304),paper)
    typeset(im,'100',(65,76,190,102),ink)
    typeset(im,'YEARS',(74,192,172,30),ink,spacing=22)
    ImageDraw.Draw(im).rectangle((12,12,307,291),outline=(196,175,143),width=6)
    p.palette('century',im,lettering)
    # Keep the typography of the donor panels legible as architectural
    # texture from a distance, without inventing a roster of names.
    im=Image.new('RGB',(640,320),paper)
    draw=ImageDraw.Draw(im)
    rng=np.random.default_rng(1999)
    for i in range(4):
        for j in range(2):
            x,z=160*i,160*j
            draw.rectangle((x+4,z+3,x+155,z+156),outline=(200,183,155),width=4)
            for a in range(10):
                w=int(rng.integers(26,56))
                y=z+25+a*12
                draw.line((x+80-w,y,x+80+w,y),fill=(180,162,137),width=2)
    p.palette('donors',im,lettering)
    section=((9.838,-.65),(9.838,.818),(9.904,.851),(9.935,.911),
             (9.916,.987),(9.828,1.048),(9.584,1.048),(9.531,.987),
             (9.582,.527),(9.534,.484),(9.103,.484),(9.066,.458),
             (9.042,.409),(9.061,.345),(9.122,.292),(9.198,.292),
             (9.198,-.22))
    shade=(191,171,140)
    for side in (0.,pi):
        span=1.187
        for a in (-span,span):
            t=a+side
            u=np.array((cos(t),sin(t)))
            q=ring(fountain,9.415,t)
            p.box(q,1.081,.339,floor-.39,1.457,sand,u,stone)
            p.box(q,1.021,.285,floor+1.051,.062,cream,u,carving)
            v=u if a>0 else -u
            p.box(q+along(v,0,.176),.857,.054,floor+.026,.928,cream,v,carving)
            p.run(q,v,.767,floor+.109,.743,'century',.209)
        for i in range(32):
            a=side+span*(i/16.-1.)
            b=a+span/16.
            def profile(theta):
                return [at(ring(fountain,r,theta),floor+y)for r,y in section]
            start=profile(a)
            stop=profile(b)
            for k in range(len(section)-1):
                c=shade if k in (0,12,13,14,15) else (211,193,165)
                use=stone if k in (0,7,15) else carving
                p.face((start[k],start[k+1],stop[k+1],stop[k]),tinted(c,1.+.015*sin(i*9.77)),use)
            # The joints turn over the bullnose and front edge.
            if i>0:
                rim=ring(fountain,9.72,a)
                p.slab(*rim,.226,.007,floor+1.051,shadow,u=(cos(a),sin(a)))
                p.slab(*ring(fountain,9.328,a),.396,.009,floor+.487,shadow,
                       u=(cos(a),sin(a)))
            p.print_face((at(ring(fountain,9.566,a),floor+.58),
                          at(ring(fountain,9.566,b),floor+.58),
                          at(ring(fountain,9.527,b),floor+.95),
                          at(ring(fountain,9.527,a),floor+.95)),'donors')


def pedestal(p):
    # Granite catch basin, two courses of dark glass tile and red mosaic.
    profile=((2.854,-.29),(2.854,.286),(2.829,.321),(2.662,.321),
             (2.637,.282),(2.637,.064),(2.361,.019),(0.,.019))
    p.lathe(fountain,profile,(183,153,115),stone,88,floor)
    p.lathe(fountain,((2.632,.265),(2.632,.299)),(56,58,54),trim,88,floor)
    p.lathe(fountain,((2.631,.214),(2.631,.267)),(143,57,47),trim,88,floor)
    # Low spreading pedestal, with a slight entasis in the ten-sided drum.
    p.lathe(fountain,((1.084,.071),(1.043,.186),(1.006,.287),(.935,.924),
                      (.981,.965)),(137,112,76),stone,16,floor)
    p.lathe(fountain,((2.64,bath),(1.,bath)),(66,157,159),water,88)
    for j in range(32):
        theta=tau*j/32
        p.slab(*ring(fountain,pool-.112,theta),.186,.006,floor+.323,shadow,
               u=(cos(theta),sin(theta)))
    # Broad flutes cut into the outside of the bowl. Each hollow meets
    # the next at a narrow arris below a lip from which the stream falls.
    section=((.937,7.044,.005),(1.125,7.114,.034),(1.375,7.23,.071),
             (1.591,7.376,.091),(1.749,7.562,.07),(1.841,7.749,.031),
             (1.82,7.802,.016),(1.743,7.806,.002),(1.708,7.734,.0))
    def curve(i,t):
        theta=(i+t)*tau/24.+pi/2
        return [at(ring(fountain,r-d*sin(pi*t),theta),y)for r,y,d in section]
    for j in range(24):
        c=tinted((165,134,90),1.+.04*sin(j*8.1))
        for k in range(4):
            left=curve(j,k*.25)
            right=curve(j,(k+1)*.25)
            for i in range(len(section)-1):
                p.face((left[i],left[i+1],right[i+1],right[i]),c,carving)
    p.lathe(fountain,((1.71,7.752),(1.659,7.769),(1.649,7.682)),
            (113,49,41),trim,96)
    p.lathe(fountain,((1.663,spill),(0.,spill)),(77,181,184),water,96)
    p.lathe(fountain,((.192,spill-.03),(.186,7.84),(.137,7.868),(.135,7.916),
                       (.092,7.954),(.07,8.018)),(141,121,80),carving,24)
    # Date inset, lightly weathered like the wet face of the bowl.
    im=Image.new('RGB',(320,148),(158,128,85))
    typeset(im,'1934',(14,17,289,111),(201,174,121),spacing=18)
    typeset(im,'1934',(12,13,289,111),(97,73,42),spacing=18)
    p.palette('1934',im,lettering)
    for sign in (-1.,1.):
        x,z=fountain
        for j in range(-3,3):
            def q(k):
                dx=sign*k*.071
                return ((x+dx,7.481,z+sign*(1.689-.28*dx*dx)),
                        (x+dx,7.678,z+sign*(1.806-.28*dx*dx)))
            a,b=q(j)
            d,c=q(j+1)
            p.print_face((a,d,c,b),'1934',(j+3)/6.,0.,(j+4)/6.,1.)


def threads(p):
    rng=np.random.default_rng(1934)
    # Approximate a thin sheet briefly following the stone before
    # separating into jets. Time-dependent highlights in GreenLibrary.metal.
    for j in range(24):
        phi=pi/2+j*tau/24
        d=rng.uniform(.33,.476)
        first=ring(fountain,1.84,phi)
        p.wire(at(ring(fountain,1.65,phi),spill),at(first,7.787),
               .011,(133,205,210),water,5)
        def fall(t):
            return at(ring(fountain,1.84+d*t,phi),
                      7.787-(7.787-bath)*t*t)
        for i in range(7):
            p.wire(fall(i/7),fall((i+1)/7),.015-.00125*i,
                   (131,198,201),water,5)
        origin=ring(fountain,1.84+d,phi)
        for k in range(5):
            theta=k*tau/5+rng.uniform(-.3,.3)
            high=rng.uniform(.041,.117)
            p.wire(at(origin,bath),at(ring(origin,rng.uniform(.02,.131),theta),bath+high),
                   .009,(189,227,218),water,4)
    for i in range(17):
        theta=i*tau/17
        h=8.05+rng.uniform(-.014,.21)
        r=rng.uniform(.08,.186)
        tip=at(ring(fountain,.036,theta),h)
        p.wire(at(ring(fountain,.025,theta),7.918),tip,.024,(194,218,213),water,5)
        for j in range(4):
            def arc(k):
                t=k/4.
                return at(ring(fountain,.036+t*r,theta),h-(h-spill)*t*t)
            p.wire(arc(j),arc(j+1),.021-.002*j,(177,210,206),water,5)
        for j in range(3):
            q=ring(fountain,rng.uniform(.157,.271),theta)
            r0=rng.uniform(.014,.029)
            p.pole(q,spill+rng.uniform(.066,.22),r0*1.72,r0,(193,221,213),5,
                   end_radius=.004,caps=False,finish=water)


def fountain_court():
    p=Library()
    bench_wall(p)
    pedestal(p)
    threads(p)
    yield from p.finish()
