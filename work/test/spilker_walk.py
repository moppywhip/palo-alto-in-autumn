"""Walk through the Spilker gallery and down to the live oak.

Run with the Stanford Python from work. With no arguments, build Spilker,
Huang and the shared paving. Pass build/ready to include the trees, other
buildings and the native planner.
"""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np

from campus_probe import district, probe
import huang
import spilker as s
from spilker import city

arrival = (-155.31,194.73)
upper = (-142.02,211.45)


def isolated():
    return district((-2111,265,-1982,415),(
        s.hall,huang.hall,'ground/terrain.glb','ground/ground-bundle-png.glb',s.props))


def both(site,start,end,step=.042,radius=.316):
    a,b = city([start,end])
    h = site.trace([a,b],site.height(*a),step,radius)
    reverse = site.trace([b,a],h[-1],step,radius)
    assert np.max(abs(h-reverse[::-1]))<.004,(start,end)
    return h


def gallery(site):
    # Two lanes with bike clearance. The other lines test the ends of
    # the transverse arches, columns, lamp bases and edge of the bed.
    for z in (186.09,186.73,187.91,188.35,190.87,191.28):
        radius = .455 if z in (186.73,187.91) else .316
        h = both(site,(-198.,z),(-112.1,z),radius=radius)
        assert 1.22<h[0]-h[-1]<1.33,z
    # The former terrace ended on a sheer drop into the plaza. Sample
    # the whole crossing behind the columns as well as the 17 openings.
    for x in np.arange(-193.5,-124.7,.5):
        both(site,(x,184.),(x,188.35),radius=.286)
    for x in np.r_[-193.078+4.7449*np.arange(15),-122.42,-118.44]:
        both(site,(x,183.69),(x,191.74))
    # Approach all four closed door leaves.
    for x in (-155.119,-150.374):
        for side in (-.533,.533):
            h = both(site,(x+side,183.11),(x+side,192.8))
            assert site.blocked(*city([x+side,182.53]),h[0],.32),(x,side)
    for z in (182.99,183.49,184.11):
        both(site,(-123.43,z),(-112.3,z),step=.11,radius=.336)
    for x in (-135.22,-131.3,-130.34,-129.61,-128.14,-126.05,-122.34,-120.,-115.):
        both(site,(x,190.54),(x,224.77),radius=.423)
    # A narrow strip of old paving used to stand 15 cm proud of the
    # walk along Huang. Test both ends and the interior of every panel.
    for x in np.arange(s.turn+.02,s.east,.126):
        both(site,(x,220.4),(x,222.35),step=.008)


def radial(angle,distance):
    theta = np.radians(angle)
    return np.array([s.oak['x'],s.oak['z']])+distance*np.array([np.cos(theta),np.sin(theta)])


def stair(site):
    for angle in (77.75,79.85,81.4):
        h = both(site,radial(angle,3.85),radial(angle,8.6),step=.17,radius=.318)
        change = np.diff(h)
        assert np.count_nonzero((change>.14)&(change<.16))==10,angle
        assert 8.58<h[0]<8.6 and 10.04<h[-1]<10.12,angle


def seats(site):
    script = Path(__file__).with_name('spilker_seats.mjs')
    data = json.loads(subprocess.check_output(['node',script,'--points']))
    assert len(data['approaches'])==16 and len(data['visitors'])==6
    for x,y,z in data['visitors']:
        rise = s.layout['height'] if y>10. else s.oak['height']
        assert abs(site.height(x,z)-y-rise)<.005,(x,y,z)
    for x,y,z in data['approaches']:
        assert abs(site.height(x,z)-y)<.014,(x,y,z)
        assert not site.blocked(x,z,y,.302),(x,y,z)
    return data['approaches']


def camera(site):
    for point,forward in ((arrival,(.18,-1.)),(upper,(-.175,-.98))):
        x,z = city(point)
        y = site.height(x,z)
        u,v = (city(np.add(point,forward))-[x,z])/np.linalg.norm(forward)
        assert not site.blocked(x,z,y,1.44),point
        assert site.arm((x,y+1.48,z),(-5.4*u,1.39,-5.4*v))>.995,point


def directions(site,approaches):
    doors = (-155.13,183.65)
    trips = [
        (city([-198.,187.2]),city([-112.,187.2]),94.),
        (city(arrival),city(doors),14.),
        (city([-143.41,184.16]),city([-130.88,224.61]),49.),
        (city(upper),city(doors),38.)]
    # From the Explore stop, follow the paths over to both levels of
    # Huang and Shriram, the north walk, CoDa and the Main Quad.
    for goal,limit in (((-105.85,237.7),80.),((-136.,237.7),107.),
                       ((-251.91,212.43),112.),((-251.91,191.77),130.),
                       ((-200.5,51.),192.),((-8.68,25.77),292.),
                       ((-43.,226.),132.),((215.,230.),401.)):
        trips.append((city(arrival),city(goal),limit))
    for x,y,z in approaches:
        start = upper if y<9.5 else (-168.,195.8)
        trips.append((city(start),[x,z],20.))
    for a,b,limit in trips:
        for u,v in ((a,b),(b,a)):
            path = site.directions(u,v)
            assert len(path)>=2 and np.max(abs(path[[0,-1]]-[u,v]))<.001,(u,v)
            length = np.linalg.norm(np.diff(path,axis=0),axis=1).sum()
            assert length<limit,(u,v,length)
            h = site.trace(path,site.height(*u),.28)
            assert abs(h[-1]-site.height(*v))<.004,(u,v)
    print(f'{2*len(trips)} native planner routes passed.')


if __name__=='__main__':
    with probe(sys.argv[1] if len(sys.argv)>1 else isolated()) as site:
        gallery(site)
        stair(site)
        approaches = seats(site)
        camera(site)
        if site.has_paths:
            directions(site,approaches)
        print(f'Spilker passed {site.contacts:,} foot contacts, 17 arches, both door pairs, '
              'the oak stair and 16 open seats.')
