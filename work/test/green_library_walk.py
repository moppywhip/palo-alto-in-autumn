"""Focused geometry checks for Green Library without a campus bake.

Set STANFORD_SOURCE to the Open Campus Map 1.0 cache used by the game.
Use the same contact tests as the Anderson walk, with the Bing Wing's
two floors, retained exterior triangles and draped paving.
"""
from pathlib import Path
import json
import subprocess
import sys

import numpy as np

sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'geo/stanford'))
import andersonWalk as foot
import green_library as library
from gltf import Model, turn, origin
from green_library_site import (
    arches, entry, upper, fountain, landing, west, east, coupa, rotunda,
    local, world, survey)
from green_library_front import portal, crothers, knee, north_end
from green_library_inside import steps
from green_library_escondido import threshold, low, high, centre
from green_library_east import slider, track

schema=np.dtype([('p','<3f4'),('uv','<2f4'),('c','4u1'),('n','4i1')])
ornament=foot.ornament|{'carved travertine'}


def surveyed(models):
    # Only read primaries that cross the court, both wings or their walks.
    for path in models:
        src=Model(path)
        for index,part,material in src.parts():
            arrays,ix=src.arrays(part)
            if not len(ix):
                continue
            xyz=np.einsum('ij,jk->ik',arrays['POSITION'],turn)+origin+[0.,6.8,0.]
            level=0
            if path.startswith('ground/'):
                level=1 if 'terrain'in path else 2
                x,y,z=local(xyz).T
                near=(x>-52.)&(x<94.)&(z>-156.)&(z<59.)
                ix=ix[near[ix].any(axis=1)]
                if not len(ix):
                    continue
            v=np.zeros(len(xyz),schema)
            v['p']=xyz
            v['c']=123
            v['n']=61
            if 'TEXCOORD_0' in arrays:
                v['uv']=arrays['TEXCOORD_0']
            key=material.get('name')
            v,ix=library.retain(path,key,v,ix)
            assert (v['c']==123).all() and (v['n']==61).all()
            assert np.isfinite(v['uv']).all() and np.isfinite(v['p']).all()
            if len(ix):
                t=local(v['p'].astype(float))[ix]
                if key in library.ironbarks:
                    lane=(t>[-29.12,11.58,-66.88])&(t<[-16.5,20.8,-12.8])
                    assert not lane.all(axis=2).any(),key
                yield key,level,t


class Scene:
    def __init__(self):
        self.items=[]
        self.panels=set()
        self.slides=set()
        self.triangles=0

    def overlay(self,model,geometry,category,label):
        for pos,n,ix,rgb,mat in geometry:
            assert np.isfinite(pos).all() and np.isfinite(n).all(),label
            assert ix.min()>=0 and ix.max()<len(pos),label
            assert np.min(np.linalg.norm(n[np.unique(ix)],axis=1))>.985,label
            key=mat['name']
            self.triangles+=len(ix)
            if key in ornament:
                continue
            p=pos.astype('f')
            if 'uv' in mat:
                assert np.isfinite(mat['uv']).all(),label
                a,b=np.float32(mat['uv'][0])
                if b>track and abs(a)>2048:
                    self.slides.add((a,b))
                    pivot=np.array([abs(a)-track,b-track])
                    anchor=world((slider,threshold,centre))[[0,2]]
                    assert np.max(abs(pivot-anchor))<.002
                    p[:,[0,2]]+=np.sign(a)*1.067*np.array((.40204550,.91561969))
                elif b>2048 and abs(a)>2048:
                    # At body contact both leaves are at full swing.
                    self.panels.add((a,b))
                    pivot=np.array([abs(a)-4096,b-4096])
                    theta=np.sign(a)*1.559
                    cs,sn=np.cos(theta),np.sin(theta)
                    p[:,[0,2]]=pivot+np.einsum('ij,jk->ik',p[:,[0,2]]-pivot,
                                                 ((cs,-sn),(sn,cs)))
            self.items.append((key,2 if category=='ground' else 0,local(p.astype(float))[ix]))


def scene():
    s=Scene()
    for name in library.halls:
        library.install(s,name)
    models=(west,east,coupa,'ground/terrain.glb',
            'ground/sol-land-memorial-court-terrain-00.glb','ground/ground-bundle-png.glb')
    s.items.extend(surveyed(models))
    w=foot.Walk(s.items)
    assert (w.tier==(w.name==landing)).all()
    return s,w


def west_walks():
    spawn=(-.159,22.77)
    for x,z in ((-.16,42.8),):
        for s in (-1.,1.):
            yield 'court',[(x,z),(s*4.415,38.21),(s*5.228,32.283),(s*4.391,26.712),spawn],6.217
    for mid in arches:
        for d in portal:
            x=mid+d
            yield 'door', [spawn,(0.,12.15),(x,8.35),(x,1.779),(x,-3.987)],6.215
    yield 'north ramp',[(crothers,north_end-.042),(crothers,knee),(-29.335,knee),
                        (-16.588,-.246),(-13.081,-.223),(-1.58,-.222)],survey()(crothers,north_end)+.045
    yield 'covered link', [(-1.58,-.222),(16.2,-.317),(30.954,-.349),
                           (30.934,-5.176),(30.933,-12.547)],entry


def inside():
    yield 'desk',[(-1.59,-3.916),(-4.825,-4.425),(-4.954,-9.213),
                  (-1.27,-11.445),(0.,-15.575)],entry
    yield 'stair',[(0.,-15.575),(0.,-34.921)],entry
    yield 'crossing',[(0.,-34.921),(0.,-39.434),(-1.649,-40.516),
                      (-2.035,rotunda),(-10.514,rotunda),(-20.076,rotunda)],upper
    yield 'portico',[(0.,-34.921),(5.711,-34.992),(5.789,-14.28),(-5.611,-14.28),
                     (-5.831,-35.201),(0.,-34.921)],upper
    yield 'peterson',[(0.,-34.921),(0.,-39.434),(1.739,-40.383),(2.346,-42.321),
                      (12.052,-42.321),(1.996,-42.321),(1.623,-44.196),(0.,-45.491),
                      (0.,-51.721)],upper
    yield 'lane',[(-20.076,rotunda),(-22.609,rotunda),(-22.609,-36.44),(-24.35,-36.32),
                  (-24.356,-31.56),(-22.512,-30.395),(-22.592,-27.274),(-24.368,-27.194),
                  (-24.367,-21.745),(-22.615,-21.247),(-22.605,-14.815)],upper
    yield 'study',[(-20.076,rotunda),(-22.609,rotunda),(-22.609,-52.613),
                   (-24.42,-52.78),(-24.439,-57.599),(-22.624,-57.724),
                   (-22.624,-65.346)],upper


def east_walks():
    a=(46.623,centre)
    b=(59.674,centre)
    yield 'south garden',[(32.69,-11.5),(32.69,-14.948),(33.844,-15.983),
        (38.497,-15.983),(39.672,-17.42),(40.022,-69.284),
        (40.03,-78.171),(40.026,-79.332),a],6.405
    yield 'east ramp',[b,(59.094,-92.229),(40.856,-92.209),(40.792,-79.41),a],high
    yield 'east portal',[b,a,(25.,centre),(21.072,centre),(19.343,-80.943),
        (13.622,-80.943),(10.925,-81.624)],high
    yield 'mall',[b,(63.11,-79.364),(67.52,-80.251),(79.2,-80.309),(83.92,-80.316)],high
    yield 'coffee',[b,(67.17,-83.107),(74.356,-91.126),(74.,-102.96),
        (70.103,-102.96),(67.541,-102.611),(67.538,-106.024),
        (66.723,-106.424),(66.72,-114.2)],high
    yield 'patio',[(69.286,-99.151),(66.714,-101.113),(64.731,-101.161),
        (63.624,-100.183),(63.53,-96.486)],high


def lower_floor():
    for s in (-1,1):
        yield 'passage',[(-1.141,-11.271),(5.822*s,-11.789),(5.946*s,-16.511),
            (5.81*s,-30.517),(5.129*s,-32.382),(3.669*s,-33.561),
            (.419*s,-34.146),(0.,-36.297),(0.,-45.778),(0.,-70.861),
            (1.926,-71.332),(9.886,-71.328),(10.258,-80.661)],entry
    yield 'Hohbach Hall',[(10.922,-80.46),(9.267,-90.459),(9.267,-126.121),
            (10.808,-131.27),(10.047,-136.734),(9.731,-138.654)],threshold
    yield 'promenade',[(10.249,-138.484),(9.804,-134.734),(10.81,-123.8),
            (12.511,-122.62),(12.814,-92.728),(13.511,-85.092),
            (16.047,-85.349),(16.118,-81.163),(20.363,-81.12)],threshold
    yield 'lounge',[(21.058,-79.838),(22.101,-83.433),(22.101,-87.194),
        (22.101,-89.263),(18.646,-89.291)],threshold
    yield 'stained glass',[(11.908,-69.501),(11.909,-75.877),
        (10.983,-79.816)],threshold


def seats(w):
    test=Path(__file__).with_name('green_library_seats.mjs')
    points=json.loads(subprocess.check_output(['node',test,'--points']))
    for p in local(np.array(points['approaches']+points['visitors'])):
        q=p[[0,2]]
        ids=w.coarse(q,q)
        h=w.surface(ids,q,p[1])
        assert abs(h-p[1])<.189,p
        hit=w.collision(ids,q,h)
        assert hit is None,f'No room at {p}, {w.name[hit]}'
        w.count+=1


def check():
    s,w=scene()
    seats(w)
    assert len(s.panels)==16
    assert len(s.slides)==2
    for name,path,y in [*west_walks(),*inside(),*east_walks(),*lower_floor()]:
        for side in (1,-1):
            levels=w.trace(path[::side],y,.291)
            if name=='stair':
                assert set(np.rint((levels-entry)/.15))==set(range(34))
            if name=='east ramp':
                assert abs(min(levels)-low)<.004 and abs(max(levels)-high)<.004
                assert max(abs(np.diff(levels)))<.013
            if name=='east portal':
                assert abs(min(levels)-threshold)<.004
                assert abs(max(levels)-high)<.004
            y=levels[-1]
    return s,w


if __name__=='__main__':
    s,w=check()
    print(f'Green Library has {s.triangles:,} new triangles, '
          f'{len(s.panels)} hinged and {len(s.slides)} sliding leaves, '
          f'{w.count:,} tested foot contacts')
