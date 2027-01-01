"""The class walk, tiled galleries and cobbled field of the Inner Quad.

Coordinates in Memorial Church's frame: along the south arcade and out
towards the Oval, in metres. Retain the survey's compound grade.
"""
from collections import defaultdict

import numpy as np
import shapely as sh

from court_carving import pavement
from memorial import anchor, axes
from pieces import panels, unit
from quad_finishes import across, casting, centennial, cobbles, coping, pitch
from streetscape import faces
from underlay import surface_mesh


def local(xyz):
    return np.einsum('...i,ji->...j',xyz-anchor,axes)


def paving_uv(p):
    return (np.einsum('...i,ij->...j',p-corner,[[1.,-1.],[1.,1.]])/pitch+.5)/4.


def approach(node,v):
    # At the outside of the gate, the old tile and footpath layers
    # overlap by 67 cm in the east and stop 20 cm apart in the west.
    # Use common straight sills, preserving each side's crossfall.
    p=local(v['p'])
    u,y,d=p.T
    slope=(d-66.4059) if node==999 else (d-67.0146)
    if node==999:
        k=(abs(u-95.2536-.00356*slope)<.006)&(abs(slope)<2.52)
    else:
        k=(abs(u+98.3101+.000267*slope)<.003)&(abs(slope)<2.52)
    threshold(node,p,k)
    v['p'][k]=np.einsum('ij,jk->ik',p[k],axes)+anchor


def threshold(node,p,k):
    d=p[...,2][k]
    if node==999:
        t=d-66.4059
        p[...,0][k]=95.2536+.00356*t
        p[...,1][k]=6.992+.00452*t
    else:
        t=d-67.0146
        p[...,0][k]=-98.3101-.000267*t
        p[...,1][k]=6.9679+.00626*t


def square(v,library):
    """Replace the finish in the existing cutouts around the eight beds and centre circle."""
    code=library.add(None,cobbles(),'ground')
    xyz=local(v['p'])
    u,y,d=xyz.T
    at_gate=(d>58.)&(d<76.)&((u<-89.53)|(u>87.37))
    u[at_gate]=np.where(u[at_gate]<0.,-89.602,87.43)
    v['p'][at_gate]=np.einsum('ij,jk->ik',xyz[at_gate],axes)+anchor
    p=xyz[:,::2]
    v['uv']=p/4.68
    # The four parcels have a common origin; do not pick a different
    # colour or course offset at their seams.
    tone=248.+3.*np.cos(p[:,0]*.38+p[:,1]*.074)+3.*np.sin(p[:,1]*.51)
    v['c'][:,:3]=tone[:,None]
    v['c'][:,3]=code%256
    v['n'][:,3]=code//256-64


def inner(xyz):
    p=local(xyz)
    return ((p[:,:,0].min(1)>-98.4)&(p[:,:,0].max(1)<97.)&
            (p[:,:,2].min(1)>23.)&(p[:,:,2].max(1)<103.82))


# Follow the colonnade from the right of the church, around Building 80
# to the west portal. The station of an individual class is approximate.
corner=np.array([-91.65,28.13])
turn=1985
years=np.arange(1892,2027)
positions=corner+np.column_stack((np.maximum(0,turn-years),np.maximum(0,years-turn)))*pitch
diamond=np.array([[-1.,0.],[0.,1.],[1.,0.],[0.,-1.]])*pitch*.5
gate=corner+np.array([-3.,46.])*pitch
markers=sh.polygons(np.vstack([positions,gate])[:,None,:]+diamond)


def weld(triangles):
    # Four of the joins in the source are split across independently
    # rounded coordinates. Weld along the tile edge, never the date.
    u,y,d=triangles.transpose(2,0,1)
    threshold(999,triangles,u>95.8)
    threshold(1007,triangles,u<-98.)
    for edge in (-89.602,87.43):
        inside=(abs(u-edge)<.04)&(d>60.7)&(d<72.87)
        u[inside]=edge
    for coords,target in [(u,-89.652),(u,-13.530),(u,12.375),(u,87.196)]:
        coords[abs(coords-target)<.005]=target
    for x,z,slope in [(-91.65,30.073,-.00325),(89.46,30.105,-.00569)]:
        edge=z+(u-x)*slope
        end=(abs(u-x)<2.1)&(abs(d-edge)<.012)
        d[end]=edge[end]
    # Two back rows start a few mm inside one another.
    edge=26.406+.00054*(u+13.53)
    inside=(u>-26.42)&(u<=-13.53)&(abs(d-edge)<.02)
    d[inside]=edge[inside]


def patches(triangles):
    """Partition the original faces into paving and inlaid metal.

    A date can straddle many triangles, particularly around the corners.
    Cut from the very same plane on each side of every joint. No decal
    floats above the walking surface and no duplicate tile lies beneath.
    """
    weld(triangles)
    tiles,planes,_=surface_mesh(triangles)
    index=sh.STRtree(markers)
    overlap=sh.STRtree(tiles)
    pieces=defaultdict(list)
    for i,poly in enumerate(tiles):
        prior=overlap.query(poly)
        for j in prior[prior<i]:
            if poly.overlaps(tiles[j]) or tiles[j].covers(poly):
                poly=poly.difference(tiles[j])
        for k in sorted(index.query(poly,predicate='intersects')):
            for f in faces(poly.intersection(markers[k])):
                pieces[k].append((f,i))
            poly=poly.difference(markers[k])
        for f in faces(poly):
            pieces[None].append((f,i))
    for k,items in pieces.items():
        raw,owner=zip(*items)
        p=np.array(raw)
        a,b,c=planes[np.asarray(owner)].T
        xyz=np.empty((*p.shape[:2],3))
        xyz[:,:,::2]=p
        xyz[:,:,1]=a[:,None]*p[:,:,0]+b[:,None]+c[:,None]*p[:,:,1]
        if k is None:
            mat=pavement()
            uv=paving_uv(p)
            key=-1
        elif k==len(years):
            mat=centennial()
            uv=(p-gate)[:,:,::-1]/pitch+.5
            key=-2
        else:
            mat,slot=casting(years[k])
            delta=(p-positions[k])/pitch
            # Read the years from the courtyard, turning at the SW pier.
            chart=delta*[-1.,1.] if years[k]<=turn else delta[:,:,::-1]
            uv=(slot+chart)/across
            key=k//(across*across)
        yield key,xyz,uv,mat


def floor(xyz):
    surveyed=local(xyz)
    pages=defaultdict(list)
    for key,t,uv,mat in patches(surveyed):
        pages[key].append((t,uv,mat))
    for items in pages.values():
        t,uv,materials=zip(*items)
        points=(np.einsum('...i,ij->...j',np.concatenate(t),axes)+anchor).astype('f')
        first,second=points[:,1]-points[:,0],points[:,2]-points[:,0]
        n=np.cross(first,second)
        valid=np.abs(n[:,1])>2.e-7
        idx=np.arange(points.shape[0]*3).reshape(-1,3)
        flip=n[:,1]<0
        idx[flip]=idx[flip,::-1]
        n[flip]*=-1.
        yield (points.reshape(-1,3),np.repeat(unit(n),3,axis=0),idx[valid],[255]*3,
               {**materials[0],'uv':np.concatenate(uv).reshape(-1,2)})
    yield from kerbs(surveyed)


# End stations (u,d) of the tile joints at the paving. Stop short of
# both through passages and at the stair cheeks of Memorial Church.
edges=[
    ((-89.69,29.738),(-13.53,29.777),.299),
    ((12.375,29.783),(87.24,29.745),.303),
    ((-89.88,60.777),(-89.98,30.057),.305),
    ((-90.033,103.54),(-89.89,72.776),.305),
    ((87.513,30.097),(87.687,60.824),.299),
    ((87.715,72.832),(87.699,103.352),.301),
]


def kerbs(survey):
    # The wide outer steps at the two gateways are on a different
    # grade. Compute the curb top from the arcade, not those steps.
    slabs,plane,_=surface_mesh(survey)
    index=sh.STRtree(slabs)
    quads,texture,stone=[],[],[]
    rng=np.random.default_rng(1887)
    for a,b,width in edges:
        length=np.linalg.norm(np.subtract(a,b))
        s=unit(np.subtract(b,a))
        inside=s[::-1]*np.array([-1.,1.])
        count=round(length/1.24)
        along=np.linspace(0.,length,count+1)
        sample=a+s*along[:,None]-inside*.095
        coeff=plane[index.nearest(sh.points(sample))]
        grade=coeff[:,1]+(coeff[:,::2]*sample).sum(1)
        assert np.all((grade>6.80)&(grade<7.01))
        # Eased edge, narrow arris along each butt joint and a darker
        # recessed fillet at the foot. No hidden horizontal sheet.
        section=[(-.044,-.119),(-.044,.005),(-.035,.014),
                 (width-.019,.014),(width-.008,.01),(width,.001),(width,-.145)]
        for j in range(count):
            start,end=along[j:j+2]
            c=int(rng.integers(228,256))
            uv=rng.uniform(size=2)
            strips=[]
            for t,recess in [(start,.008),(start+.005,0.),(end-.005,0.),(end,.008)]:
                h=np.interp(t,along,grade)
                offsets=np.array([width_ for width_,y in section])
                p=a+s*t+offsets[:,None]*inside
                heights=np.array([y for _,y in section])+h-recess
                strips.append(np.column_stack((p[:,0],heights,p[:,1])))
            for i,(l,r) in enumerate(zip(strips,strips[1:])):
                for k in range(len(section)-1):
                    quad=np.array([l[k],r[k],r[k+1],l[k+1]])
                    quads.append(quad)
                    st=quad[:,::2].copy()
                    st+=inside*np.maximum(0.,h-quad[:,1,None])
                    texture.append(uv+st/1.24)
                    color=c if i==1 else 158
                    stone.append([color]*3)
    yield panels(axes,anchor,quads,stone,coping(),texture)
