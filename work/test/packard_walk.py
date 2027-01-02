"""Run with Stanford Python on the east plaza or pass a complete survey.

The crop includes the Packard, Hewlett and Sequoia models. The full
movement grid also exercises trips across the two sides of SEQ Plaza.
"""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np

from campus_probe import district, probe
from hewlett_walk import both, route
import hewlett_walk as hewlett
import packard as k
from packard_terrace import radial
import sequoia

arrival = (-106.66,98.16)
arch = (-131.60,95.65)
entry = (-131.39,108.31)
east = (-117.82,131.59)
south = (-123.84,138.59)
crossing = (-98.35,144.72)


def isolated():
    return district((-1987,268,-1844,431),(
        k.hall,hewlett.h.hall,sequoia.hall,'ground/terrain.glb',
        'ground/ground-bundle-png.glb','ground/sol-land-memorial-court-terrain-00.glb'))


def entrances(site):
    # Eight radial approaches, on both sides of the rail. Continue to
    # the first set of doors rather than stopping at the top of the steps.
    for angle in (-51.,-46.,-39.,-33.,-17.,-11.,-8.,3.):
        y = both(site,radial(angle,15.14),radial(angle,11.44),
                 (-128.6,106.56),entry,risers=2,step=.125)
        assert abs(y[-1]-k.base)<.005
    # The entry patio can also be reached around the north seat wall.
    for x in (-130.30,-129.80,-128.60,-128.30):
        y = both(site,arrival,(-118.20,96.89),(x,97.25),(x,107.72),
                 entry,step=.005,radius=.364)
        assert abs(y[-1]-k.base)<.005
    for q in (entry,arch,east,south):
        x,z = k.city(q)
        assert not site.blocked(x,z,site.height(x,z),.346),q
    # The outer panes and the return around the corner must hold the
    # player even though the renderer now sees through them.
    for q in ((-128.11,112.94),(-117.32,117.54),(-116.16,119.86),
              (-123.3,137.66),(-127.61,99.17)):
        assert site.blocked(*k.city(q),k.base,.34),q
    for a,b in ((arrival,(-128.25,109.27)),((-108.,101.),(-124.,115.)),
                ((-118.,103.2),(-131.,108.3)),((-118.7,95.5),(-129.6,92.62))):
        x,z = k.city(a)
        y = site.height(x,z)
        arm = k.city(b)-[x,z]
        u,v = -5.4*arm/np.linalg.norm(arm)
        assert not site.blocked(x,z,y,1.06)
        assert site.arm((x,y+1.48,z),(u,1.39,v))>.995,a


def connections(site):
    for z in np.linspace(k.north+.05,k.south-.05,591):
        a,b = k.city([(k.east-.001,z),(k.east+.001,z)])
        assert abs(site.height(*a)-site.height(*b))<.002,z
    for x in (-99.74,-99.02,-98.,-97.72):
        both(site,(x,141.),(x,150.31),step=.006)
    # The route finder can enter the crossing on the diagonal. Test
    # the lips on both sides of Via Pueblo, including the Sequoia end.
    for x,lo,hi,limit in ((-101.2,141.56,148.58,.138),
                          (-100.96,141.37,148.65,.139),
                          (-96.98,147.81,148.55,.096),
                          (-43.48,142.7,143.91,.141)):
        points = k.city([(x,lo),(x,hi)])
        for path in (points,points[::-1]):
            site.trace(path,site.height(*path[0]),limit,.36)


def seats(site):
    script = Path(__file__).with_name('packard_seats.mjs')
    data = json.loads(subprocess.check_output(['node',script,'--points']))
    approaches = data['approaches']
    assert len(approaches)==15 and len(data['visitors'])==8
    for x,y,z in approaches:
        assert abs(site.height(x,z)-y)<.004 and not site.blocked(x,z,y,.348),(x,y,z)
    for x,y,z in data['visitors']:
        h = k.layout['height'] if y==k.cafe else k.wall['height']
        assert abs(site.height(x,z)-y-h)<.004,(x,y,z)
    return approaches


def planner(site,approaches):
    trips = [(arrival,arch,27.,0,.011),(arrival,entry,30.,2,.125),
             (arrival,east,39.,0,.012),(arrival,south,53.,0,.012),
             (arrival,crossing,51.,0,.011),(arch,entry,16.,0,.012),
             (entry,east,44.,2,.125),(entry,crossing,61.,2,.125),
             (east,south,16.,0,.012),
             (arrival,hewlett.arrival,44.,0,.012),
             (arch,hewlett.arrival,72.,0,.012),
             (entry,hewlett.rear,79.,24,.174)]
    for a,b,limit,n,step in trips:
        route(site,k.city(a),k.city(b),limit,n,step)
    for x,_,z in approaches:
        route(site,k.city(arrival),[x,z],36.,0,.011)
    print(f'{2*(len(trips)+len(approaches))} Packard planner routes passed.')


if __name__=='__main__':
    with probe(sys.argv[1] if len(sys.argv)>1 else isolated()) as site:
        entrances(site)
        connections(site)
        approaches = seats(site)
        if site.has_paths:
            planner(site,approaches)
        print(f'Packard passed {site.contacts:,} foot contacts, both risers, '
              'the level route, two Via Pueblo crossings and all 23 seats.')
