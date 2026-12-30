"""Open the eight arches on floor 14 of Hoover Tower.

Use the original spring, jambs, reveals and sills. Each opening has its
own centre line. Working from a regular octagon would leave visible
cracks at the arches. Dimensions in this file are in metres above the
floor and in the same orientation as the front entrance.
"""
from math import pi, sqrt
import numpy as np
import carillon
import hoover_lift
import hoover
from pieces import Pieces, along, strip, unit

floor = 65.5393
origin = hoover.origin + np.array((-1.283, floor, -22.677)) @ hoover.axis
spring = 5.28
radius = 1.3602
ceiling = 7.034
cream = (218, 203, 172)
iron = (46, 43, 40)
dark = (40, 40, 43)
# Centres and tangents at the inside edge of the reveals, in the order
# of the bell openings in w232805688. Start above the front steps.
bays = [
    (-.28376, 5.85649, .999861, -.016699),
    (-4.41856, 4.26347, .654665, .755919),
    (-5.94180, .19307, .013848, .999904),
    (-4.17819, -4.01781, -.685917, .727680),
    (.07865, -5.95461, -.999839, .017967),
    (4.22333, -4.24896, -.694120, -.719860),
    (6.03766, -.17703, -.038045, -.999276),
    (4.31059, 3.92750, .695352, -.718669),
]


def openings():
    directions = np.array(bays)[:, 2:]
    normals = np.column_stack((-directions[:, 1], directions[:, 0]))
    centres = np.array(bays)[:, :2] + .035 * normals
    offsets = (centres * normals).sum(axis=1)
    corners = []
    for i in range(8):
        pair = [i, (i+1) % 8]
        corners.append(np.linalg.solve(normals[pair], offsets[pair]))
    for i, (centre, axis) in enumerate(zip(centres, directions)):
        yield centre, axis, corners[i], corners[i-1]


def shell(p, centre, axis, left, right):
    def pt(a, h):
        return (a[0], h, a[1])

    def fan(h):
        return [pt((0, 0), h), pt(left, h), pt(centre, h), pt(right, h)]

    p.face(fan(0.), (124, 112, 107), 'belfry floor')
    p.face([fan(ceiling)[i] for i in (0,3,2,1)], (225, 215, 195), 'plaster')
    for jamb, corner, sign in ((centre-radius*axis, left, -1),
                                (centre+radius*axis, right, 1)):
        a, b = (jamb, corner) if sign < 0 else (corner, jamb)
        p.face(strip(a, b, 0, ceiling), cream, 'dressed travertine')
        direction = -axis
        middle = (a+b)*.5
        length = np.linalg.norm(a-b)
        p.box(middle, length, .039, 0, .133, (91,83,80), direction, 'stone')
        p.box(middle, length, .043, .133, .019, (117,106,96), direction)
        p.box(middle, length, .11, 6.764, .089, (213,200,177), direction, 'stone')
    arc = np.linspace(pi, 0, 23)
    points = [pt(centre+axis*radius*np.cos(t), spring+radius*np.sin(t)) for t in arc]
    for a, b in zip(points, points[1:]):
        p.face((b, a, (a[0], ceiling, a[2]), (b[0], ceiling, b[2])),
               cream, 'dressed travertine')


def drain(p, centre, axis):
    # The round drain is inset on the left at the transition to the
    # outer sill. The dark recess only extends to the inner rim.
    q = centre+along(axis, -.967, -.193)
    p.pole(q, 0, .006, .079, (123, 118, 107), 28, finish='belfry metal')
    p.pole(q, .006, .002, .061, (34, 31, 30), 24, finish='belfry metal')
    for i in range(-4, 5):
        t = .013*i
        p.box(q+axis*t, .006, 2*sqrt(.061**2-t*t), .008, .003,
              (132, 125, 111), axis, 'belfry metal')


def ironwork(p, centre, axis):
    # The grille projects in three facets. One row of circular links
    # crosses the field of view, with extras near the floor and spring.
    # The vertical rods also keep the camera inside the gallery.
    gap = .151
    wing = sqrt(gap**2-.074**2)
    stations = []
    for i in range(-9, 10):
        side = max(0, abs(i)-5)
        x = np.clip(i, -5, 5)*gap+np.sign(i)*side*wing
        q = centre+along(axis, x, 1.009-.074*side)
        end = spring+sqrt(radius**2-x**2)
        r = .014 if abs(i) in (9, 5) else .0085
        p.pole(q, -.003, end+.01, r, iron, 6, caps=False)
        stations.append((q, end))
    for side in (-1, 1):
        end = stations[0 if side < 0 else -1][0]
        other = centre+along(axis, side*radius, .713)
        for y in (.134, 1.364, 2.55, 4.91):
            p.tube((end[0], y, end[1]), (other[0], y, other[1]), .014, iron,
                   8, caps=False, finish='belfry metal')
    for (a, h), (b, k) in zip(stations, stations[1:]):
        p.tube((a[0], h-.105, a[1]), (b[0], k-.105, b[1]), .013, iron,
               6, caps=False, finish='belfry metal')
        for y in (.134, .687, 1.364, 2.55, 4.91, 5.272):
            yield (a+b)*.5, (b-a)*.5, y


def links(items):
    """Bend flat bar into rings. Share vertices around each curved face."""
    centre, tangent, height = (np.asarray(v) for v in zip(*items))
    direction = unit(tangent)
    out = np.column_stack((-direction[:, 1], np.zeros(len(items)), direction[:, 0]))
    across = np.column_stack((direction[:, 0], np.zeros(len(items)), direction[:, 1]))
    middle = np.column_stack((centre[:, 0], height, centre[:, 1]))
    steps = 16
    a = np.arange(steps)*2*pi/steps
    radial = np.cos(a)[None,:,None]*across[:,None,:]+np.sin(a)[None,:,None]*(0,1,0)
    index = np.arange(len(items)*steps*2).reshape(-1,steps,2)
    edge = np.concatenate((index, np.roll(index, -1, axis=1)), axis=2)
    ix = edge[:,:,[0,1,3,3,2,0]].reshape(-1,3)
    profile = [(.058,-.008),(.058,.008),(.069,.008),(.069,-.008),(.058,-.008)]
    for (ra, da), (rb, db) in zip(profile, profile[1:]):
        a = middle[:,None,:] + radial*ra + out[:,None,:]*da
        b = middle[:,None,:] + radial*rb + out[:,None,:]*db
        points = np.stack([a,b], axis=2).reshape(-1,3)
        normals = unit((da-db)*radial + (rb-ra)*out[:,None,:])
        xyz = np.einsum('ij,jk->ik', points, hoover.axis)
        norm = np.einsum('ij,jk->ik', normals.reshape(-1,3), hoover.axis)
        yield xyz+origin, np.repeat(norm,2,axis=0), ix, iron, dict(name='belfry metal')


def gallery():
    p = Pieces(origin, hoover.axis)
    rings = []
    for centre, axis, left, right in openings():
        shell(p, centre, axis, left, right)
        drain(p, centre, axis)
        rings.extend(ironwork(p, centre, axis))
    carillon.cage(p)
    carillon.booth(p)
    hoover_lift.stop(p, True)
    carillon.clavier(p)
    carillon.yokes(p)
    yield from carillon.chimes(p)
    yield from p.finish()
    yield from links(rings)
