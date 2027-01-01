"""Two lateral openings through the west gatehouse of the Inner Quad."""
import numpy as np
import shapely as sh

from court_carving import moulding
from memorial import axes,anchor
from pieces import panels, Pieces
from quad_finishes import lining
from quad_walk import local
from streetscape import faces


# The two surveyed jambs are almost, but not exactly, parallel with the
# church. Follow the tilt of the retained barrel vault all the way up.
depth=66.7776
spring=9.116
centre=-91.849
radius=1.413
top=11.58
base=6.72


def retain(name,vertices,ix):
    """Remove just the two uninterrupted side walls below the spring."""
    if name!='quad_rough_sandstone':
        return ix
    u,y,d=local(vertices[ix]).transpose(2,0,1)
    walls=((abs(u.min(1)+98.31)<.01)&(abs(u.max(1)+89.603)<.01)&
           (abs(y.min(1)-6.881)<.01)&(abs(y.max(1)-top)<.01)&
           (np.abs(np.abs(d-depth)-2.981)<.006).all(1))
    if walls.sum()!=4:
        raise ValueError('West gate jambs changed')
    return ix[~walls]


def stones(name,v,ix,library):
    """Give the exposed rock faces quarry joints continuous around returns."""
    if name not in ('quad_rough_sandstone','quad_north_gateway_rock_field'):
        return v,ix
    p=local(v['p'])
    u,y,d=p[ix].mean(1).T
    normal=np.einsum('ij,kj->ki',axes,v['n'][:,:3])
    k=((abs(u+1.)<144.)&(d>17.)&(d<116.)&(y<18.)&
       (np.abs(normal[ix,1])<5).all(1))
    # The source can use uint16, but the new page of vertex indices
    # starts after its last vertex. Promote before offsetting a face.
    ix=ix.astype(np.int32)
    shared,new=np.unique(ix[k].ravel(),return_inverse=True)
    w=v[shared]
    normal,p=normal[shared],p[shared]
    # A projecting block can have a different horizontal axis on each
    # return. Split at the source normal seams, avoiding stretched end grain.
    horizontal=np.where(abs(normal[:,0])>abs(normal[:,2]),-p[:,2],p[:,0])
    w['uv'][:,0]=horizontal/3.65
    w['uv'][:,1]=-p[:,1]/3.65
    code=library.add(None,moulding('ashlar'),'buildings')
    w['c'][:,:3]=255
    w['c'][:,3]=code%256
    w['n'][:,3]=code//256-64
    ix[k]=new.reshape(-1,3)+len(v)
    return np.concatenate([v,w]),ix


def jamb(x,side):
    return depth+.00028*(x+89.603)-side*2.981


def end_wall(side,profile,street):
    if street:
        lo,hi=-98.31,-89.603
    else:
        lo,hi=-93.299,-89.618
    hole=sh.Polygon(profile)
    piers=sh.box(lo,base,hi,top).difference(hole)
    t=np.array(list(faces(piers)))
    a,b=t[:,1]-t[:,0],t[:,2]-t[:,0]
    face=side if street else -side
    turn=(a[:,0]*b[:,1]-a[:,1]*b[:,0])*face>0
    t[turn]=t[turn,::-1]
    u,y=t.reshape(-1,2).T
    d=jamb(u,side)-(0. if street else side*3.056)
    p=np.column_stack((u,y,d))
    world=np.einsum('ij,jk->ik',p,axes)+anchor
    norm=np.broadcast_to(face*axes[2],world.shape)
    st=np.column_stack((u,-y))/3.66
    yield world,norm,np.arange(len(p)).reshape(-1,3),[255]*3,{**lining(),'uv':st}


def transverse_arch(side):
    # The narrow passage continues through the full thickness of the
    # gateway, with a short, semicircular soffit and square-cut jambs.
    a=np.linspace(np.pi,0.,41)
    arc=np.column_stack((centre+radius*np.cos(a),spring+radius*np.sin(a)))
    profile=np.vstack([[centre-radius,base],arc,[centre+radius,base]])
    for street in (True,False):
        yield from end_wall(side,profile,street)
    u,y=profile.T
    d=jamb(u,side)
    inner=np.column_stack((u,y,d))
    outer=inner-[0.,0.,3.056*side]
    quads=np.stack([outer[:-1],inner[:-1],inner[1:],outer[1:]],axis=1)
    # Keep the direction of the courses at either foot, with radial joints
    # overhead. Same phase across adjacent pieces of the intrados.
    along=np.r_[0.,np.cumsum(np.linalg.norm(np.diff(profile,axis=0),axis=1))]
    st=np.empty((len(quads),4,2))
    st[:,:,0]=quads[:,:,2]/3.66
    st[:,:,1]=-np.stack([along[:-1],along[:-1],along[1:],along[1:]],axis=1)/3.66
    yield panels(axes,anchor,quads[:,::side],[248,246,241],lining(),st[:,::side])


def barrier():
    # Recessed socket, white bands, domed top. Keep both clearances
    # wide enough for a bicycle. Bases follow the cross slope.
    p=Pieces(anchor,axes)
    for i,grade in zip((-1,0,1),(6.954,6.965,6.977)):
        point=(-97.62,depth+1.812*i)
        ink=[49,51,48]
        pale=[228,224,204]
        for a,b,r,color in [
                (-.049,.014,.101,[96,96,90]),(.014,.032,.083,ink),
                (.032,.709,.057,ink),(.709,.757,.057,pale),(.757,.789,.057,ink),
                (.789,.815,.057,pale),(.815,.875,.057,ink)]:
            p.pole(point,grade+a,b-a,r,color,16,caps=False)
        p.pole(point,grade+.875,.021,.057,ink,16,.037)
        p.pole(point,grade+.896,.008,.037,ink,16,.005)
    yield from p.finish()


def passage():
    for side in (-1,1):
        yield from transverse_arch(side)
    yield from barrier()


def bed(x,z,y,rng,cover):
    """Short U-shaped stone returns around the mulch against the gate."""
    span=1.294
    width=.451
    p=Pieces(anchor,axes)
    def section(inset,h):
        pts=[]
        for corner in range(4):
            s,t=[(1,1),(-1,1),(-1,-1),(1,-1)][corner]
            r=.134
            cx=x+(width-r)*s
            cz=z+(span-r)*t
            for a in np.linspace(0.,np.pi*.5,7)+corner*np.pi*.5:
                pts.append((cx+(r-inset)*np.cos(a),y+h,cz+(r-inset)*np.sin(a)))
        return np.array(pts)
    rings=[section(*step) for step in
           [(0.,-.062),(0.,.082),(.012,.095),(.086,.095),(.095,.086),(.095,.039)]]
    for i,(a,b) in enumerate(zip(rings,rings[1:])):
        for j in range(len(a)):
            tone=np.array([192,160,112])*(.964 if i==0 else 1.)
            p.face([a[j-1],a[j],b[j],b[j-1]],tone,'dressed travertine')
    top=rings[-1]
    for i in range(1,len(top)-2,2):
        p.face([top[0],top[i],top[i+1],top[i+2]],[69,45,30],'mulch')
    # Short chips follow the edge inside the shallow bed.
    for u,d,s in rng.uniform([-width+.13,-span+.13,0.],[width-.13,span-.13,1.],(178,3)):
        angle=rng.uniform(-np.pi,np.pi)
        t=np.array([np.cos(angle),0.,np.sin(angle)])
        n=np.array([-t[2],0.,t[0]])
        a=np.array([x+u,y+rng.uniform(.042,.054),z+d])
        c=[112+int(s*52),78+int(s*41),42+int(s*28)] if s>.927 else [89,62,44]
        p.face([a-t*.037-n*.011,a+t*.028-n*.006,
                a+t*.031+n*.011+[0.,.004,0.],a-t*.032+n*.007],c,'mulch')
    if cover:
        # Pale inspection lid in the southern bed.
        at=np.array([x,z+.073])
        p.box(at,.433,.712,y+.035,.031,[91,72,56],finish='brushed metal')
        p.box(at,.415,.693,y+.046,.027,[183,174,147],finish='brushed metal')
        for s in (-1,1):
            p.box(at+[0.,.286*s],.092,.022,y+.064,.012,[79,74,66],finish='brushed metal')
    yield from p.finish()


def doorsteps():
    rng=np.random.default_rng(1896)
    for sign in (-1,1):
        yield from bed(-89.135,depth+sign*4.683,6.865 if sign<0 else 6.893,rng,sign<0)
