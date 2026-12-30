"""Frost Amphitheater, from the lawn to the stage.

The zero of this local survey is the rear of the original stage mesh.
Positive v points downstage. The apron edge is fitted to the break in
the 2020 lidar returns under the leading edge of the canopy.
"""
from functools import lru_cache
from math import cos,sin,atan2,tau

import numpy as np
from PIL import Image
from pieces import Pieces,picture,along,strip


hall='buildings/w31705901-building.glb'
origin=np.array([-1422.5845,-4.31,771.0315])
angle=atan2(-20.039,-18.823)
c,s=cos(angle),sin(angle)
axis=np.array([[c,0,s],[0,1,0],[-s,0,c]])
deck=.689
lawn=-.721
steel=(61,73,68)
frame=(69,74,70)
nickel=(145,146,138)


def direction(a):
    return np.array([cos(a),sin(a)])


def local(q):
    return np.einsum('...i,ji->...j',q-origin,axis)


def coords(x,z):
    return c*(x-origin[0])+s*(z-origin[2]),c*(z-origin[2])-s*(x-origin[0])


def fade(t):
    t=np.clip(t,0.,1.)
    return t*t*(3.-2.*t)


def drop(u,v):
    # Apply the same vertical adjustment to all coincident edges of
    # the path ribbons, grass, stairs and the underlying terrain.
    return lawn*fade((v-12.)/10.)*fade((44.-v)/16.)*fade((32.-abs(u))/13.)


def apron(pos):
    x,y,z=pos.T
    near=(abs(x-origin[0])<77)&(abs(z-origin[2])<77)
    if near.any():
        u,v=coords(x[near],z[near])
        # The 4 m cross-aisle was flat with a 453 mm lip. Give it
        # a gentle two-percent crossfall into the upper bank, keeping
        # both edges within reach of a normal stride.
        path=(abs(y[near]-origin[1]-2.601)<.002)&(abs(u)<30.)&(v>47.)&(v<62.)
        fall=fade((v+.0089*u*u-56.)/3.31)
        y[near]+=drop(u,v)+.079*fall*path


def landscape(x,y,z,keep):
    near=np.flatnonzero((abs(x-origin[0])<112)&(abs(z-origin[2])<112))
    u,v=coords(x[near],z[near])
    y[near]+=drop(u,v)
    # The older inventory includes trees under the canopy and both
    # stair towers. The aerial shows an open concrete service yard.
    yard=(v>=-16.21)&(v<0.)&(abs(u)<15.68)
    house=(v>=0.)&(v<23.08)&(abs(u)<16.42+.14*v)
    # Preserve the trees at the rim, but keep the terraced grass clear
    # up to the narrow gravel path at the head of the bowl.
    stalls=(v>24.)&(v<96.-.0087*u*u)&(abs(u)<np.minimum(19.5+.101*v,26.))
    keep[near[yard|house|stalls]]=False


def retain(key,pos,ix):
    # Retain the roof, trusses and service structure. The old deck
    # followed the roof outline all the way out to the overhang.
    if key in ('hoover_stage_deck','hoover_frost_panel','frost_cx_bronze'):
        return ix[:0]
    if key=='hoover_frost_metal':
        return ix[local(pos)[ix,1].min(axis=1)>9.1]
    return ix


def lip(u):
    return 19.858-.00873*u*u-.019*u


def rear(u):
    return 2.894-.0128*u*u


def yoke(p,a,b,r=.025,rgb=frame):
    p.tube(a,b,r,rgb,6,caps=False)


def smooth_noise(n,rng,scale):
    # Periodic value noise, including the derivatives at the seam.
    a=rng.normal(size=(scale,scale)).astype('f')
    t=np.arange(n,dtype='f')*(scale/n)
    at=t.astype('i')
    b=fade(t-at)
    def up(q):
        return q[:,at]*(1-b)+q[:,(at+1)%scale]*b
    return up(up(a).T).T


@lru_cache(maxsize=1)
def rock():
    # Broken faces of brown, cream and grey stones with recessed,
    # irregular mortar. A periodic albedo/normal pair made entirely
    # at build time keeps the stones legible under changing light.
    n=1024
    rng=np.random.default_rng(34736)
    def noise(k):
        return smooth_noise(n,rng,k).astype('f')
    z,x=(np.arange(n,dtype='f')+.5)/n,np.arange(n,dtype='f')/n
    x=x[None,:]*16.+.047*noise(57)+.022*noise(117)+.008*noise(223)
    z=z[:,None]*20.+.061*noise(65)+.022*noise(123)+.011*noise(218)
    ix,iz=np.floor(x).astype('i'),np.floor(z).astype('i')
    nearest=np.full_like(x,10.)
    next_nearest=nearest.copy()
    index=np.zeros_like(ix)
    # Slightly different metrics cut some broad and some angular faces.
    count=320
    centres=rng.uniform(.048,.962,(2,count)).astype('f')
    cut=rng.uniform(-.215,.215,count).astype('f')
    skew=rng.uniform(-.12,.13,count).astype('f')
    for a in range(-2,3):
        for b in range(-2,3):
            ids=((ix+a)%16)+16*((iz+b)%20)
            u=x-(ix+a+centres[0,ids])
            v=z-(iz+b+centres[1,ids])
            d=(1.+skew[ids])*u*u+v*v+cut[ids]*u*v
            next_nearest=np.minimum(next_nearest,np.maximum(nearest,d))
            index=np.where(d<nearest,ids,index)
            nearest=np.minimum(nearest,d)
    line=np.sqrt(next_nearest)-np.sqrt(nearest)
    inset=fade((line-.024)/.089)
    bevel=fade((line-.009)/.202)
    hue=rng.choice([[112,93,76],[162,136,103],[175,161,135],[115,107,96],
                    [133,113,89],[107,100,83],[180,151,118],[138,110,84]],
                   size=count,axis=0).astype('f')
    shade=3*noise(9)+7*noise(42)+6*noise(177)+4*noise(318)+6*noise(689)
    face=hue[index]+(shade+11*noise(71)+rng.normal(0,9,count)[index])[:,:,None]
    bed=np.array([99,88,76])+shade[:,:,None]
    rgb=(face*inset[:,:,None]+bed*(1-inset[:,:,None]))*(.82+.18*bevel[:,:,None])
    height=(.009+.018*rng.random(count)[index])*bevel+.0041*noise(36)+.0018*noise(112)+.0006*noise(297)
    dz,dx=[(np.roll(height,1,axis=a)-np.roll(height,-1,axis=a))*n/(2*5.916) for a in (0,1)]
    normal=np.stack((dx,dz,np.ones_like(dx)),axis=-1)
    normal/=np.linalg.norm(normal,axis=-1)[:,:,None]
    def image(x):
        return picture(Image.fromarray(np.uint8(np.clip(x,0,255))))
    return {'name':'frost fieldstone','sheet':image(rgb),'relief':image(127.5+normal*127.5),
            'pbrMetallicRoughness':{'roughnessFactor':.94}}


def masonry(p):
    p.maps['wall']=rock()


def stone(p,a,b,y,top,u0=0.):
    length=np.linalg.norm(b-a)
    p.print_face(strip(a,b,y,top-y),'wall',u0/5.916,-top/5.916,(u0+length)/5.916,-y/5.916)
    return u0+length


def pavement(p,a,b,c,d,y,hue,kind='frost landing'):
    pts=np.array([[v[0],y,v[1]] for v in (a,b,c,d)])
    if np.cross(pts[1]-pts[0],pts[3]-pts[0])[1]<0:
        pts=pts[::-1]
    p.face(pts,hue,kind)


def foundation(shade):
    p=Pieces(origin,axis)
    # The forecourt beneath the canopy has a small grass strip at the
    # stage edge. Overlap the older path behind the strip by a few cm.
    for side in (-1.,1.):
        for i in range(18):
            a,b=i*side,(i+1)*side
            edge=lambda u:27.49-.0146*u*u
            upper=lambda u:24.77-.0123*u*u
            pavement(p,[a,14.],[b,14.],[b,upper(b)],[a,upper(a)],
                     lawn+.025,(123,143,75),'frost apron grass')
            pavement(p,[a,upper(a)],[b,upper(b)],[b,edge(b)],[a,edge(a)],
                     lawn+.034,(176,166,151))
        # The stage and the uphill service entrance sit on two levels.
        # Preserve the shallow stairs behind the canopy in the open map.
        upper=[side*15.37,-16.398]
        lower=[side*13.861,-.16]
        pavement(p,[0,-16.398],upper,lower,[0,-.16],5.403,(168,158,139))
        pavement(p,[0,-.16],[side*13.636,-.16],[side*14.956,11.],
                 [0,11.],deck,(166,128,93),'frost hardwood')
        for i in range(15):
            a,b=side*i,side*(i+1.)
            pavement(p,[a,11.],[b,11.],[b,lip(b)],[a,lip(a)],
                     deck,(166,128,93),'frost hardwood')
        # Carry the floor into both stage wings. The difference
        # between the curved edge and the straight wall opens up
        # under the side lights and continues beyond the last stair.
        edge=lambda v:side*(13.701+(.184 if side>0 else .17)*v)
        pavement(p,[13.636*side,-.16],[edge(-.16),-.16],
                 [edge(11.),11.],[14.956*side,11.],deck,(167,126,95),'frost hardwood')
        pavement(p,[14.956*side,11.],[edge(11.),11.],[edge(11.33),11.33],
                 [15.*side,11.33],deck,(167,126,95),'frost hardwood')
        pavement(p,[15.*side,11.33],[edge(11.33),11.33],
                 [edge(lip(side*15)),lip(side*15)],[side*15.,lip(side*15)],
                 deck,(167,126,95),'frost hardwood')
        # A continuous subfloor closes the seam at the base of the
        # angled wing and returns around the service terrace.
        pavement(p,[side*11,-2.],[side*15.12,-2.],[side*18.18,22.99],
                 [side*11,22.99],lawn-.096,(141,122,89),'frost landing')
    # The two narrow side returns connect the last tread to the apron.
    for side in (-1.,1.):
        for i in range(8):
            a,b=12.848*side,14.893*side
            y=lawn+(deck-lawn)*(8-i)/9
            edge=lambda u,j:np.array([u,lip(u)+.343*j-.005])
            near,far=edge(a,i),edge(b,i)
            c,d=edge(b,i+1),edge(a,i+1)
            col=(198-i%2*4,183-i%2*4,155-i%2*4)
            pavement(p,near,far,c,d,y,col)
            for q,r in ((d,c),(c,far),(near,d)):
                if side<0:q,r=r,q
                p.face(strip(q,r,lawn-.15,y-lawn+.15),(161,143,117),'frost landing')
    for pos,normal,ix,tint,mat in p.finish():
        if mat['name']=='frost hardwood':
            mat['sheet']=shade
            mat['uv']=(local(pos)[:,[0,2]]+[18,2])/[36,24]
        yield pos,normal,ix,tint,mat


def walls():
    p=Pieces(origin,axis)
    masonry(p)
    chart=0.
    for j in range(-15,15):
        a,b=np.array([float(j),lip(j)]),np.array([j+1.,lip(j+1)])
        chart=stone(p,a,b,lawn-.25,deck-.053,chart)
        # Leave the steps clear of a projecting bronze nosing.
        if abs(j+.5)<12.84:
            d=b-a
            p.box((a+b)*.5,np.linalg.norm(d)+.002,.095,deck-.054,.051,
                  (157,129,97),d/np.linalg.norm(d),'bronze')
    for side in (-1.,1.):
        # Forecourt rails follow the two sets of access steps.
        for u in (side*12.903,side*14.839):
            for d in (0.,1.37,2.72):
                v=lip(u)+d
                y=deck+.92-d*.493
                p.pole([u,v],y-1.2,1.2,.027,steel,7)
            for h in (.531,.912):
                y=deck+h
                t=lip(u)
                yoke(p,[u,y,t-.367],[u,y,t],.026,steel)
                yoke(p,[u,y,t],[u,y-1.34,t+2.72],.026,steel)
                yoke(p,[u,y-1.34,t+2.72],[u,y-1.34,t+2.98],.026,steel)
        # Dark reveals in the curved acoustic wall, with service doors
        # behind the face. The house-side passages remain closed.
        knots=[0,1.2,2.38,3.56,4.58,5.36,7.35,8.35,9.36,10.37,11.28,12.6,13.58]
        chart=0.
        for i,(u,v) in enumerate(zip(knots,knots[1:])):
            a=np.array([side*u,rear(u)])
            b=np.array([side*v,rear(v)])
            d=(b-a)*side
            length=np.linalg.norm(d)
            d=d/length
            h=5.892-.00241*u*u
            lintel=2.983 if i==5 else 0.
            center=(a+b)*.5
            if side<0:a,b=b,a
            chart=stone(p,a,b,deck+lintel,h,chart)
            p.box(center,length+.022,.338,h-.023,.092,(167,148,117),d,'stone')
            if i==5:
                p.box(center+along(d,0,-.205),length+.018,.074,
                      deck,lintel+.02,(42,45,38),d)
                for sign in (-1,1):
                    p.box(center+along(d,sign*length*.5,-.092),.09,.265,deck,lintel,
                          (57,55,48),d)
                    leaf=center+along(d,sign*length*.247,-.155)
                    p.box(leaf,length*.481,.046,deck,lintel-.066,(77,61,48),d,'wood')
                    p.box(leaf+along(d,0,.044),length*.384,.038,deck+1.027,.065,steel,d)
                p.box(center+along(d,0,-.083),length,.219,deck+lintel-.053,.064,steel,d)
            else:
                # Return the reveal to the old stagehouse behind it.
                p.box(center+along(d,0,-.128),length+.025,.165,deck-.32,h-deck+.288,
                      (98,84,67),d,'stone')
        # Continue the two flanking walls down past the new forecourt.
        # The original wall ended level with the old platform.
        a=np.array([side*13.731,-.07])
        b=np.array([side*(17.97 if side>0 else 17.502),22.806 if side>0 else 22.501])
        d=b-a
        length=np.linalg.norm(d)
        p.box((a+b)*.5,length,.377,-1.32,1.216,(126,118,106),d/length,'stone')
        end=lip(15*side)
        u=np.array([15.*side,end])
        v=np.array([side*(13.748+(.184 if side>0 else .17)*end),end])
        if side<0:u,v=v,u
        stone(p,u,v,lawn-.168,deck-.025,4.829)
    # The roof posts actually land in the lawn on the audience side.
    for x,v in ((-11.74,21.304),(11.655,21.68),(-11.351,4.918),(12.018,5.204)):
        y=lawn if v>15. else deck
        p.pole([x,v],y-.16,.75,.396,(173,174,161),12,.377,finish='concrete')
        p.pole([x,v],y+.528,9.342-y,.294,steel,18,.31)
        p.pole([x,v],y+.558,.106,.338,(96,112,103),16)
        for d in range(8):
            a=d*tau/8
            p.pole(np.array([x,v])+.346*direction(a),y+.55,.114,.018,nickel,6)
        p.pole([x,v],9.51,.332,.407,steel,16)
    return p.finish()
