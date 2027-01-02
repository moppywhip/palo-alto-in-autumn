"""Walk the two levels of the Hewlett Teaching Center from both sides.

Run under the Stanford Python for a five-model crop. Pass build/ready to
also trace the real route grid, grove, parked vehicles and longer trips.
"""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np

from campus_probe import district, probe
import hewlett as h
import hewlett_hall as hall
import sequoia

arrival = (-67.31,91.43)
main = hall.main+(0.,-.76)
curve = hall.plaza[0]-.36*hall.radial
side = (-52.39,114.68)
east = (-48.12,95.36)
tower = (-59.34,105.22)
rear = (-88.14,133.15)
turn = (-80.59,133.33)
west = (-94.27,101.3)
via = (-52.12,138.73)
crossing = (-37.71,144.49)
ramp = (-63.71,93.92)
landing = (-53.,93.92)


def isolated():
    return district((-1961,325,-1843,433),(
        h.hall,sequoia.hall,'ground/terrain.glb','ground/ground-bundle-png.glb',
        'ground/sol-land-memorial-court-terrain-00.glb'))


def both(site,*path,risers=0,step=.018,radius=.346):
    pts = h.city(path)
    grades = site.trace(pts,site.height(*pts[0]),step,radius)
    back = site.trace(pts[::-1],site.height(*pts[-1]),step,radius)
    assert np.max(abs(grades-back[::-1]))<.003,path
    assert (abs(np.diff(grades))>.10).sum()==risers,path
    return grades


def doors(site):
    # The ramp rises east, doubles back past the elevator and shares the
    # last part of the walk with the three steps at the main entrance.
    for z in (93.24,93.81,94.59):
        y = both(site,arrival,(-63.69,z),(-52.39,z),(-52.39,97.62),
                 (-61.73,97.62),main,step=.012,radius=.409)
        assert abs(y[-1]-h.base)<.003 and y.min()>6.58
    for x in (-65.94,-64.84,-63.71):
        both(site,(x,94.34),(x,98.19),(-61.71,98.19),main,risers=3,step=.176)
    for x in (-49.58,-48.12,-46.44,-45.19):
        both(site,(x,97.31),(x,110.11),(-52.39,110.11),side,risers=7,step=.141)
    both(site,(-92.86,103.29),(-84.94,104.89),curve)
    # A real height test at the end of each gallery matters. Stopping
    # at the same coordinates below it would miss the upper entrance.
    east_flight = both(site,(-55.57,105.46),(-55.57,113.65),(-57.92,113.65),
                       (-57.92,105.23),tower,risers=22,step=.171)
    first = both(site,(-85.77,135.2),(-80.62,135.2),turn,risers=11,step=.174)
    second = both(site,turn,rear,risers=11,step=.171)
    assert abs(first[-1]-(h.base+h.upper)/2)<.003
    for y in (east_flight,second):
        assert abs(y[-1]-h.upper)<.003
    for x,z in (main,side,curve,tower,rear,via):
        p = h.city((x,z))
        assert not site.blocked(*p,site.height(*p),.333),(x,z)
    for q in [(-50.14,113.74),(-47.39,112.76),(-55.04,92.55),(-86.37,134.05)]:
        assert site.blocked(*h.city(q),h.base,.35),q


def walks(site):
    for z in (90.20,90.70,91.,91.34,91.69):
        both(site,(-76.31,z),(-44.27,z),radius=.44)
    for z in (89.84,93.79,95.91,97.13,130.94,136.14):
        both(site,(h.east-2.2,z),(h.east+2.2,z),radius=.436)
    # Both south doors have a continuous walk from the break in the
    # Via Pueblo curb. Cross the street there and follow the sidewalk.
    for end in (via,(-69.55,139.43),(-85.1,136.68)):
        both(site,crossing,(-37.71,141.72),(end[0],141.72),end,step=.012)
    both(site,(-98.14,142.91),(-96.31,140.41),step=.012)
    both(site,(-97.69,141.73),(-94.46,141.73),step=.008)
    # The original terrain fit left a thin step along the south edge.
    for x in np.linspace(h.west+.1,h.east-.1,399):
        a,b = h.city([(x,h.south-.001),(x,h.south+.001)])
        assert abs(site.height(*a)-site.height(*b))<.002,x
    for a,b in ((arrival,hall.main),((-47.43,96.69),(-54.77,111.44)),
                ((-88.88,138.38),(-84.26,133.44)),((-88.64,102.57),(-75.95,109.7))):
        x,z = h.city(a)
        y = site.height(x,z)
        d = h.city(b)-[x,z]
        u,v = -5.4*d/np.linalg.norm(d)
        assert not site.blocked(x,z,y,1.06)
        assert site.arm((x,y+1.48,z),(u,1.39,v))>.995,a


def seats(site):
    script = Path(__file__).with_name('hewlett_seats.mjs')
    data = json.loads(subprocess.check_output(['node',script,'--points']))
    assert len(data['approaches'])==5 and len(data['visitors'])==3
    for x,y,z in data['approaches']:
        assert abs(site.height(x,z)-y)<.004 and not site.blocked(x,z,y,.33),(x,y,z)
    for x,y,z in data['visitors']:
        assert abs(site.height(x,z)-y-h.seats['height'])<.004,(x,y,z)
    return data['approaches']


def route(site,a,b,limit,risers=None,step=.18):
    for p,q in ((a,b),(b,a)):
        path = site.directions(p,q)
        assert len(path)>=2 and np.max(abs(path[[0,-1]]-[p,q]))<.001,(p,q)
        length = np.linalg.norm(np.diff(path,axis=0),axis=1).sum()
        assert length<limit,(p,q,length)
        y = site.trace(path,site.height(*p),step)
        assert abs(y[-1]-site.height(*q))<.004,(p,q)
        if risers is not None:
            assert (abs(np.diff(y))>.10).sum()==risers,(p,q)


def planner(site,approaches):
    trips = [(arrival,main,13.,3),(arrival,curve,26.,0),(arrival,side,36.,3),
             (arrival,tower,45.,25),(arrival,rear,82.,22),(east,side,23.,7),
             (east,tower,38.,29),(main,tower,36.,22),(side,tower,33.,22),
             (tower,rear,121.,44),(main,rear,86.,22),(side,rear,109.,22),
             (turn,rear,9.,11),((-55.57,105.67),tower,21.,22),
             (west,tower,70.,22),(west,rear,63.,22),(via,rear,53.,22),
             (crossing,via,21.,0),(crossing,(-69.55,139.43),39.,0),
             ((-98.14,142.91),(-96.31,140.41),4.,0),
             ((-38.71,93.79),(-47.66,99.27),13.,0)]
    for a,b,limit,risers in trips:
        route(site,h.city(a),h.city(b),limit,risers)
    route(site,h.city(ramp),h.city(landing),11.5,0,.006)
    for x,_,z in approaches:
        route(site,h.city(arrival),[x,z],11.,0,.012)
    print(f'{2*(len(trips)+1+len(approaches))} local planner routes passed.')


def campus(site):
    turn = (51.07,53.05)
    oak = (-155.31,194.73)
    # Returning across Via Pueblo west of the site crosses the two
    # curbs near Packard. Both are lower than the old .272 m ledge
    # between the ramp and the three main steps at Hewlett.
    trips = [(turn,oak,328.,.195),(arrival,turn,152.,.043),
             (arrival,(-8.68,25.77),132.,.181),(main,(16.91,96.83),97.,.143),
             (via,(-19.51,182.52),131.,.162),(curve,oak,155.,.212),
             (rear,(-105.85,237.7),141.,.212),(arrival,(215.,230.),420.,.041)]
    for a,b,limit,step in trips:
        route(site,h.city(a),h.city(b),limit,step=step)
    print(f'{2*len(trips)} cross-campus planner routes passed.')


if __name__=='__main__':
    with probe(sys.argv[1] if len(sys.argv)>1 else isolated()) as site:
        doors(site)
        walks(site)
        approaches = seats(site)
        if site.has_paths:
            planner(site,approaches)
            campus(site)
        print(f'Hewlett passed {site.contacts:,} foot contacts, both upper doors, '
              'the ramp, the Via Pueblo approach and all eight places on the plaza wall.')
