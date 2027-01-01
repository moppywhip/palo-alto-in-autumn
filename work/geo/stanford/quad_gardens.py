"""Planting circles and central pavement of Stanford's Inner Quad.

The local chart looks out from the church. The island numbers follow
the university tree walk. All radii and offsets are in metres.
"""
from math import pi

import numpy as np
import shapely as sh

from memorial import anchor, axes
from pieces import panels, unit
from quad_finishes import bed_stone, cobbles, compass, rose_span, soil
from quad_walk import local
from streetscape import faces


# Fit the outside edge of the low walls in the county point cloud.
# The two rows share a centreline through the gates. Keep the rosette
# registered to the church door and the first landing in Memorial Court.
centre=np.array([-1.199,66.777])
beds={n:np.array([x,z]) for z,row in [(51.859,(4,3,2,1)),(81.694,(8,7,6,5))]
      for n,x in zip(row,(-68.25,-23.742,21.35,65.86))}
radius=9.233
rose=4.598
grade=6.838
mulch=grade+.226
blocks=48
samples=blocks*4


def ring(count,r,centre):
    phi=np.arange(count)*2*pi/count
    return centre+r*np.column_stack((np.cos(phi),np.sin(phi)))


def remove(node,name,p,ix):
    """Remove the old beds, posts and inlays, keeping other sites in these meshes."""
    if node!=202 and not 229<=node<=271:
        return ix
    if node in (202,233,234,235) or 236<=node<=247:
        if name!='ground_cf5abbcb':
            return ix
    u,y,d=local(p)[ix].mean(1).T
    return ix[~((abs(u)<80.)&(d>39.)&(d<94.)&(y>6.3)&(y<10.1))]


def circle_mesh(c,r,y,n,material,span,rgb):
    p=np.vstack((ring(n,r,c),c))
    f=np.column_stack((np.full(n,n),np.arange(n),(np.arange(n)+1)%n))
    local_points=np.column_stack((p[:,0],np.full(len(p),y),p[:,1]))
    points=np.einsum('ij,jk->ik',local_points,axes)+anchor
    return points,np.broadcast_to([0.,1.,0.],points.shape),f,rgb,dict(
        material,uv=.5+(p-c)/span)


def tessellate(border):
    """Retain every sill vertex while cutting the new planting circles.

    Delaunay alone can leave the concave corners beside the arched
    passages unfilled. Close these with clipped faces of the same grade.
    """
    holes=[ring(samples,radius,c) for c in beds.values()]
    holes.append(ring(samples,rose,centre))
    site=sh.Polygon(border,holes)
    lattice=np.mgrid[-88.:87.:3.4,31.:103.:3.4].reshape(2,-1).T
    clear=site.buffer(-.86)
    control=lattice[sh.contains_xy(clear,*lattice.T)]
    sh.prepare(site)
    fill=sh.get_parts(sh.delaunay_triangles(sh.multipoints(np.vstack([border,*holes,control]))))
    fill=fill[sh.covers(site,fill)]
    tris=sh.get_coordinates(fill).reshape(-1,4,2)[:,:3]
    missing=list(faces(site.difference(sh.union_all(fill))))
    if missing:
        tris=np.vstack([tris,missing])
    assert abs(sh.area(sh.polygons(tris)).sum()-site.area)<1.e-5
    return tris


def paving(parcels):
    # Use common straight sills at both ends of the crosswalk.
    old=local(np.concatenate(parcels))
    u,y,d=old.transpose(2,0,1)
    at_gate=(d>58.)&(d<76.)&((u<-89.53)|(u>87.37))
    u[at_gate]=np.where(u[at_gate]<0.,-89.602,87.43)
    plan=sh.union_all(sh.polygons(old[:,:,::2]))
    assert len(plan.interiors)==9
    border=np.asarray(plan.exterior.coords)[:-1]
    survey={tuple((x,z)):h for x,h,z in old.reshape(-1,3)}
    heights=np.array([survey[tuple(p)] for p in border])
    tris=tessellate(border)
    p,idx=np.unique(tris.reshape(-1,2),axis=0,return_inverse=True)
    # The terrain survey includes the high side of several old planter
    # walls. Use the level cross court of the laser survey instead.
    dist=np.sum((p[:,None]-border)**2,axis=2)
    weight=1./np.maximum(dist,.0000001)
    blend=np.maximum(0.,1.-np.sqrt(dist.min(1))*.1)**2
    h=grade+blend*np.einsum('ij,j->i',weight,heights-grade)/weight.sum(1)
    xyz=np.einsum('ij,jk->ik',np.column_stack([p[:,0],h,p[:,1]]),axes)+anchor
    f=idx.reshape(-1,3)
    edges=xyz[f[:,1:]]-xyz[f[:,:1]]
    normals=np.cross(*edges.transpose(1,0,2))
    valid=abs(normals[:,1])>1.e-7
    reverse=normals[:,1]<0.
    f[reverse]=f[reverse,::-1]
    normals[reverse]*=-1.
    n=np.zeros_like(xyz)
    np.add.at(n,f[valid],normals[valid,None])
    tone=245.+3.*np.cos(p[:,0]*.38+p[:,1]*.074)+4.*np.sin(p[:,1]*.51)
    yield xyz,unit(n),f[valid],np.repeat(tone[:,None],3,1),dict(cobbles(),uv=p/4.68)
    yield circle_mesh(centre,rose,grade,samples,compass(),rose_span,[255]*3)


def walls():
    """Full depth cut stone with eased arrises, a foot reveal and recessed joints."""
    rng=np.random.default_rng(910)
    count=blocks
    span=2*pi*radius/count
    # Profile from the foot on the path to the earth inside the bed.
    profile=np.array([[-.019,-.02],[-.019,.044],[-.015,.050],
                      [-.004,.051],[0.,.059],[0.,.304],[-.009,.319],
                      [-.021,.324],[-.334,.324],[-.346,.320],
                      [-.358,.307],[-.358,.191]])
    y=grade+profile[:,1]
    foot=np.array([.61,.77,.84,.76,.94,1.,1.,1.,1.,.91,.72])
    abscissa=np.array([0.,.006,span*.25,span*.5,span*.75,span-.006,span])
    relief=np.array([.005,0.,0.,0.,0.,0.,.005])
    for c in beds.values():
        yield circle_mesh(c,radius-.354,mulch,samples,soil(),1.68,[255]*3)
        phi=np.arange(count)[:,None]*2*pi/count+abscissa/radius
        normals=np.stack([np.cos(phi),np.sin(phi)],axis=-1)
        r=radius+profile[None,:,0]-relief[:,None]
        edge=c+normals[:,:,None]*r[None,:,:,None]
        top=y[None,:]-relief[:,None]
        xyz=np.empty((*edge.shape[:-1],3))
        xyz[:,:,:,::2]=edge
        xyz[:,:,:,1]=top
        li,ri=xyz[:,:-1],xyz[:,1:]
        # In this chart the outward normal is the tangent crossed with up.
        quads=np.stack((li[:,:,:-1],li[:,:,1:],ri[:,:,1:],ri[:,:,:-1]),axis=3)
        tone=rng.uniform(232.,255.,size=(count,1,1))*foot
        joints=np.array([.65,1.,1.,1.,1.,.65])
        color=tone*joints[None,:,None]
        uv=np.empty((*edge.shape[:-1],2))
        uv[:,:,:,0]=rng.random((count,1,1))+abscissa[None,:,None]/1.18
        uv[:,:,:,1]=rng.random((count,1,1))+(top-profile[:,0])/1.18
        uv=np.stack((uv[:,:-1,:-1],uv[:,:-1,1:],uv[:,1:,1:],uv[:,1:,:-1]),axis=3)
        yield panels(axes,anchor,quads[:,:,:,::-1],np.repeat(color.reshape(-1,1),3,1),
                     bed_stone(),uv.reshape(-1,4,2)[:,::-1])



def fingado():
    """Approximate the 1931 bench from the hexagon on Stanford's plan
    and the two heights in the county point cloud. The high centre and
    low seat share one continuous profile. No conjectural inscription.
    """
    c=beds[6]+[-.22,.14]
    # Outward across the foot, undercut seat, slope of back and eased top.
    profile=np.array([[.768,-.057],[.766,.049],[.731,.081],[.687,.081],
                      [.663,.108],[.64,.231],[.676,.268],[.833,.291],
                      [.861,.325],[.861,.39],[.841,.407],[.442,.413],
                      [.414,.439],[.355,.727],[.349,.765],[.319,.797],[0.,.797]])
    point=ring(6,1.,np.zeros(2))
    corners=np.empty((len(profile),6,3))
    corners[:,:,::2]=c+profile[:,0,None,None]*point
    corners[:,:,1]=mulch+profile[:,1,None]
    step=np.roll(corners,-1,axis=1)
    quads=np.stack((corners[:-1],step[:-1],step[1:],corners[1:]),axis=2)
    # Follow the slope continuously from the plinth to the top.
    u=np.arange(6)
    s=np.cumsum(np.linalg.norm(np.diff(profile,axis=0),axis=1))
    v=np.concatenate(([0.],s))
    def uv(j,h):
        return np.stack(np.broadcast_arrays((u+j)*.735,h[:,None]*.82),axis=2)
    tex=np.stack([uv(0,v[:-1]),uv(1,v[:-1]),uv(1,v[1:]),uv(0,v[1:])],2)
    tint=np.array([.66,.81,.66,.78,.82,.67,.45,.65,.96,1.,.957,.846,.99,.94,.862,.928])
    rgb=(np.repeat(tint,6)[:,None]*[193.,215.,239.]).astype('u1')
    p,n,f,rgb,mat=panels(axes,anchor,quads,rgb,bed_stone(),tex.reshape(-1,4,2))
    # The last panel of each face is a triangle.
    area=np.linalg.norm(np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]),axis=1)
    yield p,n,f[area>1.e-9],rgb,mat
