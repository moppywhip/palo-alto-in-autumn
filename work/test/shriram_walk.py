"""Native movement through the west entry of Science and Engineering Quad.

Run from work with the Stanford Python. The default builds only Shriram,
Y2E2 and the nearby paving. Pass build/ready to include the trees, other
buildings and the native planner.
"""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np

from campus_probe import district, probe
import coda
import shriram as s
from shriram import city


def isolated():
    return district((-2140,149,-2011,327),(
        s.hall,s.yang,'ground/terrain.glb','ground/ground-bundle-png.glb',s.props))


def both(site,points,step=.042,radius=.315):
    path = city(points)
    start = site.height(*path[0])
    h = site.trace(path,start,step,radius)
    # Start back at the actual foot grade. The two ends of this path
    # can be beneath the stair, with another walk immediately overhead.
    reverse = site.trace(path[::-1],h[-1],step,radius)
    assert np.max(abs(h-reverse[::-1]))<.004,points
    return h


def promenade(site):
    # Leave bicycle clearance on the west approach between the palms.
    for z in (223.85,225.5,227.55):
        h = both(site,[(-327.,z),(-226.,z)],radius=.455)
        assert h.min()>9.92 and h.max()<10.32,z
    for z in (214.78,215.94,216.91,232.38):
        both(site,[(-315.,z),(-247.,z)])
    both(site,[(-305.,235.64),(-272.81,235.64)])
    for x in (-313.6,-305.,-294.65,-283.89,-267.5,-261.14,-254.87,-246.18):
        both(site,[(x,215.2),(x,235.26)])
    for z in (183.48,184.47):
        both(site,[(-270.5,z),(-212.52,z),(-212.52,189.27)])
    for x in (-271.24,-270.58,-270.29):
        both(site,[(x,184.),(x,217.1)])


def entrances(site):
    # Walk up to each pair of doors. The leaves must still stop the player.
    for a,b in (
            *(((-270.31,z),(-271.4,z)) for z in (193.96,205.05)),
            ((-287.87,215.45),(-287.87,211.10)),
            *(((x,184.43),(x,183.28)) for x in (-261.62,-241.98,-222.34)),
            ((-266.47,189.63),(-266.47,186.36)),
            ((-249.75,188.33),(-249.28,188.33)),
            ((-267.97,193.965),(-268.16,193.965))):
        h = both(site,[a,b],radius=.33)
        u,v = city([a,b])
        leaf = v+.5*(v-u)/np.linalg.norm(v-u)
        assert site.blocked(*leaf,h[-1],.33),b


def garden(site):
    for x in (-251.92,-252.94,-250.82):
        h = both(site,[(x,191.),(x,218.)],step=.155,radius=.333)
        steps = np.diff(h)
        assert np.count_nonzero((steps>.147)&(steps<.149))==22,x
        assert np.count_nonzero((steps>.152)&(steps<.154))==15,x
        assert abs(h.min()-s.base)<.003 and abs(h.max()-s.deck)<.003,x
    for x in (-267.97,-264.52,-260.12,-255.17,-249.28):
        h = both(site,[(x,187.),(x,209.4)])
        assert np.max(abs(h-s.base))<.02,x
    for z in (188.24,191.,197.38,204.26,209.37):
        stop = -255.21 if z==197.38 else -249.31
        h = both(site,[(-264.44,z),(stop,z)])
        assert np.max(abs(h-s.base))<.02,z
    # Check the full open edges of the drop and both corners at the stair.
    for x,z in ((s.west-.155,np.arange(s.north,s.south,.113)),
                (s.east+.155,np.arange(s.north,s.south,.113)),
                (np.arange(s.west,s.east,.113),s.north-.166),
                (np.arange(s.west,s.left+.25,.113),s.south+.16),
                (np.arange(s.right-.25,s.east,.113),s.south+.16)):
        for u,v in city(np.stack(np.broadcast_arrays(x,z),axis=-1)):
            assert site.blocked(u,v,s.deck),(u,v)
    # A narrow gap beside a landing or the former planting bed can escape
    # the walking lines. Sample the entire patch at both sites.
    for a,b,c,d in ((s.west-1,s.north-1,s.east+1,s.south+1),
                    (-237.66,207.71,-235.43,222.04)):
        x,z = np.meshgrid(np.arange(a,c,.126),np.arange(b,d,.126))
        for u,v in city(np.stack([x,z],axis=-1)).reshape(-1,2):
            assert s.base-.01<site.height(u,v)<11.,(u,v)


def seats(site):
    script = Path(__file__).with_name('shriram_seats.mjs')
    data = json.loads(subprocess.check_output(['node',script,'--points']))
    assert len(data['approaches'])==7 and len(data['visitors'])==3
    for x,y,z in data['approaches']:
        assert abs(site.height(x,z)-y)<.008,(x,y,z)
        # Walk out through the nearest gap between trees to the main aisle.
        u,_,t = coda.local([x,y,z])
        turn = 218.26 if y>s.base+1. else (191.08 if t<198. else 203.56)
        both(site,[(u,t),(u,turn),(u+6.,turn)])
    for x,y,z in data['visitors']:
        assert abs(site.height(x,z)-y-s.layout['height'])<.003,(x,y,z)
        assert site.blocked(x,z,y,.22),(x,y,z)


def camera(site):
    # The Explore arrival looks down. The other two views look upstairs.
    for z,d in ((209.62,5.4),(203.26,-5.4),(191.69,-5.4)):
        (x,t),(u,v) = city([(-251.91,z),(-251.91,z+d)])
        y = site.height(x,t)
        assert site.arm((x,y+1.48,t),(u-x,1.38,v-t))>.995,z
        if d>0.:
            assert abs(y-s.deck)<.003 and not site.blocked(x,t,y,1.44)


def directions(site):
    west = (-325.1,225.51)
    square = (-203.,225.51)
    upper = (-251.91,212.43)
    lower = (-251.91,191.77)
    trees = (-260.23,201.7)
    doors = (-270.65,199.75)
    north = (-209.9,189.06)
    for a,b,limit in (
            (west,square,128.),(west,upper,83.),(upper,lower,24.),
            (upper,trees,33.),(west,trees,112.),(doors,upper,35.),
            (doors,north,91.),(doors,trees,63.),(west,doors,80.),
            (trees,north,88.),(north,square,43.)):
        for start,end in ((a,b),(b,a)):
            u,v = city([start,end])
            path = site.directions(u,v)
            assert len(path)>=2 and np.max(abs(path[[0,-1]]-[u,v]))<.001,(start,end)
            length = np.linalg.norm(np.diff(path,axis=0),axis=1).sum()
            assert length<limit,(start,end,length)
            h = site.trace(path,site.height(*u),.28)
            assert abs(h[-1]-site.height(*v))<.003,(start,end)
            if lower in (a,b) or trees in (a,b):
                assert h.min()<4.73 and h.max()>10.24,(a,b)
            else:
                assert h.min()>9.92,(a,b)


if __name__=='__main__':
    with probe(sys.argv[1] if len(sys.argv)>1 else isolated()) as site:
        promenade(site)
        entrances(site)
        garden(site)
        seats(site)
        camera(site)
        if site.has_paths:
            directions(site)
            print('Twenty-two native planner routes passed.')
        print(f'Shriram passed {site.contacts:,} foot contacts, nine entrances, '
              'both flights of stairs, the underpass and all seven open seats.')
