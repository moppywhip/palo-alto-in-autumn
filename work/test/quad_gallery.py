"""Check fit, grades, and the metal inlays for the Inner Quad without a GPU."""
from collections import Counter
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
import quad_gardens as gardens
import quad_walk as walk
import quad_aisles as aisles
import quad_lamps as lamps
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
    removed=Counter()
    parcels=[]
    paths=[]
    for i,name,v,ix in parts('ground/ground-bundle-png.glb'):
        kept=gardens.remove(i,name,v['p'],ix)
        if len(kept)!=len(ix):
            removed[name]+=len(ix)-len(kept)
        if i in (999,1007) and name=='ground_3abfe81c':
            p=walk.local(v['p'][aisles.retain(i,v,ix)])
            u,y,d=p.mean(axis=1).T
            paths.extend(p[(abs(abs(u)-97.)<13.)&(abs(d-66.)<11.)])
        if i in (272,273,274,275) and name=='ground_6f3fddde':
            parcels.append(v['p'][ix])
    # Several older globe and pole meshes share materials and indices
    # with the lamp standards outside the Quad.
    assert removed=={'ground_cf5abbcb':16*(576+68)+8320,'ground_1bbe343b':12800,
                     'ground_1e0ebc4e':2088,'ground_1dcc1d35':1648,
                     'ground_361fb50d':1558,'ground_ab3b29c0':1366}
    assert len(parcels)==4
    square=[]
    for p,n,f,rgb,mat in gardens.paving(parcels):
        assert n[:,1].min()>.98
        square.extend(p[f].astype('f'))
    assert len(square)>2000
    def paving(t):
        return sh.union_all(sh.polygons(np.asarray(t)[:,:,::2]))
    stairs=paving(walk.local(floor))
    for p,n,f,rgb,mat in aisles.pavement():
        assert n[:,1].min()>.99
        if mat['name']=='gallery blacktop':
            paths.extend(walk.local(p[f].astype('f')))
    approaches=paving(paths)
    inner=paving(walk.local(np.asarray(square)))
    assert len(inner.interiors)==8
    for c in gardens.beds.values():
        assert abs(sh.Point(c).distance(inner)-9.233)<.003
    assert inner.covers(sh.Point(gardens.centre).buffer(4.58))
    assert approaches.intersection(stairs).area<.002
    plan=sh.union_all([stairs,approaches,inner]).buffer(.0004)
    for lo,hi in [(-103.,-86.),(85.,100.)]:
        assert plan.covers(sh.box(lo,64.69,hi,68.76))
    print('Continuous paving through the west and east gates')
    return np.asarray(square)



def check_beds():
    globes=[]
    floodlights=0
    for p,n,f,_,mat in lamps.courtyard():
        assert np.isfinite(p).all() and np.all(np.linalg.norm(n,axis=-1)>.99)
        if mat['name']==lamps.glass:
            u,y,d=walk.local(p).T
            globes.append([u.mean(),d.mean()])
            assert abs(y.max()-gardens.mulch-3.233)<.0003
        if mat['name']=='stadium floodlight':
            floodlights+=1
    assert floodlights==6 and len(globes)==32
    for c in gardens.beds.values():
        assert np.all(np.linalg.norm(c+lamps.offsets[:,None,:]-np.array(globes),axis=2).min(1)<.0002)
    # All eight soil discs meet their stone headwalls. Verify each
    # block's outward face and the upper, level coping separately.
    walls=list(gardens.walls())
    assert len(walls)==16
    for c,(p,n,f,_,_),wall in zip(gardens.beds.values(),walls[::2],walls[1::2]):
        rim=walk.local(p)[:-1]
        assert np.allclose(rim[:,1],gardens.mulch)
        r=np.linalg.norm(rim[:,::2]-c,axis=1)
        assert np.allclose(r,gardens.radius-.354)
        p,n,f,rgb,mat=wall
        surface=p[:,1]>gardens.grade+.3239
        assert np.all(n[surface,1]>.52)
        assert np.all(np.isfinite(mat['uv']))
        assert len(f)==48*6*11*2
        local=walk.local(p)[:,::2]
        assert np.linalg.norm(local-c,axis=1).max()<=gardens.radius+.0001
    p,n,f,_,_=next(gardens.fingado())
    assert n[p[:,1]>gardens.mulch+.793,1].min()>.45
    assert len(f)==186
    print('8 stone circles, 32 globes, 6 pairs of floodlights and memorial bench')


def check_nursery():
    import grove
    from quad_nursery import habits
    planting_species=set(habits)|{"beargrass","ponytail","cordyline","young cordyline"}
    import quad_planting as planting
    models=grove.models(Model(grove.geometry),grove.atlas()[1])
    keys={t[0]:j for j,t in enumerate(models)}
    rows=grove.locations(keys,(-3780,-1170,-200,2860),models)
    grove.hoover.shape_crowns(models,rows)
    grove.memorial_room.train_garden(models,rows)
    planting.train_crowns(models,rows)
    assert len(models)<=256 and int(max(rows[:,7]))<len(models)
    for label,h,radius,levels in models:
        if not label.startswith(('quad ','garden ')):
            continue
        for v,f in levels:
            assert np.isfinite(v['p']).all() and np.isfinite(v['uv']).all()
            assert f.min()>=0 and f.max()<len(v)<65536 and len(f)%2==0
            assert np.linalg.norm(v['n'][:,:3].astype(float),axis=1).min()>124
            assert np.linalg.norm(v['p'][:,::2],axis=1).max()<=radius+.001
            wood=v['uv'][(v['n'][:,3]&8)==0]
            if len(wood) and label[5:] in planting_species:
                # A missing UV dimension made the bole a set of long stripes.
                assert np.ptp(wood[:12,0])>.64 and (wood[:,1]<0).mean()>.38
    plan=walk.local(rows[:,:3])[:,::2]
    square=(abs(plan[:,0])<80.)&(plan[:,1]>40.)&(plan[:,1]<94.)
    roots=plan[square]
    plants=rows[square]
    assert np.allclose(plants[:,1],gardens.mulch)
    visited=np.zeros(len(roots),bool)
    bulb=np.column_stack((lamps.offsets[:,0],np.full(4,3.041),lamps.offsets[:,1]))
    coverage=0
    for number,c in gardens.beds.items():
        within=np.linalg.norm(roots-c,axis=1)<8.86
        assert within.sum()>350
        visited|=within
        for label,u,d,height,reach in planting.roster[number]:
            i,=np.flatnonzero(np.linalg.norm(roots-c-[u,d],axis=1)<.001)
            x,y,z,scale,a,b,t,tag=plants[i]
            name,h,r,_=models[int(tag)]
            assert name.removeprefix('garden ') in (label,'quad '+label)
            assert abs(h*scale-height)<.001 and abs(r*np.hypot(a,b)-reach)<.001
            coverage+=1
        for i in np.flatnonzero(within):
            x,y,z,scale,a,b,t,tag=plants[i]
            name,h,r,levels=models[int(tag)]
            transform=np.einsum('ij,jk->ik',np.array([[a,b],[-b,a]]),memorial.axes[::2,::2].T)
            at=roots[i]-c
            span=r*np.hypot(a,b)
            if h*scale<2.4:
                assert np.linalg.norm(at)+span<8.84
                continue
            for v,f in levels:
                p=v['p'].astype(float)
                p[:,1]*=scale
                p[:,::2]=at+np.einsum('ij,jk->ik',p[:,::2],transform)
                foot=p[p[:,1]<=.128]
                assert np.linalg.norm(foot[:,::2],axis=1).max(initial=0.)<8.845
                for lamp in bulb:
                    if np.linalg.norm(at-lamp[::2])>span+.29:
                        continue
                    assert np.linalg.norm(p-lamp,axis=1).min()>.235,(number,name)
    assert visited.all() and coverage==101
    print('Checked',len(plants),'roots in the Quad including',coverage,'individually placed specimens')


if __name__=='__main__':
    check_beds()
    check_nursery()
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
