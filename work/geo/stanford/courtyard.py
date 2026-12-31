"""The sunken garden between the engineering buildings.

The concrete walk, railings, stairs and bridge belong to the open campus
model. Its planting inventory follows the surrounding terrain. Locate
the four flower beds on the lower floor and clear the two stair flights.
"""
from math import cos, sin

import numpy as np
from pieces import Pieces

angle=-.406213
c,s=cos(angle),sin(angle)
axis=np.array([[c,0,s],[0,1,0],[-s,0,c]])
origin=np.array([-2146.345,6.90,442.22])
beds=((-11.37,-4.07),(1.79,8.49))
sections=((-8.52,-.94),(.94,9.235))


def train_crown(models,plant,frame,delta):
    """Bend only the part of a crown facing a wall. Shared across LODs,
    shadow casting and reflections. Delta runs from root to wall in the
    building frame, in metres on the ground plane.
    """
    label,height,radius,levels=models[int(plant[7])]
    distance = np.linalg.norm(delta)
    c,s = map(float,plant[4:6])
    scale = np.hypot(c,s)
    reach = (distance-.277)/scale
    if reach>=radius or reach<=0:
        return
    world = frame[[0,2],:][:,[0,2]].T@(delta/distance)
    normal = np.array([[c,s],[-s,c]])@world/scale
    side = [np.einsum('ij,j->i',p['p'][:,[0,2]],normal) for p,_ in levels]
    if max(q.max() for q in side)<reach:
        return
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


def plant(x,y,z,width):
    group=np.flatnonzero((abs(x-origin[0])<23)&(abs(z-origin[2])<23))
    u=c*(x[group]-origin[0])+s*(z[group]-origin[2])
    v=c*(z[group]-origin[2])-s*(x[group]-origin[0])
    lower=(abs(u)<15.97)&(abs(v)<11.97)
    # Keep the sweetgum out of the path below the deck. Trim these
    # five crowns to fit the gap visible from above. Even the coarser
    # branch mesh needs room for wind at the height of the handrails.
    for a,b,m,n,ratio in (
        (-.99,-5.87,-9.31,4.79,.56),
        (-6.35,5.35,-6.10,5.88,.82),
        (-6.29,-5.41,-6.29,-5.61,.61),
        (6.18,6.42,6.18,6.42,.64),
        (5.61,-3.76,5.61,-4.62,.73),
    ):
        specimen=lower&((u-a)**2+(v-b)**2<.01)
        u[specimen],v[specimen]=m,n
        width[group[specimen]]*=ratio
    # Two shrubs in the central aisle go inside the existing eastern border.
    edge=lower&(u> -4.07)&(u<1.79)
    u[edge]=2.37+.28*u[edge]
    # The small cluster over the landing fits in the rear of the beds.
    steps=lower&(v>9.18)
    v[steps]=7.55+.55*np.cos(u[steps]*1.7)
    u[steps]=np.where(u[steps]<0,-7.2+.37*(u[steps]+8),3.55+.6*u[steps])
    keep=group[lower]
    x[keep]=origin[0]+c*u[lower]-s*v[lower]
    z[keep]=origin[2]+s*u[lower]+c*v[lower]
    y[keep]=origin[1]+.056


def lower_garden():
    p=Pieces(origin,axis)
    for a,b in beds:
        for start,end in sections:
            w,h=b-a,end-start
            x,z=.5*(a+b),.5*(start+end)
            p.box(np.array([x,z]),w,h,-.035,.103,(109,85,59),finish='garden earth')
            # Low cast edging, separated pavers and slightly darker
            # mortar in the recess between each pair of blocks.
            for dx,dz,t,length in ((1,0,h,w),(0,1,w,h)):
                count=round(length/.926)
                for side in (-1,1):
                    mid=np.array([x+side*dz*(.5*t+.06),z+side*dx*(.5*t+.06)])
                    p.box(mid,length+.11,.108,-.012,.092,(126,111,96),(dx,dz),'stone')
                    span=(length+dx*.24)/count
                    for j in range(count):
                        center=mid+np.array([dx,dz])*((j+.5-.5*count)*span)
                        d=int(7.*sin(54.71*(x+j)+14*z+side))
                        p.box(center,span-.005,.119,.074,.042,(199+d,183+d,159+d),
                              (dx,dz),'stone')
    return p.finish()
