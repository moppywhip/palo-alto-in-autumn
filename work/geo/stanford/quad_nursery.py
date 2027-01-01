"""Specimen shapes for the Inner Quad gardens.

Use the campus nursery's branch, leaf-cluster and bark swatches. Build
trunks, crown profiles, branching habit and flowers independently. Both
levels of detail are pruned from the same branching structure.
"""
from dataclasses import dataclass
from math import pi

import numpy as np

import quad_rosettes
import quad_palms

from date_palms import Mesh, direction, golden, strip, unit, up


class NurseryMesh(Mesh):
    def wood(self,line,radius,bark,sides=8):
        # Carry the first cross-section up the limb to avoid twisting
        # the grain at a bend in the stem.
        length=line.shape[1]
        tangent=unit(np.gradient(line,axis=1))
        u=np.zeros_like(tangent)
        u[:,0]=unit(np.cross(tangent[:,0],[.17,.02,1.]))
        for j in range(1,length):
            n=tangent[:,j]
            u[:,j]=unit(u[:,j-1]-n*np.sum(n*u[:,j-1],axis=1,keepdims=True))
        v=np.cross(u,tangent)
        phi=np.linspace(0.,2.*pi,sides+1)
        radial=u[:,:,None]*np.cos(phi)[:,None]+v[:,:,None]*np.sin(phi)[:,None]
        p=line[:,:,None]+radius[...,None,None]*radial
        a=np.zeros(p.shape[:-1],self.dtype)
        a['p']=p
        a['n'][...,:3]=np.rint(126*unit(np.cross(np.gradient(p,axis=1),
                    v[:,:,None]*np.cos(phi)[:,None]-u[:,:,None]*np.sin(phi)[:,None])))
        a['uv'][...,0]=phi/(2.*pi)
        h=np.cumsum(np.linalg.norm(np.diff(line,axis=1),axis=2),axis=1)
        a['uv'][:,1:,:,1]=-h[:,:,None]/np.maximum(.56,np.mean(radius,axis=1)[:,None,None]*6.)
        a['c'][...,3]=bark
        a['c'][...,:3]=np.clip(220.+np.minimum(21.,46.*p[...,1:2])+
                                       10.*np.sin(phi[:,None]*3.),155,255)
        self.add(a,strip(len(line),length,sides+1))

    def sprigs(self,rng,locations,span,palette,shade,tilt,autumn=0):
        """One of the four shoots of a 1024px leaf chart per tip."""
        size=len(locations)
        theta=rng.random(size)*(2*pi)
        side=direction(theta)
        pitch=rng.normal(tilt,.41,size)
        blade=direction(theta+pi/2)*np.cos(pitch)[:,None]+up*np.sin(pitch)[:,None]
        normal=np.cross(blade,side)
        reach=np.broadcast_to(np.asarray(span).reshape(-1,1),(size,1))
        spread=side*reach*.5
        half=blade*reach*rng.uniform(.407,.608,(size,1))
        pos=locations[:,None]+np.stack([-spread-half,spread-half,spread+half,-spread+half],1)
        corner=rng.integers(0,2,(size,1,2))
        chart=corner*.5+np.array([[0.,.5],[.5,.5],[.5,0.],[0.,0.]])
        a=np.zeros((size,4),self.dtype)
        a['p']=pos
        a['uv']=chart
        a['n'][...,:3]=np.rint(126*unit(normal[:,None]+.46*(pos-locations[:,None])/reach[:,None]))
        a['n'][...,3]=10+16*autumn
        a['c'][...,3]=rng.choice(palette,(size,1))
        shade=np.broadcast_to(shade,(size,3))
        a['c'][...,:3]=np.clip(shade[:,None]*np.array([.77,.81,1.05,1.])[:,None],0,255)
        f=np.arange(size)[:,None,None]*4+np.array([[0,1,2],[0,2,3]])
        self.add(a,f.reshape(-1,3)[:,::-1])


@dataclass(frozen=True)
class Habit:
    chart: tuple
    bark: int
    hue: tuple
    # Branching height, fraction of the trunk carrying foliage, crown
    # spread at its widest point, stem radius and swelling above the base.
    fork: float
    depth: float
    width: float
    trunk: float
    belly: float=0.
    limbs: int=14
    density: int=18
    autumn: int=0


habits={
    'bottle': Habit((37,38),8,(207,225,189),.398,.626,.42,.040,.79,12),
    'flame': Habit((2,3,44),38,(209,233,182),.235,.843,.55,.024,.23),
    'pink flame': Habit((3,38),26,(218,226,199),.173,.762,.42,.021,.18,10,10),
    'kurrajong': Habit((37,38,38),8,(212,226,185),.216,.721,.381,.026,.26),
    'floss silk': Habit((5,45),6,(207,228,174),.277,.719,.65,.038,.29,13,7),
    'empress': Habit((2,3,2),0,(232,220,169),.267,.77,.44,.027,limbs=15,density=12),
    'jacaranda': Habit((38,45,45),3,(219,229,167),.213,.796,.602,.024,limbs=18,density=22),
    'bay': Habit((37,12),13,(197,218,183),.08,.93,.55,.025,limbs=16,density=23),
    'sweet viburnum': Habit((37,12,12),13,(201,216,185),.168,.905,.57,.029),
    'camellia': Habit((37,37,12),47,(185,202,172),.107,.961,.463,.033,limbs=18,density=22),
    'mulberry': Habit((3,2,38),3,(230,224,204),.156,.842,.52,.039,.1,17,19,2),
    'buckthorn': Habit((38,5,38),7,(228,229,209),.138,.87,.45,.022,limbs=12),
    'kermadec': Habit((37,46,46),14,(202,215,190),.13,.924,.592,.028,limbs=15),
    'japanese cedar': Habit((48,7,40),48,(177,211,164),.043,.964,.461,.041,limbs=13,density=27),
    'pomegranate': Habit((5,38),26,(248,210,149),.092,.91,.607,.021,limbs=11,density=10,autumn=5)
}


def broadleaf(mesh,h,seed):
    """Build a buttressed trunk, rising scaffolds and secondary shoots."""
    rng=np.random.default_rng(seed)
    t=np.array([-.013,.009,.069,.175,.302,.432,.566,.724,.847])
    r=h.trunk*np.array([1.64,1.49,1.11,1.01,.92,.765,.59,.416,.151])
    r+=h.trunk*h.belly*np.exp(-((t-.187)/.136)**2)
    lean=direction(rng.random()*2*pi)
    wobble=rng.normal(0.,.021,(len(t),3))*[1.,0.,1.]
    trunk=t[:,None]*(up+lean*.097)+np.clip(t[:,None]*4.,0.,1.)*wobble
    mesh.wood(trunk[None],r[None],h.bark,12 if mesh.near else 7)
    fan=h.limbs
    phi=np.arange(fan)*golden+rng.normal(0.,.18,fan)
    stage=(np.arange(fan)+rng.random(fan))/fan
    u=h.fork+stage*(.81-h.fork)
    start=np.stack([np.interp(u,t,k) for k in trunk.T],axis=-1)
    shoulder=np.sin(.65+stage*2.47)**.47
    reach=h.width*rng.uniform(.59,.89,fan)*shoulder
    height=1.-h.depth*(.83-stage*.65)
    height=np.maximum(height,u+.11)
    tip=reach[:,None]*direction(phi)+height[:,None]*up+lean*.074
    elbow=start*.39+tip*.61+direction(phi+pi/2)*rng.normal(0.,.044,(fan,1))
    elbow[:,1]-=.053
    scaffold=np.stack([start,.56*start+.44*elbow+.026*up,elbow,tip],axis=1)
    radii=h.trunk*(1.-.6*stage[:,None])*np.array([.711,.487,.296,.085])
    mesh.wood(scaffold,radii,h.bark,7 if mesh.near else 4)
    # Fork a little above each elbow. Drooping low shoots fill in the
    # skirts of camellias and laurels. A few tips break through the top.
    m=5
    drift=np.repeat(direction(phi),m,axis=0)
    base=np.repeat(elbow,m,axis=0)
    origin=np.repeat(tip,m,axis=0)
    ends=origin+direction(rng.random(m*fan)*pi*2)*rng.uniform(.063,.211,(m*fan,1))*(h.width/.46)
    ends+=rng.uniform(-.110,.151,(m*fan,1))*up
    arms=np.stack([base,.48*base+.52*ends+drift*.032,ends],axis=1)
    if mesh.near:
        small=h.trunk*np.broadcast_to([.283,.16,.042],(len(ends),3))
        mesh.wood(arms,small,h.bark,4)
    # The end of every twig meets the centre of its leafy shoot. A
    # bounded displacement keeps the silhouette irregular without
    # isolated sprays floating well beyond the reach of the branch.
    root=np.repeat(ends,h.density,axis=0)
    delta=rng.normal(0.,1.,root.shape)*[.17*h.width,.078,.17*h.width]
    length=np.linalg.norm(delta,axis=1,keepdims=True)
    loc=root+delta*(.179/np.sqrt(length**2+.145**2))
    loc[:,1]=np.maximum(loc[:,1],.082)
    if mesh.near:
        extended=np.linalg.norm(loc-root,axis=1)>.042
        shoots=np.stack([root[extended],loc[extended]],axis=1)
        radius=np.broadcast_to([.00186,.00057],shoots.shape[:2])
        mesh.wood(shoots,radius,h.bark,3)
    size=rng.uniform(.107,.203,len(loc))*(h.width/.465)**.37
    color=h.hue*rng.uniform(.737,1.124,(len(loc),1))*np.clip(.86+loc[:,1:2]*.201,.78,1.04)
    if not mesh.near:
        cut=np.arange(0,len(loc),4)
        loc,color,size=loc[cut],color[cut],size[cut]*1.641
    mesh.sprigs(rng,loc,size,h.chart,color,.77,h.autumn)


def undergrowth(mesh,key,seed):
    """Small mixed shoots, with scattered flowers above the leaf canopy."""
    ground=key in ('ivy','carpet','jasmine')
    n=94 if ground else 208
    density={
        'ivy': ((20,20,56),(162,205,167)),
        'carpet': ((18,18,20),(194,211,166)),
        'jasmine': ((18,12),(191,215,172)),
        'lantana': ((38,18,20),(216,211,152)),
        'escallonia': ((18,37),(204,220,177)),
        'bougainvillea': ((37,18,35),(199,211,173)),
        'fuchsia': ((12,38),(185,226,166)),
    }
    chart,hue=density[key]
    rng=np.random.default_rng(seed)
    phi=np.arange(n)*golden
    root=rng.uniform(.02,1.,n)**.47
    spire=.56 if ground else .97
    height=(1.-root**2.63)**.52*spire
    height=height*rng.uniform(.55,1.04,n)
    p=direction(phi)*root[:,None]+height[:,None]*up
    p[:,1]*=.43 if ground else 1.
    scale=rng.uniform(.461,.807,n) if ground else rng.uniform(.32,.624,n)
    strength=np.clip(.72+.4*height,.72,1.)[:,None]*rng.uniform(.81,1.06,(n,1))
    leaves=strength*hue
    if mesh.near:
        mesh.sprigs(rng,p,scale,chart,leaves,.52 if ground else .884)
    else:
        mesh.sprigs(rng,p[::4],scale[::4]*1.518,chart,leaves[::4],.61)
    if key in ('lantana','bougainvillea','fuchsia'):
        # A small number of spent clusters remain in late autumn.
        red=key=='bougainvillea'
        count=112 if red else 21 if key=='lantana' else 15
        choice=rng.choice(np.flatnonzero(height>.31),count)
        flowers=p[choice]*1.09+up*.06
        ink=np.array([185.,111.,116.] if red else [186.,137.,87.])
        family=(25,25,16) if red else (25,) if key=='fuchsia' else (23,26)
        span=.443 if red else .247
        if not mesh.near:
            flowers=flowers[::3]
            span*=1.48
        mesh.sprigs(rng,flowers,span,family,ink,.693)


def catalogue(models):
    dtype=models[0][3][0][0].dtype
    names=[*habits,*quad_rosettes.plants,'ivy','carpet','jasmine','lantana','escallonia','bougainvillea','fuchsia']
    for i,key in enumerate(names):
        meshes=[]
        for near in (True,False):
            mesh=NurseryMesh(dtype,near)
            seed=1891+19*i
            if key in quad_rosettes.plants:
                quad_rosettes.build(mesh,key,seed)
            elif key in habits:
                broadleaf(mesh,habits[key],seed)
            else:
                undergrowth(mesh,key,seed)
            meshes.append(mesh.finish())
        yield key,meshes
    for_ivy=[]
    for near in (True,False):
        mesh=NurseryMesh(dtype,near)
        quad_palms.climber(mesh)
        for_ivy.append(mesh.finish())
    yield 'archivolt ivy',for_ivy
    original={name:levels for name,h,r,levels in models}
    for key,source in [('blue fan','california_fan_palm_0'),('cabbage palm','california_fan_palm_1'),
                       ('pindo','date_palm_0'),('windmill','mexican_fan_palm_2')]:
        yield key,list(palm(original[source],key))


def variants(models):
    for key,meshes in catalogue(models):
        p=np.concatenate([v['p'] for v,_ in meshes])
        yield 'quad '+key,float(p[:,1].max()),float(np.linalg.norm(p[:,::2],axis=1).max()),meshes


def palm(original,kind):
    """Shorten the bole without compressing the fan or pinnate canopy."""
    step,tint,reach,droop={
        'pindo':(.31,[202,228,246],.685,.05),
        'windmill':(.353,[221,243,213],.85,.11),
        'blue fan':(.261,[174,210,255],1.,-.1),
        'cabbage palm':(.542,[209,226,187],.94,.24),
    }[kind]
    for data,faces in original:
        v=data.copy()
        p=v['p']
        solid=(v['n'][:,3]&8)==0
        y=p[solid,1].max()
        tip=p[solid&(p[:,1]>=y-.025)].mean(0)
        p[solid,1]*=step
        p[~solid,1]=p[~solid,1]-y*(1.-step)
        p[~solid,1]-=droop*np.linalg.norm((p[~solid]-tip)[:,::2],axis=1)
        p[:,::2]*=reach
        n=v['n'][:,:3].astype(float)
        n[solid]/=[reach,step,reach]
        s=unit((data['p'][~solid]-tip)*[1.,0.,1.])
        n[~solid]=(n[~solid]+s*droop*n[~solid,1:2])/[reach,1.,reach]
        v['n'][:,:3]=np.rint(126*unit(n))
        v['c'][~solid,:3]=(v['c'][~solid,:3].astype('f')*tint)/255.
        yield v,faces
