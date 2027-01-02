"""Walk CoDa using the same survey reader, collision and camera as the game.

From work, with the Stanford environment and the local survey source:
    "$PY" test/coda_walk.py
Or supply a baked folder to include the surrounding buildings and trees:
    "$PY" test/coda_walk.py build/ready
"""
from collections import deque
import json
from math import cos, sin
from pathlib import Path
import subprocess
import sys

import numpy as np

from campus_probe import district, probe
import coda
import coda_hive as hive


def isolated():
    scene = district((-1851,315,-1703,467),(
        coda.hall,
        'ground/terrain.glb',
        'ground/ground-bundle-png.glb',
        'ground/sol-land-memorial-court-terrain-00.glb',
    ))
    pivots = set()
    for cell in scene.cells.values():
        for v,ix in cell:
            assert np.isfinite(v['p']).all() and np.isfinite(v['uv']).all()
            assert ix.min()>=0 and ix.max()<len(v)
            uv = v['uv']
            moving = (abs(uv[:,0])>2048.)&(uv[:,1]>2048.)
            pivots.update(map(tuple,uv[moving]))
    assert len(pivots)==4,pivots
    return scene


def location(x,z):
    return coda.anchor[::2]+np.array([x,z])@coda.axis[::2,::2]


def trace(site,points,y=None,step=.202,radius=.286):
    route = [location(*q) for q in points]
    if y is None:
        y = site.height(*route[0])
    fwd = site.trace(route,y,step,radius)
    rev = site.trace(route[::-1],fwd[-1],step,radius)
    assert abs(rev[-1]-y)<.008,(points[0],rev[-1],y)
    return fwd


def arrival(site):
    # The map stop above the steps should allow a full camera pullback.
    x,z = location(-8.68,25.77)
    angle = -.214456
    assert abs(x+1807.7558)<.001 and abs(z-394.6736)<.001
    h = site.height(x,z)
    assert abs(h-4.9839)<.004
    assert not site.blocked(x,z,h,.45)
    assert site.arm((x,h+1.49,z),(-5.6*cos(angle),1.32,-5.6*sin(angle)))>.999


def connections(site):
    # Turn around the hedge on the service lane at Sapp. The short
    # cross-street legs include the curb and each side of the approach.
    path = [(2.,50.),(2.,32.),(-4.,29.1),(-8.68,28.),(-8.68,13.5),
            (-3.3,10.),(-3.3,-42.38),(-10.46,-42.38),(-10.46,-47.14)]
    heights = trace(site,path)
    assert min(heights)<3.61 and max(heights)>5.2
    trace(site,[(-24.,46.),(2.,46.),(24.,46.)],radius=.391)
    trace(site,[(-26.,29.),(-8.68,29.),(-4.,29.1),(1.66,32.),(6.4,32.)])
    trace(site,[(-10.46,-42.38),(-3.3,-42.38),(14.,-42.38)],radius=.397)
    trace(site,[(-3.3,-42.38),(-3.3,-32.33),(-6.22,-32.33),
                (-6.22,-37.29),(-3.3,-39.11)],radius=.397)
    # Full-width tests expose a stray jamb or another painted door
    # behind the working pair. The adjacent fixed lights must stay solid.
    base = coda.seats['base']
    for d in (-.75,0.,.75):
        x = coda.centre+d
        height = trace(site,[(x,-17.4),(x,1.4)],base)
        assert max(abs(height-base))<.01
    for z in (coda.north,coda.south):
        for sign in (-1,1):
            assert site.blocked(*location(coda.centre+1.79*sign,z),base)
            p = location(coda.centre,z+sign*.64)
            ray = location(coda.centre,z-sign*.64)-p
            assert site.arm((p[0],base+1.36,p[1]),(ray[0],0.,ray[1]))>.999


def stairs(site):
    levels = np.array(hive.floors)+coda.anchor[1]
    climb = [(-3.3,-3.76),(-10.20,-4.26),(-11.66,-5.98),(-11.66,hive.start)]
    for a,b in hive.flights:
        turn = b+(1.03 if b>a else -1.03)
        climb.extend([(a,hive.start),(b,hive.end),(turn,hive.end),(turn,hive.start)])
    heights = trace(site,climb,levels[0],step=.18)
    assert abs(heights[-1]-levels[-1])<.001
    assert np.count_nonzero(np.diff(heights)>.1)==hive.steps*len(hive.flights)
    loop = [(-11.6,-13.),(-11.6,-3.64),(.55,-3.64),(.55,-13.),(-11.6,-13.)]
    for y in levels[1:]:
        h = trace(site,loop,y)
        assert max(abs(h-y))<.002
        for z in (hive.back,hive.front):
            assert site.blocked(*location(-5.,z),y)


def study(site):
    base = coda.seats['base']
    # From the Hive around both sides of the long study table and past
    # the pastry case. Loop back through the aisle by the east whiteboard.
    room = [(-3.3,-3.76),(-10.4,-4.21),(-15.32,-4.45),(-16.45,-5.71),
            (-17.94,-6.25),(-17.94,-10.63),(-16.52,-11.13),(-15.32,-12.94),
            (-10.4,-12.93),(.75,-12.63),(.75,-4.34),(-3.33,-4.22)]
    assert max(abs(trace(site,room,base)-base))<.002
    assert site.blocked(*location(-18.78,-9.45),base)
    # Ask the game's chair registry for the actual available approaches.
    # It may switch sides to give the player room near the other guests.
    seats = json.loads(subprocess.check_output(
        ['node',Path(__file__).with_name('coda_seats.mjs'),'--points']))
    # The register worker and customer stand on opposite sides with
    # enough space to avoid the countertop and the nearby table.
    for x,y,z in seats['standing']:
        assert abs(site.height(x,z,y)-y)<.006
        assert not site.blocked(x,z,y,.297)
    for x,y,z in seats['approaches']:
        h = site.height(x,z,y)
        assert abs(h-y)<.006,(x,y,z,h)
        assert not site.blocked(x,z,h,.316),(x,y,z)
        assert min((x-u)**2+(z-v)**2 for u,_,v in seats['visitors'])>.55**2
    reach_chairs(site,seats)
    return len(seats['approaches'])


def reach_chairs(site,seats):
    """A free spot by a chair can still be trapped between two tables.

    Flood the flat part of the two courts and café from the lobby. A
    grid pitch smaller than the visitor radius keeps even a thin wall
    between cells from disappearing. Finish at the exact approach.
    """
    base = coda.seats['base']
    visitors = coda.local(np.array(seats['visitors']))[:,::2]
    waiting = dict(enumerate(coda.local(np.array(seats['approaches']))[:,::2]))
    seen = {(0,0)}
    queue = deque(seen)
    pitch = .185
    while queue and waiting:
        i,j = queue.popleft()
        x,z = -3.3+i*pitch,-3.76+j*pitch
        if not (-18.65<x<2. and -31.7<z<12.6):
            continue
        p = location(x,z)
        h = site.height(*p,base)
        if abs(h-base)>.024 or site.blocked(*p,h):
            continue
        if any((x-u)**2+(z-v)**2<.55**2 for u,v in visitors):
            continue
        for k,(u,v) in list(waiting.items()):
            if (x-u)**2+(z-v)**2<pitch**2:
                site.trace([p,location(u,v)],h)
                del waiting[k]
        for q in ((i-1,j),(i+1,j),(i,j-1),(i,j+1)):
            if q not in seen:
                seen.add(q)
                queue.append(q)
    assert not waiting,f'Chair approaches cut off from the lobby: {waiting}'


if __name__=='__main__':
    with probe(sys.argv[1] if len(sys.argv)>1 else isolated()) as site:
        arrival(site)
        connections(site)
        stairs(site)
        n = study(site)
        print(f'CoDa passed {site.contacts:,} foot contacts, both doors, '
              f'all three landings and {n} chair approaches.')
