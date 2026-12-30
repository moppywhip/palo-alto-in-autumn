"""The junction of Museum Way and Lomita Drive, in the Cantor frame."""
from math import sin,cos,tau,pi,atan2
import random
import numpy as np
import shapely as sh
from PIL import Image, ImageDraw
from cantor import angle, origin, axis, local, typeset, cast_panel
from pieces import Pieces, panels, picture, strip
from streetscape import Flatwork, curve, faces


class MuseumWay(Flatwork):
    def __init__(self):
        super().__init__(origin[0],origin[2],angle)
        self.roads=[]
        self.walksides=[]
        self.joints=[]
        self.stripes=[]
        self.stalls=[]
        self.bays=[]

    def collect(self,node,name,v,ix,model,material):
        if (name=='ground_cf5abbcb' and node in (1369,1370)) or (node==63 and name=='ground_5b066a23'):
            t=local(v['p'])[ix]
            u,_,z=t.mean(axis=1).T
            keep=(np.abs(u)<28.)&(z>41.)&(z<149.)
            if node==63:
                self.stalls.extend(t[keep])
                # The parking bays use the same asphalt on both
                # sides of Museum Way. Retain the painted stall lines.
                u,_,z=local(v['p']).T
                inside=(np.abs(u)<26.)&(z>42.)&(z<151.)
                v['c'][inside,:3]=np.rint(v['c'][inside,:3]*.763)
            else:
                self.stripes.extend(t[keep])
        if name=='ground_a76e1f4d' and node in (0,3):
            # The long straight pieces end at different distances on
            # the two sides. Preserve the original joints at the ends.
            u,_,z=local(v['p'][ix].mean(axis=1)).T
            if node==3:
                curb=local(v['p'])
                # Each curb has a lower and upper copy of its rim.
                # Collect only horizontal faces for the sidewalk grade.
                t=curb[ix]
                self.curb=t[(abs(u)<8.)&(z>49.)&(z<142.)&
                            (np.ptp(t[:,:,1],axis=1)<.175)].reshape(-1,3)
            old=(z>26.52)&(z<27.14)&(u>-13.385)&(u<9.043)
            old|=(u> -3.7)&(u< -3.40)&(z>=27.14)&(z<34.72)
            old|=(u>3.68)&(u<4.06)&(z>=27.14)&(z<38.016)
            if node==3:
                old|=self.ramps(t)
            return ix[~old]
        if name=='ground_c61548b2':
            p=local(v['p'])
            u,y,z=p.T
            # Fade into the older grey surface beyond the parking lot.
            a=np.clip((53.-abs(u))/29.,0.,1.)*np.clip((143.-z)/38.,0.,1.)
            a*=np.clip((z-11.)/8.,0.,1.)
            v['c'][:,:3]=np.rint(v['c'][:,:3]*(1.-.29*a[:,None]))
            t=p[ix]
            lo=t.min(axis=1)
            hi=t.max(axis=1)
            here=(lo[:,0]<16.)&(hi[:,0]>-16.)&(lo[:,2]<150.)&(hi[:,2]>18.)
            if here.any():
                self.roads.extend(t[here])
                # Extend both UV gradients across the new triangles from
                # the same sheet of asphalt as the adjacent road mesh.
                if not hasattr(self,'road_uv'):
                    refs=ix[here].ravel()
                    basis=p[refs]
                    basis[:,1]=1.
                    self.road_uv=np.linalg.lstsq(basis,v['uv'][refs],rcond=None)[0]
                    self.source=model
                    self.bitumen=material
        return ix

    def write(self):
        for pos,n,ix,col,mat in super().write():
            if mat['name']=='museum asphalt':
                p=local(pos)
                p[:,1]=1.
                mat={**self.bitumen,'uv':np.einsum('ij,jk->ik',p,self.road_uv)}
            yield pos,n,ix,col,mat

        if self.walksides:
            mat={'name':'integral color concrete',
                 'sheet':picture(cast_panel(np.random.default_rng(7415))),
                 'pbrMetallicRoughness':{'roughnessFactor':.832}}
            yield panels(axis,origin,self.walksides,[235,235,235],mat,self.joints)

    def panels(self,d,rows):
        # Measure transverse joints along the walk. On each curve the
        # long outside edge and shorter inside edge share stations.
        p=np.asarray(rows)
        arc=np.cumsum(np.linalg.norm(np.diff(p.mean(axis=1),axis=0),axis=1))
        chain=np.r_[0.,arc]*max(1,round(arc[-1]/1.728))/arc[-1]
        for i,((a,b),(c,e)) in enumerate(zip(p,p[1:])):
            t1,t2=chain[i:i+2]
            self.walksides.append([a,c,e,b][::d])
            self.joints.append([(0.,t1),(0.,t2),(1.,t2),(1.,t1)][::d])

    def fill(self,arc,d):
        # The original intersection is a square T. Fit the turn up to
        # the existing road boundaries and reuse their edge vertices
        # and elevations. A raised patch would leave a floating seam.
        p=sh.Polygon(np.vstack([arc,[3.32,arc[-1,1]],[3.32,26.32],[9.04,26.32]])*[d,1])
        q=p.difference(self.cover)
        for tri in faces(q):
            j=self.index.nearest(sh.points(tri))
            # Project onto the closest edge outside the surveyed faces.
            near=sh.get_point(sh.shortest_line(sh.points(tri),self.parts[j]),1)
            x,z=sh.get_x(near),sh.get_y(near)
            dx,dz,y=self.planes[j].T
            pts=np.column_stack([tri[:,0],dx*x+dz*z+y,tri[:,1]])
            self.roads.append(pts)
            face=self.location(tri,pts[:,1])
            if np.linalg.det(tri[1:]-tri[0])>0.:
                face=face[::-1]
            self.geometry['museum asphalt',0xb5b5b5].append(face)

    def prepare(self):
        t=np.array(self.roads)
        p=t[:,:,[0,2]]
        mat=np.concatenate((p,np.ones((len(t),3,1))),axis=2)
        valid=np.abs(np.linalg.det(mat))>.00001
        self.planes=np.linalg.solve(mat[valid],t[valid,:,1,None])[...,0]
        self.parts=sh.polygons(p[valid])
        self.index=sh.STRtree(self.parts)

    def ink(self,shape,color=0xe6e0cf,lift=.011):
        for j in sorted(self.index.query(shape,predicate='intersects')):
            a,b,c=self.planes[j]
            self.surface(sh.intersection(shape,self.parts[j]),
                         lambda x,z:a*x+b*z+c+lift,'road_chalk',color)

    def markings(self):
        # One transverse stop bar and paired yellow reflectors. The
        # approach is signed only on the Museum Way leg.
        self.ink(sh.box(.126,32.11,3.78,32.34))
        for u in [-4.44,4.851]:
            self.ink(sh.box(u-.074,19.47,u+.074,30.10))
        # Narrow, stretched road lettering faces away from the gallery.
        S=((1,.0),(.12,.0),(.0,.072),(.0,.451),(.14,.523),(.73,.572),(.73,.82),
           (.0,.82),(.0,1.),(.89,1.),(1.,.941),(1.,.485),(.84,.403),
           (.28,.367),(.28,.176),(1.,.176))
        T=((0.,0.),(1.,0.),(1.,.18),(.64,.18),(.64,1.),(.36,1.),(.36,.18),(0.,.18))
        def ring(w,y,h):
            return ((.17,y),(w-.17,y),(w,y+.093),(w,y+h-.093),
                    (w-.17,y+h),(.17,y+h),(0,y+h-.093),(0,y+.093))
        O=sh.Polygon(ring(1,0,1),[[(x+.28,y) for x,y in ring(.44,.158,.686)]])
        P=sh.union(sh.box(.0,.08,.259,1.),sh.Polygon(ring(1,0,.584),
                   [[(x+.28,y) for x,y in ring(.44,.156,.271)]]))
        for j,g in enumerate([sh.Polygon(S),sh.Polygon(T),O,P]):
            self.ink(sh.transform(g,lambda p:p*[.598,2.144]+[.528+.734*j,33.41]))
        for z in np.arange(32.21,106.2,1.02):
            u=.116+.0059*(z-32.)
            for offset in [-.073,.073]:
                self.ink(sh.Point(u+offset,z).buffer(.054,quad_segs=3),0xdba03b,.019)

    def ramps(self,edges):
        # Punch the walk through the four transverse parking lot curbs
        # on each side. Split the actual surveyed faces at each jamb so
        # the surviving curb retains its fall toward the drive aisle.
        u=edges[:,:,0]
        z=edges[:,:,2].mean(axis=1)
        remove=np.zeros(len(z),dtype=bool)
        for d,inside,outside in [(-1,4.73,6.365),(1,5.43,7.13)]:
            s=d*u
            across=(s.min(axis=1)<outside)&(s.max(axis=1)>inside)
            for cross in [46.24,49.61,143.47,146.81]:
                mask=across&(abs(z-cross)<.58)
                remove|=mask
                for tri in edges[mask]:
                    for side,cut in ((-1,inside),(1,outside)):
                        delta=side*(d*tri[:,0]-cut)
                        points=[]
                        for i,w in enumerate(delta):
                            prev=delta[i-1]
                            if (w<0)!=(prev<0):
                                points.append(tri[i-1]+(tri[i]-tri[i-1])*prev/(prev-w))
                            if w>=0:
                                points.append(tri[i])
                        for j in range(2,len(points)):
                            p=np.array([points[0],points[j-1],points[j]])
                            self.geometry['concrete',0xaaa69f].append(
                                self.location(p[:,[0,2]],p[:,1]))
        return remove

    def cross_section(self,d,cross,facing):
        # Intersect both edges with the asphalt. The drive aisles are
        # slanted in plan as well as pitched along their length.
        row=[]
        for x in ((-4.73,-6.365) if d<0 else (5.43,7.13)):
            probe=sh.LineString([(x,cross-.77),(x,cross+.77)])
            outline=self.cover.intersection(probe)
            z=outline.bounds[1 if facing>0 else 3]+facing*.038
            j=self.index.query(sh.Point(x,z),predicate='intersects')[0]
            y=self.planes[j]@[x,z,1.]
            row.append((x,y+.024,z))
        return np.array(row)

    def walks(self,d,here):
        def section(z,u,w,y):
            return np.array([[d*u,y-.012,z],[d*(u+w),y,z]])
        # Tie the first slab to both corners of the beveled apron.
        landing=self.cross_section(d,46.24,1)
        self.ribbon(d,[here,section(40.96,5.56,2.08,2.45),
                        section(44.1,5.03 if d<0 else 5.46,1.79,2.391),landing])
        if not self.stripes:
            return
        # Follow the outer curb continuously. The date palm sits in
        # a small return half way down the row on the west side.
        row=[self.cross_section(d,49.61,-1)]
        a=self.curb
        u,y,z=a.T
        reference=6.351+.00256*(z-53.5) if d<0 else 7.128-.000555*(z-53.5)
        mask=(abs(d*u-reference)<.009)&(z>53.48)&(z<138.46)
        points=sorted(a[mask],key=lambda p:(p[2],-p[1]))
        for x,h,v in points:
            if abs(row[-1][0,2]-v)<.004:
                continue
            wide=1.60 if d<0 else 1.578
            row.append(section(v,d*x-wide,wide,h-.005))
        assert len(row)>12
        row.append(section(140.93,4.81 if d<0 else 5.50,1.59,1.66 if d<0 else 1.70))
        row.append(self.cross_section(d,143.47,1))
        self.ribbon(d,row)
        # Finish at the lateral path along Palm Drive. Bend clear of
        # the last pair of myrtles and flare into the two corners.
        if d<0:
            row=[(149.5,4.91,1.634,1.628),(153.0,5.245,1.59,1.572),
                 (156.5,4.952,1.638,1.534),(159.63,4.29,1.913,1.509),
                 (162.209,3.884,2.437,1.487)]
        else:
            row=[(149.5,5.436,1.662,1.571),(153.0,5.244,1.683,1.498),
                 (157.0,4.926,1.703,1.424),(159.93,4.782,1.804,1.381),
                 (162.242,4.46,2.173,1.342)]
        exit_walk=[self.cross_section(d,146.81,-1),*[section(*s) for s in row]]
        exit_walk[-1][0,1]=1.455 if d<0 else 1.361
        self.ribbon(d,exit_walk)

    def ribbon(self,d,rows):
        # Adjacent panels share the entire edge, including the crossfall.
        # The exposed face of each slab runs down to the lawn.
        def face(a,b,c,e,tint,flip):
            p=np.array([a,b,c,e])
            if flip:
                p=p[::-1]
            p=self.location(p[:,[0,2]],p[:,1])
            self.geometry['concrete',tint].extend((p[[0,1,2]],p[[0,2,3]]))
        self.panels(d,rows)
        down=np.array([0,.439,0])
        for (a,b),(c,e) in zip(rows,rows[1:]):
            face(a-down,c-down,c,a,0x969087,d<0)
            face(b,e,e-down,b-down,0x969087,d<0)
        for j,(a,b) in enumerate((rows[0],rows[-1])):
            face(a,b,b-down,a-down,0x989491,(d<0)!=(j==1))

    def corner(self,d):
        # Positive side is the one with the stop sign. Define both
        # returns in an outward frame, measured from the centerline.
        if d>0:
            pt=[(9.04,26.79),(6.10,26.83),(3.704,29.06),(3.753,32.01)]
            end=(3.780,38.02)
            datum=[2.695,2.606,2.527,2.48]
        else:
            pt=[(9.04,26.69),(6.019,26.78),(3.473,29.14),(3.47,32.11)]
            end=(3.463,34.71)
            datum=[2.713,2.658,2.632,2.58]
        arc=curve(*pt,24)
        extra=np.linspace(arc[-1],end,7)[1:]
        a=np.vstack([arc,extra])
        z0,z1=pt[0][1],pt[-1][1]
        def profile(z):
            return np.interp(z,[z0,29.11,z1,end[1]],datum)
        self.fill(arc,d)
        t=np.gradient(a,axis=0)
        t=t/np.linalg.norm(t,axis=1)[:,None]
        uv=np.column_stack((t[:,1],-t[:,0]))
        uv[0]=[0,1]
        uv[-1]=[1,0]
        b=a+.18*uv
        # Above the depressed curb the walk passes behind the
        # crepe myrtles, leaving a planting strip against the street.
        shift=np.clip((a[:,1]-31.60)/2.91,0.,1.)
        shift=shift*shift*(3.-2.*shift)
        c=a+(.36+shift*1.56)[:,None]*uv
        apron=c+2.17*uv
        k=np.arange(len(a))
        ramp=np.clip((6-abs(k-12))/3.,0.,1.)
        lip=profile(a[:,1])-.113*ramp
        # Curve toward the paving at a single accessible landing.
        def world(pts,h):
            return self.location(pts*[d,1],h)
        def pair(p,q,color=0xb6afa5):
            face=np.stack([p[:-1],p[1:],q[1:],q[:-1]],axis=1)
            if d<0:
                face=face[:,::-1]
            self.geometry['concrete',color].extend(face[:,[0,1,2]])
            self.geometry['concrete',color].extend(face[:,[0,2,3]])
        # In this frame increasing i runs down the curb. Use the same
        # winding for the vertical rises and the top course.
        face=world(a,lip)
        pair(world(a,lip-.355),face,0x989491)
        pair(face,world(b,lip+.002),0xbab3a6)
        seam=a+.36*uv
        pair(world(b,lip+.002),world(seam,lip-.004),0xaba69f)
        pair(world(seam,lip-.004),world(seam,lip-.285),0x858279)
        # A low return along each planting bed.
        pair(world(c,lip-.325),world(c,lip-.004),0x9b958b)
        top=profile(a[:,1])+.017
        inner=np.column_stack((d*c[:,0],lip-.004,c[:,1]))
        outer=np.column_stack((d*apron[:,0],top,apron[:,1]))
        self.panels(d,np.stack([inner,outer],axis=1))
        pair(world(apron,top),world(apron,top-.425),0x969087)
        self.walks(d,np.stack([inner[-1],outer[-1]]))
        # West curb joins before the next expansion joint.
        if d<0:
            s=np.array([(-13.413,26.745),(-9.04,26.69)])
            self.lines(s+[0,.09],lambda x,z:np.interp(x,[-13.413,-9.04],[2.682,datum[0]]),
                       .18,'concrete',0xbab3a6)
            self.rise(s,2.256,lambda x,z:np.interp(x,[-13.413,-9.04],[2.682,datum[0]]),
                      'concrete',0x989491)

    def park(self):
        # Read stall boundaries from the paint survey. Each stripe is
        # split over several triangles to follow the crossfall.
        def plan(tris):
            xy=np.array(tris)[:,:,[0,2]]
            return sh.union_all(sh.polygons(np.ascontiguousarray(xy)))
        lines=sh.get_parts(plan(self.stripes).buffer(.022))
        parking=plan(self.stalls).buffer(.006)
        # Obstructions from the planting survey. Reserve the whole
        # front or back of a car, whichever way the driver arrived.
        obstacles=sh.union_all([sh.Point(x,z).buffer(1.31) for x,z in [
            (-21.96,48.09),(-21.69,55.62),(-9.65,52.75),(9.70,52.82),
            (-7.40,113.12),(-21.74,92.44),(24.99,88.31),(20.33,72.04),
            (21.47,92.76),(10.17,141.09),(-8.13,140.91),(24.03,112.07),
            (20.73,118.28)]])
        rng=random.Random(943041)
        for lane,sign in [(-21.,-1),(-10.,1),(10.,-1),(21.,1)]:
            stripe=[]
            for g in lines:
                x0,z0,x1,z1=g.bounds
                if x1-x0<4.41 or z1-z0>.18 or abs((x0+x1)*.5-lane)>1.:continue
                stripe.append(np.array([x0+x1,z0+z1])*.5)
            stripe.sort(key=lambda p:p[1])
            for a,b in zip(stripe,stripe[1:]):
                center=(a+b)*.5
                u,z=center
                if not 2.47<b[1]-a[1]<2.8:continue
                if z<55.4 or z>135.1:continue
                clearance=sh.box(u-2.58,z-1.106,u+2.58,z+1.106)
                if not parking.covers(clearance) or obstacles.intersects(clearance):
                    continue
                # Higher occupancy by the front entrance. Leave several
                # successive spaces near the path and the cross-aisles.
                if 92.8<z<96.8 or rng.random()>(.63 if z<86. else .402):
                    continue
                model=rng.choice([0,0,0,1,2,2,2,3,3,4,5,6,6,8,9,10,11])
                paint=rng.choice([0xf8f6ef,0xd4d7d8,0xebecea,0x2f3540,0x24252b,
                                  0x5c6571,0x969899,0xbcc2c6,0x244461,0x85252b,
                                  0x293633,0xa7a598,0xfffefd])
                yaw=angle+atan2(a[0]-b[0],b[1]-a[1])+rng.uniform(-.022,.022)
                if (sign<0)!=(rng.random()<.143):
                    yaw+=pi
                x,y=self.world(center+[rng.uniform(-.102,.102),rng.uniform(-.06,.06)])
                self.bays.append([round(x,4),round(y,4),round(yaw,5),model,paint])

    def draw(self):
        if self.stripes and self.stalls:
            self.park()
        if self.roads:
            self.prepare()
            self.cover=sh.union_all(self.parts)
            self.corner(-1)
            self.corner(1)
            self.prepare()
            self.markings()

def stop(p):
    x,z=4.671,32.332
    metal=(146,146,135)
    silver=(176,173,161)
    green=(36,62,71)
    edge=(241,237,214)
    red=(176,35,25)
    p.pole((x,z),2.153,3.339,.03,metal,12)
    p.pole((x,z),2.35,.261,.055,(98,94,88),12)
    for y in [4.352,4.951]:
        p.tube((x,y,z-.061),(x,y,z+.047),.012,metal)
        p.box((x,z+.034),.26,.023,y-.027,.056,silver)
    # A metal back, rolled lip and reflective white keyline.
    y=4.666
    def octagon(r,depth):
        return [(x+r*cos(tau*(i+.5)/8.),y+r*sin(tau*(i+.5)/8.),z+depth) for i in range(8)]
    back=octagon(.416,.047)
    outer=octagon(.416,.06)
    white=octagon(.4,.06)
    center=octagon(.378,.06)
    front=(x,y,z+.06)
    for i in range(8):
        p.face((back[i-1],back[i],outer[i],outer[i-1]),silver)
        p.face((outer[i-1],outer[i],white[i],white[i-1]),red)
        p.face((white[i-1],white[i],center[i],center[i-1]),edge)
        if i%2==0:
            p.face((center[i-1],center[i],center[i+1],front),red)
            p.face((back[i+1],back[i],back[i-1],(x,y,z+.047)),metal)
    sign=Image.new('RGB',(416,148),red)
    typeset(sign,'STOP',(9,16,398,114),edge,'Arial Bold',3.)
    p.palette('halt',sign,'stop sign metal',.67)
    p.run((x,z+.064),(1.,0.),.627,y-.112,.224,'halt')
    for h in [4.352,4.951]:
        p.tube((x,h,z+.059),(x,h,z+.071),.009,silver)
    for label,high,w,dir_x in [('LOMITA DR',5.19,1.142,(1.,0.)),('MUSEUM WAY',5.406,1.261,(0.,1.))]:
        panel=Image.new('RGB',(496,82),green)
        d=ImageDraw.Draw(panel)
        d.rounded_rectangle((2,2,493,79),4,outline=(205,211,195),width=2)
        typeset(panel,label,(23,17,450,48),edge,'Arial Bold',17.)
        p.palette(label,panel,'street sign metal',.61)
        p.box((x,z),w,.066,high-.098,.196,silver,dir_x)
        for a in [1,-1]:
            p.run((x,z),np.array(dir_x)*a,w-.006,high-.096,.192,label,.038)
        p.pole((x,z),high-.121,.025,.042,silver)


def lamp(p,x,z,level):
    # Tapered campus post and a ribbed glass acorn with a finial.
    black=(38,43,44)
    lip=(52,54,49)
    socket=(85,75,61)
    opal=(210,207,185)
    here=(x,z)
    steps=[(-.197,.146),(.049,.146),(.061,.169),(.106,.169),(.142,.142),
           (.303,.123),(.342,.092),(.371,.11),(.411,.109),(.452,.076),
           (3.827,.053),(3.856,.078),(3.894,.078),(3.91,.066),
           (4.031,.084),(4.108,.142),(4.128,.186),(4.164,.186)]
    for i,((a,r),(b,t)) in enumerate(zip(steps,steps[1:])):
        p.pole(here,level+a,b-a,r,black if i%4 else lip,12,end_radius=t,caps=False)
    p.pole(here,level+4.152,.034,.149,socket,16)
    glass=[(4.18,.11),(4.237,.14),(4.39,.174),(4.474,.16),
           (4.558,.122),(4.604,.079),(4.641,.026)]
    for (a,r),(b,t) in zip(glass,glass[1:]):
        p.pole(here,level+a,b-a,r,opal,20,end_radius=t,caps=False,finish='lamp_glass')
    for a in np.arange(8)*tau/8.:
        for (u,r),(v,t) in zip(glass,glass[1:]):
            p.tube((x+cos(a)*r,level+u,z+sin(a)*r),
                   (x+cos(a)*t,level+v,z+sin(a)*t),.0045,socket,5,caps=False)
    p.pole(here,level+4.627,.044,.049,lip,12,end_radius=.023)
    p.pole(here,level+4.67,.035,.022,black,12,end_radius=.008)
    for a in np.arange(4)*tau/4.:
        p.pole((x+.145*cos(a),z+.145*sin(a)),level+.099,.019,.014,socket,6)


def fixtures():
    p=Pieces(origin,axis)
    stop(p)
    lamp(p,-4.298,34.33,2.495)
    lamp(p,4.69,34.655,2.445)
    yield from p.finish()
