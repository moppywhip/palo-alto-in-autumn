"""An open, full-length recital grand on the centre lift at Bing.

The keyboard is at local z=0, bass on the positive x side. Work in
metres to keep the key spacing, trapwork and caster heights consistent.
The raised lid pivots about the bass edge, clear of the tuning pins and
the folding desk. The polished surfaces use the ordinary scene rays.
"""
from math import cos, pi, sin
import numpy as np
import shapely as sh
from bing import centre, axis, stage, tile
from pieces import Pieces, strip
from streetscape import faces

ebony = (22,22,24)
charcoal = (37,34,31)
umber = (59,38,24)
ivory = (251,241,221)
cast = (200,141,66)
brass = (220,164,80)
gold = (246,191,98)
copper = (197,108,57)
felt = (145,24,31)
black = 'piano lacquer'
metal = 'chair metal'
wood = 'bing timber'
matt = 'house trim'


def outline():
    # Continuous bent rim. Carry the straight spine through the bass
    # corner, taper around the tail, then reverse curve to the cheek.
    a = np.array([[.781,.387],[.781,2.294]])
    chain = list(a)
    for b,c,d in [((.781,2.574),(.638,2.738),(.35,2.738)),
                  ((.07,2.738),(-.144,2.571),(-.185,2.327)),
                  ((-.281,1.767),(-.226,1.665),(-.536,1.386)),
                  ((-.753,1.191),(-.781,1.063),(-.781,.83))]:
        start = chain[-1]
        for t in np.linspace(0.,1.,11)[1:]:
            s = 1.-t
            chain.append(start*s**3+3*s*s*t*np.array(b)+3*s*t*t*np.array(c)+t**3*np.array(d))
    return sh.Polygon([*chain,(-.781,.387)])


def ribs(p,edge):
    # Two rounded mouldings over a laminated rim. Keep the inside
    # lighter, exposing a narrow band of figured wood below the brass.
    def band(a,low,high,rgb,finish):
        for u,v in zip(a,a[1:]):
            u0 = np.array([u[0],low,u[1]])
            v0 = np.array([v[0],low,v[1]])
            dy = np.array([0.,high-low,0.])
            p.face([u0,v0,v0+dy,u0+dy],rgb,finish)
    body = edge.buffer(-.067,join_style=2)
    for y,h,d,rgb,finish in ((.628,.344,0.,ebony,black),(.607,.024,.006,charcoal,black),
                              (.973,.021,.006,charcoal,black),(.991,.012,.003,ebony,black),
                              (.615,.379,-.067,(132,72,37),wood)):
        shape = edge if d==0. else edge.buffer(d,join_style=2)
        strip = np.asarray(shape.exterior.coords)
        band(strip,y,y+h,rgb,finish)
    tile(p,edge.difference(body),1.003,(36,30,28),black)
    tile(p,edge,.606,(67,44,29),wood)
    tile(p,body,.722,(183,119,53),wood)
    for x,z,d in ((.657,1.436,1.843),(.331,1.406,1.824),
                  (.013,1.203,1.289),(-.403,.878,.692)):
        p.box((x,z),.089,d,.523,.081,(42,29,24),finish=wood)
    return body


def plate(p,inside):
    # Pear-shaped plate openings and the fan of ribs holding the
    # hitch pins. The soundboard is visible through the spaces.
    frame = inside.buffer(-.018,join_style=2)
    holes = []
    for vertices in [
        ((.41,.807),(.625,.782),(.642,2.42),(.551,2.527),(.474,2.423)),
        ((.089,.819),(.324,.808),(.384,2.472),(.291,2.542),(.145,2.356)),
        ((-.211,.81),(.017,.813),(.055,2.211),(-.074,1.904)),
        ((-.441,.794),(-.294,.831),(-.235,1.437),(-.405,1.197)),
        ((-.611,.79),(-.516,.802),(-.481,1.115),(-.621,1.005))]:
        holes.append(sh.Polygon(vertices).buffer(.029,quad_segs=4))
    for x,z in ((-.592,1.176),(-.149,2.229),(.591,2.544),(.468,2.589)):
        holes.append(sh.Point(x,z).buffer(.036,quad_segs=5))
    casting = frame.difference(sh.union_all(holes))
    tile(p,casting,.856,cast,metal)
    for h in sh.get_parts(casting):
        for ring in (h.exterior,*h.interiors):
            for a,b in zip(ring.coords,list(ring.coords)[1:]):
                p.face(strip(a,b,.764,.092),(122,75,37),metal)
    # One, two or three strings per note. The bass crosses the long
    # bridge above the steel strings. Alternate pin offsets by course.
    for i in range(88):
        t = i/87.
        x = .641-1.275*t
        bass = i<21
        z0 = .667+.019*(i%2)
        length = (1.884-.421*t if bass else .296+1.465*(1.-(i-21)/67.)**1.867)
        # Limit the excursion of the treble strings at the curved rim.
        end = x+(-.286 if bass else .243*(1.-t))
        steps = 1 if i<8 else 2 if bass else 3
        wire = (copper if bass else (186,166,134))
        for j in range(steps):
            dx = (j-(steps-1)*.5)*.0042
            a = (x+dx,.864+.047*bass,z0)
            b = (end+dx,.86+.041*bass,z0+length)
            p.tube(a,b,.00208 if bass else .00118,wire,4,caps=False,finish=metal)
        for xx,zz in ((x,z0),(end,z0+length)):
            p.pole((xx,zz),.856,.023+.047*bass,.0046,brass,5,finish=metal)
    p.box((0.,.755),1.365,.026,.869,.017,felt,finish='plush')
    for x,z,u,v in ((.36,.801,.429,2.563),(.061,.782,.104,2.351),
                    (-.253,.796,-.201,1.638),(-.479,.783,-.426,1.188)):
        p.tube((x,.885,z),(u,.879,v),.017,brass,7,finish=metal)
    # A padded, graduated damper rail.
    for i in range(65):
        t = i/64
        p.box((.641-.955*t,.839+.071*t),.011,.074-.026*t,
              .912 if i<21 else .882,.025,charcoal,finish=matt)


def lid(p,edge):
    pitch = .5481
    shape = edge.buffer(.014,join_style=2)
    def at(q,h=.0):
        x,z = q
        u = x-.781
        return np.array((.781+cos(pitch)*u+sin(pitch)*h,
                         1.011-sin(pitch)*u+cos(pitch)*h,z))
    for tri in faces(shape):
        for d,rgb in ((0.,ebony),(.029,(26,23,23))):
            f = [at(t,d) for t in tri]
            p.face([*f,f[2]],rgb,black)
    line = list(shape.exterior.coords)
    for a,b in zip(line,line[1:]):
        p.face([at(a),at(b),at(b,.029),at(a,.029)],charcoal,black)
    # Folded section resting on the open leaf. Put the bevel outside
    # the small hinge rolls so it catches the light from the bridge.
    for y in (.032,.062):
        p.face([at((x,z),y) for x,z in ((-.784,.408),(.784,.408),(.784,.819),(-.784,.819))],ebony,black)
    for a,b in [((-.784,.408),(.784,.408)),((-.784,.819),(.784,.819)),
                ((.784,.408),(.784,.819)),((-.784,.408),(-.784,.819))]:
        p.face([at(a,.032),at(b,.032),at(b,.062),at(a,.062)],charcoal,black)
    for x in (-.539,0.,.539):
        p.tube(at((x-.066,.389),.027),at((x+.066,.389),.027),.0092,brass,8,finish=metal)
    for z in (.518,1.16,2.169):
        p.box((.788,z),.016,.081,.964,.061,brass,finish=metal)
        p.tube((.793,1.01,z-.047),(.793,1.01,z+.047),.0091,gold,8,finish=metal)
    foot = (-.692,.917,.974)
    notch = at((-.315,1.284))
    p.tube(foot,notch,.018,ebony,10,end_radius=.012,finish=black)
    p.tube(foot,(foot[0],.955,foot[2]),.022,brass,8,finish=metal)
    p.tube(notch,notch+np.array([0.,-.023,0.]),.032,brass,9,finish=metal)


def action(piece, index, pivot=.465, throw=.0226):
    # These are untextured parts. The second coordinate holds vertical
    # travel, different at the front and back of each key. The action
    # number starts at A0. The sustain pedal is the 89th moving part.
    for pts,n,faces,rgb,mat in piece.finish():
        depth = (pts-piece.origin)@piece.axis[2]
        travel = throw*(pivot-depth)
        uv = np.stack((np.full(len(pts),-3072.-index),travel),axis=1)
        yield pts,n,faces,rgb,dict(mat,uv=uv)


def manuals(p):
    # 52 naturals and 36 accidentals from A0 to C8. Shallow gaps pick
    # up the dark key bed between the tapered black keys.
    p.box((0.,.245),1.546,.502,.604,.084,ebony,finish=black)
    p.box((0.,.093),1.493,.203,.679,.028,(42,31,25),finish=matt)
    pitch = .02353
    whites = 0
    for i in range(88):
        key = Pieces(p.origin,p.axis)
        accidental = (i+9)%12 in (1,3,6,8,10)
        if accidental:
            x = (26-whites)*pitch
            key.box((x,.148),.0131,.101,.739,.015,ebony,finish=matt)
            key.box((x,.149),.0119,.097,.754,.006,(41,39,38),finish=black)
        else:
            x = (25.5-whites)*pitch
            key.box((x,.107),.02273,.169,.709,.033,ivory,finish=matt)
            key.box((x,.032),.02293,.024,.701,.008,(230,216,195),finish=matt)
            whites += 1
        yield from action(key,i)
    assert whites==52
    p.box((0.,.196),1.264,.018,.731,.015,felt,finish='plush')
    p.box((0.,.223),1.351,.044,.727,.172,ebony,finish=black)
    p.box((0.,.201),1.306,.009,.857,.005,brass,finish=metal)
    for s in (-1.,1.):
        p.box((.652*s,.149),.072,.242,.688,.079,ebony,finish=black)
        p.box((.719*s,.332),.118,.459,.654,.201,ebony,finish=black)
        for a,b in zip([.042,.058,.116,.171,.27,.351],[.058,.116,.171,.27,.351,.401]):
            def high(t):
                return .852+.151*(1.-cos(pi*(t-.042)/.359))*.5
            L,H = (.783*s,.698*s)
            p.face([(L,high(a),a),(L,high(b),b),(H,high(b),b),(H,high(a),a)],ebony,black)
            for x in (L,H):
                p.face([(x,.851,a),(x,.851,b),(x,high(b),b),(x,high(a),a)],ebony,black)
    # Gilt lyre on the fallboard. No applied brand artwork.
    for s in (-1.,1.):
        line = [(.016,.826),(.022,.821),(.016,.813),(.019,.799),(.009,.794),(.0,.793)]
        for (x,y),(u,v) in zip(line,line[1:]):
            p.tube((x*s,y,.198),(u*s,v,.198),.0019,gold,5,finish=metal)
    for x in np.linspace(-.011,.011,5):
        p.pole((x,.198),.795,.023,.00083,gold,4,finish=metal)
    p.box((0.,.198),.039,.003,.787,.004,gold,finish=metal)
    # Raised empty desk. The cutout reveals the strings from the bench.
    p.box((0.,.382),.982,.161,.96,.034,ebony,finish=black)
    for x,w in ((-.459,.044),(-.109,.041),(.109,.041),(.459,.044)):
        p.face([(x-w*.5,.983,.408),(x+w*.5,.983,.408),
                (x+w*.5,1.228,.516),(x-w*.5,1.228,.516)],ebony,black)
    p.box((0.,.507),.954,.026,1.185,.048,ebony,finish=black)
    p.box((0.,.317),.993,.026,.983,.026,ebony,finish=black)


def support(p):
    # Three fluted, tapered legs and brass concert casters.
    for x,z in ((.665,.291),(-.665,.291),(.292,2.494)):
        p.box((x,z),.161,.193,.531,.079,ebony,finish=black)
        profile = [(.061,.548),(.072,.515),(.062,.493),(.058,.467),
                   (.045,.244),(.036,.151),(.04,.137)]
        def a(t):
            w,y = t
            return np.array([(x+w*i,y,z+w*j) for i,j in [(-1,-1),(-1,1),(1,1),(1,-1)]])
        for lo,hi in zip(profile,profile[1:]):
            left,right = a(lo),a(hi)
            for i in range(4):
                p.face((left[i-1],left[i],right[i],right[i-1]),ebony,black)
        for y,h,w,c in ((.129,.021,.052,brass),(.084,.045,.024,ebony),(.079,.018,.053,brass)):
            p.pole((x,z),y,h,w,c,14,finish=metal)
        for s in (-1.,1.):
            p.tube((x+s*.014,.041,z),(x+s*.043,.041,z),.041,umber,16,finish=matt)
            p.tube((x+s*.044,.041,z),(x+s*.046,.041,z),.031,brass,14,finish=metal)
        p.tube((x,.044,z),(x,.088,z),.022,cast,8,finish=metal)
    # Pedal lyre with separate damper, sostenuto and una corda pedals.
    p.box((0.,.264),.287,.134,.074,.094,ebony,finish=black)
    p.box((0.,.261),.305,.137,.531,.076,ebony,finish=black)
    for s in (-1.,1.):
        x = .116*s
        p.box((x,.264),.042,.077,.161,.373,ebony,finish=black)
        p.tube((x,.134,.293),(.182*s,.593,.717),.013,ebony,7,finish=black)
    for x in (-.063,0.,.063):
        p.pole((x,.247),.151,.411,.0048,gold,7,finish=metal)
        lever = Pieces(p.origin,p.axis)
        lever.tube((x,.101,.215),(x,.065,.074),.012,brass,8,end_radius=.016,finish=metal)
        lever.box((x,.041),.037,.067,.057,.015,gold,finish=metal)
        if x<0.:
            yield from action(lever,88,.219,.091)
        else:
            yield from lever.finish()


def bench(p):
    z = -.491
    for x in (-.227,.227):
        for r in (-.131,.131):
            p.box((x,z+r),.046,.046,.019,.347,ebony,finish=black)
            p.box((x,z+r),.043,.043,.002,.021,brass,finish=metal)
        p.tube((x,.351,z),(.32*np.sign(x),.351,z),.037,charcoal,14,finish=black)
    p.box((0.,z),.579,.37,.297,.109,ebony,finish=black)
    p.box((0.,z),.598,.388,.402,.073,charcoal,finish=matt)
    # Slightly crowned squares of a tufted leather top.
    pts = np.linspace(-.298,.298,41)
    depth = np.linspace(-.193,.193,25)
    def point(x,s):
        sw = cos(pi*x/.149)**2
        sd = cos(pi*s/.129)**2
        return (x,.475+.016*(1.-sw*sd),z+s)
    for a,b in zip(pts,pts[1:]):
        for l,r in zip(depth,depth[1:]):
            p.face([point(a,l),point(a,r),point(b,r),point(b,l)],(39,37,36),matt)


def concert_grand():
    p = Pieces(centre+np.array((3.016,stage,-1.224))@axis,axis)
    rim = outline()
    inside = ribs(p,rim)
    plate(p,inside)
    lid(p,rim)
    yield from manuals(p)
    yield from support(p)
    bench(p)
    yield from p.finish()
