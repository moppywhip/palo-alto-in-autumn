"""Vineyard auditorium beneath the hanging ceiling at Bing Concert Hall.

Survey coordinates in the long frame of the room. Positive x runs from
the upper centre sections to the choir, z spans the two side terraces.
The lobby doors enter between Center 2 and 3. The six central front
rows descend another flight to the same level as the cedar floor.
"""
from math import cos, pi, sin
import numpy as np
import shapely as sh
from pieces import strip, unit, print_word
from PIL import Image
from bing import arc, auditorium, level, ring, stage, tile, wall, rail, portals, vestibule
from bing_seats import House

maple = (182,122,73)
rails = (101,66,41)
beech = (175,117,67)
cedar = (230,202,166)
bronze = (52,45,39)
post = 'anodized bronze'
carving = 'beech relief'
wood = 'bing timber'
landing = 'bing landing'
deck = 'cedar deck'
carpet = 'aisle carpet'
foot = stage-.125
chord = 9.9


def bow(z):
    # Curvature of the principal rows and the much shallower balcony.
    return .00925*z*z


def path(x,z):
    return np.array([x+bow(z),z])


def along(x,start=-chord,end=chord,count=24):
    return np.array([path(x,z) for z in np.linspace(start,end,count+1)])


def lintel(p,a,b,y,h,d,colour=rails,material=wood):
    width = np.linalg.norm(b-a)
    p.box((a+b)*.5,width+.008,d,y,h,colour,(b-a)/width,material)


def riser(p,a,b,lo,hi,colour=beech,mat=wood):
    if hi-lo>.0001:
        p.face(strip(a,b,lo,hi-lo),colour,mat)


def span(p,a,b,y,rgb,finish):
    """Top of a cross aisle between two rows of knots in plan."""
    for l,r,s,t in zip(a,a[1:],b,b[1:]):
        corners = [l,r,t,s]
        if (r[1]-l[1])*(s[0]-l[0]) < (s[1]-l[1])*(r[0]-l[0]):
            corners.reverse()
        p.face([(u,y,v) for u,v in corners],rgb,finish)


def curve(p,line,lo,hi,c,m):
    for a,b in zip(line,line[1:]):
        riser(p,a,b,lo,hi,c,m)


def sweep(p,line,lo,hi,depth,c,m):
    for a,b in zip(line,line[1:]):
        lintel(p,a,b,lo,hi-lo,depth,c,m)


# The terraced wall flares past the end of the lower seating. The
# public stair follows it, meeting the stage apron on the flat.
wings = [8,8,8,7,6,5]
end = -14.83
front = -1.665
rear = -15.96
back = -8.195
step = (level-foot)/26.
walk = np.array([[-15.96,8.45],[-11.,8.45],[-8.3,8.714],[-7.22,8.873],
                 [-6.16,9.49],[-5.09,10.11],[-4.,10.649],[-2.18,10.649],
                 [-1.665,10.56]])
width = 1.495


def side(s):
    return np.interp(s,*walk.T)


def aisle(s,z):
    return path(s,side(s)+z)


def edge(s):
    return aisle(s,width)


# The promenade and the lower room meet exactly along a shared line.
flight = np.linspace(end,front,27)
cuts = np.unique(np.r_[flight,walk[:,0]])
rim = np.array([edge(x) for x in cuts])
wall_ends = [[1.44,10.96],[2.68,10.02],[7.29,9.47],[11.72,8.88],
             [14.93,8.72],[19.74,6.6],[23.,5.13],[23.,0.]]
sides = np.vstack((rim,wall_ends))
lower = sh.Polygon(np.vstack((along(rear,-rim[0,1],rim[0,1]),
                             sides[1:],sides[-2:0:-1]*[1,-1])))


def dais(p):
    # Four movable orchestra lifts sit just behind the recital area.
    angles = np.linspace(-pi*.5,pi*.5,49)
    u = np.column_stack((np.cos(angles),np.sin(angles)))
    # At +/- pi/2 a rounded cosine leaves a microscopic strip across
    # the open end. Its degenerate triangles still block a shoulder.
    u[[0,-1],0] = 0.
    start = np.array((2.68,0.))
    base = sh.Polygon(start+3.99*u)
    outside = sh.Polygon([start+[0.,-11.24],(16.0,-11.24),(16.,11.24),start+[0.,11.24]])
    for k,r in enumerate((3.99,5.29,6.59,7.89)):
        inner = start+r*u
        last = k==3
        high = stage+.183*(k+1)
        curve(p,inner,high-.183,high,(193,139,86),wood)
        if last:
            terrace = outside.difference(base).intersection(lower)
            tile(p,terrace,high,cedar,deck)
        else:
            outer = start+(r+1.3)*u
            span(p,inner,outer,high,cedar,deck)
            base = sh.Polygon(outer)
        for s in (-1,1):
            a = start+[0.,r*s]
            b = start+[0.,(10.02 if last else r+1.3)*s]
            riser(p,a,b,stage,high,(186,131,82),wood)


def apron(g):
    tile(g,sh.Polygon(arc(3.16)).difference(lower),level,(163,125,91),landing)
    # The structural slab extends underneath the stepped decks. The
    # visible aisle finishes just higher, with a shallow lip at the stage.
    tile(g,lower,foot-.061,(149,95,63),landing)
    face = along(front,-rim[-1,1],rim[-1,1])
    lip = [(1.44,10.96),(2.68,10.02)]
    mat = np.vstack((face,lip,np.array(lip)[::-1]*[1,-1]))
    border = sh.Polygon(mat).intersection(lower)
    inner = sh.Polygon(np.vstack((along(-.96,-11.9,11.9),[[16.,11.9],[16.,-11.9]])))
    tile(g,border.difference(inner),foot,(181,124,80),landing)
    platform = lower.intersection(inner)
    tile(g,platform,stage,cedar,deck)
    curve(g,along(-.96,11.74,-11.74),foot,stage,(139,85,49),wood)
    dais(g)


def on_curve(house,name,x,y,n,z=0.,pitch=.556,sign=1.):
    for t in (np.arange(n)-.5*(n-1))*pitch+z:
        house.place(name,path(x,t),y,[sign,-sign*.0185*t])


def risers(g,p):
    # Twenty-six low risers on either side. Split the pattern at knots
    # shared with the side walls, even between the broader row treads.
    dark = (139,81,43)
    for sign in (-1.,1.):
        for i,(a,b) in enumerate(zip(flight,flight[1:])):
            level_i = level-step*(i+1)
            at = cuts[(cuts>=a)&(cuts<=b)]
            inside = np.array([aisle(s,0.) for s in at])*[1.,sign]
            outside = np.array([edge(s) for s in at])*[1.,sign]
            span(g,inside,outside,level_i,(207,149,89),landing)
            A,B = inside[0],outside[0]
            riser(g,*([B,A] if sign>0 else [A,B]),level_i,level_i+step,dark)
            # Thin let-in nosing against the darker tread. Lighting is
            # recessed on the outboard ends rather than across the width.
            lintel(p,A,B,level_i+step-.014,.015,.041,(229,188,128),'house trim')
            d = unit(A-B)
            lintel(p,B+d*.12,B+d*.314,level_i+.052,.024,.026,
                   (255,192,118),'house lamp_glass')
            for lo,hi in zip(inside,inside[1:]):
                riser(p,lo,hi,foot-.061,level_i,beech)


def stalls(g,p,house):
    # Center 1. Two radial gangways separate the middle sixteen seats
    # from the shorter banks nearest the side entrances.
    first = np.linspace(front,back,7)
    for j,(a,b,n) in enumerate(zip(first,first[1:],wings)):
        h = foot+.169*j
        x = a*.45+b*.55
        on_curve(house,'Center 1',x,h,16)
        for s in (-1,1):
            on_curve(house,'Center 1',x,h,n,s*(5.956+.273*(n-1)),.546)
        start = along(a,-side(a),side(a))
        stop = along(b,-side(b),side(b))
        span(g,start,stop,h,(175,119,73),landing)
        curve(g,start[::-1],foot if not j else h-.169,h,(157,91,49),wood)
        if j:
            for s in (-1,1):
                lintel(p,path(a,4.50*s),path(a,5.58*s),h-.025,.026,.041,
                       (249,190,107),'house lamp_glass')
    # Second block. Leave a narrow skirt beside the stairs. The beech
    # barrier rises from below the cross aisle to just above the knee.
    span(g,along(end,-side(end),side(end)),along(rear,-side(rear),side(rear)),
         level,(154,113,80),carpet)
    for sign in (-1.,1.):
        span(g,[aisle(a,0)*[1.,sign] for a in (end,rear)],
             [edge(a)*[1.,sign] for a in (end,rear)],level,(154,113,80),carpet)
    run = np.linspace(back-.199,end,7)
    for j,(a,b) in enumerate(zip(run,run[1:])):
        h = level-(6-j)*.346
        on_curve(house,'Center 2',a*.46+b*.54,h,30,pitch=.542)
        start,stop = along(a,-side(a),side(a)),along(b,-side(b),side(b))
        span(g,start,stop,h,(167,111,66),landing)
        curve(g,start[::-1],h-.346,h,beech,wood)
        for sign in (1.,-1.):
            riser(p,aisle(a,0.)*[1,sign],aisle(b,0.)*[1,sign],foot-.057,h,beech)
    curve(g,along(end,side(end),-side(end)),level-.346,level,beech,wood)
    barrier = along(back-.089,-8.514,8.514)
    sweep(p,barrier,foot-.061,level-1.49,.236,maple,carving)
    sweep(p,barrier,level-1.49,level-1.425,.264,(216,155,95),wood)


def centre_balcony(g,p,house):
    # Center 3, split rear row below the two control-room windows.
    x0 = -16.254
    last = level
    for j,n in enumerate((22,23,23,16)):
        x,y = x0-1.019*j,level+.932+.413*j
        z = 6.52-.189*j
        if j==3:
            for s in (-1.,1.):
                on_curve(house,'Center 3',x-.604,y,8,2.936*s,.552)
        else:
            on_curve(house,'Center 3',x-.604,y,n,pitch=.54)
        start,stop = along(x,-z,z),along(x-1.019,-z+.189,z-.189)
        span(g,start,stop,y,(171,110,68),landing)
        curve(g,start[::-1],last,y,beech,wood)
        last = y
    fascia = along(x0+.075,-6.67,6.67)
    sweep(p,fascia,level,level+1.562,.161,maple,carving)
    sweep(p,fascia,level+1.562,level+1.626,.195,(232,174,122),wood)
    sweep(p,along(x0-4.089,-6.22,6.22),level-.061,last+.805,.18,maple,wood)
    for sign in (-1.,1.):
        for j in range(13):
            h = level+(last-level)*(j+1)/13.
            a = x0+.17-j*.324
            points = [[path(xx,sign*(6.64-.05*j+k)) for k in (0.,1.185)]
                      for xx in (a,a-.324)]
            span(g,*points,h,(181,133,83),landing)
            riser(g,*points[0],h-(last-level)/13.,h,beech)
            for k in (0,-1):
                riser(p,points[0][k],points[1][k],level,h,beech)


def choral(g,p,house):
    # The chorus risers front the two stage entrances. Their curvature
    # is considerably tighter than that of the main central section.
    def loc(x,z):
        return np.array([x-.022*z*z,z])
    prior = stage+.732
    for j,n in enumerate((24,24,24,21,19,14)):
        x,h = 16.04+j*1.07,prior+.383+.027*j
        half = n*.264
        for z in (np.arange(n)-(n-1)*.5)*.516:
            house.place('Choral terrace',loc(x+.611,z),h,(-1.,-.044*z))
        a,b = (np.array([loc(X,z) for z in np.linspace(-half,half,19)])
               for X in (x,x+1.07))
        span(g,a,b,h,(174,114,72),landing)
        curve(p,a,prior,h,beech,wood)
        for s in (-1.,1.):
            riser(p,loc(x,s*half),loc(x+1.07,s*half),foot-.067,h+.12,beech)
        prior = h
    for x,half,h in ((15.92,6.53,stage+1.578),(22.51,4.07,prior+.899)):
        front_edge = np.array([loc(x,z) for z in np.linspace(-half,half,21)])
        sweep(p,front_edge,foot-.063,h,.223,maple,carving)
        sweep(p,front_edge,h,h+.057,.25,(232,172,108),wood)


def flanks(g,p,house):
    """Splayed blocks on the long walls. The short extra block at the
    back of each bank leaves a diagonal aisle to the centre terrace."""
    # Aisles run between these groups. Each row is described by the
    # centre of its middle seats, angle across the room, width and count.
    groups = [
        [(-4.426,12.844,.471,5),(-5.82,13.174,.559,8),
         (-6.709,13.826,.603,11),(-7.549,14.583,.628,12)],
        [(2.18,12.006,-.061,1),(1.371,13.021,-.072,4),
         (.598,14.09,-.082,7),(.035,15.091,-.067,7)],
        [(6.65,11.445,-.21,13),(6.975,12.519,-.211,14),
         (7.175,13.593,-.21,14),(7.39,14.671,-.217,15)],
        [(11.917,10.073,-.525,4),(12.938,10.729,-.574,6),
         (13.565,11.6,-.582,7),(14.08,12.484,-.591,8)]
    ]
    for sign in (-1.,1.):
        for key,rows in enumerate(groups):
            section = ('Terrace '+str((1 if sign>0 else 2)+(2 if key else 0)))
            for j,(x,z,a,n) in enumerate(rows):
                u = np.array([cos(a),sign*sin(a)])
                v = np.array([-sin(a),sign*cos(a)])
                # Trim a wider gangway at each junction between fans.
                shift = [0.,-.337,.073,.39][key]
                centre = np.array([x+shift,sign*z])
                pitch = .555
                w = n*pitch
                y = level+.413*j+.017
                def point(t,r):
                    return centre+u*t+v*(r-.016*t*t)
                for t in (np.arange(n)-.5*(n-1))*pitch:
                    house.place(section,point(t,0),y,-v-.032*t*u)
                ticks = np.linspace(-w*.5-.076,w*.5+.076,11)
                def edge_at(r):
                    return np.array([point(t,r) for t in ticks])
                a0,b0 = edge_at(-.581),edge_at(.582)
                span(g,a0,b0,y,(171,119,79),landing)
                curve(p,a0,level-.031,y,(134,78,45),wood)
                for k in (0,-1):
                    riser(p,a0[k],b0[k],level-.033,y,(138,85,48))
                curve(p,b0[::-1],level-.027,y,rails,wood)
                if j==3:
                    # Join the rear of each fan. Above the cross aisle
                    # a low guard continues past the last armrests.
                    sweep(p,b0,level-.012,y+.672,.101,(147,89,57),wood)
                    sweep(p,b0,y+.672,y+.723,.122,(206,149,94),wood)
                    sweep(p,b0,.031+y,.077+y,.115,(96,59,39),wood)
                if j:
                    for a,b in zip(a0,a0[1:]):
                        lintel(p,a,b,y-.021,.028,.056,(211,159,98),'house trim')
                if j and key in (0,3):
                    k = 0 if key==0 else -1
                    lintel(p,a0[k],b0[k],y+.011,.074,.052,beech,wood)
                    side = unit(b0[k]-a0[k])
                    for center in (a0[k]+.12*side,b0[k]-.077*side):
                        p.pole(center,y,.713,.019,bronze,7,finish=post)
                    rail(p,a0[k]+.12*side,b0[k]-.077*side,y+.713,.023,bronze,post)
        for i,(a,b,w) in enumerate([
            ((-2.151,12.833),(-3.913,16.322),1.02),
            ((2.534,11.744),(2.761,15.249),.847),
            ((10.759,10.423),(12.01,13.761),.874)]):
            gallery_steps(g,p,np.array(a)*[1,sign],np.array(b)*[1,sign],w,sign)


def gallery_steps(g,p,start,stop,width,sign):
    along = unit(stop-start)
    cross = np.array([along[1]*sign,-along[0]*sign])*width*.5
    head = level
    stride = .413/3.
    for k in range(9):
        a = start+(stop-start)*(k/9)
        b = start+(stop-start)*((k+1)/9)
        high = level+.017+stride*(k+1)
        left = [a-cross,b-cross]
        right = [a+cross,b+cross]
        span(g,left,right,high,(177,129,80),landing)
        for side in (left,right):
            riser(p,*side,level-.041,high,beech)
        riser(p,left[0],right[0],head,high,(144,87,49))
        if k%2==0:
            lintel(p,a-cross*.944,a-cross*.51,high-.052,.026,.016,
                   (255,199,126),'house lamp_glass')
        head = high
    riser(p,stop-cross,stop+cross,level-.011,head,beech)
    lintel(p,stop-cross,stop+cross,head,.091,.048,maple,wood)


def exit_sign(p,mid,u,toward,y):
    if 'stage exit' not in p.maps:
        plate = Image.new('RGB',(384,144),(29,18,14))
        print_word(plate,'EXIT',(35,24,314,96),(255,74,35),3)
        p.palette('stage exit',plate,'house lamp_glass')
    p.box(mid,.467,.135,y,.208,(48,37,31),u,post)
    a,b = (mid+.071*toward+s*.205*u for s in (-1.,1.))
    if np.dot([-u[1],u[0]],toward)<0:
        a,b = b,a
    p.print_face(strip(a,b,y+.029,.152),'stage exit')


def portal(p,a,b,side):
    """Recessed stage crossover doors under the two side terraces."""
    u = unit(b-a)
    v = np.array([side*u[1],-side*u[0]])
    mid = (a+b)*.5
    # The eye sees the stage and a narrow return. Keep the entrance
    # tucked in so the last step has a full turning circle.
    head = foot+3.08
    width = 2.776
    centre = mid-.187*v
    for j,s in enumerate((-1.,1.)):
        end = mid+u*(s*width*.5)
        start = a if j==0 else b
        wall(p,start,end,foot-.13,head+.043,maple,carving,.182)
        wall(p,end,end-.222*v,foot-.077,head,(139,84,49),wood,.069)
        p.box(end-.146*v,.086,.164,foot-.029,head-foot+.041,rails,u,wood)
        c = centre+u*s*(width*.25)
        p.box(c,width*.5-.032,.113,foot+.016,2.914,(119,69,47),u,wood)
        p.box(c+v*.061,width*.5-.064,.029,foot+.065,.176,(84,51,36),u,wood)
        at = centre+u*(.099*s)+v*.132
        p.pole(at,foot+.584,1.233,.019,bronze,10,finish=post)
        for y in (foot+.64,foot+1.741):
            rail(p,at-.094*v,at,y,.016,bronze)
        p.box(centre+u*(.089*s)+v*.073,.092,.016,foot+.544,1.313,
              (87,49,31),u,wood)
    p.box(mid-v*.066,width+.127,.469,head-.156,.242,(83,50,29),u,wood)
    p.box(centre-v*.064,width-.032,.15,foot,2.924,(51,31,24),u,wood)
    p.box(mid+v*.037,width+.213,.303,foot-.01,.022,(168,134,83),u,post)
    exit_sign(p,mid+v*.173,u,v,head-.145)
    # Recessed wall light over each opening, with a short black skirt.
    p.box(mid+v*.091,.264,.127,head+.539,.182,bronze,u,post)
    p.box(mid+v*.15,.182,.107,head+.534,.035,(255,222,171),u,'house lamp_glass')


def parapets(p):
    # Rolled edges on the stair side and an uninterrupted carved wall
    # facing the stalls. The last stretch folds down to the stage doors.
    for sign in (-1.,1.):
        run = sides[:-1]*[1.,sign]
        for a,b in zip(run,run[1:]):
            m = .5*(a+b)
            cap = level+.676 if m[0]<15. else level+.48
            door = -.911<m[0]<2.66
            toe = foot+3.08 if door else foot-.123
            lintel(p,a,b,toe,cap-toe,.182,maple,carving)
            lintel(p,a,b,cap,.057,.199,(209,145,79),wood)
        mouth = run[(run[:,0]>=-.911)&(run[:,0]<=2.681)]
        portal(p,mouth[0],mouth[-1],sign)
        x1,z1 = run[-1]
        wall(p,run[-1],(x1,0.),foot-.12,level+.48,maple,wood)
        for k in range(0,27,2):
            base = edge(flight[k])-[0.,.247]
            pos = base*[1.,sign]
            y = level-step*k
            p.pole(pos,y-.063,.973,.021,bronze,7,finish=post)
            top = np.array([pos[0],y+.91,pos[1]])
            if k:
                p.tube(prior,top,.023,bronze,8,caps=False,finish=post)
            prior = top
        for j in range(7):
            t = j/6.
            x = -16.04-t*4.2
            pos = path(x,(7.948-.67*t)*sign)
            h = level+2.18*t
            p.pole(pos,h-.07,.975,.02,bronze,6,finish=post)
            top = np.array([pos[0],h+.905,pos[1]])
            if j:
                p.tube(prior,top,.023,bronze,8,caps=False,finish=post)
            prior = top


def auditorium_shell(p):
    # Meet the soffit with continuous faces. Square-ended boxes leave
    # thin vertical shafts of daylight between the chords at the ends.
    gaps = [*portals,(-pi,-pi+vestibule),(pi-vestibule,pi)]
    knots = np.unique(np.r_[np.linspace(-pi,pi,121),np.ravel(gaps)])
    for a,b in zip(knots,knots[1:]):
        sill = level+2.76 if any(lo<=(a+b)/2<=hi for lo,hi in gaps) else 1.814
        inside = ring(a,.418),ring(b,.418)
        outside = ring(b,-.028),ring(a,-.028)
        for face in (outside,inside):
            p.face(strip(*face,sill,8.34-sill),(209,188,153),'bing concrete')
        if sill>level:
            p.face([(x,sill,z) for x,z in (*inside,*outside)],rails,wood)
        for t in (a,b):
            if sill<level and any(lo==t or hi==t for lo,hi in gaps):
                p.face(strip(ring(t,.418),ring(t,-.028),1.814,2.848),rails,wood)


class Room:
    def __init__(self):
        g = self.ground = auditorium()
        p = self.fittings = auditorium()
        s = self.house = House()
        apron(g)
        stalls(g,p,s)
        risers(g,p)
        centre_balcony(g,p,s)
        choral(g,p,s)
        flanks(g,p,s)
        parapets(p)
        auditorium_shell(p)

    def hall(self):
        yield from self.fittings.finish()
        yield from self.house.finish()
