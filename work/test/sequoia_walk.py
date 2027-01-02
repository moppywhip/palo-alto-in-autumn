"""Walk Sequoia Hall in isolation or pass build/ready for the full campus."""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np

from campus_probe import district, probe
import sequoia as s
from sequoia import city, entry

arrival = (16.91,96.83)
front = entry(.34,-1.)
rear = (9.41,136.06)
foot = entry(-2.83,5.12)
landing = entry(-2.81,-.85)
court = (-24.68,127.34)
lawn = (-14.25,121.23)
west = (-37.68,123.68)
tree = (-6.52,122.55)
north = (17.88,86.32)
south = (18.67,147.82)
varian = (-34.74,150.32)


def isolated():
    return district((-1995,332,-1840,496),(
        s.hall,'buildings/w232841892-hewlett-teaching-center.glb',
        'buildings/w232841932-varian-physics-laboratory.glb','ground/terrain.glb',
        'ground/ground-bundle-png.glb','ground/sol-land-memorial-court-terrain-00.glb'))


def both(site,a,b,step=.062,radius=.335):
    points = city([a,b])
    h = site.trace(points,site.height(*points[0]),step,radius)
    reverse = site.trace(points[::-1],h[-1],step,radius)
    assert np.max(abs(h-reverse[::-1]))<.004,(a,b)
    return h


def steps(site):
    for x in (-3.313,-2.98,-2.61,-2.32):
        h = both(site,entry(x,6.9),entry(x,-.95),.009)
        assert abs(h[-1]-h[0]-.294)<.004 and min(np.diff(h))>-.001,x
    for z in (-.53,-.712,-.928):
        h = both(site,entry(-3.29,z),entry(3.28,z),.004)
        assert np.max(abs(h-s.landing))<.004,z
    for x in (-.97,-.67,-.22,.18,.52,.96):
        h = both(site,entry(x,6.4),entry(x,-.99),.153)
        assert np.count_nonzero(np.diff(h)>.14)==2,x
    for x in (8.37,8.82,9.25,9.85,10.26):
        h = both(site,(x,140.21),(x,135.81),.139)
        assert np.count_nonzero(np.diff(h)<-.115)==3,x
    # The lower level in front of the Via Pueblo door has a step-free
    # approach both from Jacaranda Courtyard and from Lomita Mall.
    for z in (136.21,136.47):
        both(site,(-4.92,z),(18.74,z),.052)
    for q,u,v,h in ((s.door,s.across,s.front,s.landing),
                     (s.rear,np.array([1.,0.]),np.array([0.,1.]),s.back)):
        for i in (-1,1):
            a = q+u*i*.481
            x,z = city(a+v*.754)
            assert abs(site.height(x,z)-h)<.004 and not site.blocked(x,z,h,.323),a
            assert site.blocked(*city(a),h,.323),a


def approaches(site):
    for z in (118.13,121.44,124.72,127.33,131.01):
        both(site,(-37.51,z),(-3.92,z))
    for x in (18.62,18.99,19.22,19.49):
        both(site,(x,95.71),(x,148.24),radius=.451)
    both(site,(19.23,79.5),(19.23,145.5),radius=.421)
    x,z = city(arrival)
    y = site.height(x,z)
    direction = city(s.entrance)-[x,z]
    a,b = direction/np.linalg.norm(direction)
    assert abs(y-5.429)<.012 and not site.blocked(x,z,y,1.44)
    assert site.arm((x,y+1.48,z),(-a*5.4,1.39,-b*5.4))>.995


def bench(site):
    script = Path(__file__).with_name('sequoia_seats.mjs')
    data = json.loads(subprocess.check_output(['node',script,'--points']))
    assert len(data['approaches'])==2 and len(data['visitors'])==1
    for x,y,z in data['approaches']:
        assert abs(site.height(x,z)-y)<.004 and not site.blocked(x,z,y,.33),(x,y,z)
    for x,y,z in data['visitors']:
        assert abs(site.height(x,z)-y-s.layout['height'])<.004,(x,y,z)
    return data['approaches']


def planner(site,points):
    trips = [(arrival,front,16.),(arrival,landing,18.),(arrival,foot,11.),
             (front,rear,60.),(front,court,103.),(front,west,87.),
             (arrival,rear,57.),(arrival,court,102.),(arrival,north,20.),
             (arrival,south,62.),(north,south,71.),(west,court,25.),
             (lawn,front,102.),(tree,rear,38.),(rear,court,46.),
             (varian,court,38.),(varian,front,122.),(varian,rear,62.),(tree,arrival,94.)]
    # At the foot of the ramp, the planner should take its continuous
    # grade straight to the landing without detouring onto either step.
    route(site,city(foot),city(landing),6.5,step=.009)
    for a,b,limit in trips:
        route(site,city(a),city(b),limit)
    for x,y,z in points:
        route(site,city(arrival),[x,z],14.)
    print(f'{2*(1+len(trips)+len(points))} local planner routes passed.')


def route(site,a,b,limit,step=.28):
    for u,v in ((a,b),(b,a)):
        path = site.directions(u,v)
        assert len(path)>=2 and np.max(abs(path[[0,-1]]-[u,v]))<.001,(u,v)
        length = np.linalg.norm(np.diff(path,axis=0),axis=1).sum()
        assert length<limit,(u,v,length)
        h = site.trace(path,site.height(*u),step)
        assert abs(h[-1]-site.height(*v))<.004,(u,v)


def campus(site):
    coda = (-8.68,25.77)
    physics = (-19.51,182.52)
    for a,b,limit in (
            (arrival,coda,103.),(front,coda,123.),(front,physics,151.),
            (rear,physics,104.),(court,(-155.31,194.73),197.),
            (court,(-105.85,237.7),191.),(arrival,(215.,230.),345.)):
        route(site,city(a),city(b),limit)
    print('14 cross-campus planner routes passed.')


if __name__=='__main__':
    with probe(sys.argv[1] if len(sys.argv)>1 else isolated()) as site:
        steps(site)
        approaches(site)
        points = bench(site)
        if site.has_paths:
            planner(site,points)
            campus(site)
        print(f'Sequoia passed {site.contacts:,} foot contacts, both entrances, '
              'the ramp, Jacaranda Courtyard and the three places on the bench.')
