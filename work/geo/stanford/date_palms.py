"""Canary Island dates along Palm Drive. Coordinates are metres, Y up.

Keep the planted locations from the campus survey. Reconstruct the skirt
and rachises from its frond centrelines. The distant meshes share the same
tips, basal rosette and sweep as the close ones, including older leaves.
"""
from math import pi
import numpy as np

from palm_returns import returns

# These coordinates appear between two neighbouring crowns in the
# placement file. Neither the 3DEP apexes nor the 2025 overhead views
# support a separate palm there. See references/stanford.md.
clearings={
    (-140885,45971),(-112811,31991),(-111636,31501),(-110637,31037),
    (-109404,30537),(-108390,30139),(-107145,29592),(-105877,29016),
    (-104646,28402),(-103400,27903),(-102291,27428),(-100909,26851),
    (-91709,22855),(-91600,24792),(-89329,21852),(-88376,21427),
    (-87337,20991),(-86446,22619),(-85574,22238),(-68157,12715),
    (-68084,14664),(-66962,12225),(-65676,11635),(-62938,12464),
    (-60086,11205),(-58561,10457),(-57292,9913),(-56061,9441)
}
# One corner of the crown is hidden by a much taller neighbouring tree.
# Limit its reach to the open planting strip.
understory=(-66325,11803)
base_name='canary_island_date_palm_'
golden=pi*(3-np.sqrt(5))
up=np.array([0.,1.,0.])


def direction(a):
    return np.stack([np.cos(a),np.zeros_like(a),np.sin(a)],axis=-1)


def unit(v):
    return v/np.maximum(.000001,np.linalg.norm(v,axis=-1,keepdims=True))


def strip(n,length,width,wrap=False):
    """Indices on n rectangular grids. Width follows the cross section."""
    a=np.arange(n*length*width).reshape(n,length,width)
    x=a[:,:-1,:]
    y=np.roll(x,-1,axis=2)
    if not wrap:x,y=x[:,:,:-1],y[:,:,:-1]
    return np.stack([x,x+width,y,y,x+width,y+width],axis=-1).reshape(-1,3)


class Mesh:
    def __init__(self,dtype,near):
        self.dtype=dtype
        self.near=near
        self.parts=[]
        self.index=[]
        self.count=0

    def add(self,verts,index):
        self.parts.append(verts.ravel())
        self.index.append(index.astype('i4')+self.count)
        self.count+=verts.size

    def solid(self,pos,normals,index,code,tone,uv=None):
        v=np.zeros(pos.shape[:-1],self.dtype)
        v['p']=pos
        if uv is None:
            v['uv'][...,0]=2.51*pos[...,0]+1.17*pos[...,2]
            v['uv'][...,1]=3.04*pos[...,1]-.54*pos[...,2]
        else:v['uv']=uv
        v['n'][...,:3]=np.rint(126*unit(normals))
        v['n'][...,3]=code
        v['c'][...,:3]=np.rint(np.clip(tone,0,255))[...,None]
        v['c'][...,3]=0 if code==11 else 2
        self.add(v,index)

    def tubes(self,path,radius,level,code,sides):
        n,length=path.shape[:2]
        tangent=unit(np.gradient(path,axis=1))
        # Parallel transport the initial axis along the curving stalk.
        u=np.zeros_like(tangent)
        u[:,0]=unit(np.cross(tangent[:,0],np.array([.791,.311,.527])))
        for j in range(1,length):
            t=tangent[:,j]
            u[:,j]=unit(u[:,j-1]-t*np.sum(t*u[:,j-1],axis=1,keepdims=True))
        v=np.cross(u,tangent)
        a=2*pi*np.arange(sides)/sides
        norm=u[:,:,None]*np.cos(a)[:,None]+v[:,:,None]*np.sin(a)[:,None]
        pos=path[:,:,None]+norm*np.asarray(radius)[...,None,None]
        self.solid(pos,norm,strip(n,length,sides,True),code,np.asarray(level)[...,None])

    def finish(self):
        v=np.concatenate(self.parts)
        ix=np.concatenate(self.index)
        # The following mesh starts on a four-byte boundary.
        assert len(ix)%2==0 and ix.max()<len(v)<65536 and ix.min()>=0
        return v,ix.astype('<u2')


def stem(mesh,base,bud,slim,bud_origin):
    points,tri=base
    trunk=points['n'][:,3]==16
    old_to_new=np.cumsum(trunk)-1
    solid=points[trunk].copy()
    indices=old_to_new[tri[trunk[tri[:,0]]]]
    stem=solid['c'][:,3]==1
    vertices=solid['p']
    scale=.76 if slim else 1.024
    ray=unit((vertices-bud_origin)*np.array([1,0,1]))
    # Maintain a stout shaft, tapering toward the oldest retained bases.
    t=vertices[stem,1].clip(0)/vertices[stem,1].max()
    vertices[stem,1]=np.minimum(vertices[stem,1],0)+(bud-.22)*t
    vertices[stem,0]*=scale
    vertices[stem,2]*=scale
    top=bud_origin*scale
    solid['uv'][stem,1]*=bud/points['p'][~trunk][1,1]
    t=vertices[~stem,1]
    t=(t-t.min())/np.ptp(t)
    height=1.04 if slim else 1.397
    size=.74 if slim else 1.
    collar=ray[~stem]*(size*(.373+.206*np.sin(t*pi)))[:,None]
    vertices[~stem]=top+collar+(bud+.043-height*(1-t))[:,None]*up
    solid['n'][~stem,:3]=unit(ray[~stem]+up*.41*(t-.5)[:,None])*126
    mesh.add(solid,indices)
    if not mesh.near:return

    # The pineapple below the crown follows the 8/13 spirals of the
    # leaf scars. Each cut surface projects a little past the previous one.
    n=118
    i=np.arange(n)
    t=i/(n-1)
    vec=direction(i*golden)
    side=np.cross(up,vec)
    rad=size*(.379+.202*np.sin(pi*t))
    length=size*(.064+.117*np.sin(pi*t)+.028*np.sin(i*19.3))
    origin=top+vec*rad[:,None]+(bud-height+t*height)[:,None]*up
    shovel=unit(vec+up*(.162+.579*t+.137*np.sin(i*3.1))[:,None])
    vertical=unit(np.cross(shovel,side))
    corners=np.array([[0,-.132],[.149,-.036],[.135,.051],[0,.108],[-.135,.051],[-.149,-.036]])
    edge=(side[:,None]*corners[:,0,None]+vertical[:,None]*corners[:,1,None])*size
    root=origin-.08*shovel
    end=origin+length[:,None]*shovel
    foot=root[:,None]+edge*.78
    cap=end[:,None]+edge
    wall=np.stack([foot,cap],axis=1)
    tone=197+37*np.sin(i*7.23)+16*np.cos(i*1.76)
    mesh.solid(wall,unit(edge)[:,None],strip(n,2,6,True)[:,::-1],80,tone[:,None,None]*np.array([[.36],[.71]]))
    fan=np.arange(n)[:,None,None]*6+np.array([[0,1,2],[0,2,3],[0,3,4],[0,4,5]])
    mesh.solid(cap,shovel[:,None],fan.reshape(-1,3),80,tone[:,None])


def fan(near,bud,slim,origin):
    v=near[0]
    leaves=v[v['n'][:,3]==11].reshape(120,10,3)
    # Follow the original angles in the survey. Retain a lower whorl of
    # older fronds curling inward at the ends. They begin at the same bud.
    choose=np.rint(np.linspace(0,119,77)).astype(int) if slim else np.arange(120)
    skirt=12 if slim else 28
    fronds=np.concatenate([leaves[choose],leaves[-skirt:]])
    p=fronds['p'].astype(float)
    p-=p[0,0,1].copy()
    center=p[:,:,1]
    breadth=p-center[:,:,None]
    center*=np.array([.729,.754,.729])
    center[...,1]+=bud
    t=np.linspace(0,1,10)[None,:,None]
    phi=np.arange(skirt)[:,None]*.071+1.239
    older=center[-skirt:]
    older[...,1]=bud+(older[...,1]-bud)*.44-2.21*t[...,0]**1.84-.26*np.sin(phi*5.1)*t[...,0]
    older[...,[0,2]]*=.894-.197*t**4
    # Prevent repeated rows of identical arches. Each tier has a
    # different sweep but both levels sample the same control points.
    rng=np.random.default_rng(round(1000*bud))
    vary=rng.uniform(.925,1.058,(len(center),1,1))
    center[...,[0,2]]*=vary
    center[...,1]+=rng.uniform(-.488,.32,(len(center),1))*t[...,0]**2
    if slim:center[...,1]-=.438*t[...,0]**2
    if bud<6:
        # Low, younger palms along the cycle track have the drooping
        # bottom leaves pruned. Keep the feathered tips above riders.
        center[...,1]+=np.maximum(0,bud-center[...,1])*.465
    breadth*=np.array([.891,.772,.891])*(.924 if slim else 1.)
    u=np.concatenate([np.zeros(len(choose)),phi.ravel()])
    u+=rng.uniform(-.102,.102,len(fronds))
    rot=np.zeros((len(fronds),3,3))
    rot[:,0,0]=rot[:,2,2]=np.cos(u)
    rot[:,0,2]=-np.sin(u)
    rot[:,2,0]=np.sin(u)
    rot[:,1,1]=1
    pts=np.einsum('n...j,nkj->n...k',center[:,:,None]+breadth,rot)
    fronds['p']=pts+origin*(.76 if slim else 1.024)
    normals=unit(np.cross(np.gradient(pts,axis=1),np.gradient(pts,axis=2)))
    fronds['n'][...,:3]=np.rint(normals*126)
    # Keep the existing cutout but allow sun through the tips and
    # progressively more yellow on the drooping leaves.
    c=fronds['c'][...,:3].astype(float)
    c*=1.04+.172*t[...,None]+.068*np.sin(np.arange(len(fronds))*golden)[:,None,None,None]
    c[-skirt:]*=np.array([1.247,1.027,.697])
    fronds['c'][...,:3]=np.rint(c.clip(0,255))
    return fronds


def rachises(mesh,fronds):
    # Longitudinal ribs catch low sun, with darker ochre at the base.
    p=fronds['p'].astype('d')
    axis=p[:,:,1]
    n,length=axis.shape[:2]
    mesh.add(fronds,strip(n,length,3))
    if not mesh.near:return
    t=np.linspace(0,1,length)
    mesh.tubes(axis,.006+.048*(1-t)**1.56,141+83*t,96,3)

    # Fold extra pinnate leaflets into two ranks. The broad ribbons in
    # both levels already show the full feather texture. These narrower
    # blades create depth from below, particularly against the sky.
    select=np.arange(22,n,2)
    pairs=23
    u=np.linspace(.117,.964,pairs)
    rng=np.random.default_rng(328)
    u=u[None,None,:]+rng.uniform(-.014,.014,(len(select),2,pairs))
    f=select[:,None,None]
    j=np.floor(u*(length-1)).astype('i4')
    v=(u*(length-1)-j)[...,None]
    def at(k):
        return (1-v)*p[f,j,k]+v*p[f,j+1,k]
    root=at(1)
    along=unit(axis[f,j+1]-axis[f,j])
    edge=(at(2)-at(0))*.5
    side=np.array([1,-1])[None,:,None,None]
    norm=unit(np.cross(along,edge))
    # At the lower leaves the two ranks splay, then bend below the midrib.
    turn=(.37*np.sin(8*u)+rng.uniform(-.29,.42,u.shape))[...,None]
    halfway=.63*edge*side+np.linalg.norm(edge,axis=-1,keepdims=True)*turn*norm
    reach=rng.uniform(.864,1.359,u.shape)[...,None]
    tip=side*edge*reach+along*(.109+.142*u)[...,None]-.093*up
    w=.016*along
    blade=np.stack([root-w,root+w,root+halfway-w*.86,root+halfway+w*.86,root+tip],axis=-2)
    normal=unit(np.cross(along,tip))
    index=np.arange(u.size)[:,None,None]*5+np.array([[0,1,2],[2,1,3],[2,3,4]])
    uv=np.zeros(blade.shape[:-1]+(2,))
    uv[...,0]=np.array([.475,.525,.451,.551,.499])
    uv[...,1]=1-u[...,None]
    mesh.solid(blade,normal[...,None,:],index.reshape(-1,3),11,
               rng.uniform(142,239,u.shape)[...,None],uv)


def drupes(mesh,bud,slim,origin):
    # Drooping fruiting stems, with dates in small hanging sprays.
    n=5 if slim else 4
    a=np.arange(n)*golden*1.06
    arm=direction(a)
    length=1.923 if slim else 1.294
    t=np.linspace(0,1,7)
    x=(.157+length*(1-(1-t)**2.2))[None,:,None]
    fall=length*(.82+.19*np.cos(a[:,None]*5.19))-.127
    y=bud+.04+.41*np.sin(pi*t)-fall*t**1.91
    stem=origin*(.76 if slim else 1.024)+arm[:,None]*x+up*y[...,None]
    mesh.tubes(stem,.042-.018*t,171+67*t,112,4)
    rng=np.random.default_rng(1856)
    sprays=13 if mesh.near else 6
    scale=.042 if mesh.near else .083
    k=np.arange(sprays)[None,:]+a[:,None]
    offset=direction(k*golden)
    start=stem[:,None,-1]
    tip=start+offset*rng.uniform(.123,.33,k.shape)[...,None]-up*rng.uniform(.133,.546,k.shape)[...,None]
    pivot=start+.58*(tip-start)+offset*.085
    path=np.stack([start+np.zeros_like(offset),pivot,tip],axis=2)
    mesh.tubes(path.reshape(-1,3,3),[.021,scale,.013],rng.uniform(122,219,(n*sprays,1)),112,4)
    if not mesh.near:return
    # Group together dates too small to resolve individually at street
    # level. Use the same extent in the shadow and reflection meshes.
    u=rng.uniform(.186,.897,(n,sprays,6,1))
    center=start[:,:,None]+(tip-start)[:,:,None]*u
    center+=offset[:,:,None]*.06+rng.uniform(-.067,.067,center.shape)
    shape=np.concatenate([np.eye(3),-np.eye(3)])
    fruit=center[...,None,:]+shape*np.array([.034,.052,.034])
    ix=np.array([[1,0,2],[1,2,3],[1,3,5],[1,5,0],[4,2,0],[4,3,2],[4,5,3],[4,0,5]])
    index=6*np.arange(u.size)[:,None,None]+ix
    mesh.solid(fruit,shape,index.reshape(-1,3)[:,::-1],112,rng.uniform(146,255,u.shape))


def palms(models):
    source={name:levels for name,h,r,levels in models}
    for size,bud in [('low',5.751),('middle',8.793),('high',11.47),('slender',9.282)]:
        slim=size=='slender'
        for fruit in ([True] if slim else [False,True]):
            base=source[base_name+str(int(size=='high' or fruit))]
            v=base[0][0]
            # Fronds originate at the head of the leaning stem.
            origin=v['p'][v['n'][:,3]==11][1]*np.array([1.,0.,1.])
            fronds=fan(base[0],bud,slim,origin)
            if fruit:fronds['c'][...,:3]=np.minimum(255,fronds['c'][...,:3]*1.051)
            levels=[]
            for i in range(2):
                mesh=Mesh(fronds.dtype,i==0)
                stem(mesh,base[i],bud,slim,origin)
                rachises(mesh,fronds if mesh.near else fronds[:,[0,2,4,6,8,9]])
                if fruit:drupes(mesh,bud,slim,origin)
                levels.append(mesh.finish())
            p=np.concatenate([v['p'] for v,_ in levels])
            key='drive_'+size+('_fruit' if fruit else '')
            yield key,float(p[:,1].max()),float(np.linalg.norm(p[:,[0,2]],axis=1).max()),levels


def plant(keys,models,x,z,tags,keep,width,height):
    # Hold trunk, fronds, collision, reflected rays and cast shadows to
    # the same transform. Keep both approaches to the boulevard clear.
    candidates=np.isin(tags,[k for name,k in keys.items() if name.startswith(base_name)])
    for i in np.flatnonzero(keep&candidates):
        key=round(x[i]*100),round(z[i]*100)
        if key not in returns:continue
        if key in clearings:
            keep[i]=False
            continue
        top,radius,inner=returns[key]
        if key==understory:top,radius,inner=799,311,282
        assert top>0 and inner>0,key
        # Add the outer tips beyond the dense returns. Bound the reach
        # where adjacent broadleaf trees overlap the blade ends.
        slim=radius<290
        span=np.clip(.0073*radius+.0052*inner+.761,3.633,5.687)
        # 2020 to the 2025 reference aerial. New leaves and intervening
        # growth are estimated, with more extension on smaller specimens.
        h=top*.01+np.clip(2.46-top*.001,.807,1.563)
        size='slender' if slim else 'low' if h<11.65 else 'middle' if h<14.85 else 'high'
        fruit=slim or (key[0]*13+key[1]*19)%10<3
        variant='drive_'+size+('_fruit' if fruit else '')
        tags[i]=keys[variant]
        _,high,reach,_=models[tags[i]]
        height[i]=h/high
        width[i]=span/reach
