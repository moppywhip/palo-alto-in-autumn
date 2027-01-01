"""Check fit, grades, and the metal inlays for the Inner Quad without a GPU."""
from pathlib import Path
import sys

import numpy as np
import shapely as sh

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'geo/stanford'))
from bake import V,Library,convert,rotation
import court_portal
from gltf import Model
import memorial
import quad_gateway as gate
import quad_walk as walk
from underlay import surface_mesh


def parts(file):
    m=Model(file)
    for i,prim,material in m.parts():
        a,ix=m.arrays(prim)
        v=np.zeros(len(a['POSITION']),V)
        v['p']=convert(a['POSITION'])
        v['n'][:,:3]=np.rint(np.einsum('ij,jk->ik',a['NORMAL'],rotation)*126)
        yield i,material.get('name'),v,ix


def check_wall(name,v,ix,library):
    kept=gate.retain(name,v['p'],ix)
    if name=='quad_rough_sandstone':
        assert len(ix)-len(kept)==4
    w,faces=gate.stones(name,v,kept,library)
    # Recharting the large rock meshes used to wrap uint16 indices.
    assert np.array_equal(v['p'][kept],w['p'][faces])
    assert np.array_equal(v['n'][kept,:3],w['n'][faces,:3])


def check_plaques(v,ix):
    v,ix=court_portal.clear_walk(v,ix)
    t=v['p'][ix]
    panels=[]
    bronze=[]
    for pos,n,f,_,mat in walk.floor(t[walk.inner(t)]):
        if mat['name']=='granite curb':
            assert n[:,1].min()>=-1.e-6
            continue
        normal=n[f[:,0]]
        assert (normal[:,1]>.8).all()
        panels.append(pos[f])
        if 'bronze' in mat['name']:
            assert (normal[:,1]>.995).all()
            assert np.all((mat['uv']>=-1.e-9)&(mat['uv']<=1.+1.e-9))
            bronze.append(pos[f])
    # Check after float32 conversion. The positions at this distance
    # from the world origin can round by a fraction of a millimetre.
    def shapes(items):
        return sh.polygons(walk.local(np.concatenate(items))[:,:,::2])
    casts=sh.union_all(shapes(bronze))
    assert len(walk.markers)==136
    uncovered=sh.area(sh.difference(walk.markers,casts))
    assert np.max(uncovered)<.0001
    joined=shapes(panels)
    plan=sh.union_all(joined)
    assert sh.area(joined).sum()-plan.area<.001
    assert plan.buffer(.0003).covers(sh.box(-92.65,27.36,-13.62,29.11))
    assert plan.buffer(.0003).covers(sh.box(-92.76,28.,-90.59,102.7))
    print('135 class years plus the centennial inlaid in',round(plan.area),'square metres of paving')
    return np.concatenate(panels)


def check_grade(surfaces):
    # Bound the entire overlap rather than sampling only the vertices.
    # Both the soil and the tile grade are planar on each face.
    floor,grade,_=surface_mesh(surfaces)
    f=sh.STRtree(floor)
    low=1.
    for _,name,v,ix in parts('ground/sol-land-memorial-court-terrain-00.glb'):
        if name!='grass':
            continue
        memorial.undercourt(v['p'])
        earth,plane,_=surface_mesh(v['p'][ix])
        m,k=f.query(earth,predicate='intersects')
        if not len(k):
            continue
        xz,owner=sh.get_coordinates(sh.intersection(floor[k],earth[m]),return_index=True)
        d=(grade[k]-plane[m])[owner]
        low=min(low,np.min((xz*d[:,::2]).sum(1)+d[:,1]))
    assert .008<low<.1,low
    print('Minimum clearance above terrain',round(low*1000,2),'mm')


def check_thresholds(library,floor):
    square=[]
    paths=[]
    for i,name,v,ix in parts('ground/ground-bundle-png.glb'):
        if i in (999,1007) and name=='ground_3abfe81c':
            walk.approach(i,v)
            p=walk.local(v['p'][ix])
            u,y,d=p.mean(axis=1).T
            paths.extend(p[(abs(abs(u)-97.)<13.)&(abs(d-66.)<11.)])
        if i in (272,273,274,275) and name=='ground_6f3fddde':
            walk.square(v,library)
            square.extend(v['p'][ix])
    assert len(square)>2000
    def paving(t):
        return sh.union_all(sh.polygons(np.asarray(t)[:,:,::2]))
    stairs=paving(walk.local(floor))
    approaches=paving(paths)
    inner=paving(walk.local(np.asarray(square)))
    assert approaches.intersection(stairs).area<.002
    plan=sh.union_all([stairs,approaches,inner]).buffer(.0004)
    for lo,hi in [(-103.,-86.),(85.,100.)]:
        assert plan.covers(sh.box(lo,64.69,hi,68.76))
    print('Continuous paving through the west and east gates')
    return np.asarray(square)


if __name__=='__main__':
    library=Library()
    gallery=None
    for _,name,v,ix in parts(court_portal.hall):
        ix=court_portal.retain(name,v['p'],ix)
        if name=='quad_walk_tiles':
            gallery=check_plaques(v,ix)
        if name in ('quad_rough_sandstone','quad_north_gateway_rock_field'):
            check_wall(name,v,ix,library)
    assert gallery is not None
    plaza=check_thresholds(library,gallery)
    check_grade(np.concatenate([gallery,plaza]))
