"""Hoover Tower, from the fountain walk to the bronze entrance.

Origin is the centre of the front arch of the campus map. +z points
towards the fountain. Keep the upper tower on the survey datum. The
USGS returns on the entrance walk and landing are 4.34 and 6.04 m
above the town datum. The county ortho shows the exposed aggregate
strip, light margins and apron at the foot of the stair.
"""
from math import cos, sin
import numpy as np
from pieces import Pieces

hall='buildings/w232805688-hoover-tower.glb'
angle=-1.986021522
axis=np.array([[cos(angle),0.,sin(angle)],[0.,1.,0.],[-sin(angle),0.,cos(angle)]])
origin=np.array([-1696.246852,0.,874.962832])
landing=6.045
base=4.355


def local(p):
    return np.einsum('...i,ji->...j',p-origin,axis)


def shape_crowns(models, plants):
    """Train the four courtyard trees clear of the two glazed wings.

    Keep the trunk, the branches over the lawn and the survey spread on
    the other three sides. Use the same bend for the near and distant
    branches and their shadows. The source meshes are also planted at
    other addresses, so only these four trees get their own variants.
    """
    trees = np.flatnonzero((abs(plants[:,0]-origin[0])<42.) &
                           (abs(plants[:,2]-origin[2])<42.))
    coords = local(plants[trees,:3].astype(float))
    for index, (x,y,z) in zip(trees,coords):
        plant = plants[index]
        label, height, radius, levels = models[int(plant[7])]
        if y+height*plant[3]<landing or y>landing+4.24:
            continue
        # Support plane normal points from the root toward the nearest
        # part of the facade. Leave enough clearance for gusts.
        delta = np.clip([x,z],[-16.6,-14.68],[16.6,-5.509])-[x,z]
        distance = np.linalg.norm(delta)
        c,s = map(float,plant[4:6])
        scale = np.hypot(c,s)
        reach = (distance-.277)/scale
        if reach>=radius or reach<=0:
            continue
        world = axis[[0,2],:][:,[0,2]].T@(delta/distance)
        normal = np.array([[c,s],[-s,c]])@world/scale
        side = [np.einsum('ij,j->i',p['p'][:,[0,2]],normal) for p,_ in levels]
        if max(q.max() for q in side)<reach:
            continue
        # Ease the growth towards an asymptote at the wall. Correct the
        # normals with the inverse transpose of that local compression.
        mesh = []
        for (src, indices), q in zip(levels,side):
            v = src.copy()
            span = .59*reach
            excess = np.maximum(0.,q-(reach-span))
            factor = (1.+(excess/span)**2)**-.5
            v['p'][:,[0,2]] += ((factor-1.)*excess)[:,None]*normal
            mask = excess>0.
            n = v['n'][mask,:3].astype(float)
            v0 = np.einsum('ij,j->i',n[:,[0,2]],normal)*(factor[mask]**-3-1.)
            n[:,[0,2]] += v0[:,None]*normal
            n *= 126./np.maximum(.001,np.linalg.norm(n,axis=1,keepdims=True))
            assert np.isfinite(n).all() and np.all(np.linalg.norm(n,axis=1)>125.)
            v['n'][mask,:3] = np.rint(n)
            mesh.append((v,indices))
        plant[7] = len(models)
        models.append(('courtyard_'+label,height,radius,mesh))


def entry(key,points,ix):
    u,y,z=local(points).T
    # The operable observation deck replaces the opaque planes and
    # sparse grilles at the summit. Keep the actual arches and reveals.
    if key in ('hoover_bell_depth', 'hoover_grille'):
        return ix[:0]
    # Keep the other doors, side rails and shaft trim.
    if key in ('hoover_door','hoover_brass','hoover_entry_glass',
               'hoover_arch_inset','hoover_portal_alt','hoover_portal_joint',
               'hoover_lantern_metal','hoover_lantern_glass'):
        return ix[:0]
    if key in ('hoover_portal_stone','hoover_bronze','hoover_reveal','hoover_trim'):
        arch=(np.abs(u)<3.91)&(z> -1.03)&(z<.83)&(y>6.74)&(y<15.4)
        ix=ix[~arch[ix].all(axis=1)]
    if key=='hoover_bronze':
        rail=(np.abs(u)<1.51)&(z>1.)&(z<7.)&(y<10.)
        ix=ix[~rail[ix].all(axis=1)]
    if key=='hoover_plinth':
        feet=(np.abs(u)<5.1)&(z>4.24)&(z<4.69)&(y<5.72)
        ix=ix[~feet[ix].all(axis=1)]
    # Five and eight risers with a broad landing between them. Keep
    # the treads, nosings and supporting walls together. Leave the
    # undersides below ground as the elevations change.
    side=(np.abs(u)<7.22)&(z> -2.64)&(y<20.)
    rise=np.interp(y[side],[4.745,6.825,14.88,20.],[base,landing,14.1,20.])
    points[side,1]=rise+np.minimum(y[side]-4.745,0.)
    return ix


def steps(key,points):
    u,y,z=local(points).T
    # The trim batch also contains casings on the side windows and
    # column bases. Only the nosings extend past the porch columns.
    front=.73 if key=='hoover_trim' else -.73
    return (np.abs(u)<6.59)&(z>front)&(z<6.84)&(y<=landing+.014)


def soil(v):
    # Two remote terrain meshes meet below the walk. Bring both down
    # under the edge of the new pavement, including the old narrow strip.
    x,y,z=v['p'].T
    mask=(x>origin[0]-14)&(x<origin[0]+19)&(z>origin[2]-15)&(z<origin[2]+15)
    if not mask.any():
        return
    a,h,b=local(v['p'][mask]).T
    # The long triangles run under the full depth of the stairs.
    # Level their inner vertices as well as the visible outside edge.
    cap=np.interp(b,[-3.3,-1.,6.45,10.9,13.2],[4.55,4.306,4.305,4.243,4.21])
    # Continue the grade out to the nearest edges of the small
    # triangular surface tiles, leaving the planting at the wings.
    falloff=np.clip(np.maximum.reduce([
        (np.abs(a)-7.59)/2.63,(b-10.65)/2.85,(-b-2.05)/2.2]),0.,1.)
    v['p'][mask,1]=h-np.maximum(0,h-cap)*(1.-falloff)


def level(z):
    return np.interp(z,[5.4,7.,8.37,12.,18.,20.6,25.,29.57],
                     [4.37,base,4.344,4.306,4.224,4.191,4.137,4.097])


def approach():
    p=Pieces(origin,axis)
    concrete=(193,186,170)
    sand=(172,153,128)
    joint=(112,102,88)
    def tile(a,b,c,d,rgb,slope=True):
        x=lambda u,z:u-.014*(z-8.27) if slope else u
        A=(x(a,d),level(d),d)
        B=(x(b,d),level(d),d)
        C=(x(b,c),level(c),c)
        D=(x(a,c),level(c),c)
        p.face((A,B,C,D),rgb,'hoover walk')
    # A full-width apron at the bottom of the stair. A pair of
    # unbroken light borders continues down the centre walk.
    for i in range(-4,4):
        u=i*1.719
        tile(u,u+.014,6.766,8.27,joint,False)
        tile(u+.014,u+1.719,6.766,8.27,concrete,False)
    def skirt(a,b,side):
        if side<0:
            a,b=b,a
        A=(a[0],level(a[1]),a[1])
        B=(b[0],level(b[1]),b[1])
        p.face((B,A,(A[0],A[1]-.43,A[2]),(B[0],B[1]-.43,B[2])),concrete,'hoover walk')
    for sign in [-1,1]:
        a,b=(sign*2.043,8.27),(sign*6.876,8.27)
        c=(sign*6.876,6.766)
        skirt(a,b,sign)
        skirt(b,c,sign)
    breaks=[8.27,11.72,15.,18.061,20.617,24.12,27.36,29.535]
    for i,(a,b) in enumerate(zip(breaks,breaks[1:])):
        for side in (-2.043,2.043):
            lo=(side-.014*(a-8.27),a)
            hi=(side-.014*(b-8.27),b)
            skirt(hi,lo,side)
        if i==3:
            tile(-2.043,2.043,a,b,concrete)
            continue
        half=2.043
        edge=1.619
        tile(-half,half,a,a+.016,joint)
        tile(-half,-edge,a+.016,b,concrete)
        tile(edge,half,a+.016,b,concrete)
        end=b-.338 if i in (0,1,4,5) else b
        tile(-edge,edge,a+.016,end,sand)
        if end<b:
            tile(-edge,edge,end,b,concrete)
    return p.finish()


def paths(v,ix):
    x,_,z=local(v['p']).T
    # Continue the cross path under the expansion joint at the centre.
    strip=(np.abs(x+.16)<1.39)&(z>0.)&(z<29.61)
    return ix[~strip[ix].all(axis=1)]
