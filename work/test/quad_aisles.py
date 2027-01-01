"""Check the side walks against the source Quad mesh, in metres."""
from itertools import chain
import json
from pathlib import Path
import subprocess

import numpy as np
import shapely as sh

from quad_gallery import parts
import court_portal
from memorial import anchor, axes
import quad_aisles
import quad_bays
import quad_benches
import quad_clock
import quad_cloisters
import quad_eaves
import quad_fittings
import quad_openings
import quad_palms
import quad_walk
from underlay import surface_mesh


def assembly(mesh):
    for p,n,f,rgb,mat in mesh:
        assert np.isfinite(p).all() and np.isfinite(n).all()
        assert np.isfinite(rgb).all() and np.shape(rgb) in ((3,),p.shape)
        if 'uv' in mat:
            assert mat['uv'].shape==(len(p),2) and np.isfinite(mat['uv']).all()
        tris=p[f]
        direction=np.cross(tris[:,1]-tris[:,0],tris[:,2]-tris[:,0])
        assert np.all(np.einsum('ij,ij->i',direction,n[f[:,0]])>1.e-10),mat['name']
        yield quad_walk.local(tris)


def grounds():
    floor=np.concatenate(list(assembly(chain(quad_aisles.pavement(),quad_cloisters.ground()))))
    p,g,_=surface_mesh(floor)
    field=sh.union_all(p)
    assert sh.area(p).sum()-field.area<1.e-5
    for lane in quad_aisles.aisles.values():
        lo,hi=sorted([lane.sign*(lane.start+.1),lane.sign*(lane.finish-.2)])
        assert field.buffer(.0001).covers(sh.box(lo,64.61,hi,68.8))
    # Bound the height error from the shared seating plan, also checking
    # that the renderer and the scene agree about each orientation.
    root=Path(__file__).resolve().parents[1]
    plan=json.loads((root/'geo/stanford/quad-seats.json').read_text())
    assert np.allclose(plan['frame'],np.r_[anchor[::2],axes[0,::2]],atol=.00001,rtol=0.)
    placement=list(quad_benches.rows())
    assert len(placement)==16
    for x,d,north,y in placement:
        j=sh.contains_xy(p,x,d)
        assert j.sum()==1 and abs(g[j][0]@[x,1.,d]-y)<.01
        assert (d-67.)*north>3.
    return field


def original(field):
    kept=[]
    tiles=[]
    for _,name,v,ix in parts(court_portal.hall):
        ix=court_portal.retain(name,v['p'],ix)
        v,ix=quad_openings.retain(name,v,ix)
        if name=='quad_walk_tiles':
            t=v['p'][ix]
            tiles.extend(quad_walk.local(t[~quad_walk.inner(t)]))
        kept.append(quad_walk.local(v['p'][ix]))
    # The 30 mm double layer in two returns was only visible while
    # moving. Check the full overlap, allowing for float32 rounding.
    overlap=field.intersection(sh.union_all(sh.polygons(np.asarray(tiles)[:,:,::2])))
    assert overlap.area<.002,overlap.area
    print('Total overlap with old gallery tiles %.6f m²'%overlap.area)
    return kept


def clear_paths(blocks):
    # Project all the obstructions in the walking volume, including
    # surviving window frames and new fittings. Do not include lintels.
    t=np.concatenate(blocks)
    y=t[:,:,1]
    inside=(y.max(1)>7.32)&(y.min(1)<9.066)
    centres=t.mean(1)
    inside&=(np.abs(np.abs(centres[:,0])-117.)<38.)
    # Also keep any large triangles with an outlying centre.
    inside|=(np.ptp(t[:,:,0],axis=1)>25.)&(y.min(1)<9.066)&(y.max(1)>7.32)
    footprints=sh.polygons(t[inside,:,::2])
    paths=[]
    for a,b in quad_cloisters.tunnels():
        paths.append(sh.LineString([(a.u,a.d-.7),(b.u,b.d+.7)]).buffer(.89))
    assert len(paths)==8
    for u0,u1 in [(-115.85,-116.83),(114.55,113.82)]:
        paths.append(sh.LineString([(u0,18.),(u1,118.)]).buffer(.88))
    for lane in quad_aisles.aisles.values():
        s=lane.stations()
        paths.append(sh.LineString(np.c_[s*lane.sign,lane.depth(s)]).buffer(.417,cap_style=2))
    route=sh.union_all(paths)
    hit=sh.intersects(footprints,route)
    assert not hit.any(),sh.total_bounds(footprints[hit])
    points=json.loads(subprocess.check_output(['node','test/quadSeats.mjs','--points'],
                                              cwd=Path(__file__).resolve().parents[1]))
    assert len(points)==28
    u,y,d=quad_walk.local(np.array(points)).T
    tree=sh.STRtree(footprints)
    assert not len(tree.query(sh.points(u,d),predicate='dwithin',distance=.29)[0])
    assert sum(len(r) for r in quad_palms.ranks.values())==24
    print('Four courts, 16 benches, 24 palms and both gates checked')


if __name__=='__main__':
    original_mesh=original(grounds())
    pieces=chain(quad_bays.arcades(),quad_cloisters.structure(),quad_eaves.complete(),
                 quad_clock.gateway(),quad_fittings.street(),quad_benches.furniture())
    clear_paths(original_mesh+list(assembly(pieces)))
