"""The paired, five-opening elevations between Memorial Court and the Quad.

The pitch of the two eaves and the springing of the gallery fix the extent
of the carving. See references/memorialCourt.md for the measured elevation.
"""
from math import cos, sin, pi, asin

import numpy as np
import shapely as sh

from boundary import clip_faces
from court_carving import moulding, pavement, motion_study
import memorial_court as court
import quad_walk
from pieces import Pieces, panels, revolve
from streetscape import faces

hall = 'buildings/r35820-main-quad.glb'
datum = np.array([.01359,0.,107.26427])@court.axes+court.ground_origin
tilt = .000287
right = (-court.axes[0]-tilt*court.axes[2])/np.hypot(1.,tilt)
out = (court.axes[2]-tilt*court.axes[0])/np.hypot(1.,tilt)
frame = np.array([right,court.axes[1],out])

front,back = 3.77105,2.80078
shoe = 7.035
spring = 9.071
main = 3.038
wing = 7.204
side = 2.233
pier = .5*(main+wing-side)
arrises = 18.457
slots = [(-1.317,15.492,.144),(0.,15.667,.175),(1.317,15.492,.144)]


def openings(direction):
    # The last arch on each side is wider when seen from the Quad.
    x,r = (16.115,1.556) if direction==1 else (16.247,1.616)
    return [(0.,main,spring,64),(-wing,side,spring,48),(wing,side,spring,48),
            (-x,r,spring,32),(x,r,spring,32)]


# Darker quarry face, pale tooled edges and grey granite shafts.
carving = 'carved travertine'
body = 'dressed travertine'
sun = [201,177,138]
field = [184,157,118]
gold = [212,185,143]
shadow = [123,101,78]
shaft = [182,163,136]


def retain(name,vertices,ix):
    # The two facades share a single coursed wall primitive. The barrel
    # tiles, roof lining, gallery rafters and walk continue across it.
    if name=='quad_oval_coursed_sandstone':
        return ix[:0]
    if name=='quad_north_gateway_rock_field':
        # The two ends of the west partition stuck through the office
        # windows and projected 77 cm into the line of the colonnade.
        x,y,z = np.einsum('ij,kj->ki',frame,vertices-datum).T
        ends = (abs(x-19.53)<.14)|(abs(x-27.283)<.14)
        vertices[ends&(abs(z+.75)<.002)] += .917*frame[2]
        return ix
    if name=='quad_rough_sandstone':
        # The coarse end caps across the east and west walks have
        # a second skin in this material. Keep the adjacent offices.
        middle = vertices[ix].mean(axis=1)
        x,y,z = np.einsum('ij,kj->ki',frame,middle-datum).T
        return ix[~((abs(abs(x)-18.455)<.006)&(abs(z)<1.35)&(y>8.)&(y<11.))]
    if name not in ('quad_reduced_base_dressed_stone_cx6b72bc',
                    'quad_reduced_dressed_stone_cx6b72bc','quad_arcade_mortar'):
        return ix
    middle = vertices[ix].mean(axis=1)
    x,y,z = np.einsum('ij,kj->ki',frame,middle-datum).T
    old = (abs(x)<18.452)&(abs(z)>2.55)&(abs(z)<4.38)
    if name.startswith('quad_reduced_base'):
        old &= y<12.46
    return ix[~old]


def opening(x,y,r,n,base=shoe-.07):
    a = np.linspace(0.,pi,n+1)
    pts = np.column_stack((x+r*np.cos(a),y+r*np.sin(a)))
    return sh.Polygon(np.vstack(([x+r,base],pts,[x-r,base])))


def profile(exterior,spans):
    top = [(arrises,13.04),(-arrises,13.04)]
    if exterior:
        top = [(arrises,12.64),(10.615,12.641),(0.,17.31),(-10.615,12.641),(-arrises,12.64)]
    wall = sh.Polygon([(-arrises,shoe),(arrises,shoe),*top])
    wall = wall.difference(sh.box(-9.985,shoe-.1,9.985,spring))
    for x,r,y,n in spans:
        wall = wall.difference(opening(x,y,r,n))
        if exterior and abs(x)>wing:
            wall = wall.difference(sh.box(x-r-.473,shoe-.04,x+r+.473,y))
    if exterior:
        for x,y,r in slots:
            wall = wall.difference(opening(x,y,r,14,13.964))
        for x in (-4.192,4.192):
            wall = wall.difference(sh.Point(x,12.32).buffer(.705,quad_segs=16))
    return wall


def plate(vertices,z,facing,axis):
    t = np.asarray(list(faces(vertices)))
    q = t[:,1]-t[:,0]
    r = t[:,2]-t[:,0]
    keep = q[:,0]*r[:,1]-q[:,1]*r[:,0]
    flipped = keep*facing<0.
    t[flipped] = t[flipped,::-1]
    p = np.column_stack((t.reshape(-1,2),np.full(t.size//2,z)))
    v = np.einsum('ij,jk->ik',p,axis)+datum
    n = np.broadcast_to(facing*axis[2],v.shape)
    uv = p[:,:2]*[facing,-1.]/3.65
    return v,n,np.arange(len(p)).reshape(-1,3),[255]*3,dict(moulding('ashlar'),uv=uv)


def tint(color,value):
    return np.rint(np.multiply(color,value)).clip(0,255).astype('u1')


class Portal(Pieces):
    def __init__(self,direction):
        super().__init__(datum,frame*np.array([direction,1.,direction])[:,None])
        self.direction = direction
        self.openings = openings(direction)
        self.rand = np.random.default_rng(1897+direction)
        self.turned = []

    def pattern(self,key):
        if key not in self.maps:
            self.maps[key] = moulding(key)
        return key

    def block(self,x1,x2,y1,y2,z1,z2,tone,kind=carving):
        self.box(np.array([.5*(x1+x2),.5*(z1+z2)]),x2-x1,z2-z1,y1,y2-y1,tone,finish=kind)

    def panel(self,x1,x2,y1,y2,z,key,repeats=1.):
        self.print_face([(x1,y1,z),(x2,y1,z),(x2,y2,z),(x1,y2,z)],
                        self.pattern(key),right=repeats)

    def band(self,x,y,angles,section,color,kind=carving,pattern=None,turns=1.,reverse=False):
        # Looking at a facade, the section goes from the opening towards
        # the roof. A constant radius produces the inside of the arch.
        a = np.asarray(angles)
        ray = np.column_stack((np.cos(a),np.sin(a)))
        def edge(r,z):
            return np.column_stack((ray*r+[x,y],np.full(len(a),z)))
        if pattern:
            self.pattern(pattern)
        for e,f in zip(section,section[1:]):
            lo,hi = edge(*e),edge(*f)
            for i in range(len(a)-1):
                quad = (lo[i],hi[i],hi[i+1],lo[i+1])
                if pattern:
                    u,v = 1.-a[i]*turns/pi,1.-a[i+1]*turns/pi
                    uv = [(u,1.),(u,0.),(v,0.),(v,1.)]
                    self.art[pattern].append((quad,uv))
                else:
                    self.face(quad[::-1] if reverse else quad,color,kind)

    def opening(self,x,r,y,n):
        # Each wedge continues through the reveals. The mortar bed below
        # it is part of the camera collision surface. The blocks taper to
        # the opening and follow the line of thrust on the inside too.
        a = np.linspace(0.,pi,n+1)
        self.band(x,y,a,[(r-.021,back),(r-.021,front)],field,body)
        minor = abs(x)>wing
        width = .46
        for i in range(0,n,2):
            w = a[i:i+3].copy()
            w[0] += .0026/r
            w[-1] -= .0026/r
            power = self.rand.uniform(.91,1.05)
            z = self.rand.uniform(.014,.034)
            inside = ((r+width,back+.012),(r+width,back-z),(r-.017,back-z),
                      (r-.027,back-.004),(r-.027,front+.008))
            self.band(x,y,w,inside,tint(sun,power))
            if not minor:
                continue
            outer = ((r-.027,front+.008),(r-.017,front+z),(r+.536,front+z),
                     (r+.546,front+.011),(r+.546,front-.008))
            self.band(x,y,w,outer,tint(field,power))

    def spans(self):
        for x,r,y,n in self.openings:
            self.opening(x,r,y,n)
            if abs(x)>wing:
                continue
            a = np.linspace(0.,pi,n+1)
            # A lip, a broad carved vine and a stepped border. The
            # scrolls meet at the keystone. End scrolls stop at the cap.
            self.band(x,y,a,[(r-.027,front+.008),(r-.027,front+.068),
                             (r-.016,front+.086),(r+.052,front+.086),
                             (r+.063,front+.063)],sun)
            self.band(x,y,a,[(r+.063,front+.063),(r+.849,front+.063)],sun,
                      pattern='vine' if r==main else 'pinwheel',turns=8 if r==main else 5)
            self.band(x,y,a,[(r+.849,front+.063),(r+.864,front+.08),
                             (r+.898,front+.08),(r+.906,front+.06)],gold)
            # Above the small upright leaf, two alternating ranks of
            # checkers follow a narrower angled section of the bow.
            trim = asin(1.343/(r+1.166))
            ends = [trim,pi-trim] if r==main else [0.,pi-trim] if x>0. else [trim,pi]
            angles = np.linspace(*ends,n+1)
            self.band(x,y,angles,[(r+.893,front+.082),(r+1.133,front+.082)],field)
            self.band(x,y,angles,[(r+1.092,front+.056),(r+1.111,front+.114),
                                  (r+1.165,front+.114),(r+1.194,front+.084),
                                  (r+1.194,front-.009)],sun)
            count = 86 if r==main else 72
            u = np.linspace(*ends,count*2+1)
            for j,(a0,a1) in enumerate(zip(u,u[1:])):
                low = r+(.905 if j%2 else .996)
                self.band(x,y,(a0,a1),[(low,front+.082),(low,front+.114),
                                        (low+.091,front+.114),(low+.091,front+.082)],gold)
                for a0_,side_ in ((a0,-1),(a1,1)):
                    def step(rr,z):
                        return (x+rr*cos(a0_),y+rr*sin(a0_),front+z)
                    self.face([step(low,.082),step(low+.091,.082),
                               step(low+.091,.114),step(low,.114)][::-side_],field,carving)
        for sign in (-1.,1.):
            x = pier*sign
            self.block(x-.118,x+.118,spring,spring+1.079,front-.009,front+.049,field)
            # The two arches part here. A tapered palmette grows from a
            # tiny capital on the continuous impost moulding.
            self.block(x-.145,x+.145,spring+.021,spring+.142,front+.028,front+.108,sun)
            self.block(x-.164,x+.164,spring+.142,spring+.223,front+.033,front+.139,gold)
            self.print_face([(x-.136,spring+.223,front+.113),(x+.136,spring+.223,front+.113),
                             (x+.258,spring+1.09,front+.113),(x-.258,spring+1.09,front+.113)],
                            self.pattern('acanthus'))
            self.block(x-.25,x+.25,spring+1.09,spring+1.19,front-.002,front+.143,sun)

    def capital(self,x,z,w):
        # The roll of the capital flares on all four sides.
        for a in (0.,pi*.5,pi,pi*1.5):
            ux,uz = cos(a),-sin(a)
            def corner(dx,dz,y):
                return (x+ux*dx-uz*dz,y,z+uz*dx+ux*dz)
            u,v = w*.5,w*.405
            cap = [corner(-v,v,8.7),corner(v,v,8.7),corner(u,u,8.941),corner(-u,u,8.941)]
            self.print_face(cap,self.pattern('capital'))

    def shaft(self,x,z):
        # Spin the granite foot, shaft and abacus in a single profile so
        # their shadow and collision follow the actual round posts.
        shape = [(.256,7.196),(.256,7.219),(.249,7.249),(.227,7.281),(.204,7.288),
                 (.217,7.301),(.221,7.325),(.214,7.339),(.195,7.351),
                 (.181,8.628),(.202,8.645),(.202,8.676),(.191,8.679),
                 (.216,8.7),(.231,8.721)]
        v,n,f = revolve(shape,np.array([x,0.,z]),16)
        self.turned.append((v@self.axis+datum,n@self.axis,f,tint(shaft,self.rand.uniform(.94,1.04)),
                            {'name':body}))
        self.capital(x,z,.498)

    def fluted(self,x,z,sign):
        # Four concave vertical flutes on each square pilaster, with
        # uncut stone above and below. Emit the four sides at the returns.
        self.block(x-.228,x+.228,7.213,7.27,z-.239,z+.239,sun)
        self.block(x-.219,x+.219,7.268,7.302,z-.22,z+.22,field)
        self.block(x-.213,x+.213,7.302,8.63,z-.17,z+.17,sun,body)
        self.block(x-.22,x+.22,8.63,8.675,z-.217,z+.217,sun)
        self.block(x-.231,x+.231,8.675,8.709,z-.228,z+.228,gold)
        self.capital(x,z,.466)
        cuts = [(-.213,0.)]
        for at in (-.132,-.044,.044,.132):
            for a in np.linspace(0.,pi,6):
                cuts.append((at-.031*cos(a),.022*sin(a)))
        cuts.append((.213,0.))
        def p(dx,d,y):
            return (x+sign*dx,y,z+sign*(.208-d))
        for h1,h2 in ((7.302,7.352),(7.352,8.574),(8.574,8.63)):
            for (left,a),(right_,b) in zip(cuts,cuts[1:]):
                A,B = (0.,0.) if h1<7.35 else (a,b)
                C,D = (0.,0.) if h2>8.6 else (a,b)
                q = (p(left,A,h1),p(right_,B,h1),p(right_,D,h2),p(left,C,h2))
                self.face(q,tint(sun,1.-(a+b)*5.2),carving)
        for side_ in (-1,1):
            q = [p(side_*.213,d,y) for d,y in [(0.,7.302),(.038,7.302),(.038,8.63),(0.,8.63)]]
            self.face(q[::side_],field,carving)

    def colonnade(self):
        z = .5*(front+back)
        for sign in (-1.,1.):
            for coupled in (True,False):
                centre = sign*(pier if coupled else wing+side+.259)
                # The side spans terminate at a pair of half-engaged
                # columns. At the middle piers all four shafts are round.
                w = 2.067 if coupled else .538
                a,b = centre-.5*w,centre+.5*w
                self.block(a,b,shoe,7.216,back-.067,front+.067,field,body)
                self.block(a-.025,b+.025,8.938,9.041,back-.091,front+.091,sun)
                self.block(a-.037,b+.037,9.041,spring,back-.133,front+.133,gold)
                self.panel(a-.03,b+.03,8.938,9.041,front+.112,'eggs',10 if coupled else 3)
                self.panel(b+.03,a-.03,8.938,9.041,back-.112,'eggs',10 if coupled else 3)
                for hand in (-1,1):
                    edge = centre+hand*(w*.5+.049)
                    leaf = [back-.096,front+.096][::hand]
                    self.print_face([(edge,y,d) for y,d in ((8.938,leaf[1]),(8.938,leaf[0]),
                                    (9.041,leaf[0]),(9.041,leaf[1]))],self.pattern('eggs'),right=6)
                xs = (centre-.746,centre+.746) if coupled else (centre,)
                for depth in (-1.,1.):
                    for x in xs:
                        self.shaft(x,z+depth*.253)
                    if coupled:
                        for delta in (-.236,.236):
                            self.fluted(centre+delta,z+depth*.246,depth)
                if coupled:
                    self.block(centre-.435,centre+.435,7.216,8.938,z-.108,z+.108,field,body)

            # The end arch bears on short returns backed by the inner
            # face of the wall. The round columns stand in the recesses.
            small,door,_,_ = self.openings[-1]
            for u,v in ((9.951,small-door-.556),(small+door+.556,arrises)):
                u,v = sorted((sign*u,sign*v))
                self.block(u,v,spring-.065,spring-.019,front-.012,front+.093,sun)
                self.block(u,v,spring-.122,spring-.065,front-.012,front+.062,field)
            for hand in (-1.,1.):
                x = sign*small+hand*(door+.232)
                self.shaft(x,front-.095)
                self.block(x-.264,x+.264,shoe,7.216,front-.364,front+.177,field,body)
                self.block(x-.294,x+.294,8.939,9.032,front-.399,front+.201,sun)
                self.block(x-.312,x+.312,9.032,spring,front-.413,front+.223,gold)
                self.panel(x-.283,x+.283,8.94,9.031,front+.208,'eggs',3)
                self.block(x-.252,x+.252,shoe+.004,spring-.005,back-.016,front-.286,field,body)
                # Inside, dressed jambs are toothed into the wall.
                for k in range(8):
                    y = shoe+k*(spring-shoe)/8.
                    self.block(x-.259,x+.259,y+.003,y+(spring-shoe)/8.-.003,
                               back-.023,front-.291,tint(sun,self.rand.uniform(.91,1.01)))

    def gable(self):
        for x in (-4.192,4.192):
            # Flush stone mosaic in a circular relief, no stone plane
            # directly underneath that can fight with the inlay.
            arc = np.linspace(0.,2.*pi,65)
            self.band(x,12.32,arc,[(.69,front+.004),(.703,front+.013),
                                   (.715,front+.013),(.736,front-.011)],sun)
            def point(angle):
                return (cos(angle),sin(angle))
            for a,b in zip(arc[::2],arc[2::2]):
                unit = [point(a),point(.5*(a+b)),point(b),(0.,0.)]
                pos = [(x+u*.69,12.32+v*.69,front+.004) for u,v in unit]
                self.art[self.pattern('mosaic')].append((pos,[(.5+.5*u,.5-.5*v) for u,v in unit]))
        for x,y,r in slots:
            # Three blind slits in the gable with a fan of wedge-shaped
            # stones over each head.
            self.block(x-r-.016,x+r+.016,13.945,y+r+.021,front-.153,front-.132,field)
            for sign in (-1,1):
                edge = x+r*sign
                self.face([(edge,13.964,front),(edge,13.964,front-.132),
                           (edge,y,front-.132),(edge,y,front)][::-sign],field,carving)
            self.block(x-r,x+r,13.939,13.964,front-.137,front+.026,sun)
            a = np.linspace(0.,pi,15)
            self.band(x,y,a,[(r,front-.132),(r,front)],shadow)
            for i in range(0,len(a)-1,2):
                arc = a[i:i+3].copy()
                arc[0] += .006;arc[-1] -= .006
                self.band(x,y,arc,[(r-.009,front-.022),(r-.009,front+.013),
                                   (r+.471,front+.013),(r+.471,front-.009)],
                          tint(sun,self.rand.uniform(.945,1.06)))

    def build(self):
        yield plate(profile(True,self.openings),front,1,self.axis)
        yield plate(profile(False,self.openings),back,-1,self.axis)
        self.spans()
        self.colonnade()
        self.gable()
        if self.direction==1:
            # The 1929 bronze on the southwest face of Memorial Court.
            x,y = 12.003,8.201
            self.block(x-.279,x+.279,y-.378,y+.378,front-.015,front+.032,
                       [49,53,45],'cast bronze')
            self.maps['motion'] = motion_study()
            self.panel(x-.274,x+.274,y-.373,y+.373,front+.033,'motion')
        yield from self.finish()
        yield from self.turned


class EndWall(Portal):
    """The two lateral walks turn into the Inner Quad colonnades."""
    def __init__(self,direction):
        super().__init__(direction)
        self.axis = np.array([self.axis[2],self.axis[1],-self.axis[0]])

    def build(self):
        # On both sides of the passage the doors of the offices face
        # the church. Only the southern half opens onto the arcade.
        x,y,r = -1.48*self.direction,9.286,1.17
        inner,outer = -18.047,-18.455
        wall = sh.box(-2.811,shoe,2.811,13.11).difference(opening(x,y,r,32))
        yield plate(wall,inner,1,self.axis)
        yield plate(wall,outer,-1,self.axis)
        angles = np.linspace(0.,pi,33)
        self.band(x,y,angles,[(r,outer),(r,inner)],field,body)
        for i in range(0,len(angles)-1,2):
            a = angles[i:i+3].copy()
            a[0] += .0022
            a[-1] -= .0022
            self.band(x,y,a,[(r+.278,outer+.006),(r+.278,outer-.018),
                             (r+.262,outer-.028),(r-.011,outer-.028),
                             (r-.011,inner+.016),(r+.262,inner+.016),
                             (r+.278,inner+.009),(r+.278,inner-.006)],
                      tint(sun,self.rand.uniform(.92,1.03)))
        courses = np.linspace(7.177,y-.137,9)
        for hand in (-1,1):
            edge = x+hand*r
            self.face([(edge,shoe,inner),(edge,shoe,outer),
                       (edge,y,outer),(edge,y,inner)][::-hand],field,body)
            u,v = sorted([edge-.02*hand,edge+.216*hand])
            self.block(u-.017,v+.017,y-.137,y,outer-.027,inner+.043,sun)
            self.block(u,v,shoe,7.177,outer-.017,inner+.031,field)
            for a,b in zip(courses,courses[1:]):
                self.block(u+.008,v-.008,a+.003,b-.003,outer-.013,inner+.019,
                           tint(sun,self.rand.uniform(.88,.97)))
        yield from self.finish()


end = 18.45516
edge = 3.551
join = 88.52
far = .048
# Sampled along the sill of the north walk, where the square in front
# abuts the galleries of buildings 10 and 100. The line is not parallel
# to the wall. The old maps left a strip of earth exposed between them.
# Rows are distance from axis, seam, height at seam, height under windows.
grade = {
    -1: np.array([
        (end,-3.757,7.05,7.05), (23.448,-3.755,6.893,6.96),
        (25.45,-3.759,6.876,6.919), (31.898,-3.77,6.862,6.914),
        (42.229,-3.787,6.867,6.906), (52.56,-3.805,6.851,6.895),
        (63.076,-3.822,6.882,6.936), (73.221,-3.839,6.89,6.96),
        (77.002,-3.846,6.899,6.962), (83.552,-3.857,6.883,6.962),
        (join,-3.865,6.91,6.963)]),
    1: np.array([
        (end,-3.629,7.05,7.05), (23.502,-3.591,6.882,6.961),
        (25.45,-3.593,6.874,6.92), (34.506,-3.6,6.876,6.921),
        (40.428,-3.605,6.877,6.932), (48.373,-3.612,6.914,6.965),
        (57.685,-3.619,6.916,6.972), (62.241,-3.623,6.896,6.978),
        (71.401,-3.63,6.897,6.981), (76.108,-3.634,6.859,6.967),
        (81.725,-3.639,6.858,6.924), (join,-3.644,6.928,6.953)])
}


def clear_walk(v,ix):
    # The source tiles leave a narrow hole at one threshold and double
    # up on the first few metres of both walks. Cut once in plan without
    # disturbing the adjacent offices or the east and west walks.
    poly = np.array([[-end,edge],[end,edge],[end,far],[join,far],
                     [join,-3.874],[-join,-3.874],[-join,far],[-end,far]])
    rim = sh.Polygon(poly@frame[::2,::2]+datum[::2])
    # Drop the two old central floor triangles wholesale. Their edges
    # coincide with the cut to the precision of the packed positions.
    t = np.einsum('...i,ji->...j',v['p'][ix]-datum,frame)
    centre = (np.ptp(t[:,:,0],axis=1)>36.)&(abs(t[:,:,2]).max(1)<3.56)
    ix = ix[~centre]
    faces2 = sh.polygons(v['p'][ix][:,:,[0,2]])
    pick = sh.intersects(faces2,rim)
    area = sh.box(*sh.total_bounds(faces2)).buffer(1.).difference(rim)
    extra = clip_faces(v,ix[pick],area)
    # A cut close to a vertex can round back to the very same point
    # in float32. Discard triangles that collapse on the way to Metal.
    t = extra['p'].reshape(-1,3,3)
    a,b = t[:,1]-t[:,0],t[:,2]-t[:,0]
    good = np.abs(a[:,0]*b[:,2]-a[:,2]*b[:,0])>2.e-7
    extra = extra.reshape(-1,3)[good].ravel()
    more = len(v)+np.arange(len(extra)).reshape(-1,3)
    return np.concatenate([v,extra]),np.concatenate([ix[~pick],more])


def gallery():
    # Feather the step in the survey over two bays. The diagonal joints
    # continue around the corner with the same scale and phase.
    quads = [[(-end,7.05,a),(end,7.05,a),(end,7.05,b),(-end,7.05,b)]
             for a,b in ((edge,far),(far,-edge))]
    kerb,lip = [],[]
    for sign,samples in grade.items():
        def section(x):
            z,y,h = (np.interp(x,samples[:,0],vals) for vals in samples.T[1:])
            w = -edge-z if x==end else .226
            return [(sign*x,h,far), (sign*x,y+(h-y)*w/(far-z),z+w),
                    (sign*x,y,z),(sign*x,y-.192,z)]
        for a,b in zip(samples,samples[1:]):
            steps = np.linspace(a[0],b[0],1+int(np.ceil(b[0]-a[0])))
            for lo,hi in zip(steps,steps[1:]):
                t,u = section(lo),section(hi)
                for i,part in enumerate((quads,kerb,lip)):
                    part.append([t[i],u[i],u[i+1],t[i+1]][::sign])
    xyz = np.einsum('...i,ij->...j',quads,frame)+datum
    uv = quad_walk.paving_uv(quad_walk.local(xyz)[:,:,::2])
    yield panels(frame,datum,quads,[255]*3,pavement(),uv)
    yield panels(frame,datum,kerb,[197,174,145],{'name':'gallery granite'})
    yield panels(frame,datum,lip,[143,124,106],{'name':'gallery granite'})


def passage():
    for side_ in (1,-1):
        yield from Portal(side_).build()
        yield from EndWall(side_).build()
    yield from gallery()
