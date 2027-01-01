"""Exterior refinements for Stanford Memorial Church and the Inner Quad.

The local basis follows the building's surveyed face, rather than the axis of
Palm Drive. Positive u is toward the viewer's left, d toward the Oval.
"""
from collections import defaultdict
import math
import numpy as np

hall = 'buildings/w836474103-memorial-church.glb'
anchor = np.array([-1968.68675108, 0., 693.44999573])
axes = np.array([[.39723853,0.,.91771511], [0.,1.,0.], [.91771511,0.,-.39723853]])


def entrance(name,points,ix):
    """Unseal just the painted leaves inside the middle bronze frame."""
    if name != 'sol_church_art':
        return ix
    local = np.einsum('ij,kj->ki',axes,points-anchor)
    u,y,d = local[ix].transpose(2,0,1)
    closed = ((abs(u-.461)<.78) & (abs(y-8.726)<1.1) & (abs(d-28.498)<.003)).all(1)
    if closed.sum()!=2:
        raise ValueError('Changed centre door at Memorial Church')
    return ix[~closed]


def undercourt(points):
    """Keep large bare-earth triangles below the surveyed exterior finishes."""
    u,_,d = np.einsum('ij,kj->ki',axes,points-anchor).T
    # The two triangulations cross one another at the foot of the steps,
    # within the tiled cloister and across the brickwork in Memorial Court.
    # Taper to zero under the neighbouring buildings, well before the
    # junction between the Oval and the Memorial Court terrain surveys.
    edge = np.minimum(np.minimum(d-6.,211.-d),85.-abs(u))
    gallery = np.minimum(np.minimum(d+1.,122.-d),116.-abs(u))
    # Two back rows beside the church abut the steepest soil triangles.
    nave = np.minimum(np.minimum(d-2.,42.-d),43.-abs(u))
    points[:,1] -= np.maximum(np.clip(np.maximum(edge,gallery)*.006,0.,.106),
                              np.clip(nave*.011,0.,.155))
    # Several old retaining walls contributed high points to the bare
    # earth model. The replacement beds are on a new, common datum.
    under=(np.abs(u)<89.1)&(d>30.1)&(d<103.6)
    points[under,1]=np.minimum(points[under,1],6.763)


class Portico:
    def __init__(self):
        self.batches = defaultdict(list)
        self.hinge = None

    def face(self, finish, *corners):
        self.batches[finish,self.hinge].append(corners)

    def panel(self,u,y,d,w,h,finish):
        self.face(finish,(u+w/2,y,d),(u-w/2,y,d),(u-w/2,y+h,d),(u+w/2,y+h,d))

    def box(self,u,y,d,w,h,t,finish):
        a,b=u-w/2,u+w/2
        e=y+h
        self.panel(u,y,d,w,h,finish)
        self.face(finish,(b,y,d-t),(b,y,d),(b,e,d),(b,e,d-t))
        self.face(finish,(a,y,d),(a,y,d-t),(a,e,d-t),(a,e,d))
        self.face(finish,(b,e,d),(a,e,d),(a,e,d-t),(b,e,d-t))
        self.face(finish,(b,y,d-t),(a,y,d-t),(a,y,d),(b,y,d))

    def ribbon(self,path,d,width,finish):
        pts=np.asarray(path)
        pairs=[]
        for i,p in enumerate(pts):
            x,y=pts[min(i+1,len(pts)-1)]-pts[max(i-1,0)]
            side=np.array([-y,x])*(width*.5/math.hypot(x,y))
            pairs.append(((*p-side,d),(*p+side,d)))
        for (a,b),(c,e) in zip(pairs,pairs[1:]):
            self.face(finish,b,e,c,a)

    def oval(self,u,y,d,w,h,finish,count=12):
        for k in range(0,count,2):
            angles=np.arange(k,k+3)*2*np.pi/count
            self.face(finish,(u,y,d),*((u+.5*w*math.cos(a),y+.5*h*math.sin(a),d) for a in angles[::-1]))

    def trim(self,u,y,d,w,h,t,finish):
        for side in [-1,1]:
            self.box(u+side*(w-t)*.5,y+t,d,t,h-2*t,.012,finish)
        for offset in [0.,h-t]:
            self.box(u,y+offset,d,w,t,.012,finish)

    def entrance(self,u,sill,width,height,opening=False):
        bronze='blackened bronze'
        edge='cast bronze'
        light='polished brass'
        d=28.631
        if opening:
            for s in (-1,1):
                self.box(u+s*width*.5,sill,d,.057,height,.157,bronze)
        else:
            self.box(u,sill,d,width+.054,height+.022,.15,bronze)
        self.trim(u,sill,d+.021,width+.051,height+.018,.045,edge)
        # A leaded fanlight fits the semicircular recess over the lintel.
        for j in range(18):
            a,b=math.pi*j/18,math.pi*(j+1)/18
            def radial(k,scale=1.):
                return u+math.cos(k)*.45*width*scale,sill+height+.055+math.sin(k)*.33*width*scale
            self.face('transom glass',(*radial(a,0),d),(*radial(b),d),(*radial(a),d),(*radial(a,.58),d))
            if j%3==0:self.ribbon([radial(a,0.),radial(a,1.)],d+.005,.018,edge)
        for r in (1.,.78,.42):
            self.ribbon([radial(t,r) for t in np.linspace(0,math.pi,21)],d+.012,.025,bronze)
        self.box(u,sill+height,d+.023,width+.086,.057,.09,edge)
        for sign in (-1,1):
            U=u+width*.232*sign
            W=width*.447
            D=d+.019
            if opening:
                # Both doors swing inward. The player and the trailing lens
                # share the hinge and the sweep of the applied metalwork.
                half=width*.5-.018
                U=u+sign*(half+.006)*.5
                self.hinge=(u+sign*half,d-.031,sign)
                self.box(U,sill+.013,d+.005,half-.006,height-.018,.079,bronze)
                for dz in (.075,.099):
                    self.face(edge,(U-.44*W,sill+.07,d-dz),(U+.44*W,sill+.07,d-dz),
                              (U+.44*W,sill+height-.07,d-dz),(U-.44*W,sill+height-.07,d-dz))
                for dy in (.2,.845,1.836):
                    self.box(U,sill+dy,d-.093,.61,.063,.027,bronze)
                self.box(U,sill+.943,d-.123,.62,.038,.058,light)
            self.panel(U,sill+.018,D,W,height-.045,edge)
            self.trim(U,sill+.06,D+.012,W*.92,height-.128,.022,bronze)
            self.trim(U,sill+.192*height,D+.022,W*.63,.561*height,.026,bronze)
            self.trim(U,sill+.8*height,D+.021,W*.63,.135*height,.019,bronze)
            self.trim(U,sill+.054*height,D+.019,W*.63,.096*height,.017,bronze)
            self.panel(U,sill+.218*height,D+.003,W*.54,.514*height,'inset glass')
            self.panel(U,sill+.814*height,D+.002,W*.55,.112*height,bronze)
            # Paired scrolls and a winged medallion on each leaf. The rails
            # and handles are solid. Only the fine tracery uses ribbons.
            mid=sill+height*.474
            for x in (-1,1):
                for y in (-1,1):
                    for i in range(2):
                        path=[]
                        for t in np.linspace(0.,1.,12):
                            a=math.pi*(t*1.8+.36)
                            du=.129+.125*(1.-.84*t)*math.cos(a)
                            dy=.064+.132*i+.073*(1.-.81*t)*math.sin(a)
                            path.append((U+x*du*W,mid+y*dy*height))
                        self.ribbon(path,D+.034,.012,edge)
                    self.ribbon([(U+x*W*t,mid+y*height*(.08+.15*t)) for t in (0.,.11,.24)],D+.038,.012,bronze)
                self.face(edge,(U,mid,D+.045),(U+x*W*.255,mid+.105,D+.045),
                          (U+x*W*.19,mid-.028,D+.045),(U,mid-.079,D+.045))
            self.oval(U,mid,D+.05,W*.31,W*.33,bronze)
            self.oval(U,mid+.011,D+.056,W*.158,W*.206,edge)
            self.oval(U,mid+.042,D+.057,W*.166,.035,light)
            H=U-sign*W*.357
            self.box(H-.007,sill+.42*height,D+.03,.031,.115,.016,bronze)
            self.oval(H,sill+.456*height,D+.066,.067,.074,light)
            self.oval(H+.009,sill+.457*height,D+.069,.041,.048,edge)
            self.oval(H-.01,sill+.466*height,D+.07,.018,.016,light,8)

            self.hinge=None

    def complete(self):
        self.entrance(5.692,7.669,1.462,2.096)
        self.entrance(.461,7.636,1.514,2.172,True)
        self.entrance(-4.969,7.574,1.302,2.201)
        for (name,hinge),faces in self.batches.items():
            raw=np.array(faces).reshape(-1,4,3)
            pos=np.einsum('ijk,kl->ijl',raw,axes)+anchor
            n=np.cross(pos[:,1]-pos[:,0],pos[:,2]-pos[:,0])
            n/=np.maximum(1.e-10,np.linalg.norm(n,axis=1)[:,None])
            ix=(np.arange(len(raw))[:,None]*4+np.array([0,1,2,0,2,3])).reshape(-1,3)
            # Triangular ends are intentionally represented by one half quad.
            p=pos.reshape(-1,3)[ix]
            good=np.linalg.norm(np.cross(p[:,2]-p[:,0],p[:,1]-p[:,0]),axis=1)>1.e-9
            rgb,rough=finishes[name]
            mat={'name':name,'pbrMetallicRoughness':{'roughnessFactor':rough}}
            if hinge:
                u,d,direction=hinge
                pivot=anchor+np.array([u,0.,d])@axes
                uv=[direction*(4096.+pivot[0]),4096.+pivot[2]]
                mat['uv']=np.broadcast_to(uv,(len(raw)*4,2))
            yield pos.reshape(-1,3),np.repeat(n,4,axis=0),ix[good],np.array(rgb),mat


finishes={
    'blackened bronze':((44,40,32),.60),
    'cast bronze':((84,79,64),.48),
    'polished brass':((196,152,87),.26),
    'inset glass':((55,68,78),.25),
    'transom glass':((50,58,68),.43),
}
