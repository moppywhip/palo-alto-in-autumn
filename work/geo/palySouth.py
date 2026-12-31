"""Fit the roof sections across Churchill Avenue from Palo Alto High School.

Run `python3 geo/palySouth.py` from work to regenerate the mesh table.
The ground plan and heights are in metres. A section may contain several
intersecting pitched wings. Each wing is clipped by its lowest plane, then
the wings are combined by taking the highest surface at each point. The
same planes yield the cut line on every wall, including returns. The
local x axis points approximately towards Alma and z away from Paly.

The numerical sections below define the model completely. With an optional
local USGS point cache, report per-section residuals too. Source details and
discrepancies between survey years are in references/palySouth.md.
"""
from collections import Counter
from pathlib import Path
from types import SimpleNamespace
from math import cos, sin
import argparse
import json
import numpy as np
import shapely as sh
from shapely.geometry import Polygon
from shapely.geometry.polygon import orient
from roofmodel import assembly, top

models = {}
fitted = {}


def close_seams(mesh):
    """Share indices across clipped ridges and the stepped drip line.

    The general fitter rounds each facet separately to millimetres.
    An almost-vertical face can therefore end at a different vertex
    from its neighbour. Merge the coincident ends, then split the long
    edge at each intervening knot on the opposing side.
    """
    vertices = np.reshape(mesh[2], (-1, 3))
    faces = mesh[3]
    loops = [mesh[5], *(loop for plane in faces for loop in plane[2:])]
    aliases = []
    for i, point in enumerate(vertices):
        diff = abs(vertices[:i] - point)
        coincident = (diff[:, :2] == 0).all(1) | (diff <= 1).all(1)
        aliases.append(aliases[coincident.argmax()] if coincident.any() else i)
    unique = np.arange(len(vertices)) == aliases
    edges = Counter()
    for ring in loops:
        ids = [aliases[i] for i in ring]
        result = []
        for a, b in zip(ids, ids[1:] + ids[:1]):
            if a == b:
                continue
            delta = vertices[b] - vertices[a]
            offsets = vertices - vertices[a]
            progress = offsets @ delta / (delta @ delta)
            residual = abs(offsets - progress[:, None] * delta).max(axis=1)
            on = np.flatnonzero(unique & (progress > 0) & (progress < 1) & (residual < 1.15))
            result.append(a)
            result.extend(on[np.argsort(progress[on])].tolist())
        # A tangent cut may leave a zero-width excursion off a face.
        while len(set(result)) != len(result):
            i = next(i for i in range(len(result)) if result[i-2] == result[i])
            result = (result[i:] + result[:i])[:-2]
        assert len(result) >= 3
        ring[:] = result
        edges.update(tuple(sorted(edge)) for edge in zip(result, result[1:] + result[:1]))
    # The fitter discards slivers. At some small junctions retain the
    # last triangle so that even their near-vertical returns are sealed.
    gaps = [edge for edge, count in edges.items() if count != 2]
    if gaps:
        tri = sorted({i for edge in gaps for i in edge})
        assert len(gaps) == len(tri) == 3 and all(edges[e] == 1 for e in gaps)
        dx = vertices[tri[1:]] - vertices[tri[0]]
        assert 0 < abs(np.linalg.det(dx[:, :2])) < 400
        slopes = np.linalg.solve(dx[:, :2], dx[:, 2])
        faces.append([*np.rint(slopes * 1000).astype(int).tolist(), tri])
        loops.append(tri)
    used = sorted({v for ring in loops for v in ring})
    index = {v: i for i, v in enumerate(used)}
    mesh[2] = vertices[used].flatten().tolist()
    for ring in loops:
        ring[:] = [index[i] for i in ring]


def rect(left, front, right, rear):
    return [right, front, left, front, left, rear, right, rear]


def section(key, centre, outline, planes, inset=.37):
    x, z, a = centre
    assert x == round(x, 2) and z == round(z, 2)
    rotation = np.array([[cos(a), sin(a)], [-sin(a), cos(a)]])
    fascia = Polygon(np.array(outline).reshape(-1, 2))
    assert fascia.is_valid, key
    if isinstance(inset, (float, int)):
        walls = fascia.buffer(-inset, join_style=2)
    else:
        walls = Polygon(np.array(inset).reshape(-1, 2))
    assert walls.is_valid and fascia.covers(walls), key
    ring = np.array(orient(walls, -1).exterior.coords)[:-1]
    # Start each ring at the street-facing edge of the main volume.
    edges = np.roll(ring, -1, axis=0) - ring
    start = np.argmin(edges[:, 0])
    ring = np.roll(ring, -start, axis=0)
    record = SimpleNamespace(origin=[x, z], record=[key, 0], W=ring,
                             geom=fascia.buffer(-.322, join_style=2))
    result = assembly(record, planes)
    assert result, key
    close_seams(result)
    points = ring @ rotation + [x, z]
    models[key] = [a, np.round(points, 4).flatten().tolist(), result]
    fitted[key] = (np.array([x, z]), rotation, fascia, planes)


def span_x(z, y, pitch, left=None, right=None):
    pitch_pair = [(0, pitch, y-z*pitch), (0, -pitch, y+z*pitch)]
    if left is not None:
        pitch_pair.append((pitch, 0, y-left*pitch))
    if right is not None:
        pitch_pair.append((-pitch, 0, y+right*pitch))
    return pitch_pair


def span_z(x, y, pitch, front=None, back=None):
    pitch_pair = [(pitch, 0, y-x*pitch), (-pitch, 0, y+x*pitch)]
    if front is not None:
        pitch_pair.append((0, pitch, y-front*pitch))
    if back is not None:
        pitch_pair.append((0, -pitch, y+back*pitch))
    return pitch_pair


def width(left, right):
    # Almost vertical faces stepping from one eave to another.
    return [(48, 0, 4-48*left), (-48, 0, 4+48*right)]


def depth(front, rear):
    return [(0, 48, 4-48*front), (0, -48, 4+48*rear)]


def verify(path):
    if not path:
        return
    points = np.load(path)
    points = points[(points[:, 3] == 6) & (points[:, 2] > 2.06), :3]
    errors = []
    for key, (o, rotation, fascia, planes) in fitted.items():
        p = np.einsum('ij,kj->ik', points[:, :2] - o, rotation)
        take = sh.contains_xy(fascia, *p.T)
        if not take.any():
            continue
        err = np.abs(top(planes, p[take]) - points[take, 2])
        print(key, len(err), np.quantile(err, [.5, .8, .95]).round(3))
        errors.append(err)
    err = np.concatenate(errors)
    print(len(err), 'samples', np.quantile(err, [.5, .8, .95]).round(3))


# On El Camino the low front wing, courtyard and taller rear wing
# each follow a different street angle. Keep the courtyard open to
# the parking bays. The break between wings is a full storey.
section(49847, (-572.77,1437.8,.1143), [
    14.08,-20.25, -11.08,-19.17, -11.79,5.68, -15.09,5.21,
    -15.5,13.51, 4.73,15.41, 4.62,19.09, 10.09,19.27,
    10.79,5, -3.60,4.29, -2.72,-10.02, 5.52,-9.57,
    6.61,-.96, 10.76,-.19, 11.09,2.1, 17.15,.85
], [
    [(.296,.027,6.042),(-.320,-.015,.964),*depth(-21,6.8)],
    [(.261,-.039,.116),(-.296,.040,7.546),*depth(-21,2.4)],
    [(.018,.226,6.977),(-.010,-.249,.004),*depth(-21,-8.71),*width(-7.48,12.06)],
    [(0,.289,1.028),(0,-.313,6.902),*width(-16,-8.83)],
    [(.405,.017,.14),(-.416,-.016,7.049),*depth(8,20)],
    [(-.018,.324,3.06),(.019,-.313,9.657),
     (48,0,451.63),(-48,0,536.8),(-2.4,48,-256.6),(-5.44,48,-308.48),
     (3.68,-48,684.3)],
    [(0,0,2.614)]
], .256)
section(65430, (-577.65,1455.40,.1867), rect(-1.97,-1.89,2.05,1.73),
        [[(0,-.177,2.632),(0,.243,2.762)]], .18)

# Four related Southgate duplexes with very different street elevations.
# The wall setbacks form recesses below the porches. The first parcel's
# narrow gable over the picture window sits below a long hipped ridge.
section(49846, (-530.16,1432.04,.0056), [
    1.80,-12.57, -8.47,-12.57, -8.47,4.80, -6.56,4.80,
    -6.56,11.41, -.73,11.41, -.73,8.95, 3.22,8.95, 3.22,12.57,
    8.53,12.57, 8.53,6.07, .28,6.07, .28,3.29, 1.8,3.29
], [
    [(.415,0,6.318),(-.411,0,3.545),(0,.365,6.861),*depth(-14,3.219)],
    [(.399,0,6.023),(-.419,0,3.193),(0,.365,6.861)],
    span_z(-5.614,3.656,.395),
    span_x(.96,4.51,.375,None,-4.37),
    [(.402,0,1.316),(-.405,0,6.166),*depth(6.021,13)],
    [(0,0,2.572)]
], [
    1.45,-11.08, -3.259,-11.08, -3.259,-12.22, -8.12,-12.22,
    -8.12,4.45, -6.21,4.45, -6.21,11.06, -1.08,11.06, -1.08,8.60,
    3.57,8.60, 3.57,12.22, 8.18,12.22, 8.18,6.42, -.07,6.42,
    -.07,2.94, 1.45,2.94
])
section(49845, (-514.86,1429.95,-.0085), [
    5.05,-10.9, -5.02,-10.9, -5.02,6.8, -3.73,6.8, -3.73,10.91,
    2.94,10.91, 2.94,5.46, 5.05,5.46
], [
    [(.411,0,4.847),(-.412,0,4.902),(0,.329,5.909),*depth(-11,5.496)],
    span_z(-2.485,3.607,.343),
    span_z(-.369,4.401,.408,-4.96),
    [(0,0,2.561)]
], [
    4.68,-9.476, -.175,-9.476, -.175,-10.54, -4.65,-10.54,
    -4.65,6.43, -3.36,6.43, -3.36,10.54, 2.57,10.54, 2.57,5.09,
    4.68,5.09
])
section(49844, (-505.92,1441.24,-.0188),rect(-2.97,-3.31,2.96,3.31),
        [[(0,-.339,3.672),(0,.396,3.796),(.392,0,3.815)]], .244)
section(49843, (-496.62,1429.97,.0076), [
    5.03,-10.99, -5.05,-10.99, -5.05,6.44, -3.9,6.44, -3.9,11.01,
    3.34,11.01, 3.34,5, 5.03,5
], [
    [(.384,0,4.786),(-.415,0,5.010),(0,.387,7.138),(0,-.447,4.939)],
    [(.384,0,4.786),(-.364,0,4.365),(0,.387,7.138)],
    span_z(-.08,4.645,.398,8.08),
    [(0,0,2.749)]
], [
    4.64,-9.448, -.115,-9.448, -.115,-10.6, -4.66,-10.6,
    -4.66,6.05, -3.51,6.05, -3.51,10.62, 2.95,10.62,
    2.95,4.61, 4.64,4.61
])
section(49836, (-478.36,1429.94,.0033), [
    5.01,-10.65, -5.02,-10.65, -5.02,6.66, -3.58,6.66, -3.58,10.64,
    3.32,10.64, 3.32,5.02, 5.01,5.02
], [
    [(.398,0,4.824),(-.412,0,4.966),(0,-.331,5.258)],
    [(.387,0,4.501),(-.359,0,4.347)],
    span_x(3.146,4.251,.39,None,-3.385),
    [(0,0,2.636)]
], .388)
section(49835, (-470.55,1441.38,-.0004), [
    4.01,-3.40, -2.11,-3.40, -2.11,-.28, -4.03,-.28,
    -4.03,3.41, 4.01,3.41
], [
    [(.376,0,3.218),(-.397,0,4.647),(0,-.428,4.163)],
    [(0,.291,3.091),(0,-.382,4.096),*width(-4.33,-.458)],
    [(0,0,2.384)]
], .241)

# Pale yellow corner building. The front slope stops at the gallery.
# A slightly taller second hip turns the corner onto Madrono.
section(49834, (-458.96,1428.90,-.014), [
    6.13,-9.95, -6.18,-9.95, -6.18,-1.46, -1.51,-1.46,
    -1.51,2.45, -4.72,2.45, -4.72,10.77, 7.02,10.77, 7.02,-1.13, 6.13,-1.13
], [
    [(0,.393,9.716),(0,-.411,4.911),(.397,0,8.096),(-.382,0,8.062)],
    [(.362,0,6.674),(-.382,0,8.062),(0,.393,9.716)],
    [(.385,0,8.917),(-.398,0,9.747),(0,.424,5.758),(0,-.407,11.992)],
    [(.362,0,7.254),(-.398,0,9.747),(0,.320,7.394),(0,-.407,11.992)],
    [(0,0,5.561)]
], [
    5.67,-9.49, -5.72,-9.49, -5.72,-1.92, -1.05,-1.92,
    -1.05,2.91, -4.26,2.91, -4.26,10.31, 6.56,10.31,
    6.56,4.32, 4.29,4.32, 4.29,-4.52, 5.67,-4.52
])


# Madrono to Castilleja. The blue-grey gable has a lower cross gable
# on the right seen from the street, and a hip crossing the other wall.
section(49840, (-416.78, 1426.19, -.0081), [
    4.34,-7.6, -.71,-7.6, -.71,-5.37, -6.45,-5.37, -6.45,7.42,
    4.74,7.42, 4.74,.15, 6.59,.15, 6.59,-4.33, 4.34,-4.33
], [
    [(.598,0,6.521),(-.562,0,6.184), *depth(-5.492, 7.56)],
    [(.489,0,3.836),(-.617,0,5.943)],
    span_x(-2.07, 4.66, .538, .51)
], [
    3.93,-7.19, -.30,-7.19, -.30,-5.21, -6.04,-5.21, -6.04,7.01,
    4.33,7.01, 4.33,-.26, 6.18,-.26, 6.18,-3.92, 3.93,-3.92
])
section(49871, (-412.50, 1439.66, .0034), [
    4.22,-4.28, -1.13,-4.28, -1.13,-1.55, -5.08,-1.55, -5.08,4.28,
    4.29,4.28, 4.29,1.70, 5.1,1.7, 5.1,-1.7, 4.22,-1.7
], [
    [(.261,0,2.963),(-.367,0,4.065)],
    span_x(1.42, 3.135, .285, None, -.16)
], .223)
section(49872, (-404.31, 1441.02, .0126), rect(-2.89,-3.08,2.89,3.08),
        [[(.397,0,3.276),(-.387,0,3.292)]], .259)

# A brick cottage with a steep front slope, part of the original
# rear slope, and a much shallower extension that meets both of them.
section(49917, (-397.25,1428.36,-.0028), [
    6.80,-9.65, -6.76,-9.65, -6.76,-3.68, -3.66,-3.68, -3.66,7.27,
    -.51,7.27, -.51,9.68, 5.26,9.68, 5.26,-2.99, 6.8,-2.99
], [
    [(0,.974,12.594),(0,-1.161,1.037),(.787,0,10.914),(-.998,0,11.094)],
    [(0,.974,12.594),(0,-1.242,4.638),(1.177,0,9.430),(-.436,0,7.689),(0,0,7.221)],
    [(.251,0,4.902),(-.714,0,8.169),(0,.974,12.594)],
    [(.821,0,5.778),(-.714,0,8.169),(0,.974,12.594)],
    [(-.436,0,7.689), *width(1.041,5.4), *depth(-5.412,4.31)],
    [(0,0,3.43)]
], .276)

# The high, asymmetric cross hips at 50. The return roof at the garage
# changed after the laser flight, so use the more recent aerial outline.
section(49933, (-373.89,1425.54,.0182), [
    10.50,-4.21, 6.61,-4.21, 6.61,-5.81, -4.82,-5.81, -4.82,-2.56, -10.52,-2.56,
    -10.52,4.55, -4.53,4.55, -4.53,5.79, 7.24,5.79, 7.24,3.85, 10.50,3.85
], [
    [(0,.952,7.996),(0,-.62,9.303),(.944,0,15.452),(-.984,0,16.036)],
    [(0,.928,9.176),(0,-.931,9.881),(.921,0,3.28),(-.984,0,16.036)],
    [(.921,0,3.28),(-.862,0,11.341),(0,-.62,9.303)],
    [(0,.952,7.996),(0,-.931,9.881),(.944,0,15.452),(-.984,0,16.036)]
], .359)
section(65882, (-385.61,1436.71,.0074), rect(-4.352,-5.51,4.403,5.52),
        [span_z(.054, 4.718, .444, -2.241, 2.297)], .414)

section(49865, (-346.54,1424.16,-.0025), [
    9.12,-4.51, -1.62,-4.51, -1.62,-1.94, -9.16,-1.94, -9.16,4.31, 9.12,4.31
], [
    [(0,.725,6.746),(0,-.726,6.495), *width(-1.678, 9.39)],
    [(0,.743,3.881),(0,-.775,5.783)],
    [(-.702,0,9.234),(.718,0,3.854),(0,.725,6.746)]
], .329)

# Castilleja corner. The taller front hip meets the roof of the
# transverse upper wing. Two short, lower wings frame the side entry.
section(49899, (-301.48,1431.71,.0164), [
    4.12,-12.68, -4.07,-12.68, -4.07,-6.09, -7.62,-6.09,
    -7.62,-1.43, -5.09,-1.43, -5.09,.2, -1.03,.2, -1.03,-1.18,
    .96,-1.18, .96,2.77, 1.97,2.77, 1.97,9.61, -2.56,9.61,
    -2.56,12.60, 7.25,12.60, 7.25,2.77, 7.48,2.77,
    7.48,-4.54, 6.45,-4.54, 6.45,-10, 4.12,-10
], [
    [(.492,0,6.111),(-.411,0,7.258),(0,.439,10.892),(0,-.473,4.664),
     *width(-1.685,4.244)],
    [(.488,0,4.703),(-.489,0,8.624),(0,.477,10.39),(0,-.461,6.841),
     *width(1.109,6.679),*depth(-10.2,2.679)],
    [(0,.499,8.4),(0,-.473,4.664),(.464,0,8.821),(-.489,0,8.624),
     *depth(-6.22,-1.494)],
    [(.207,0,4.001),(-.337,0,2.964),(0,.354,7.142),*depth(-13,-.118)],
    [(-.207,0,3.761),(0,0,3.051),*width(1.76,7.73),*depth(2.614,9.713)],
    [(0,0,2.658)]
], .405)

# Twin longitudinal ridges behind the steep gable with exposed timber.
section(49935, (-284.44,1426.18,.0036), [
    5.36,-6.92, -1.6,-6.92, -1.6,-5.34, -5.39,-5.34,
    -5.39,6.73, 5.36,6.73
], [
    [(.853,0,9.308),(-.928,0,5.360),(0,1.165,8.828)],
    [(1.076,0,4.422),(-1.042,0,8.289),(0,-.205,5.277)],
    [(.887,0,4.691),(-.888,0,8.963),(0,1.165,8.828),(0,-1.671,12.86)],
    [(0,1.165,8.828),(0,-.21,6.137),*width(-5.53,5.45),*depth(-5.416,4.54)],
    [(0,0,2.582)]
], .283)
section(49858, (-289.12,1440.38,-.002), [
    1.93,-4.36, -3.14,-4.36, -3.14,4.34, 3.15,4.34,
    3.15,1.40, 1.93,1.40
], [
    [(.487,0,4.111),(-.507,0,2.511),(0,-.451,4.091)],
    [(0,.486,2.368),(0,-.451,4.091)],
    [(0,0,2.27)]
], .257)

# The picket fence on the Mariposa corner encloses a low front wing,
# a pair of narrow oriels at the upper storey and a half hip at the back.
section(49857, (-266.26,1429.24,-.0075), [
    4.68,-9.83, -5.77,-9.83, -5.77,-3.88, -3.42,-3.88,
    -3.42,9.82, 4.55,9.82, 4.55,5.63, 5.81,5.63, 5.81,-7.37,
    4.68,-7.37
], [
    [(0,.332,6.128),(0,-.251,1.954),*depth(-10.4,-4.06)],
    [(.29,0,5.248),(-.29,0,7.149),(0,-.154,5.953),*depth(.493,10)],
    [(.29,0,5.248),(-.29,0,7.149),(0,.289,7.341),(0,-.354,6.043),
     *width(.528,6.06),*depth(-7.49,5.94)],
    [(0,.29,7.34),(0,-.319,5.502),*width(.437,6.04),*depth(-7.38,1.445)],
    [(.253,0,5.801),(-.257,0,6.318),*width(-.675,3.686),*depth(-8.561,-3.781)],
    [(0,.286,7.242),(0,-.281,3.984),*width(-2.765,4.846),*depth(-7.802,-4.312)],
    [(.272,0,3.612),(0,-.129,2.486),*depth(-11,.769)],
    [(0,0,2.5)]
], .31)

# The former garage on Mariposa has a tiled mansard rather than a tall,
# continuous hip. Both wings end at the same flat, skylit centre.
section(49856, (-219.83,1431.26,-.0097), [
    13.52,-11.75, -1.59,-11.75, -1.59,-2.24, -13.62,-2.24,
    -13.62,11.76, 13.52,11.76
], [
    [(.921,0,16.974),(-.931,0,16.926),(0,.968,6.547),(0,-.963,16.27),(0,0,5.997)],
    [(.916,0,5.678),(-.931,0,16.926),(0,.896,14.732),(0,-.963,16.27),(0,0,5.917)]
], .247)



# Roofs in the second row are visible over the fences and down the side
# streets. Retain each property's orientation, including the skewed parcel
# north of the sweep of the El Camino lots.
section(65431, (-579.34,1464.52,.1328), [
    4.07,-5.11, -8.32,-5.48, -8.35,-.95, -6.06,-1.03,
    -5.71,5.85, 7.09,5.65, 6.99,2.76, 4.26,2.55,
    4.21,-.9, 7.65,-.95, 7.65,-4.33, 4.14,-4.57
], [
    span_x(-2.536,3.851,.194),span_x(2.696,3.752,.185,-4.28),
    [(0,0,3.279)]
], .305)
section(65428, (-546.95,1456.35,-.5904), [
    4.69,-5.56, 1.63,-6.29, -5.36,-4.94, -6.16,4.58,
    -1.85,4.75, -1.75,5.86, 4.99,5.47, 5.31,-3.56
], [
    [(.363,0,8.303),(-.374,0,6.364),(0,.362,8.175),(0,-.369,7.408)],
    span_x(2.45,7.27,.359,-.564,2.91),
    span_z(2.36,4.725,.245,-3.643),
    [(0,0,3.884)]
], .343)
section(67013, (-518.91,1461.02,.0067), [
    9.05,-10.47, 1.89,-10.61, 1.89,-7.83, -3.49,-7.68,
    -3.68,-5.69, -8.76,-6.09, -9.13,-.87, -5.71,-.21,
    -5.71,4.13, -2,4.13, -2,8.69, 1.26,8.69, 1.26,10.31, 4.46,10.58,
    7.32,10.11, 7.07,3.49, 4.33,3.56, 3.58,-3.51, 9.1,-3.59
], [
    [(.399,0,8.227),(-.395,0,6.831),*width(-6.154,1.335),*depth(-8.128,4.269)],
    [(.385,0,7.016),(-.41,0,7.225),(0,-.376,9.633),*width(-2.126,1.384),*depth(-1.026,8.623)],
    [(.385,0,7.016),(-.41,0,7.225),*width(1.226,3.655),*depth(-.213,2.519)],
    [(.011,.408,9.209),(-.014,-.398,4.631),*width(-1.526,5.588),*depth(-7.887,-3.516)],
    [(.011,.408,9.209),(-.014,-.398,4.631),*width(5.102,6.35),*depth(-5.964,-3.516)],
    [(0,.391,8.226),(0,-.384,6.165),*width(-7.057,-1.311),*depth(-6.004,.669)],
    [(.421,0,3.014),(-.394,0,6.844),*depth(-10.66,-3.646)],
    [*span_z(3.733,5.169,.391),*depth(3.261,10.886)],
    [(0,.362,4.854),(0,-.348,3.311),*width(-1.121,4.013)],
    [(0,.319,5.817),(0,-.306,3.725),*width(-9.543,-4.973)],
    [(0,0,3.209)]
], .336)
section(49849, (-500.2,1463.93,.0209), [
    -3.59,-7.41, -6.32,-7.41, -6.32,7.52, -.03,7.52, -.03,4.07,
    .94,4.07, .94,5.13, 6.36,5.13, 6.36,-5.46, -3.59,-5.46
], [
    [(.395,-.013,8.232),(-.369,.016,6.245),*width(-6.63,1.301),*depth(-4.713,3.926)],
    [(.395,-.013,8.232),(-.406,-.011,5.997),*width(-6.63,.043),*depth(2.283,6.052)],
    [(-.033,.455,5.587),(-.033,-.468,4.676)],
    [(-.001,-.326,5.402),*width(-6.612,1.395),*depth(-.8,7.79)],
    [(0,.324,7.333),(0,-.302,5.217),*width(-2.004,2.517),*depth(-4.991,-.358)],
    [(.315,0,4.986),(-.34,0,1.797),*depth(-7.541,-4.526)],
    [(0,0,2.537)]
], .383)
section(49838, (-480.60,1460.24,-.0053), [
    4.35,-12.77, -7.98,-12.77, -7.98,-5.04, -4.18,-5.04, -4.18,1.05,
    -6.19,1.05, -6.19,6.4, -4.52,6.4, -4.52,11.75, 3.53,11.75,
    3.53,12.8, 7.99,12.8, 7.99,6.86, 6.91,6.86, 6.91,3.38, 4.35,3.38
], [
    [(.411,0,7.297),(-.401,0,7.382),(0,.414,10.909),(0,-.394,10.155)],
    span_x(-8.863,7.197,.398,-3.989,.246),
    span_x(7.918,6.895,.381,.35,4.208),[(0,0,5.522)]
], .371)
section(49841, (-471.3,1449.49,.0123),rect(-2.84,-3.3,2.83,3.29),
        [[(0,0,2.512)]], .216)
section(49842, (-459.4,1459.68,-.0041), [
    5.66,-12.16, -7.02,-12.16, -7.02,12.16, 2.95,12.16, 2.95,-2.15,
    5.47,-2.15, 5.47,-4.20, 7.09,-4.20, 7.09,-7.37, 5.66,-7.37
], [
    [(.41,0,5.448),(-.348,0,3.937),(0,-.319,6.829)],
    [(.432,0,7.951),(-.375,0,7.36),(0,.365,9.701),(0,-.339,4.108),*depth(-13,-2.062)],
    [(0,.354,9.243),(0,-.339,4.108),*depth(-13,-2.062)],
    [(0,0,2.749)]
], .374)

# The deep U at Madrono has tall roofs on diagonally opposite corners.
section(49916, (-417.17,1457.52,.094), [
    -3.98,-10.21, -8.84,-10.7, -9.79,-.84, -12.85,-.73, -12.63,5.22,
    -11.26,5.17, -11.09,9.45, -9.5,9.38, -9.42,11.62, -3.71,12.17,
    -3.79,10.55, 1.92,10.34, 1.98,12.17, 4.86,12.06, 5.87,.86,
    6.94,.82, 6.83,-1.8, 12.69,-2.03, 12.58,-4.79, 10.94,-4.73,
    10.82,-7.71, 12.24,-7.76, 12.12,-10.54, 10.01,-10.46,
    9.96,-11.83, 6.93,-11.70, 6.87,-13.06, 2.28,-12.74,
    3.84,2.85, .51,2.99, .38,-.32, -4.95,-.12
], [
    [(.405,.042,9.105),(-.409,-.001,6.263),*width(-8.124,.333),*depth(1.211,7.717)],
    [(.405,.042,9.105),(-.424,-.014,5.068),*width(-8.124,-2.78),*depth(-.91,1.731)],
    [(.405,.042,9.105),(-.411,-.049,5.646),*width(-8.124,-.287),*depth(5.211,10.644)],
    [(.387,-.033,4.109),(-.405,.08,10.456),*width(2.109,12.86),*depth(-11.777,-1.826)],
    [(.215,.023,5.577),(-.219,0,2.678),(0,.226,4.623)],
    [(.302,.041,5.671),(-.294,-.042,2.117),(0,.525,6.433),*width(-9.789,-4.492),*depth(-10.889,11.429)],
    [(0,.455,1.069),(0,-.422,7.157),*width(-11.629,-8.068)],
    [(-.021,.408,2.238),(.04,-.344,7.082),*width(-9.3,6.036)],
    [(.245,0,4.921),(.07,-.125,4.786),*width(1.81,7.183),*depth(-2.217,1.127)],
    [(0,0,2.342)]
], .266)
section(49869, (-390.16,1447.92,.0429),rect(-2.92,-1.86,2.92,1.86),
        [[(0,.187,2.449)]], .203)
section(49915, (-383.74,1449.51,-.0386),rect(-1.98,-3.20,1.98,3.20),
        [[(.96,0,4.43),(-.945,0,4.576),(0,1.004,5.386)]], .232)
section(49913, (-369.49,1449.32,.0707), [
    2.25,-1.71, 1.18,-1.71, 1.18,-3.64, -1.33,-3.64,
    -1.33,-1.60, -2.12,-1.60, -2.12,3.58, 2.25,3.58
], [
    [(.449,0,3.457),(-.461,0,3.632),(0,.466,4.392)],[(0,0,2.387)]
], .201)
section(49911, (-355.24,1450.28,.002), [
    3.29,-4.11, -3.28,-4.11, -3.28,1.45, -.79,1.45, -.79,4.13, 3.29,4.13
], [[(0,0,2.599)],[(.14,0,2.417)]], .197)
section(49870, (-390.32,1464.94,.0093), [
    5.97,-5.58, 1.78,-5.48, 1.86,-4.63, -2.98,-4.38,
    -2.88,-6.78, -5.68,-6.81, -6.07,1.09, -5.27,1.17, -5.29,2.33,
    -2.31,5.86, -2.24,6.79, 2.6,6.84, 2.68,2.8, 6.1,3.03
], [
    [(.951,0,5.201),(-.937,0,8.715),(0,.886,7.14),(0,-.97,5.694)],
    span_z(.253,5.182,.831),[(.165,0,3.387)],[(0,0,2.901)]
], .27)
section(49914, (-375.17,1462.06,-.0097), [
    .99,-8.61, -3.72,-8.61, -3.72,1.78, -5.61,1.78, -5.61,7.32,
    -1.53,7.32, -1.53,8.60, 2.08,8.60, 2.08,7.32, 5.52,7.32,
    5.52,-5.46, .99,-5.46
], [
    [(.501,0,4.941),(-.498,0,5.881),(0,-.483,6.612),(0,.502,5.714)],
    [(.501,0,4.941),(-.48,0,3.552),(0,.479,6.945)],
    [(0,.479,2.196),(0,0,3.671)],[(0,0,2.997)]
], .319)
section(49912, (-360.42,1463.1,.0058), [
    -.24,-8.05, -4.59,-8.05, -4.59,5.82, -2.67,5.82, -2.67,8.07,
    2.58,8.07, 2.58,5.91, 4.57,5.91, 4.57,-5.09, -.24,-5.09
], [
    [(.248,0,3.784),(-.164,0,3.612)],
    span_x(1.366,4.476,.268,-2.143,1.52),[(0,0,3.287)]
], .39)
section(49898, (-341.4,1459.22,-.0024), [
    1.15,-9.62, -7.17,-9.7, -7.04,12.28, -1.33,12.28, -1.33,8.24,
    3.18,8.24, 3.18,2.48, 4.7,2.48, 4.88,-5.64, 7.19,-5.64,
    7.19,-12.28, 1.15,-12.28
], [
    [(.456,0,6.143),(-.458,0,4.387),(0,-.456,6.618),(0,.426,3.855)],
    span_z(-4.332,4.092,.45,-6.941),span_z(4.15,3.986,.425),
    span_x(-2.522,3.497,.115),[(0,0,2.871)]
], .35)

section(49859, (-289.26,1448.44,-.0139),rect(-2.89,-2.16,2.88,2.15),
        [[(0,.277,3.308),(0,-.326,3.206)]], .184)
section(49934, (-303.96,1455.23,.0283), [
    6.31,-6.92, -7.97,-6.92, -7.97,.07, -4.44,.07,
    -4.44,6.95, 7.94,6.95, 7.94,-.56, 6.31,-.56
], [
    [(.022,.892,12.39),(-.023,-.898,6.062),*width(-8.12,2.838),*depth(-7.12,.194)],
    [(.662,0,8.969),(-.651,0,5.752),*width(-4.646,.091),*depth(-2.984,3.371)],
    [(.607,0,6.399),(-.689,0,7.786),*width(-1.45,2.888),*depth(-2.981,2.674)],
    [(-.216,-.04,4.331),(0,.399,6.161),*width(1.419,6.629)],
    [(0,.336,3.443),(0,-.362,5.587),*depth(-.49,7.27)],
    [(0,0,3.212)]
], .268)
section(49918, (-275.42,1455.10,-.0133), [
    9.22,-7.82, 7.73,-7.82, 7.73,-8.98, -1.08,-8.98, -1.08,-6.95,
    -4.16,-6.95, -4.16,2.79, -9.29,2.79, -9.29,8.97, 3.87,8.97,
    3.87,7.75, -3.95,7.75, -3.95,5.68, -2.33,4.62, 9.22,4.62
], [
    [(.492,0,3.375),(-.487,0,7.34),*depth(-9.11,4.784)],
    [(0,.43,1.213),(0,-.45,6.019)],[(0,0,2.445)]
], .296)
section(66789, (-224.82,1453.64,-.0166), [
    -1.55,-9.78, -1.55,-8.0, -7.50,-7.87, -8.08,4.49, -9.24,4.64,
    -9.24,9.59, 2.93,9.28, 3.04,5.78, 9.06,5.83, 8.74,-9.61
], [
    [(.393,0,5.479),(-.414,0,4.652),(0,.401,5.725),(0,-.44,7.223)],
    [(-.414,0,4.652),*width(-4.28,2.712),*depth(-1.421,5.73),(0,0,5.718)],
    [(.151,0,4.1),(0,0,3.434)],[(0,0,2.733)]
], .345)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', type=Path, help='optional [x,z,h,classification,...] point sample')
    verify(parser.parse_args().check)
    path = Path(__file__).with_suffix('.js')
    header = '// Generated by geo/palySouth.py. Local angle, wall ring, and roof mesh.\n'
    path.write_text(header + 'export const churchillRoofs='
                    + json.dumps(models, separators=(',', ':')) + '\n')
