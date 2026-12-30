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
