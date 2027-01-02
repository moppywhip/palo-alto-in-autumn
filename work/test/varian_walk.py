"""Walk the shared Physics courtyard, the Lomita ramp and Via Pueblo.

Run from work using the Stanford Python. Pass build/ready to cover trees,
the rest of campus and longer native routes as well as the local paths.
"""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np

from campus_probe import district, probe
import varian as v
from varian import city

arrival = (-19.51,182.52)
lomita = (18.82,178.6)
lab = (-26.36,176.38)
link = (-31.33,182.15)
via = (-34.76,150.42)
east = (5.11,202.95)
south = (-26.61,216.41)
ramp = (12.52,146.71)
landing = (12.48,174.48)


def isolated():
    return district((-2061,362,-1889,531),(
        v.lab,v.physics,'buildings/w232841910-moore-material-research.glb',
        'ground/terrain.glb','ground/ground-bundle-png.glb'))


def both(site,points,step=.034,radius=.335):
    path = city(points)
    h = site.trace(path,site.height(*path[0]),step,radius)
    reverse = site.trace(path[::-1],h[-1],step,radius)
    assert np.max(abs(h-reverse[::-1]))<.004,points
    return h


def approaches(site):
    for z in (147.32,147.79):
        both(site,[(-56.,z),(21.34,z)],radius=.32)
    for x in (17.45,18.86,20.44):
        both(site,[(x,145.45),(x,226.09)],step=.043,radius=.453)
    for x in (10.89,11.47,11.88):
        both(site,[(x,191.32),(x,211.),(x-1.11,215.),(x-1.11,225.44)],step=.059)
    for x in (-28.65,-27.21,-25.93,-25.47):
        both(site,[(x,225.29),(x,216.01)],step=.047)
    for z in (181.16,181.49,181.78,182.16,182.47):
        both(site,[(-31.44,z),(6.11,z)])
    # Approach both leaves of each pair. The doors remain closed.
    for door,delta in ((via,(0.,.6)),(south,(0.,-1.03)),(east,(-.79,0.)),
                       (lab,(0.,-.65)),(link,(-.834,0.))):
        side = np.array([.512,0.]) if delta[1] else np.array([0.,.512])
        for offset in (-side,side):
            a,b = city([door+offset,door+offset+delta])
            h = site.height(*a)
            assert not site.blocked(*a,h,.318) and site.blocked(*b,h,.318),door


def stairways(site):
    # Each entry gives a direction across the treads and several parallel
    # tracks, to catch a rail or planting that blocks part of a flight.
    for count,tracks in (
            (3,[[(x,144.45),(x,150.55)] for x in (-36.57,-35.28,-34.19,-33.04)]),
            (8,[[(x,145.3),(x,181.54)] for x in (8.96,9.87,10.96)]),
            (8,[[(3.98,z),(20.04,z)] for z in (177.98,178.73,179.48,180.46,181.19)]),
            (7,[[(4.92,z),(20.18,z)] for z in (202.65,203.03,203.52)])):
        for points in tracks:
            h = both(site,points,step=.165)
            assert np.count_nonzero(abs(np.diff(h))>.115)==count,points
    # The ramp alongside the north stair must carry the same rise
    # continuously. Verify the landing and the guards on both sides.
    for x in (12.22,12.5,12.68):
        h = both(site,[(x,146.4),(x,180.9)],step=.009,radius=.33)
        assert h[-1]-h[0]>1.62 and np.min(np.diff(h))>-.002,x
        rest = both(site,[(x,161.78),(x,163.05)],step=.002)
        assert np.ptp(rest)<.002,x
    for z in np.arange(155.,169.1,.482):
        h = site.height(*city([12.53,z]))
        for x in (v.ramp,v.wall):
            assert site.blocked(*city([x,z]),h,.318),(x,z)


def patio(site):
    script = Path(__file__).with_name('varian_seats.mjs')
    data = json.loads(subprocess.check_output(['node',script,'--points']))
    assert len(data['approaches'])==9 and len(data['visitors'])==3
    for x,y,z in data['visitors']:
        assert abs(site.height(x,z)-y-v.layout['height'])<.004,(x,y,z)
    for x,y,z in data['approaches']:
        assert abs(site.height(x,z)-y)<.004 and not site.blocked(x,z,y,.32),(x,y,z)
    x,z = city(arrival)
    h = site.height(x,z)
    direction = city([-28.44,177.03])-[x,z]
    a,b = direction/np.linalg.norm(direction)
    assert abs(h-v.base)<.004 and not site.blocked(x,z,h,1.44)
    assert site.arm((x,h+1.48,z),(-a*5.4,1.39,-b*5.4))>.995
    return data['approaches']


def directions(site,approaches):
    trips = [(city(a),city(b),limit) for a,b,limit in (
        (arrival,via,110.),(arrival,east,78.),(arrival,south,133.),
        (arrival,lab,14.),(arrival,link,16.),(via,south,180.),
        (lomita,east,42.),(lomita,arrival,44.),(ramp,landing,31.),
        (ramp,link,79.),((-64.41,225.64),south,47.))]
    trips.extend((city(lomita),[x,z],52.) for x,y,z in approaches)
    for a,b,limit in trips:
        route(site,a,b,limit)
    print(f'{2*len(trips)} local planner routes passed.')


def route(site,a,b,limit):
    for u,w in ((a,b),(b,a)):
        path = site.directions(u,w)
        assert len(path)>=2 and np.max(abs(path[[0,-1]]-[u,w]))<.001,(u,w)
        length = np.linalg.norm(np.diff(path,axis=0),axis=1).sum()
        assert length<limit,(u,w,length)
        h = site.trace(path,site.height(*u),.27)
        assert abs(h[-1]-site.height(*w))<.004,(u,w)


def neighbors(site):
    # CoDa, Spilker, Huang and the Main Quad, approached from the table
    # aisle and the palm avenue on opposite faces of Physics.
    for start,end,limit in (
            (arrival,(-8.68,25.77),241.),(arrival,(-155.31,194.73),285.),
            (south,(-105.85,237.7),106.),(south,(215.,230.),270.)):
        route(site,city(start),city(end),limit)
    print('Eight cross-campus planner routes passed.')


if __name__=='__main__':
    with probe(sys.argv[1] if len(sys.argv)>1 else isolated()) as site:
        approaches(site)
        stairways(site)
        points = patio(site)
        if site.has_paths:
            directions(site,points)
            neighbors(site)
        print(f'Varian passed {site.contacts:,} foot contacts, four stairways, '
              'the ramp and landing, five entrances and all nine open seats.')
