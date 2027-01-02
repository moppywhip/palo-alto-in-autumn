"""Walk and cycle through Jane Stanford Way at Lomita Mall.

The six-model crop checks the grade and the hardware. Pass build/ready
for trees and routes on the actual path grid, including the rest of campus.
"""
from pathlib import Path
import sys

import numpy as np

from campus_probe import district, probe
import coda
import lomita as l
import sequoia

arrival = (50.89,37.92)
math = (52.10,89.54)
south = (51.06,108.51)
east = (84.52,52.72)
west = (-4.89,52.80)
turn = (51.07,53.05)
walk = (2.04,45.28)
drive = (39.05,36.67)
corner = (46.52,44.53)
grove = (19.63,74.61)
computer = (-8.68,25.77)
statistics = (16.91,96.83)
gate = (66.57,74.96)
aisles = [(71.34,88.53),(75.11,88.71),(79.78,89.16),(84.13,88.23)]


def isolated():
    return district((-1899,377,-1736,529),
                    [coda.hall,sequoia.hall,*l.terrain,'ground/ground-bundle-png.glb'])


def both(site,a,b,step=.018,radius=.465):
    points = l.city([a,b])
    h = site.trace(points,site.height(*points[0]),step,radius)
    other = site.trace(points[::-1],h[-1],step,radius)
    assert np.max(abs(h-other[::-1]))<.003,(a,b)
    return h


def crossing(site):
    # The old circle made a pair of 15–19 cm bumps on each of these
    # axes. Trace parallel wheel tracks under both directions of travel.
    for x in (50.43,50.87,51.25,51.74,52.18):
        both(site,(x,29.13),(x,103.12))
    for z in (50.09,51.35,52.14,52.65,52.91,53.42,54.23,55.31,58.25):
        both(site,(-4.2,z),(85.6,z))
    for x in (19.31,19.48,19.67,19.97,20.27):
        both(site,(x,46.23),(x,121.72))
    both(site,(39.,37.4),(44.76,46.7),.013)
    both(site,(46.5,44.3),(46.5,53.67),.013)
    # Check both camera clearance and the small fittings. A drain cover
    # or patch in the roadway should never act as an obstacle.
    for q in ((51.09,53.77),(62.63,58.96),(56.57,49.01),(53.,60.5),arrival):
        x,z = l.city(q)
        y = site.height(x,z)
        assert abs(y-l.grade(*q))<.003 and not site.blocked(x,z,y,.423),q
    x,z = l.city((55.76,61.31))
    assert site.blocked(x,z,site.height(x,z),.32)
    for a,b in (((49.08,44.34),(65.35,93.04)),((55.78,69.65),(30.56,30.47)),
                ((71.89,75.96),(75.23,81.72)),((19.47,67.11),(17.04,98.42))):
        x,z = l.city(a)
        h = site.height(x,z)
        d = l.city(b)-[x,z]
        u,v = -5.4*d/np.linalg.norm(d)
        assert not site.blocked(x,z,h,1.06)
        assert site.arm((x,h+1.48,z),(u,1.39,v))>.995,a


def racks(site):
    for z in (74.55,75.,75.30,75.60,75.90,76.20):
        both(site,(57.31,z),(71.41,z),.012)
    for x,a,b in ((71.35,75.31,91.61),(75.28,76.12,91.27),
                  (79.70,78.73,91.15),(84.33,84.92,91.11)):
        both(site,(x,a),(x,b),.027,.487)
    for pos,level in (((73.27,78.16),5.322),((77.37,78.65),5.332),
                      ((82.28,85.65),5.361),((86.82,87.06),5.355)):
        x,z = l.city(pos)
        y = site.height(x,z)
        assert abs(y-level)<.011 and site.blocked(x,z,y,.335),pos


def routes(site,trips):
    for start,end,limit,step in trips:
        for first,last in ((start,end),(end,start)):
            a,b = l.city([first,last])
            points = site.directions(a,b)
            assert len(points)>=2 and np.max(abs(points[[0,-1]]-[a,b]))<.001,(first,last)
            length = np.linalg.norm(np.diff(points,axis=0),axis=1).sum()
            assert length<limit,(first,last,length)
            h = site.trace(points,site.height(*a),step)
            assert abs(h[-1]-site.height(*b))<.004,(first,last)
    return 2*len(trips)


def local(site):
    trips = [
        (arrival,math,54.,.009),(arrival,south,74.,.021),
        (arrival,west,72.,.015),(arrival,statistics,90.,.074),
        (computer,math,112.,.035),(computer,grove,70.,.036),
        (walk,statistics,69.,.052),(walk,turn,57.,.026),
        (west,east,92.,.017),(east,arrival,49.,.012),
        (corner,grove,51.,.013),(turn,statistics,78.,.072),
        (turn,drive,24.,.016),(drive,corner,15.,.018),
        (drive,east,59.,.017),(math,gate,28.,.022)]
    # From the hedge opening, a detour to the far end of the bike
    # court adds at least twelve metres. The direct aisles must win.
    for aisle,near,far in zip(aisles,(18.,22.,26.,28.),(26.,29.,32.,39.)):
        trips.extend([(gate,aisle,near,.018),(math,aisle,far,.035)])
    print(f'{routes(site,trips)} local planner routes passed.')


def across_campus(site):
    physics = (-19.51,182.52)
    main_quad = (215.,230.)
    # These journeys can encounter the steps to Physics, the edge of
    # Jane Stanford Way east of the Mall and the steps at Hewlett.
    trips = [(turn,physics,198.,.155),(arrival,physics,207.,.155),
             (gate,physics,179.,.155),(computer,gate,109.,.032),
             (statistics,east,112.,.22),(gate,main_quad,324.,.19),
             (math,(-105.85,237.7),302.,.072),(turn,(-155.31,194.73),328.,.195)]
    print(f'{routes(site,trips)} cross-campus planner routes passed.')


if __name__=='__main__':
    survey = Path(sys.argv[1]) if len(sys.argv)>1 else isolated()
    with probe(survey) as site:
        crossing(site)
        racks(site)
        if site.has_paths:
            local(site)
            across_campus(site)
        print(f'Lomita passed {site.contacts:,} foot contacts, both crossings, '
              'the CoDa turn and all four Math Corner cycle aisles.')
