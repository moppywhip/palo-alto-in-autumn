"""Projecting timber eaves and hand-laid mission tiles of the side walks."""
import numpy as np

from memorial import anchor, axes
from pieces import panels, Pieces
from quad_aisles import aisles


# Height where the tiles bear on the stone, ending at the return gable.
# The lower south roofs have a slight fall either side of the crossing.
profiles={
    (999,-1):((95.25,12.155),(108.74,12.128),(111.34,11.944),
              (115.31,11.943),(121.,12.018),(132.89,12.01)),
    (999,1):((95.27,12.976),(111.34,12.94),(120.78,12.79),
             (130.24,12.79),(132.89,12.91)),
    (1007,-1):((98.31,12.09),(113.52,12.015),(121.22,12.06),(135.22,12.156)),
    (1007,1):((98.31,13.416),(113.52,13.359),(121.22,13.326),(135.23,13.32))
}


class Roof:
    def __init__(self,location,profile):
        node,self.side=location
        self.walk=aisles[node]
        self.path,self.rise=np.transpose(profile)
        self.lo,self.hi=self.path[[0,-1]]
        self.rng=np.random.default_rng(node*10+self.side)

    def point(self,s,dy,edge):
        y=np.interp(s,self.path,self.rise)+dy
        d=self.walk.front(s,self.side)+edge*self.side
        return np.stack(np.broadcast_arrays(s*self.walk.sign,y,d),axis=-1)

    def face(self,a,b,c,d,rgb,reverse=False):
        q=np.stack([a,b,c,d],axis=-2).reshape(-1,4,3)
        turn=self.walk.sign*self.side*(-1 if reverse else 1)
        return panels(axes,anchor,q[:,::turn],rgb,{'name':'gallery carving'})

    def wood(self):
        # A dark shadow under the double fascia and a separate tail at
        # every second tile. The backing closes the stepped wall heads.
        x,y=self.path[:-1],self.path[1:]
        q=self.point
        for a,b,c,d,tone in [(-.1,.185,-.39,-.29,[77,46,27]),
                             (-.39,-.29,-.258,-.309,[90,56,33]),
                             (-.258,-.309,-.254,-.39,[65,40,26]),
                             (-.254,-.39,-.146,-.39,[111,68,40]),
                             (-.146,-.39,-.097,.196,[139,82,50])]:
            yield self.face(q(x,a,b),q(y,a,b),q(y,c,d),q(x,c,d),tone)
        for a,b in zip(x,y):
            def frame(u):
                return q(u,11.477-np.interp(u,self.path,self.rise),.039)
            yield self.face(frame(a),frame(b),q(b,-.093,.039),q(a,-.093,.039),[136,97,62])
        p=Pieces(anchor,axes*np.array([[1.],[1.],[-1.]]))
        for s in np.arange(self.lo+.22,self.hi-.103,.492):
            u,h,d=q(s,-.419,-.155)
            p.box([u,-d],.108,.43,h,.248,[90,57,36],finish='gallery carving')
        yield from p.finish()

    def tile(self):
        # Make the rounded cap, its end in section and the curved shade
        # inside it. The tile above overlaps the top of the course below.
        count=round((self.hi-self.lo)/.246)
        pitch=(self.hi-self.lo)/count
        center=self.lo+pitch*(.5+np.arange(count))[:,None]
        a=np.linspace(-np.pi*.5,np.pi*.5,8)[None,:]
        mouth=self.rng.uniform(-.517,-.475,(count,1))
        bright=self.rng.uniform(.825,1.,(count,1))*[211.,123.,83.]
        bright+=self.rng.normal(0.,[1.,5.,5.],(count,3))
        def loop(r,t):
            s=center+np.sin(a)*r
            return self.point(s,.38*t+.023+r*np.cos(a),t)
        def join(q,p,rgb):
            n=q.shape[1]-1
            return self.face(q[:,:-1],q[:,1:],p[:,1:],p[:,:-1],np.repeat(rgb,n,axis=0))
        top=loop(.095,mouth)
        below=loop(.072,mouth)
        yield join(top,loop(.076,.427),bright)
        yield join(below,top,.91*bright)
        yield join(loop(.065,-.305),below,.41*bright)
        # Pan tiles, their visible end grain and the underside of the lip.
        x,y=center-pitch*.5,center+pitch*.5
        def base(t,h):
            return [self.point(s,.38*t+h,t) for s in (x,y)]
        lower=base(mouth+.032,-.043)
        upper=base(mouth+.032,.007)
        for (a,b),(d,c),tint in [(base(-.166,-.043),lower,.43),(lower,upper,.77),
                                 (upper,base(.443,.007),.87)]:
            yield self.face(a,b,c,d,bright*tint)


def complete():
    for location,profile in profiles.items():
        roof=Roof(location,profile)
        yield from roof.wood()
        yield from roof.tile()
