"""North Service Road, both dock levels and onward campus connections.

Run with the project Python. An optional directory containing campus.bin
checks an existing bake, including its planted trees and parked vehicles.
"""
import sys

import numpy as np

from campus_probe import district, probe
import coda
import north_stair as stair
from north_service import city


def isolated():
    return district((-2070,137,-1671,418),(
        coda.hall,
        'buildings/w232841885-gates-computer-science.glb',
        'buildings/w232841887-gilbert-hall.glb',
        'buildings/w232841901-stauffer-ii.glb',
        'buildings/w469393555-sapp-center-for-science-teaching-and-learning.glb',
        'buildings/w597085021-anne-t-and-robert-m-bass-biology-research-building.glb',
        'buildings/w643965064-annette-s-cafe.glb',
        'buildings/w232841933-packard.glb',
        'buildings/w307364465-shriram-center-for-bioengineering-chemical-engineering.glb',
        'buildings/w81794794-spilker-engineering-and-applied-sciences.glb',
        'buildings/w86355804-paul-g-allen.glb',
        'ground/terrain.glb',
        'ground/ground-bundle-png.glb',
        'ground/seq-central-court-permanent-props.glb',
        'ground/sol-land-oval-terrain-00.glb',
        'ground/sol-land-memorial-court-terrain-00.glb',
    ))


def trace(site,points,step=.13,radius=.40):
    route = city(points)
    h = site.height(*route[0])
    down = site.trace(route,h,step,radius)
    back = site.trace(route[::-1],down[-1],step,radius)
    assert abs(back[-1]-h)<.004,(back[-1],h)
    return down


def public(site):
    # The through route follows the TOP of the retaining wall. Checking
    # only individual steps misses a gradual drop into the loading well.
    for z in (-27.08,-26.4,-25.61):
        h = trace(site,[(-193.,z),(-99.5,z)],step=.105)
        assert h.min()>4.86 and 6.45<h.max()<6.65
    # Independent ground returns along each side of the retaining wall.
    for x,upper,lower in ((-180.,6.36,5.72),(-159.,6.05,3.19),(-145.,5.88,1.89),
                          (-131.,5.69,1.20),(-120.,5.36,-.13)):
        assert abs(site.height(*city([x,-26.5]))-upper)<.08,x
        assert abs(site.height(*city([x,-32.3]))-lower)<.08,x
    for x in (-114.26,-113.24):
        trace(site,[(x,-26.4),(x,-59.)])
    # North-South Axis, around the hedge and the north side of Annette's
    # Café, into the CoDa north approach opposite Sapp.
    trace(site,[(-193.,-26.4),(-113.82,-26.4),(-113.82,-37.58),(-103.5,-37.58),
                (-99.5,-38.53),(-99.5,-45.8),(-85.,-45.8),(-82.,-47.68),
                (-74.,-49.1),(-57.,-48.5),(-45.,-48.2),(-27.,-48.6),
                (-12.,-48.6),(-10.46,-47.14),(-10.46,-42.38),(-3.3,-42.38)],
          radius=.43)
    # Continue to Jane Stanford Way, pass the fountain on the west
    # and turn south through the gateway to Science & Engineering Quad.
    trace(site,[(-99.5,-45.8),(-99.5,41.),(-103.5,45.2),(-107.8,51.),
                (-200.5,51.),(-200.5,184.)],radius=.43)


def service(site):
    h = trace(site,[(-194.4,-32.4),(-118.,-32.4)])
    assert -.37<h[-1]<-.17 and h[0]>6.36
    for x,z in ((-126.,-28.60),(-126.,-27.46),(-116.68,-31.95),
                (-110.02,-38.7),(-117.1,-50.96)):
        point = city([x,z])
        assert site.blocked(*point,site.height(*point),.34),(x,z)

    # Both landings double back over earlier flights. Descend, turn at
    # each landing and climb back out without snapping to the upper tier.
    left = (stair.left+stair.middle)/2
    right = (stair.middle+stair.right)/2
    a = (stair.entry+stair.start)/2
    b = (stair.end+stair.turn)/2
    for delta in (-.11,0.,.11):
        x,u = left+delta,right+delta
        h = trace(site,[(u,stair.entry-.78),(u,a),(u,b),(x,b),(x,a),
                        (u,a),(u,b),(x,b)],step=.20,radius=.286)
        drops = h[:-1]-h[1:]
        assert abs(h[-1]-.11)<.002 and np.count_nonzero(drops>.15)==30


def camera(site):
    def arm(x,z,u,v):
        p,q = city([x,z])
        a,b = city([x+u,z+v])
        return site.arm((p,site.height(p,q)+1.49,q),(a-p,1.32,b-q))

    for offset in (-5.6,5.6):
        assert arm(-132.,-26.3,offset,0.)>.999
    assert arm(-126.,-32.1,-5.8,0.)>.999
    # From within the cut the retaining wall must intercept the camera.
    assert .55<arm(-126.,-32.1,0.,5.8)<.65


def directions(site):
    # A continuous walkway is only useful if automatic directions also
    # find it. The old search took the drive all the way down to 0.41 m.
    west = city([-193.,-26.4])
    for goal,minimum,limit in [((-99.5,-26.4),4.82,99.),((-114.2,-59.),4.95,126.),
                               ((-3.3,-42.38),3.65,220.)]:
        other = city(goal)
        for a,b in ((west,other),(other,west)):
            line = site.directions(a,b)
            assert len(line)>=2,(a,b)
            assert np.max(abs(line[[0,-1]]-[a,b]))<.001,(a,b)
            length = np.linalg.norm(np.diff(line,axis=0),axis=1).sum()
            assert length<limit,(a,b,length)
            h = site.trace(line,site.height(*a))
            assert h.min()>minimum,(a,b,h.min())


if __name__=='__main__':
    with probe(sys.argv[1] if len(sys.argv)>1 else isolated()) as site:
        public(site)
        service(site)
        camera(site)
        if site.has_paths:
            directions(site)
            print('Six routes from the native planner passed.')
        print(f'North Service Road passed {site.contacts:,} contacts, the Gates walk, '
              'the ramp, three stair flights and routes to CoDa and SEQ.')
