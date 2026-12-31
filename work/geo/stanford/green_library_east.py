"""South portal of Green East on Escondido Mall.

Preserve the precast spandrels, the bronze building name above the door,
the deep window surrounds and the adjoining brick wing. The operable pair
rides on its own track between fixed sidelights.
"""
import numpy as np

from green_library_escondido import (
    outward, threshold, south, centre, cement, steel, dark, cuts)
from green_library_site import (
    Library, Z, east, west, coupa, local, world, fine, glass, iron, lamp,
    metal, pane, stone, trim)
from green_library_labels import plaque
from pieces import strip

soil='ground/terrain.glb'
path='ground/ground-bundle-png.glb'
slider=22.904
track=22528.
link=(7.042,12.773)
glass_wall=12.954
garden=(-75.324,-69.902)
rear=-141.17936
window=(2.591,23.887)


def retain(name,material,v,ix,cut):
    """Exact terrain cuts, unglaze the portal and join the wings."""
    if name in (path,soil):
        if name==path and material not in ('ground_a76e1f4d','grass'):
            return v,ix
        if name==soil and material!='grass':
            return v,ix
        xz=local(v['p'])[:,(0,2)]
        if not ((xz[:,0]>15.)&(xz[:,0]<77.)&
                (xz[:,1]>-105.)&(xz[:,1]<-54.)).any():
            return v,ix
        # Ground material batches span campus. Only feed the apron
        # triangles to the four clips and allow room for new vertices.
        q=xz[ix]
        near=((q.max(axis=1)>(22.,-94.))&(q.min(axis=1)<(62.,-66.))).all(axis=1)
        if not near.any():
            return v,ix
        local_ix=ix[near].astype('i8')
        for x0,z0,x1,z1 in cuts:
            v,local_ix=cut(v,local_ix,np.ones(len(local_ix),bool),xz,
                           ((x0,z0),(x1,z1)))
            if len(v)>len(xz):
                more=local(v['p'][len(xz):])[:,(0,2)]
                xz=np.vstack((xz,more))
        return v,np.vstack((ix[~near],local_ix))
    if name==coupa:
        # Open the three serving bays beneath the curved zinc canopy.
        if material not in ('meyer_frame','meyer_closure','meyer_shadeglass'):
            return v,ix
        return cut(v,ix,np.ones(len(ix),bool),local(v['p']),
                   ((65.463,8.526,-114.955),(66.13,9.926,-105.002)))
    if name==east and material=='eastwing_brick_apron':
        return v,ix[:0]
    if name==east and material=='eastwing_door_metal':
        # Keep the doors on the opposite end of the wing.
        x=local(v['p'])[:,0]
        return v,ix[x[ix].min(axis=1)<22.68]
    if name==west:
        if material!='bing_sol_brick' and material!='bing_sol_bronze' and not (
                material or '').startswith('bing_sol_warm_'):
            return v,ix
        v,ix=cut(v,ix,np.ones(len(ix),bool),local(v['p']),
                 ((glass_wall-.126,6.979,garden[0]),(13.257,10.046,garden[1])))
    elif name==east:
        if material not in ('eastwing_glass_atlas','green_bronze_anodized_frame',
                            'green_precast_cream_estimate','eastwing_precast_reveal'):
            return v,ix
        xyz=local(v['p'])
        if material=='eastwing_glass_atlas':
            # Adjacent iron sash bars are part of a separate bronze mesh.
            tri=xyz[ix]
            x,y,z=tri.min(axis=1).T
            a,b,c=tri.max(axis=1).T
            clear=(x>22.746)&(a<22.836)&(b<9.83)&(z> -90.01)&(c< -75.934)
            clear|=(x>window[0])&(a<window[1])&(b<10.011)&(z>rear-.011)&(c<rear+.011)
            ix=ix[~clear]
        if material in ('eastwing_glass_atlas','green_bronze_anodized_frame'):
            v,ix=cut(v,ix,np.ones(len(ix),bool),xyz,
                     ((22.63,6.979,-81.372),(23.476,9.147,-77.357)))
    else:
        return v,ix
    # Open the existing overlap between Green East and the Bing Wing.
    return cut(v,ix,np.ones(len(ix),bool),local(v['p']),
               ((link[0],6.526,-79.466),(link[1],9.722,-77.274)))


def frame(p,x,mid,width,bottom,h,depth,light=True):
    for sign in (-1.,1.):
        p.block(x,mid+sign*.5*(width-.062),depth,.062,bottom,h,dark,metal)
    for y,size in ((bottom,.089),(bottom+h-.083,.083)):
        p.block(x,mid,depth,width-.122,y,size,dark,metal)
    if light:
        p.face(strip((x,mid+width*.5-.061),(x,mid-width*.5+.061),
                     bottom+.088,h-.17),pane,glass)


def doors():
    # Both active leaves sample the same movement sensor. A positive
    # slide follows the right edge of the entrance, toward negative z.
    x,_,z=world((slider,threshold,centre))
    for sign in (-1.,1.):
        p=Library()
        mid=centre-sign*.506
        frame(p,slider,mid,1.008,threshold+.014,2.066,.071)
        p.block(slider,mid,.092,.96,threshold+.827,.046,(132,131,117),metal)
        p.block(slider,mid,.085,.928,threshold+.071,.083,steel,metal)
        pull=centre-sign*.116
        for side in (-1,1):
            for h in (.882,1.311):
                p.wire((slider,threshold+h,pull),(slider+side*.107,threshold+h,pull),
                       .014,steel,fine,6)
            p.pole((slider+side*.107,pull),threshold+.796,.591,.019,steel,
                   7,caps=False,finish=fine)
        for pos,n,ix,rgb,mat in p.finish():
            tag=np.array([sign*(x+track),z+track])
            yield pos,n,ix,rgb,dict(mat,uv=np.broadcast_to(tag,(len(pos),2)))


def entrance(p):
    bottom=threshold
    for a,b in ((-89.978,-83.151),(-82.793,-81.355),(-77.371,-75.964)):
        p.face(strip((south,b),(south,a),7.043,2.781),pane,glass)
    p.face(strip((south,-77.363),(south,-81.368),9.144,.673),pane,glass)
    for sign in (-1,1):
        q=centre+sign*1.512
        frame(p,south,q,.985,bottom,2.093,.071)
        p.block(south,q,.087,.937,bottom+.827,.046,dark,metal)
        p.block(slider,centre+sign*1.979,.126,.097,bottom,2.165,dark,metal)
    p.block(slider,centre,.194,4.144,9.091,.184,(75,68,59),metal)
    p.block(slider+.098,centre,.026,4.042,9.207,.038,steel,fine)
    p.block(slider+.109,centre,.06,.322,9.109,.08,(33,34,35),trim)
    p.block(slider+.141,centre,.016,.047,9.145,.014,(80,168,130),trim)
    p.block(slider,centre,.223,4.116,bottom-.014,.031,steel,fine)
    plaque(p,(south+.062,-82.174),outward,.461,8.226,.204,'address')
    plaque(p,(south-.056,-76.614),Z,.49,9.31,.214,'exit')
    for z in (-88.7,-85.431,-82.192,-79.365,-76.864):
        p.pole((23.436,z),9.824,.033,.129,iron,10,finish=fine)
        p.pole((23.436,z),9.817,.019,.096,(239,224,195),10,finish=lamp)
    # A thin charcoal scraper mat and two brushed threshold strips.
    p.slab(24.14,centre,2.026,3.455,7.031,(86,82,78))
    for j in range(16):
        p.slab(23.203+j*.123,centre,.028,3.442,7.034,(66,64,61))
    p.block(23.426,-83.265,1.486,14.59,6.637,.366,cement,stone)
    # Deep returns meet the original spandrel. Extend the exposed sill
    # down to grade on the two sides of the level apron.
    p.block(23.374,-76.097,1.343,.321,5.37,1.644,cement,stone)


def surround():
    p=Library()
    entrance(p)
    yield from p.finish()
