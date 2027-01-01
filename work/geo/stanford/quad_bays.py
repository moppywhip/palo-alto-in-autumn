"""Round arches, carved capitals and dressed piers of the palm walks."""
from dataclasses import dataclass
from math import pi

import numpy as np
import shapely as sh

from court_carving import moulding
from memorial import anchor, axes
from pieces import Pieces, panels, revolve
from quad_finishes import lining
from quad_openings import lintel, openings, rear
from quad_aisles import aisles
from streetscape import faces


@dataclass(frozen=True)
class Arch:
    x: float
    radius: float
    spring: float
    left: bool=False
    right: bool=False

    def profile(self):
        segments=29 if self.radius>1.6 else 19
        a=np.linspace(pi,0.,segments+1)
        return np.column_stack((self.x+self.radius*np.cos(a),
                                self.spring+self.radius*np.sin(a)))


@dataclass(frozen=True)
class Wall:
    """Coordinates along a wall in the church frame. Side points inward."""
    lo: float
    hi: float
    side: int
    line: object
    thickness: float

    def chart(self,x,y,depth):
        return np.stack(np.broadcast_arrays(x,y,self.line(x)+depth*self.side),axis=-1)

    def surface(self,shape,back):
        t=np.array(list(faces(shape)))
        a,b=t[:,1]-t[:,0],t[:,2]-t[:,0]
        turn=self.side*(-1 if back else 1)
        reverse=(a[:,0]*b[:,1]-a[:,1]*b[:,0])*turn<0
        t[reverse]=t[reverse,::-1]
        u,y=t.reshape(-1,2).T
        p=self.chart(u,y,self.thickness if back else 0.)
        world=np.einsum('ij,jk->ik',p,axes)+anchor
        normal=np.broadcast_to(-turn*axes[2],p.shape)
        st=np.column_stack((u,-y))/3.65
        yield world,normal,np.arange(len(p)).reshape(-1,3),[255]*3,{**moulding('ashlar'),'uv':st}

    def reveal(self,bay):
        path=bay.profile()
        if not bay.left:
            path=np.vstack(([path[0,0],5.94],path))
        if not bay.right:
            path=np.vstack((path,[path[-1,0],5.94]))
        inner=self.chart(*path.T,self.thickness)
        outer=self.chart(*path.T,0.)
        # Left jamb travels upward, so the normal points in positive u.
        quads=np.stack((inner[:-1],outer[:-1],outer[1:],inner[1:]),axis=1)
        t=np.r_[0.,np.cumsum(np.linalg.norm(np.diff(path,axis=0),axis=1))]
        uv=np.stack((quads[:,:,2],-np.array([t[:-1],t[:-1],t[1:],t[1:]]).T),axis=2)/3.66
        yield panels(axes,anchor,quads[:,::-self.side],[245,241,232],lining(),uv[:,::-self.side])

    def stones(self,bay):
        # Short radial joints on the arch face. A shallow bevel catches
        # the sun on the intrados while the voussoirs read from the mall.
        radius=bay.radius
        path=bay.profile()
        count=len(path)-1
        trim=.39 if radius>1.2 else .274
        a=np.linspace(pi,0.,count+1)
        rng=np.random.default_rng(int(99*abs(bay.x)))
        pa,pb=a[:-1]-.003/radius,a[1:]+.003/radius
        reach=radius+trim
        rise=rng.uniform(.018,.03,count)
        def ring(r,theta,depth):
            return self.chart(bay.x+r*np.cos(theta),bay.spring+r*np.sin(theta),-depth)
        # Follow the arch to its face, then roll the outside edge into
        # the ashlar. Vary the depth of adjacent stones by a few mm.
        strips=[(radius+.003,-.003),(radius+.003,rise-.008),
                (radius+.011,rise),(reach-.012,rise),
                (reach,rise-.012),(reach,-.004)]
        sides=[]
        for a,b in zip(strips,strips[1:]):
            sides.append(np.stack((ring(a[0],pa,a[1]),ring(a[0],pb,a[1]),
                                   ring(b[0],pb,b[1]),ring(b[0],pa,b[1])),axis=1))
        q=np.concatenate(sides)[:,::self.side]
        tone=rng.uniform(.934,1.,count)
        tint=np.tile((tone[:,None]*[253,246,229]).astype('u1'),(len(sides),1))
        # Give each wedge an unbroken face from a separate cut in the stone.
        uv=np.tile(np.array([[0.,0.],[.136,0.],[.136,.074],[0.,.074]])[::self.side],
                   (len(q),1,1))
        uv+=np.tile(rng.uniform(.03,.83,(count,1,2)),(len(sides),1,1))
        yield panels(axes,anchor,q,tint,{**lining(),'name':'gallery carving'},uv)

    def build(self,bays):
        openings=[]
        for bay in bays:
            curve=bay.profile()
            openings.append(sh.Polygon(np.vstack([[curve[0,0],5.88],curve,[curve[-1,0],5.88]])))
            if bay.left:
                x=curve[0,0]
                openings.append(sh.box(x-.663,5.88,x+.04,bay.spring))
            if bay.right:
                x=curve[-1,0]
                openings.append(sh.box(x-.04,5.88,x+.663,bay.spring))
        shape=sh.box(self.lo,5.94,self.hi,lintel)-sh.union_all(openings)
        for back in (False,True):
            yield from self.surface(shape,back)
        for bay in bays:
            yield from self.reveal(bay)
            yield from self.stones(bay)


def shaft(x,d,ground,head):
    """Turned base and round shaft, then the flared capital on all four faces."""
    foot=[(.30,-.072),(.30,.11),(.288,.13),(.263,.141),(.251,.16),
          (.272,.167),(.28,.196),(.272,.224),(.238,.231),(.225,.25),(.225,.269)]
    crown=[(.202,-.396),(.219,-.385),(.229,-.37),(.229,-.342),(.219,-.334),
           (.219,-.318),(.239,-.299),(.239,-.272)]
    lathe=[(r,ground+y) for r,y in foot]+[(r,head+y) for r,y in crown]
    centre=anchor+axes[0]*x+axes[2]*d
    v,n,f=revolve(lathe,centre,20)
    tone=(np.array([202.,171.,124.])+np.sin(x*1.3)*5.)
    yield v,n,f,tone,dict(name='turned sandstone')
    # The square abacus supports both arches. Extend it into the soffit.
    cap=Pieces(centre,np.eye(3))
    cap.box([0.,0.],.605,.605,ground-.118,.196,tone-11.,finish='cut sandstone')
    cap.box([0.,0.],.656,.656,head-.106,.057,tone+4.,finish='cut sandstone')
    cap.box([0.,0.],.706,.706,head-.053,.054,tone,finish='cut sandstone')
    cap.maps['foliate']=moulding('capital')
    for i in range(4):
        axis=np.array([[1.,0.],[0.,-1.],[-1.,0.],[0.,1.]])[i]
        def corner(mult,w,y):
            a,b=axis*mult*w+np.array([-axis[1],axis[0]])*w
            return a,head+y,b
        cap.print_face([corner(-1,.207,-.321),corner(1,.207,-.321),
                        corner(1,.32,-.096),corner(-1,.32,-.096)],'foliate')
    yield from cap.finish()


def ranges(lane):
    """Three arches across the central path, three bays to the gate, four out."""
    c=lane.cross
    yield c-1.752,c+1.752,True,True
    for k in (-1,1):
        a,b=sorted((c+k*2.412,c+k*4.13))
        yield a,b,k>0,k<0
        if k<0:
            terminals=np.linspace(lane.start+.79,c-4.96,4)
        else:
            terminals=np.linspace(c+5.35,lane.outer-3.73,4)
        for i,(left,right) in enumerate(zip(terminals,terminals[1:])):
            a,b=i>0,i<2
            yield left+(.33 if a else 0.),right-(.33 if b else 0.),a,b
    yield lane.outer-1.772,lane.outer+1.772,False,False


def gallery(lane,side):
    def face(u):
        return lane.front(lane.sign*u,side)
    end=(140.476 if side>0 else 140.553) if lane.east else (142.336 if side>0 else 142.251)
    lo,hi=sorted((lane.start*lane.sign,end*lane.sign))
    outer=Wall(lo,hi,side,face,.654)
    spans=[]
    for a,b,post_a,post_b in ranges(lane):
        centre=(a+b)*.5
        # Keep the spring common across coupled openings. The falling
        # Lasuen side has a small step down past the transverse passage.
        rise=9.247 if centre<lane.cross+4.9 else 9.095
        if not lane.east:
            rise=9.266
        if post_a:
            x=(a-.33)*lane.sign
            yield from shaft(x,face(x)+side*.327,lane.floor(abs(x),side),rise)
        p,q=(post_a,post_b) if lane.east else (post_b,post_a)
        spans.append(Arch(lane.sign*centre,(b-a)*.5,rise,p,q))
    yield from outer.build(spans)
    if lane.east:
        def inner(u):
            return face(u)+side*rear
        rear_wall=Wall(111.51,116.56,side,inner,.60)
        yield from rear_wall.build([Arch(114.146,1.704,9.206)])


def arcades():
    for lane in aisles.values():
        for side in (-1,1):
            yield from gallery(lane,side)
    for passage in openings:
        end=Wall(passage.u-passage.left,passage.u+passage.right,
                 -passage.outside,passage.line,.512)
        yield from end.build([Arch(passage.u,1.375,passage.grade+2.14)])
