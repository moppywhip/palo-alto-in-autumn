"""Reconcile the survey shell with the galleries of the Outer Quad.

The survey gives us continuous paving *between* the buildings, but has
reused window groups across the openings in the short ends. Work in the
frame of each elevation. Preserve all of the adjacent window and roof
geometry, including sections that share one triangle with an opening.
"""
from dataclasses import dataclass

import numpy as np

from memorial import anchor, axes
from quad_aisles import aisles
from quad_walk import local


@dataclass(frozen=True)
class Opening:
    u: float
    d: float
    slope: float
    outside: int
    grade: float
    left: float=1.80
    right: float=1.80

    def line(self,x):
        return self.d+self.slope*(x-self.u)


# Centre line, jamb plane, direction out of the covered walk, floor level,
# and the left and right extents to the nearest uninterrupted wall.
openings=(
    Opening(114.547,23.8800,-.00140,-1,7.081,2.51,2.32),
    Opening(114.480,31.1916,-.00079, 1,6.997),
    Opening(114.208,52.4671,-.01385,-1,7.021),
    Opening(113.944,82.1717,-.00617, 1,6.947),
    Opening(113.830,103.197,-.00617,-1,7.036),
    Opening(113.820,111.102, .00136, 1,7.025),
    Opening(-115.850,23.115,-.00364,-1,7.112,1.80,2.48),
    Opening(-115.940,31.253, .00805, 1,7.062),
    Opening(-116.185,52.554, .00218,-1,7.059),
    Opening(-116.280,56.856, .00271, 1,7.117,3.28,1.95),
    Opening(-116.445,78.828, .00293,-1,7.107,3.19,1.95),
    Opening(-116.520,83.001, .01603, 1,7.016),
    Opening(-116.740,104.021,.00871,-1,7.030),
    Opening(-116.830,111.713,.00679, 1,7.043,1.77,2.03),
    Opening(-140.20,56.761,.00271,1,7.16,1.825,1.77),
    Opening(-140.23,78.790,.00293,-1,7.16,1.79,1.77),
)

stone='quad_rough_sandstone'
ashlar='quad_reduced_dressed_stone'
joinery=('quad_recess_glass','quad_window_frame','quad_north_gallery_steel',
         'quad_inner_door_wood','quad_inner_door_bronze',ashlar)
arches=('quad_arcade_mortar','quad_arcade_courtyard_voussoir')
lintel=11.54
rear=3.71


def split(v,ix,keep,edits,cut):
    """Clip in local u,y,d. Carry the original attributes through the cut.

    The clip is the intersection of half spaces. Emit each removed sliver
    on the *outside* exactly once before advancing to the next plane.
    """
    for i in np.flatnonzero(keep):
        source=v[ix[i]]
        face=list(np.eye(3))
        for plane in cut:
            inside=[]
            outside=[]
            for a,b in zip(face[-1:]+face[:-1],face):
                i0,i1=plane[i]@a,plane[i]@b
                if (i0<0.)!=(i1<0.):
                    p=a+(b-a)*(i0/(i0-i1))
                    inside.append(p)
                    outside.append(p)
                (outside if i1<0. else inside).append(b)
            for j in range(2,len(outside)):
                mix=np.array([outside[0],outside[j-1],outside[j]])
                if abs(np.linalg.det(mix))<1.e-7:
                    continue
                tri=source.copy()
                for field in ('p','uv','n','c'):
                    interp=mix@source[field]
                    tri[field]=np.rint(interp) if field in ('n','c') else interp
                edits.append(tri)
            face=inside
            if len(face)<3:
                break


def pitch(v):
    # Two short sections of the southern eave came through as horizontal
    # planes at the height of the top course, suspended above the wall.
    # Lower only the outside arris. Keep the joint to the next tile row.
    u,y,d=local(v['p']).T
    edge=((u>95.20)&(u<111.37)&(abs(d-60.30)<.05)&(abs(y-13.)<.001))
    west=((u< -98.30)&(u> -113.54)&(abs(d-60.34)<.048)&(abs(y-12.9)<.001))
    if edge.any() or west.any():
        v=v.copy()
        v['p'][edge,1]=np.interp(u[edge],[95.22,111.34],[12.123,11.86])
        v['p'][west,1]=np.interp(-u[west],[98.31,113.51],[12.041,11.88])
        for which in (edge,west):
            norm=v['n'][which,:3].astype(float)
            mask=norm[:,1]>114.
            norm[mask]=np.rint((axes[1]+.565*axes[2])*109.)
            v['n'][which,:3]=norm
    return v


def retain(name,v,ix):
    """Unblock the transverse paths. Set the east rooms back one bay."""
    key=name.split('_cx')[0]
    if key=='quad_barrel_clay':
        return pitch(v),ix
    if key not in (stone,*joinery,*arches) or not len(ix):
        return v,ix
    p=local(v['p'])[ix]
    u,y,d=p.transpose(2,0,1)
    x,h,z=p.mean(1).T
    discard=np.zeros(len(ix),bool)
    edits=[]
    for op in openings:
        near=((abs(d-op.line(u))<.48).all(1)&(y.min(1)<lintel)&
              (u.max(1)>op.u-op.left)&(u.min(1)<op.u+op.right))
        if key==stone:
            near&=(np.ptp(y,axis=1)>.002)|(y.mean(1)>7.18)
            split(v,ix,near,edits,[u-op.u+op.left,op.u+op.right-u,lintel-y])
        else:
            near&=(x>op.u-op.left)&(x<op.u+op.right)&(h<lintel)
        discard|=near

    # The perpendicular galleries at the Lomita Mall corners are open
    # from both directions. Remove the two returning window bays.
    for x0,z0,sign in ((-138.013,59.91,-1),(-138.096,75.666,1)):
        distance=sign*(d-z0)
        turn=((abs(u-x0)<.43).all(1)&(distance.max(1)>-.005)&
              (distance.min(1)<4.20)&(y.min(1)<lintel))
        if key==stone:
            turn&=(np.ptp(y,axis=1)>.02)
            split(v,ix,turn,edits,[distance+.005,4.2-distance,lintel-y])
        else:
            turn&=(h<lintel)&(distance.mean(1)>0.)&(distance.mean(1)<4.20)
        discard|=turn

    east=aisles[999]
    west=aisles[1007]
    for side in (-1,1):
        t=side*(d-east.front(u,side))
        if key==stone:
            wall=(abs(t)<.015).all(1)&(x>95.24)&(x<140.55)&(y.min(1)<lintel)
            split(v,ix,wall,edits,[lintel-y])
        else:
            wall=(abs(t)<.45).all(1)&(x>106.3)&(x<139.52)&(h<lintel)
        # Retain the deep-set wooden doors and mullions in the rear wall.
        # Trim the shell to the turn onto Lasuen Mall and the crossing.
        move=wall&(u.min(1)<134.90)&((u.min(1)<111.51)|(u.max(1)>116.56))
        if move.any():
            q=ix[move]
            part=v[q].copy().reshape(-1)
            r=local(part['p'])
            r[:,2]+=side*rear
            r[:,1]-=np.clip(7.117-east.floor(r[:,0],side),0.,.75)
            part['p']=np.einsum('ij,jk->ik',r,axes)+anchor
            indices=np.arange(len(part)).reshape(-1,3)
            a,b,c=r[indices].transpose(2,0,1)
            if key==stone:
                for low,high in [(95.20,111.51),(116.56,134.90)]:
                    subset=(a.min(1)<high)&(a.max(1)>low)
                    # Discard everything on either side of the wall panel
                    # in two passes. Only the central portion survives.
                    first=[]
                    split(part,indices,subset,first,[low-a])
                    if first:
                        tmp=np.concatenate(first)
                        i2=np.arange(len(tmp)).reshape(-1,3)
                        split(tmp,i2,np.ones(len(i2),bool),edits,[local(tmp['p'])[:,0][i2]-high])
            else:
                edits.append(part)
        discard|=wall
        # Remove the west arcade below the eaves. The sloping, gabled
        # masonry above it and the perpendicular outer arcade survive.
        t=side*(d-west.front(-u,side))
        strip=((x<-98.316)&(x>-142.30)&(t.min(1)>-.11)&(t.max(1)<.775))
        if key==stone:
            wall=strip&(y.min(1)<lintel)&(y.max(1)>7.165)
            split(v,ix,wall,edits,[lintel-y])
            discard|=wall
        elif key in arches or key==ashlar:
            discard|=strip&(h<12.11)
    if not edits:
        return v,ix[~discard]
    extra=np.concatenate(edits)
    new=np.arange(len(v),len(v)+len(extra),dtype=np.int32).reshape(-1,3)
    return np.concatenate((v,extra)),np.concatenate((ix[~discard],new))
