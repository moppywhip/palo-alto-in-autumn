"""Lay out the two banks of angled parking on the sloping Oval.

Coordinates are metres along Palm Drive. The lane runs counterclockwise.
Read the road itself to keep the short tapers and the bend at the coach
turnout. County orthophotos (2025) establish the usable portions, the
angle of parking and breaks in the runs. No imagery ships with the game.
"""
import math
import random
import numpy as np
import shapely as sh
from streetscape import Flatwork
import palm_drive
import palm_corners
import palm_signs


class Oval(Flatwork):
    def __init__(self):
        self.bearing=palm_drive.bearing
        super().__init__(*palm_drive.origin,self.bearing)
        self.bays=[]
        self.streets=[]
        self.corners=palm_corners.corners()
        self.inlay=None
        self.lettering=[]
        self.rng=random.Random(377889)

    def local(self,xyz):
        return np.einsum('...j,ij->...i',xyz[...,[0,2]]-self.origin,self.basis)

    def write(self):
        for pos,n,ix,rgb,mat in super().write():
            if mat['name']=='tactile tile':
                mat={**mat,'uv':self.local(pos)}
            yield pos,n,ix,rgb,mat

    def platform_curb(self,data):
        # The red strip has a top but no risers in this part of the
        # survey. Trace the perimeter of the original triangles so the
        # side faces end at the varying elevation of the painted edge.
        x,z=self.local(data.mean(axis=1)).T
        bay=data[(x>251)&(x<310)&(z>41)&(z<68)]
        if not len(bay):
            return
        edges={}
        for tri in bay:
            if np.cross(tri[1]-tri[0],tri[2]-tri[0])[1]<0:
                tri=tri[::-1]
            for a,b in zip(tri,tri[[1,2,0]]):
                key=tuple(sorted((tuple(a.round(3)),tuple(b.round(3)))))
                if key in edges:
                    del edges[key]
                else:
                    edges[key]=(a,b)
        side=self.geometry['curb_red',0xb65143]
        for a,b in edges.values():
            if np.linalg.norm(a-b)<.007:
                continue
            c,d=a-[0,.245,0],b-[0,.245,0]
            side.extend(((b,a,c),(b,c,d)))

        # Slope from the end of the shelter pad down to the lower walk.
        # Follow the slight dogleg in the curb. The survey only has a
        # level cut across the end of the raised concrete here.
        rim=[(296.444,60.658,4.491),(298.031,60.80,4.421),
             (299.69,61.20,4.341),(300.91,61.50,4.304),
             (301.34,61.60,4.299),(303.2,62.05,4.22)]
        path=[(297.191,63.593,4.429),(298.21,63.799,4.326),
              (299.389,64.067,4.198),(300.012,64.208,4.079),
              (300.486,64.316,4.015),(303.65,62.344,4.089)]
        def end(p):
            return self.location([p[:2]],p[2])[0]
        slab=self.geometry['concrete',0x90908e]
        # Face of the pad against the flower bed behind the sign.
        a,b=end(path[0]),end((297.309,65.25,4.206))
        c,d=a-[0,.28,0],b-[0,.28,0]
        slab.extend(((a,b,d),(a,d,c)))
        for i in range(len(path)-1):
            u,v=end(rim[i]),end(path[i])
            a,b=end(rim[i+1]),end(path[i+1])
            slab.extend(((u,v,a),(a,v,b)))
            c,d=v-[0,.23,0],b-[0,.23,0]
            slab.extend(((b,v,c),(b,c,d)))

    def collect(self,part,vertices,ix,name):
        if part==390 and name=='ground_eb1b81ca':
            self.platform_curb(vertices['p'][ix].astype(np.float64))
        if name!='ground_e112303d' or part not in (1510,308):
            return
        gray=vertices['c'][ix[:,0],0]
        data=vertices['p'][ix].astype(np.float64)
        x,z=self.local(data.mean(axis=1)).T
        keep=(gray<132)&(x>213)&(x<868)&(abs(z)<np.where(x<560,91,18))
        self.streets.extend(data[keep])

    def open_lanes(self,name,part,vertices,ix):
        ix=palm_corners.openings(self,part,name,vertices,ix)
        ix=palm_drive.uncover(part,name,vertices,ix,self)
        ix=palm_signs.replace_plates(part,name,vertices,ix,self)
        # The outbound lane at Roth has a second patch of tan paving and
        # an enclosing curb over the stop lettering. The inbound bay at
        # the Oval has a curb between the bus doors and the platform.
        # Use the extents of those conflicts to leave the actual outside
        # curb, red edge, beds and accessible ramps intact.
        if name not in ('ground_23cfc1da','ground_3abfe81c','ground_cf5abbcb'):
            return ix
        if part not in (226,388,1055,1069,1079,1518,1520,1524):
            return ix
        p=self.local(vertices['p'][ix].mean(1))
        x,z=p.T
        keep=np.ones(len(ix),bool)
        if part in (1524,1520):
            # Continuous concrete bus bay between the red kerb and
            # through lane. This divider crosses the two open doors.
            band=np.interp(x,[258,262,269,273,281,293.5,306],
                           [43.32,45.7,48.47,49.98,52.65,55.85,57.7])
            keep &= ~((x>260)&(x<307.35)&(np.abs(z-band)<.89))
            keep &= ~((x>305.52)&(x<307.48)&(z>57.3)&(z<61.44))
        if part==388:
            keep &= (x-293.74)**2+(z-55.96)**2>1.058**2
        if part in (1518,1520,226,1055,1069,1079):
            # Use the inside curb returns to select the second, raised
            # surface. Leave the thin strips of asphalt on either side.
            lo=np.interp(x,[495.9,499,506.33,515.19,516.28],[3.27,2.11,.562,.287,-.2])
            hi=np.interp(x,[495.9,496.35,506.4,515.7,516.28],[3.37,3.67,4.30,3.99,4.11])
            inlay=(x>495.92)&(x<516.204)&(z>lo-.096)&(z<hi+.104)
            if part==226:
                strip=self.local(vertices['p'][ix[inlay]])
                self.inlay=sh.union_all(sh.buffer(sh.polygons(strip),.002)).simplify(.011)
            if part in (1055,1069,1079):
                # Re-project both the lettering and stop bar after the
                # height field is built. Avoid coplanar duplicate paint.
                stripe=(x>510)&(x<516.25)&(z>-.26)&(z<4.28)
                self.lettering.extend(self.local(vertices['p'][ix[stripe]]))
                keep &= ~stripe
            else:
                keep &= ~inlay
        return ix[keep]

    def exit_lane(self):
        if self.inlay is None:
            return
        # Original asphalt reaches to both sides of the missing strip.
        # Match the two edges at every break in grade.
        xref=np.array([495.83,496.3,498.87,499.22,505.93,506.42,
                       509.63,511.25,512.27,515.19,515.68,516.08])
        low=np.array([2.52,2.52,2.53,2.53,2.458,2.458,2.48,2.574,2.586,2.614,2.61,2.606])
        high=np.array([2.51,2.51,2.49,2.49,2.48,2.48,2.606,2.709,2.761,2.791,2.797,2.779])
        def level(x,z):
            l=np.interp(x,[495.9,499,506.33,515.19,516.28],[3.27,2.11,.562,.287,-.2])
            r=np.interp(x,[495.9,496.35,506.4,515.7,516.28],[3.37,3.67,4.30,3.99,4.11])
            t=np.clip((z-l)/(r-l),0.,1.)
            return np.interp(x,xref,low)*(1.-t)+np.interp(x,xref,high)*t
        for a,b in zip(xref,xref[1:]):
            patch=self.inlay.intersection(sh.box(a,-1.,b,5.))
            self.surface(patch,level,'oval_asphalt',0x767779)
        for stripe in self.lettering:
            self.surface(stripe,lambda x,z:level(x,z)+.012,'road_chalk',0xdfded0)

    def map(self):
        if not self.streets:
            return False
        tri=np.array(self.streets)
        xy=self.local(tri)
        # Discard vertical road returns. Solve the remaining pavement
        # planes once for height at any marking or tyre contact point.
        m=np.concatenate([xy,np.ones((len(xy),3,1))],axis=2)
        ok=abs(np.linalg.det(m))>.00001
        self.planes=np.linalg.solve(m[ok],tri[ok,:,1,None])[:,:,0]
        self.faces=sh.polygons(xy[ok])
        self.tree=sh.STRtree(self.faces)
        self.shape=sh.union_all(sh.buffer(self.faces,.001)).simplify(.012)
        return True

    def rim(self,x,s,out):
        ray=sh.LineString([(x,19*s),(x,76*s)])
        z=sh.get_coordinates(self.shape.intersection(ray))[:,1]
        return s*(np.max(z*s) if out else np.min(z*s))

    def paint(self,a,b,w=.104):
        # Clip every painted segment to its road faces. A single flat
        # quad cuts into the asphalt or hovers above it on the camber.
        line=sh.LineString([a,b]).buffer(w/2,cap_style='flat')
        self.print_on_road(line)

    def print_on_road(self,line,color=0xe8e2cb):
        for j in sorted(self.tree.query(line,predicate='intersects')):
            clip=sh.intersection(line,self.faces[j])
            if clip.area>1.e-6:
                u,v,c=self.planes[j]
                self.surface(clip,lambda x,z:u*x+v*z+c+.009,'road_chalk',color)

    def height(self,x,z):
        p=sh.Point(x,z)
        j=self.tree.nearest(p)
        if not self.faces[j].covers(p):
            x,z=sh.get_coordinates(sh.shortest_line(p,self.faces[j]))[-1]
        a,b,c=self.planes[j]
        return a*x+b*z+c

    def marker(self,x,z,paint=0xe3a437):
        y=self.height(x,z)
        base=np.array([[x-.05,z-.054],[x-.05,z+.054],[x+.05,z+.054],[x+.05,z-.054]])
        top=(base-[x,z])*.663+[x,z]
        lo=self.location(base,y-.002)
        hi=self.location(top,y+.021)
        out=self.geometry['road stud',paint]
        out.extend([hi[[0,1,2]],hi[[0,2,3]]])
        for i in range(4):
            out.extend([(lo[i-1],lo[i],hi[i]),(lo[i-1],hi[i],hi[i-1])])

    def band(self,s,out,start,end,count,likelihood,angle=.485):
        # The measured carriageway narrows by almost five metres at
        # the end of each row. Only extend into the full width.
        marks=[]
        for x in np.linspace(start,end,count+1):
            z=self.rim(x,s,out)
            dx=.97
            e=self.rim(x+dx,s,out)-self.rim(x-dx,s,out)
            a=math.atan2(e,2*dx)+s*(math.pi/2-angle)*(1 if out else -1)
            unit=np.array([math.cos(a),math.sin(a)])
            head=np.array([x,z])-unit*.17
            marks.append((head,unit))
            self.paint(head,head-4.652*unit)
        for (q,u),(r,v) in zip(marks,marks[1:]):
            d=(u+v)/np.linalg.norm(u+v)
            n=np.array([-d[1],d[0]])
            if abs((r-q)@n)<2.42 or abs((r-q)@n)>3.61:
                continue
            if self.rng.random()>likelihood:
                continue
            pos=(q+r)*.5-d*(2.26+self.rng.uniform(-.055,.111))+n*self.rng.uniform(-.066,.066)
            angle=math.atan2(d[1],d[0])+self.rng.uniform(-.031,.031)
            if self.rng.random()<.081:
                angle+=math.pi
            key=self.rng.choice([0,0,0,1,2,2,2,2,3,4,5,6,6,8,8,9,10,11])
            shade=self.rng.choice([0xf4f1ea,0xfcfaf6,0xe4e6e7,0x23252c,0x24292e,
                                   0x465059,0x757b80,0xbec4c7,0x9ca9ae,0x263c59,
                                   0x8b2629,0x526453,0xcab9a5])
            x,z=self.world(pos)
            self.bays.append([round(float(x),4),round(float(z),4),
                              round(angle+self.bearing,5),key,shade])

    def draw(self):
        if not self.map():
            return
        self.exit_lane()
        if palm_corners.surface(self):
            self.map()
        palm_drive.draw(self)
        self.band(-1,True,268.3,391,41,.91)
        self.band(-1,False,280,383.8,34,.89)
        self.band(-1,False,391.1,438.3,16,.43)
        self.band(1,False,308.1,351.2,14,.86)
        self.band(1,False,388.1,439.8,18,.47)
        self.band(1,True,310.5,424.7,38,.83)
        # Hatching for the coach stop at the low side of the Oval.
        for i in range(6):
            u=i*.649
            self.paint([301.6+u,56.27+.133*u],[302.8+u,57.8+.439*u],.108)
