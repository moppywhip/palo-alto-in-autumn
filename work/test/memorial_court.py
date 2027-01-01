"""Check Memorial Court against the Stanford Open Campus Map source and the game meshes."""
from pathlib import Path
import sys

import numpy as np
import shapely as sh

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'geo/stanford'))
import memorial_court as c
import burghers
import rodin
import court_portal


schema = np.dtype([('p','<3f4'),('uv','<2f4'),('c','4u1'),('n','4i1')])


def check_ground():
    from gltf import Model, turn, origin
    survey = Model('ground/ground-bundle-png.glb')
    interior = c.cut.buffer(-.001)
    total = 0.
    x0,z0,x1,z1 = c.cut.bounds
    for node,part,material in survey.parts():
        data,ix = survey.arrays(part)
        if not len(ix):
            continue
        p = np.einsum('ij,jk->ik',data['POSITION'],turn)+origin+[0.,6.8,0.]
        x,y,z = p.T
        if x.min()>x1 or x.max()<x0 or z.min()>z1 or z.max()<z0:
            continue
        near = ix[(x[ix].min(1)<x1)&(x[ix].max(1)>x0)&(z[ix].min(1)<z1)&(z[ix].max(1)>z0)]
        if not len(near):
            continue
        buf = np.zeros(len(p),schema)
        buf['p'] = p
        buf['n'] = 23
        buf['c'] = 82
        v,kept = c.excavate(node,buf,near)
        before = sh.polygons(buf['p'][near][:,:,[0,2]])
        after = sh.polygons(v['p'][kept][:,:,[0,2]])
        inside = sh.area(sh.intersection(interior,after)).sum()
        removed = sh.area(before).sum()-sh.area(after).sum()
        area = sh.area(sh.intersection(c.cut,before)).sum()
        total += removed
        assert (v['n']==23).all() and (v['c']==82).all()
        assert inside < 1.e-6, (node, material.get('name'), inside)
        assert abs(removed-area)<.001, (node, removed, area)
    assert total>2800.


def check_walks():
    # Test the triangles as delivered to the renderer. A union alone can
    # miss duplicate strips at the edges of the formerly separate paths.
    pieces = []
    paths = []
    for p,n,ix,color,mat in c.paving():
        v = c.local(p)
        assert np.min(n[:,1])>.999
        assert np.max(abs(v[:,1]-c.height(*v[:,::2].T)))<.0001
        shape = sh.polygons(v[ix][:,:,[0,2]])
        pieces.extend(shape)
        if mat['name'] not in ('planting earth','court lawn'):
            assert np.isfinite(mat['uv']).all() and len(mat['uv'])==len(p)
            paths.extend(shape)
    cover = sh.union_all(pieces)
    assert c.plan.symmetric_difference(cover).area < 1.e-6
    assert abs(sh.area(pieces).sum()-cover.area) < 1.e-6
    paving = sh.union_all(paths).buffer(.0001)
    assert paving.contains(sh.box(-1.77,111.1,1.77,190.84))
    assert paving.contains(sh.box(-19.65,146.49,19.65,148.75))
    print('Continuous Memorial Court paving and planting, %.2f m²' % cover.area)


def check_casts():
    asset = rodin.asset('Calais.glb')
    bases = []
    for v,n,ix,rgb,mat in burghers.casts(asset):
        assert np.isfinite(v).all() and np.isfinite(rgb).all()
        assert np.max(abs(np.linalg.norm(n,axis=1)-1.))<.00001
        # Every directed edge has exactly one opposite, even around
        # the holes between hands and the key and between drapery folds.
        edges = ix[:,[[0,1],[1,2],[2,0]]].reshape(-1,2).astype('i8')
        a,b = edges.T
        assert np.array_equal(np.sort(a*len(v)+b),np.sort(b*len(v)+a))
        assert len(np.unique(a*len(v)+b))==len(a)
        p = c.local(v)
        h = p[:,1]-c.height(*p[:,::2].T)
        assert -.02<h.min()<0 and 1.90<h.max()<2.12
        assert c.pad.contains(sh.MultiPoint(p[:,::2]).convex_hull)
        bases.append(sh.MultiPoint(p[h<.01,::2]).convex_hull)
    assert len(bases)==6
    frames = []
    for i,(v,n,ix,rgb,mat) in enumerate(burghers.tablets(asset)):
        assert np.min(n[:,1])>0
        if i%4==3:
            frame = sh.MultiPoint(c.local(v)[:,::2]).convex_hull
            assert c.pad.contains(frame)
            assert all(frame.distance(g)>.045 for g in bases+frames)
            frames.append(frame)
    assert len(frames)==7
    print('Six closed sculptures and seven clear, upward-facing frames')


def no_double_faces(t):
    # Shared edges are expected, area in common on the same oriented
    # plane is not. Test the entire passage, including the fluted posts.
    from collections import defaultdict
    planes = defaultdict(list)
    n = np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])
    n /= np.linalg.norm(n,axis=1,keepdims=True)
    d = np.einsum('ij,ij->i',n,t[:,0])
    for i,row in enumerate(np.column_stack((n,d)).round(6)):
        planes[tuple(row)].append(i)
    for plane,ids in planes.items():
        if len(ids)<2:
            continue
        axis = int(np.argmax(abs(n[ids[0]])))
        faces = sh.polygons(np.delete(t[ids],axis,axis=2))
        a,b = sh.STRtree(faces).query(faces)
        a,b = a[a<b],b[a<b]
        overlap = sh.area(sh.intersection(faces[a],faces[b]))
        assert (overlap<2.e-7*abs(plane[axis])).all(),plane


def check_entrances():
    from gltf import Model, turn, origin
    p = court_portal
    stone = []
    tiles = []

    def local(v):
        return np.einsum('...i,ji->...j',v-p.datum,p.frame)

    for v,n,ix,_,mat in p.passage():
        assert np.isfinite(v).all() and np.isfinite(n).all()
        assert np.max(abs(np.linalg.norm(n,axis=1)-1.))<1.e-6
        if 'uv' in mat:
            assert len(mat['uv'])==len(v) and np.isfinite(mat['uv']).all()
        t = v[ix]
        area = np.cross(t[:,1]-t[:,0],t[:,2]-t[:,0])
        assert (np.sum(n[ix[:,0]]*area,axis=1)>1.e-10).all()
        stone.append(local(t))
        if mat['name']=='gallery paving' or (mat['name']=='gallery granite' and n[0,1]>.5):
            assert n[:,1].min()>.999
            tiles.extend(sh.polygons(stone[-1][:,:,[0,2]]))

    no_double_faces(np.concatenate(stone))
    paved = sh.union_all(tiles)
    assert abs(sh.area(tiles).sum()-paved.area)<1.e-6
    assert paved.buffer(.0001).contains(sh.box(-88.4,-3.57,88.4,-.1).difference(
        sh.box(-18.46,-3.65,18.46,-3.55)))
    core = paved.buffer(-.0005)
    source = Model(p.hall)
    for _,prim,material in source.parts():
        a,ix = source.arrays(prim)
        name = material['name']
        v = np.einsum('ij,jk->ik',a['POSITION'],turn)+origin+[0.,6.8,0.]
        ix = p.retain(name,v,ix)
        if name=='quad_walk_tiles':
            buf = np.zeros(len(v),schema)
            buf['p'] = v
            buf,ix = p.clear_walk(buf,ix)
            v = buf['p']
            q = sh.polygons(local(v[ix])[:,:,[0,2]])
            assert sh.area(sh.intersection(q,core)).sum()<1.e-6
            assert sh.union_all([*q,paved]).buffer(.0005).contains(sh.box(-28.,-2.54,28.,-.36))
        stone.append(local(v[ix]))

    # Slice the delivered mesh at shoulder height and check a full-width
    # walking lane through each of the ten openings and both end walls.
    t = np.concatenate(stone)
    mask = (t[:,:,1].min(1)<8.41)&(t[:,:,1].max(1)>8.41)
    a = t[mask]
    b = a[:,[1,2,0]]
    dy = b[:,:,1]-a[:,:,1]
    cut = (8.41-a[:,:,1])/np.where(dy==0.,1.e-8,dy)
    points = (a+(b-a)*cut[:,:,None])[(cut>0.)&(cut<=1.)]
    lines = sh.linestrings(points[:,::2].reshape(-1,2,2))
    for x,r in ((0.,2.88),(7.2,2.12),(16.18,1.41)):
        for s in (-1,1):
            assert not sh.intersects(lines,sh.box(s*x-r,-4.5,s*x+r,4.5)).any()
    assert not sh.intersects(lines,sh.box(-30.,-2.443,30.,-.428)).any()
    print('Five clear bays per elevation, joined arcade and no duplicate facing surfaces')


if __name__=='__main__':
    check_ground()
    check_walks()
    check_casts()
    check_entrances()
