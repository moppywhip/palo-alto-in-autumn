"""Reopen the flared corners of Palm Drive at Roth and Museum ways.

The old mesh ran two different curb layers through the crossing lines.
Trim both, preserve the planted ends and let the bike paths meet the
street. Work in each corner's own frame, u into its planting strip and
v from the edge of the road towards the parallel sidewalk.
"""
import numpy as np
import shapely as sh
from streetscape import curve


class Corner:
    def __init__(self,x,z,direction,side,reach,landing,run):
        self.origin=np.array([x,z])
        self.axis=np.array([direction,side])
        self.reach=reach
        self.landing=landing
        self.run=run
        self.soil=[]

    def uv(self,xz):
        return (xz-self.origin)*self.axis

    def local(self,uv):
        return uv*self.axis+self.origin

    def trim(self,patch,tri,color):
        # Clip faces in 3-D. Both triangles of a vertical face can
        # collapse onto the same line in plan.
        u=self.uv(tri[:,[0,2]])[:,0]-self.reach
        poly=[]
        for i,b in enumerate(tri):
            if (u[i-1]>0)!=(u[i]>0):
                a=tri[i-1]
                poly.append(a+(b-a)*(-u[i-1]/(u[i]-u[i-1])))
            if u[i]>0:
                poly.append(b)
        if len(poly)<3:return
        pos=np.array(poly)
        pos[:,[0,2]]=patch.world(pos[:,[0,2]])
        rgb=sum(int(c)<<shift for c,shift in zip(color,[16,8,0]))
        out=patch.geometry['cast curb',rgb]
        for i in range(2,len(pos)):
            out.append(pos[[0,i-1,i]])

    def pave(self,patch):
        # The sidewalk joins the shoulder behind the curb. The flare
        # under the first Roth palm is tighter than the one opposite.
        a,b=self.landing
        length=self.run
        r=self.reach
        control=curve([r,0.],[r-.76,0.],[b+.33,.43],[b,length],10)
        tail=curve([b,length],[b-.49,length+.83],[b-.89,3.28],[b-.26,4.43],8)
        entry=np.concatenate([control,tail[1:]])
        walk=sh.Polygon(self.local(np.array([
            [-.38,length],[b,length],*tail[1:],[b-.26,4.72],[-.38,4.72]])))
        road=sh.Polygon(self.local(np.array([
            [-.38,-.42],[r,-.42],*control,[-.38,length]])))
        # Keep the landing wide enough for both wheels and for a turn.
        # One fine saw cut across the return, another along the ramp.
        seam=sh.LineString(self.local(np.array([[-.35,3.679],[b+.02,3.679]]))).buffer(.009)
        seam=seam.union(sh.LineString(self.local(np.array([[a,length],[a,4.58]]))).buffer(.009))
        # The tactile surface sits within the ramp. A continuous UV
        # frame lets the renderer resolve its small domes only when
        # a player is close enough to see them.
        lo,hi=a+.15,b-.57
        z=self.run+.122
        tile=sh.Polygon(self.local(np.array([[lo,z],[lo,z+.609],[hi,z+.609],[hi,z]])))
        if self.axis[0]>0 and self.origin[0]>650:tile=sh.Polygon()
        pad=walk.intersection(tile)
        joint=walk.intersection(seam).difference(pad)
        panels=walk.difference(seam.union(pad))
        area=road.union(walk)
        stepped=[]
        for p,h in self.soil:
            polygon=sh.Polygon(p)
            if polygon.area<1.e-9:continue
            slope=np.linalg.solve(np.column_stack([p,np.ones(3)]),h)
            def level(x,z):
                return slope[0]*x+slope[1]*z+slope[2]
            def grade(x,z):
                result=level(x,z)
                # Meet both asphalt edges at their actual elevations.
                # Blend back to the old sidewalk grade behind the ramp.
                u,v=self.uv(np.column_stack([x,z])).T
                blend=np.clip(1-np.minimum(u,v)/1.56,0.,1.)
                for j in np.flatnonzero(blend):
                    road_y=patch.height(x[j],z[j])
                    result[j]+=blend[j]*(road_y-result[j])
                return result
            retained=polygon.difference(area)
            if retained.area>1.e-8:
                patch.surface(retained,level,'planting bed',0x807156)
            for shape,material,tint,base in (
                (road,'oval_asphalt',0x767674,True),
                (pad,'tactile tile',0xd8b86a,False),
                (panels,'curb ramp',0xc9bca6,False),
                (joint,'paving joint',0x948873,False)):
                piece=shape.intersection(polygon)
                if piece.area<1.e-8:continue
                for va,vb in ((-.42,.74),(.74,1.65),(1.65,3.1),(3.1,4.72)):
                    clip=sh.Polygon(self.local(np.array([[-.4,va],[r,va],[r,vb],[-.4,vb]])))
                    face=piece.intersection(clip)
                    if face.area<1.e-8:continue
                    out=patch.geometry[material,tint]
                    first=len(out)
                    patch.surface(face,grade,material,tint)
                    if base:patch.streets.extend(out[first:])
            stepped.append((polygon,slope))
        if not stepped:return
        self.finish(patch,stepped,entry)

    def finish(self,patch,stepped,entry):
        # The rolled curb tapers to zero at the crossing, then runs
        # back into the strip between palms. Prevent a square step at
        # either end of the ramp.
        a,b=self.landing
        def grade(uv):
            x,z=p=self.local(uv)
            j=min(range(len(stepped)),key=lambda i:stepped[i][0].distance(sh.Point(p)))
            u,v,c=stepped[j][1]
            y=u*x+v*z+c
            blend=np.clip(1-min(uv)/1.56,0.,1.)
            return y+blend*(patch.height(x,z)-y) if blend else y

        rows=[]
        for i,p in enumerate(entry):
            dx,dz=entry[min(i+1,len(entry)-1)]-entry[max(i-1,0)]
            n=np.array([dz,-dx])/np.hypot(dx,dz)
            if i==0:n=np.array([0.,1.])
            h=grade(p)
            ht=.125*np.clip((self.run+.12-p[1])/1.49,0,1)
            if p[1]>self.run+.08:break
            near,far=self.local(np.stack([p,p+n*.173]))
            rows.append(patch.location([near,near,far,far],[h-.072,h+ht,h+ht-.002,h-.071]))
        for q,k in zip(rows,rows[1:]):
            for j in range(3):
                face=[(q[j],k[j],k[j+1]),(q[j],k[j+1],q[j+1])]
                if np.prod(self.axis)<0:
                    face=[t[::-1] for t in face]
                patch.geometry['cast curb',0xbfb4a0 if j==1 else 0xa89a86].extend(face)


def corners():
    return [Corner(526.85,-7.9,1,-1,5.374,(1.48,4.854),1.444),
            Corner(526.61,5.70,1,1,8.687,(1.505,5.108),2.067),
            Corner(646.19,-7.915,-1,-1,7.109,(.24,3.97),1.865),
            Corner(646.21,5.69,-1,1,7.297,(.24,3.93),1.913),
            Corner(653.39,-7.899,1,-1,5.688,(.19,2.49),2.383),
            Corner(653.414,5.707,1,1,5.67,(.19,2.42),2.426)]

def grade_returns(oval,vertices,ix):
    # The parallel path has a uniform lip of about 23 mm where the
    # survey meets the perpendicular roadway, in places even below
    # the asphalt. Share the grade of the actual road faces along
    # that join. Leave the far ends of each slab at surveyed height.
    points=vertices['p']
    code=vertices['c'][:,0]
    xz=oval.local(points)
    for c in oval.corners:
        u,v=c.uv(xz).T
        nearby=(abs(u)<1.6)&(v>4.15)&(v<7.11)
        walk=np.flatnonzero(nearby&(code==193))
        if not len(walk):continue
        m=(code[ix[:,0]]==118)&(u[ix].min(1)<.31)&(u[ix].max(1)>-.81)
        m&=(v[ix].min(1)<7.75)&(v[ix].max(1)>3.96)
        q=ix[m]
        planes=sh.polygons(xz[q])
        keep=sh.area(planes)>1.e-6
        q,planes=q[keep],planes[keep]
        if not len(q):continue
        for j in walk:
            p=sh.Point(xz[j])
            k=sh.distance(planes,p).argmin()
            t=q[k]
            a,b,d=np.linalg.solve(np.column_stack((xz[t],np.ones(3))),points[t,1])
            x,z=xz[j]
            w=np.clip(1.-max(0.,u[j]-.124)/1.436,0.,1.)
            points[j,1]+=w*(a*x+b*z+d-points[j,1])


def openings(oval,part,name,vertices,ix):
    if part==1510 and name=='ground_e112303d':
        grade_returns(oval,vertices,ix)
    bed=part==226 and name=='ground_23cfc1da'
    concrete=((part in (1518,1520) and name=='ground_23cfc1da') or
              (part==3 and name=='ground_a76e1f4d'))
    if not (bed or concrete) or not len(ix):return ix
    level=vertices['c'][ix[:,0],0]
    match=(level==128) if bed else ((level==191)|(level==168))
    loc=vertices['p'][ix].astype(float)
    xz=oval.local(loc)
    x,z=xz.mean(1).T
    near=np.flatnonzero(match & (abs(z+1)<16.) &
                        ((abs(x-530)<22.)|(abs(x-646)<24.)))
    keep=np.ones(len(ix),bool)
    for corner in oval.corners:
        u,v=corner.uv(xz[near]).transpose(2,0,1)
        inside=((u.min(1)<corner.reach)&(u.min(1)>-.41)&
                (v.min(1)>-.38)&(v.max(1)<4.796))
        for j in near[inside]:
            assert keep[j]
            keep[j]=False
            if bed:
                corner.soil.append((xz[j],loc[j,:,1]))
            else:
                tri=loc[j].copy()
                tri[:,[0,2]]=xz[j]
                corner.trim(oval,tri,vertices['c'][ix[j,0],:3])
    return ix[keep]


def surface(oval):
    if not any(c.soil for c in oval.corners):
        return False
    for corner in oval.corners:corner.pave(oval)
    return True
