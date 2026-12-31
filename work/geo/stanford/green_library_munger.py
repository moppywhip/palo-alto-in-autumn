"""Munger Rotunda and Peterson Gallery.

Four broad arches support pendentives that gather into the octagonal
lantern in the survey. Keep the three passages beneath every arch open
and aligned with the gallery, apse and transepts.
"""
from math import cos, sin, tan, pi, tau

import numpy as np
from PIL import Image, ImageDraw

from green_library_inside import (
    aisle, across, lane_wall, south_wall, far, standard, office, wall,
    book, bisque, lime, sash)
from green_library_site import (
    Library, X, Z, at, upper, rotunda, tinted, brass, bronze, carving,
    cardinal, chalk, cream, ebony, fine, glass, iron, lamp, lettering,
    marble, metal, oak, pane, plaster, sand, satin, sienna, silk, stone,
    trim, walnut, wood)
from pieces import along, strip, typeset

center=(0.,rotunda)
lantern=(-.2,-42.281)
rays=(X,Z,(-1.,0.),(0.,-1.))
spring=17.597
bay=3.882
gate=5.291
vault_top=18.887


def perimeter(p):
    front=rotunda+across
    back=rotunda-across
    h=vault_top-upper
    wall(p,(-aisle,far),(aisle,far),upper,h)
    wall(p,(south_wall,back),(south_wall,front),upper,h)
    for s in (-1.,1.):
        x=s*aisle
        outer=south_wall if s>0 else lane_wall
        wall(p,(x,back),(x,far),upper,h)
        for z in (front,back):
            wall(p,(x,z),(outer,z),upper,h)
        z=.5*(far+back)
        office(p,(x-.231*s,z),(0.,s),upper,'West Stacks')
    office(p,(south_wall-.227,rotunda),Z,upper,'West Stacks')
    office(p,(0.,far+.231),X,upper,'East Wing')
    # The doorway is shared with Lane. Both sides have deep oak jambs,
    # recessed leaves in the open position and a solid arched soffit.
    r=1.923
    for s in (-1.,1.):
        z=rotunda+s*r
        wall(p,(lane_wall,z),(lane_wall,rotunda+s*across),upper,h)
        p.block(lane_wall,z+s*.094,.508,.204,upper,3.416,sienna,wood)
        p.block(lane_wall,z+s*.081,.549,.081,upper,.488,oak,trim)
        p.block(lane_wall,z+s*.081,.573,.255,upper+3.182,.242,oak,wood)
    p.vault((lane_wall,rotunda),Z,upper+3.39,r,vault_top,.274,cream)
    p.arch((lane_wall,rotunda),Z,upper+3.39,r-.019,.191,sienna,.253,-.256,wood)
    for s in (-1,1):
        p.arch((lane_wall,rotunda),Z,upper+3.39,r+.025,.049,oak,s*.278,s*.248,trim)
    p.sign((lane_wall+.159,rotunda),(0.,-1.),3.531,17.314,'lane','LANE READING ROOM',
           tint=walnut,ink=satin,h=.369)
    # Coffered lay lights stop short of the taller central square.
    def ceiling(x0,x1,z0,z1):
        x,z=(x0+x1)*.5,(z0+z1)*.5
        w,d=x1-x0,z1-z0
        p.block(x,z,w,d,vault_top,.152,lime,plaster)
        if min(w,d)<3:
            return
        r=min(w-1.515,3.775)
        t=min(d-1.58,3.917)
        p.block(x,z,r,t,vault_top-.062,.067,(194,202,201),trim)
        for j in range(7):
            s=j/6-.5
            k=.086 if j in (0,6) else .039
            p.block(x+r*s,z,k,t+.11,vault_top-.115,.104,bisque,carving)
            p.block(x,z+t*s,r+.11,k,vault_top-.117,.107,cream,carving)
    ceiling(-aisle,aisle,far,rotunda-gate)
    for s in (-1.,1.):
        a,b=sorted((s*gate,lane_wall if s<0 else south_wall))
        ceiling(a,b,back,front)
    # The gap behind each outer pier meets the low court ceiling.
    for x in (-1,1):
        for z in (-1,1):
            p.block(x*5.259,rotunda+z*5.221,1.095,1.297,upper,7.61,cream,plaster)


def triple(p,u):
    q=center+along(u,0.,-gate)
    h=15.731
    # Three adjacent openings, each with a separate semicircular arch.
    for j in (-1,0,1):
        r=.924 if j else 2.083
        t=q+along(u,j*3.727)
        p.vault(t,u,h,r,18.105,.674,lime)
        p.arch(t,u,h,r-.013,.097,cream,.386,-.383,carving)
        p.arch(t,u,h,r+.096,.045,bisque,.381,n=14)
    for s in (-1.,1.):
        t=q+along(u,2.443*s)
        for d in (-.336,.336):
            standard(p,t+along(u,0.,d),upper,h,.268)
        p.box(t,.728,.735,h,18.105-h,lime,u,plaster)
        t=q+along(u,4.983*s)
        p.box(t,.669,.854,upper,18.121-upper,cream,u,plaster)
        p.box(t,.787,1.041,h-.237,.235,chalk,u,carving)
        p.box(t,.82,.943,upper,.331,sand,u,stone)
    # Five close-set, round-headed lights in the high wall. Keep the
    # openings deep and the trim finer than the arches below.
    # A low slatted roof in the survey sits behind this upper wall.
    # Carry the clerestory forward on a stepped string course.
    p.box(q+along(u,0.,.319),10.593,1.356,18.063,.186,bisque,u,carving)
    p.box(q+along(u,0.,.389),10.593,1.529,18.211,.082,cream,u,carving)
    q=q+along(u,0.,.768)
    p.box(q+along(u,0.,-.348),10.686,1.399,18.286,3.672,lime,u,plaster)
    for j in range(-2,3):
        v=q+along(u,j*.913,.358)
        r=.294
        y=18.409
        h=1.23
        p.face(strip(v+along(u,-r),v+along(u,r),y,h),(195,179,140),trim)
        p.fan(v,u,y+h,r,(185,169,131),trim,n=10)
        p.arch(v,u,y+h,r,.086,chalk,.176,.001,carving,n=10)
        for s in (-1,1):
            p.box(v+along(u,s*(r+.044),.087),.088,.176,y,h,lime,u,carving)
        p.box(v+along(u,0.,.045),.027,.053,y,h+.286,sand,u,trim)
        p.box(v+along(u,0.,.109),.867,.235,y-.076,.085,chalk,u,carving)
    for s in (-1,1):
        p.box(q+along(u,s*3.566,.43),.233,.293,18.274,2.641,bisque,u,carving)


def drum(p):
    # Arched pendentives. The spring forms a square with curved upper
    # edges. Each radial section finishes on a circle just inside the
    # octagonal drum, which is offset about twenty centimetres.
    depth=gate-bay
    for u in rays:
        q=center+along(u,0.,-bay)
        p.arch(q,u,spring,bay-.054,.279,cream,.146,-depth+.144,carving,n=22)
        p.arch(q,u,spring,bay+.025,.094,chalk,.18,-.19,carving,n=22)
        p.vault(q+along(u,0.,-depth*.5),u,spring,bay,22.11,depth,lime,plaster,22)
        def rib(j,t):
            a=pi*j/22
            x=bay*cos(a)
            unit=along(u,x,-bay)
            unit/=np.linalg.norm(unit)
            s=q+along(u,x)
            top=lantern+unit*3.39
            pos=s*(1.-t)+top*t
            y=spring+bay*sin(a)
            return at(pos,y+(22.061-y)*sin(.5*pi*t))
        for j in range(22):
            for k in range(4):
                a,b=.25*k,.25*(k+1)
                p.face((rib(j,a),rib(j,b),rib(j+1,b),rib(j+1,a)),lime,plaster)
        standard(p,q+along(u,bay),upper,spring,.426)
    # Deep plaster fillets below a ring of small columns.
    p.lathe(lantern,((3.47,27.176),(3.47,24.966),(3.286,24.914),
                     (3.267,24.81),(3.112,24.762),(3.112,24.718),
                     (3.315,24.673),(3.394,22.457),(3.237,22.412),
                     (3.185,22.387),(3.181,22.302),(3.377,22.219),
                     (3.437,22.018)),cream,plaster,48)
    # The exterior keeps its leaded windows. A second ring of warm opal
    # lights behind the interior columns makes those eight fanlights read
    # at a visitor's steep viewing angle.
    for j in range(8):
        a=tau*j/8.
        v=(cos(a),sin(a))
        u=(-sin(a),cos(a))
        q=lantern+along(v,3.172)
        r=.724
        y=25.08
        h=1.041
        p.face(strip(q+along(u,-r),q+along(u,r),y,h),(214,217,208),trim)
        p.fan(q,u,y+h,r,(214,217,208),trim,12)
        p.arch(q,u,y+h,r,.095,lime,.047,-.127,carving,n=12)
        for dx in (-1,0,1):
            p.box(q+along(u,dx*r,.032),.053,.069,y,h,sash,u,trim)
        for h0 in (.032,.54,h):
            p.box(q+along(u,0.,.051),1.462,.05,y+h0,.035,sash,u,trim)
        for dx in (-1,1):
            t=q+along(u,dx*1.021,.208)
            p.lathe(t,((.131,24.742),(.139,24.868),(.109,24.904),(.077,24.951),
                       (.067,26.735),(.087,26.806),(.144,26.932),
                       (.152,27.082)),chalk,carving,8)
        # Stucco rib and triangular coffer enclosing the shallow crown.
        next_u=(cos(a+pi/4),sin(a+pi/4))
        tip=at(lantern,27.913)
        outer=lantern+along(v,3.566)
        stop=lantern+along(next_u,3.566)
        p.face((at(outer,27.044),at(stop,27.044),tip,tip),lime,plaster)
        p.wire(at(outer,27.017),at(lantern,27.885),.052,bisque,carving,6)
    p.lathe(lantern,((3.49,27.156),(3.09,27.059),(3.012,27.011),(0.,27.88)),
            chalk,carving,48)


def chandelier(p,q,y,top):
    for level in (0.,.191):
        p.lathe(q,((.58,level),(.63,level),(.634,level+.047),
                   (.579,level+.047),(.58,level)),iron,fine,20,y)
    for j in range(8):
        a=tau*j/8.
        u=(cos(a),sin(a))
        v=q+along(u,.604)
        if j%2==0:
            p.wire(at(v,y+.026),at(q,y+1.303),.013,bronze,fine,5)
            p.wire(at(v,y+.114),at(q,y+.039),.014,bronze,fine,5)
        p.pole(v,y+.026,.289,.021,iron,5,caps=False,finish=fine)
        p.pole(v,y+.315,.186,.031,silk,6,finish=lamp)
        p.pole(v,y+.491,.071,.051,silk,6,end_radius=.018,finish=lamp)
    p.pole(q,y-.172,top-y+.223,.021,bronze,6,caps=False,finish=fine)
    p.pole(q,y-.082,.229,.074,iron,8,finish=fine)
    p.pole(q,y+1.218,.134,.065,bronze,7,finish=fine)


def table(p):
    # Circular oak table. Fit the model with an original cobalt armillary
    # chart under a dome, in keeping with the collections on display.
    for j in range(8):
        a=tau*j/8.
        q=center+along((cos(a),sin(a)),.812)
        p.pole(q,upper,.922,.052,walnut,8,finish=wood)
        p.pole(q,upper,.102,.089,sienna,8,finish=wood)
    p.lathe(center,((.776,.107),(.857,.107),(.857,.193),(.775,.193)),
            sienna,wood,32,upper)
    p.lathe(center,((.0,.851),(1.02,.851),(1.026,.918),(1.114,.936),
                    (1.136,.969),(1.134,1.02),(1.09,1.04),(.0,1.04)),
            oak,wood,48,upper)
    p.lathe(center,((1.052,1.042),(1.036,1.042)),satin,fine,48,upper)
    y=upper+1.074
    p.lathe(center,[(.784*cos(a),y+.43*sin(a))for a in np.linspace(0.,pi/2,11)],
            (49,90,113),trim,36)
    p.lathe(center,((.808,y-.047),(.841,y),(.837,y+.019),(.774,y+.02)),
            brass,fine,32)
    for h in (.147,.264,.393):
        r=.786*(1.-(h/.43)**2)**.5
        p.lathe(center,((r,y+h),(r-.001,y+h+.005)),satin,fine,32)
    for j in range(12):
        a=tau*j/12
        u=(cos(a),sin(a))
        for k in range(9):
            def meridian(i,s):
                t=i*pi/18
                return at(center+along(u,.791*cos(t),s),y+.433*sin(t))
            p.face((meridian(k,-.004),meridian(k,.004),meridian(k+1,.004),
                    meridian(k+1,-.004)),satin,trim)
    rng=np.random.default_rng(1919)
    for j in range(46):
        r=rng.uniform(.05,.752)
        a=rng.uniform(0.,tau)
        h=.431*(1.-(r/.784)**2)**.5
        q=center+along((cos(a),sin(a)),r)
        p.pole(q,y+h-.007,.021,rng.uniform(.006,.017),satin,5,end_radius=.002,
               caps=False,finish=fine)


def paris():
    """Original chart for the Paris exhibition, with the Seine in blue."""
    paper=(220,193,146)
    ink=(88,62,45)
    im=Image.new('RGB',(720,1024),(61,87,87))
    draw=ImageDraw.Draw(im)
    draw.rectangle((21,18,699,1006),outline=paper,width=3)
    draw.rectangle((30,29,690,995),outline=satin,width=1)
    typeset(im,'A  V I S I O N  O F',(165,53,390,41),paper)
    typeset(im,'PARIS',(100,129,520,127),chalk,spacing=22)
    draw.ellipse((71,293,649,871),fill=paper,outline=ink,width=4)
    draw.ellipse((86,308,634,856),outline=ink,width=1)
    for j in range(72):
        a=tau*j/72
        def ray(r):
            return (360+r*cos(a),582+r*sin(a))
        draw.line((ray(256 if j%3==0 else 266),ray(273)),ink,width=1)
    # A radial street network cuts through a fine weave of short blocks.
    map_sheet=Image.new('RGB',(502,502),paper)
    d=ImageDraw.Draw(map_sheet)
    rng=np.random.default_rng(1853)
    for j in range(6200):
        x,y=rng.integers(0,499,2)
        c=tinted(ink,rng.uniform(.91,1.85))
        a=int(x+rng.integers(1,7))
        b=int(y+rng.integers(1,6))
        d.rectangle((x,y,a,b),fill=c)
    for x,y,r in ((134,138,147),(302,173,126),(266,261,104)):
        for j in range(10):
            a=pi*j*.2-.128
            line=(x,y,x+cos(a)*r,y+sin(a)*r)
            d.line(line,ink,width=8)
            d.line(line,cream,width=6)
        d.ellipse((x-11,y-11,x+11,y+11),fill=chalk,outline=ink,width=2)
    river=[(0,432),(123,226),(177,212),(256,263),(300,278),(373,362),(411,502)]
    d.line(river,ink,width=21,joint='curve')
    d.line(river,(94,140,140),width=15,joint='curve')
    for x,y in ((93,276),(125,226),(248,257),(289,274),(338,321)):
        d.line((x+10,y-12,x-10,y+12),ink,width=6)
        d.line((x+10,y-12,x-10,y+12),paper,width=4)
    clip=Image.new('L',map_sheet.size)
    ImageDraw.Draw(clip).ellipse((0,0,501,501),fill=255)
    im.paste(map_sheet,(109,331),clip)
    typeset(im,'The Roxane Debuisson Collection',(68,912,584,42),chalk)
    return im


def print_pair():
    """Two invented engraved river views in facing frames at the apse."""
    rng=np.random.default_rng(1889)
    paper=(232,206,158)
    sepia=(101,76,56)
    navy=(59,83,87)
    im=Image.new('RGB',(1024,736),paper)
    d=ImageDraw.Draw(im)
    for page,heading in enumerate(('La Seine','Les Ponts')):
        left=512*page
        def pt(x,y):
            return (left+int(x),int(y))
        def stroke(path,c=sepia,w=1):
            d.line([pt(x,y)for x,y in path],c,width=w)
        def filled(path,c):
            d.polygon([pt(x,y)for x,y in path],fill=c)
        def box(a,b,c,e,color):
            d.rectangle([pt(a,b),pt(c,e)],fill=color)
        for x in (12,18,32):
            d.rectangle((pt(x,x),pt(512-x,736-x)),outline=sepia,width=3 if x==18 else 1)
        typeset(im,'P A R I S',(left+137,58,238,43),navy,spacing=18)
        typeset(im,heading,(left+82,604,348,66),sepia)
        box(44,121,468,538,(209,201,174))
        for k in range(222):
            x=rng.integers(44,439)
            y=rng.integers(125,360)
            stroke(((x,y),(min(468,x+rng.integers(22,102)),y-1)),paper)
        box(44,461,468,567,(141,157,144))
        for k in range(347):
            x,y=rng.integers(44,465),rng.integers(462,564)
            stroke(((x,y),(min(468,x+rng.integers(2,51)),y)),paper if k%2 else navy)
        for i in range(15):
            a=46+i*28
            b=a+29
            y=rng.integers(356,423)
            box(a,y,b,448,tinted(paper,rng.uniform(.84,1.01)))
            filled([(a,y),(a+6,y-13),(b-6,y-13),(b,y)],navy)
            stroke(((a+9,y-10),(a+9,y-18)),navy,4)
            for x in range(a+3,b-3,6):
                for j in range(y+5,443,12):
                    box(x,j,x+2,j+5,sepia)
            stroke(((a,y),(a,448)),sepia)
        if page==0:
            # Build the battered legs and cross bracing from one section.
            for j in (-1,1):
                def leg(t):
                    return (228+j*(4+89*t**3),160+282*t)
                def inner(t):
                    x,y=leg(t)
                    return (x-j*(3+18*t*t),y)
                for i in range(34):
                    a,b=i/34,(i+1)/34
                    p,q,r,s=leg(a),leg(b),inner(b),inner(a)
                    stroke((p,q,r,s,p,r),sepia,2)
                    stroke((s,q))
            stroke(((228,148),(228,163)),navy,3)
            for y,w in ((176,8),(290,19),(358,45)):
                box(228-w,y,228+w,y+6,navy)
            stroke([(228+72*cos(j*pi/35.),441-63*sin(j*pi/35.))for j in range(36)],sepia,4)
            box(44,442,468,454,navy)
            for k in range(4):
                x=84+107*k
                box(x-12,451,x+12,472,sepia)
        else:
            for j in range(3):
                x=118+139*j
                for k in range(2):
                    dx=68-k*6
                    dy=67-k*6
                    stroke([(x+dx*cos(i*pi/48),478-dy*sin(i*pi/48))for i in range(49)],navy,6)
                for a in (-66,66):
                    box(x+a-4,407,x+a+4,488,sepia)
            box(44,396,468,411,navy)
            for i in range(6):
                x=61+78*i
                stroke([(x,400),(x,349)],navy,3)
                d.ellipse((pt(x-6,335),pt(x+6,350)),fill=paper,outline=navy,width=2)
        # A punt and reflection beneath the bank, with a passing sailboat.
        x=328-page*103
        filled([(x-34,515),(x+31,516),(x+19,526),(x-25,524)],sepia)
        stroke(((x,513),(x,435)),sepia,2)
        filled(((x+2,437),(x+3,508),(x+35,507)),paper)
        for i in range(7):
            stroke(((x-21+i*2,529+i*3),(x+17,529+i*3)),navy)
        d.rectangle((pt(44,121),pt(468,567)),outline=sepia,width=3)
    return im


def exhibits(p):
    p.palette('paris',paris(),lettering)
    p.palette('prints',print_pair(),lettering)
    # A single banner under the far arch allows a clear view up into
    # the high lantern from the head of the Grand Stair.
    q=center+along(X,0.,-4.383)
    p.box(q,2.183,.028,14.426,3.136,(61,87,87),X,trim)
    for side in (-1.,1.):
        p.run(q,(side,0.),2.143,14.451,3.077,'paris',.021)
        end=q+along(X,side*1.013)
        p.pole(end,17.54,3.943,.009,bronze,6,caps=False,finish=fine)
    p.box(q,2.251,.084,17.541,.062,brass,X,fine)
    displays=('Boulevards','The Seine','In Print','Architecture','La Ville')
    for s in (-1,1):
        u=(0.,s)
        for j in range(5):
            q=np.array((s*7.445,-15.527-4.589*j))
            # Casework and shallow bevelled glass vitrine.
            p.box(q,3.162,.78,upper,.166,walnut,u,wood)
            p.box(q,3.03,.69,upper+.156,.692,sienna,u,wood)
            p.box(q,3.208,.814,upper+.826,.083,oak,u,wood)
            p.box(q,3.066,.779,upper+.918,.027,bisque,u,trim)
            p.box(q,3.061,.781,upper+1.456,.041,pane,u,glass)
            p.box(q+along(u,0.,.393),3.049,.015,upper+.912,.548,pane,u,glass)
            p.box(q+along(u,0.,-.391),3.079,.033,upper+.932,.566,walnut,u,wood)
            for d in (-1,1):
                p.box(q+along(u,d*1.531),.051,.862,upper+.914,.604,brass,u,fine)
                for a in (-1,1):
                    p.box(q+along(u,d*.776,a*.402),1.529,.033,upper+1.466,.046,
                          satin,u,fine)
            p.sign(q+along(u,0.,.351),u,.949,upper+.384,displays[j],displays[j],
                   tint=ebony,ink=satin,h=.203)
            for k in range(4):
                x=.746*(k-1.5)
                v=q+along(u,x,.076)
                if (j+k)%3==0:
                    p.mat(*v,.33,.463,upper+.949,'prints',u,(.5,1.),(.5*(j%2),0.))
                else:
                    book(p,v,u,upper+.949,.284,(cardinal,(72,106,98),walnut)[(j+k)%3])
                p.box(q+along(u,x,.33),.217,.084,upper+.957,.01,chalk,u,trim)
    for s in (-1.,1.):
        q=(s*4.22,far+.163)
        p.box(q,2.622,.16,upper+.866,3.351,sienna,X,wood)
        for d in (-1,1):
            p.box(q+along(X,1.177*d,.094),.038,.064,upper+.906,3.272,satin,X,fine)
            p.box(q+along(X,0.,.094),2.393,.065,upper+2.526+d*1.633,.037,satin,X,fine)
        p.print_face(strip(q+along(X,-1.16,.087),q+along(X,1.16,.087),
                           upper+.936,3.232),'prints',.25*(s+1),0.,.25*(s+3),1.)


def hall():
    p=Library()
    perimeter(p)
    drum(p)
    for u in rays:
        triple(p,u)
        for sign in (-1.,1.):
            chandelier(p,center+along(u,sign*2.819,-7.243),16.173,vault_top)
    table(p)
    exhibits(p)
    yield from p.finish()
