"""Verify both upper walks, the sunken court and its two stair routes.

Run from work with the Stanford Python. Without arguments this loads
just the gallery and its immediate ground. Pass build/ready to include
adjacent buildings, planted trees and the native route cost map.
"""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np

from campus_probe import district, probe
import huang
from huang import city


def isolated():
    return district((-2133,265,-2000,443),(
        huang.hall,
        'ground/terrain.glb',
        'ground/ground-bundle-png.glb',
        'ground/seq-central-court-permanent-props.glb',
    ))


def both(site,points,step=.098,radius=.418):
    path = city(points)
    start = site.height(*path[0])
    h = site.trace(path,start,step,radius)
    reverse = site.trace(path[::-1],h[-1],step,radius)
    assert abs(reverse[-1]-start)<.004,points
    return h


def upper(site):
    # The public route runs above the terrace on both sides of the court.
    for z in (224.31,226.,227.81,267.25,268.53):
        h = both(site,[(-200.46,z),(-98.86,z)])
        assert h.min()>9.17 and h.max()<10.42,(z,h.min(),h.max())
        if z>265.:
            assert (h>10.32).sum()>1140,z
    for x in (-164.3,-163.45,-162.45):
        h = both(site,[(x,258.7),(x,267.51)],step=.021)
        assert h[0]<10.14 and h[-1]>10.33
    for x in (-105.1,-102.04,-99.7):
        both(site,[(x,223.),(x,270.)])
    # Guards, closed doorways and the stair rails still stop a walker.
    for x,z in ((-133.,229.51),(-140.6,245.4),(-154.46,265.38),
                (-134.59,265.26),(-120.07,265.13),(-131.9,235.6)):
        pos = city([x,z])
        assert site.blocked(*pos,site.height(*pos),.337),(x,z)


def terrace(site):
    # Count actual risers rather than accepting the old terrain slope.
    for z in (236.29,237.7,239.34,263.7,263.95,264.29):
        h = both(site,[(-136.84,z),(-105.13,z)],step=.174,radius=.33)
        assert h.min()<4.97 and h.max()>9.29
        assert np.count_nonzero(np.diff(h)>.105)==30,z
    for x in (-137.94,-133.97,-133.13):
        both(site,[(x,232.),(x,264.)],step=.061,radius=.318)
    # A narrow side wall beside a tree bed can conceal a missing strip
    # from a visual check. Cover every edge on both sides of each lawn.
    x = np.arange(-148.4,-105.,.125)
    z = np.arange(229.2,265.1,.125)
    positions = city(np.stack(np.meshgrid(x,z),axis=-1)).reshape(-1,2)
    for a,b in positions:
        assert 4.56<site.height(a,b)<11.,(a,b)


def seats(site):
    # Recover the real seat approaches, including runtime direction choices.
    script = Path(__file__).with_name('huang_seats.mjs')
    data = json.loads(subprocess.check_output(['node',script,'--points']))
    assert len(data['approaches'])==21 and len(data['visitors'])==5
    for x,y,z in data['approaches']:
        assert abs(site.height(x,z)-y)<.009,(x,y,z)
        assert not site.blocked(x,z,y,.299),(x,y,z)
    for i,(z,_) in enumerate(huang.terraces['seats']):
        # Reach every lawn from its matching landing, including those
        # with a seated student. Leave a clear strip below the stone seat.
        front = huang.toe+i*huang.spacing
        x = front+huang.terraces['inset']-.781
        h = both(site,[(x,237.7),(x,z)],step=.043,radius=.343)
        assert np.max(abs(h-(huang.base+huang.rise*i)))<.006,i
        cap = site.height(*city([front+.21,z]))
        assert abs(cap-h[-1]-huang.rise)<.004,i
    for x,z,_ in huang.layout['tables']:
        assert site.blocked(*city([x,z]),huang.base,.18)


def camera(site):
    # Map arrival and follow camera, facing the east doors of the rotunda.
    for a in (-105.85,-111.,-122.,-132.):
        x,z = city([a,237.7])
        y = site.height(x,z)
        d = 5.4 if a== -105.85 else 3.93
        u,v = city([a+d,237.7])
        assert site.arm((x,y+1.48,z),(u-x,1.38,v-z))>.995,a
        if d>5.:
            assert 9.31<y<9.42 and not site.blocked(x,z,y,1.4)


def directions(site):
    # Bound the route lengths as well as following the actual returned
    # points. A long detour cannot substitute for the missing east stair.
    pin = (-105.85,237.7)
    bottom = (-136.,237.7)
    south = (-136.,263.87)
    exit = (-99.7,267.86)
    for start,end,limit,minimum in (
            ((-200.5,226.),(-98.8,226.),106.,9.15),
            ((-200.5,267.86),exit,106.,9.35),
            (pin,bottom,36.,4.70),(exit,south,43.,4.90),
            (pin,south,60.,4.70),(bottom,south,32.,4.70),
            ((-200.5,184.),pin,135.,9.04)):
        for a,b in ((start,end),(end,start)):
            u,v = city([a,b])
            line = site.directions(u,v)
            assert len(line)>=2 and np.max(abs(line[[0,-1]]-[u,v]))<.001,(a,b)
            length = np.linalg.norm(np.diff(line,axis=0),axis=1).sum()
            assert length<limit,(a,b,length)
            h = site.trace(line,site.height(*u))
            assert h.min()>minimum,(a,b,h.min())


if __name__=='__main__':
    with probe(sys.argv[1] if len(sys.argv)>1 else isolated()) as site:
        upper(site)
        terrace(site)
        seats(site)
        camera(site)
        if site.has_paths:
            directions(site)
            print('Fourteen native planner routes passed.')
        print(f'Huang passed {site.contacts:,} foot contacts, both upper walks, '
              'two stairs, ten lawns and all 21 open seat approaches.')
