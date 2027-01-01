"""Check Memorial Court against the Stanford Open Campus Map source and the game meshes."""
from pathlib import Path
import sys

import numpy as np
import shapely as sh

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'geo/stanford'))
import memorial_court as c
import burghers
import rodin


def check_ground():
    from gltf import Model, turn, origin
    survey = Model('ground/ground-bundle-png.glb')
    schema = np.dtype([('p','<3f4'),('uv','<2f4'),('c','4u1'),('n','4i1')])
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


if __name__=='__main__':
    check_ground()
    check_walks()
    check_casts()
