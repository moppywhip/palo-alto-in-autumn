"""Sections through the short hips and intersecting gables on Lincoln.

Run from work with the GIS environment. The angles in the baked model are
the survey angles used by roof.js, independent of the entry orientation.
Calculate the wall/roof intersections in the street frame, including the
breaks along the inside faces of the wings.
"""
from types import SimpleNamespace
from pathlib import Path
import json
import math
import numpy as np
from shapely.geometry import Polygon
from roofmodel import assembly
from streetRoofs import records, ends
from streetside import frame, export

models = {}
revised = {}

def join(verts, faces, perimeter):
    """Unify intersections rounded on opposite sides of a millimetre.

    The drip is sampled independently and straight outlines may lose
    vertices to simplification. Subdivide long edges at those vertices
    before sending the faces to the game's triangulator.
    """
    unique, index = [], {}
    for i, v in enumerate(verts):
        for j, u in enumerate(unique):
            if max(abs(v-u)) <= 2:
                index[i] = j
                break
        else:
            index[i] = len(unique)
            unique.append(v)
    points = np.array(unique)

    def split(ids):
        line = []
        for a, b in zip(ids,ids[1:]+ids[:1]):
            u, v = index[a], index[b]
            if u == v:
                continue
            line.append(u)
            d = points[v] - points[u]
            p = points - points[u]
            t = (p @ d) / (d @ d)
            close = np.max(abs(p - t[:,None]*d), axis=1) < 2.5
            inside = np.where((t>0) & (t<1) & close)[0]
            line.extend(inside[np.argsort(t[inside])].tolist())
        assert len(set(line)) == len(line), line
        return line

    planes = []
    for a,b,*loops in faces:
        rings = list(map(split,loops))
        if len(rings[0])>2:
            planes.append([a,b,*(r for r in rings if len(r)>2)])
    return points.flatten().tolist(), planes, split(perimeter)

def fit(i, wings, eave=.322):
    b = records[i].copy()
    if i in revised:
        b[4], b[5] = revised[i]
    centre, t, _ = frame(b)
    outline = (np.reshape(b[4], (-1, 2)) - centre) @ t.T
    geom = Polygon(outline).buffer(eave - .322, join_style=2)
    a = SimpleNamespace(record=b, origin=centre, W=outline, geom=geom)
    model = assembly(a, wings)
    assert model, i
    # Keep the local origin and orientation of the existing roof mesh.
    angle = b[9][0]
    c, s = math.cos(angle), math.sin(angle)
    to_roof = np.array([[c,-s],[s,c]])
    verts = np.reshape(model[2], (-1,3))
    xy = ((verts[:,:2] / 1000) @ t + centre - b[10][:2]) @ to_roof
    verts[:,:2] = np.round(xy * 1000)
    for facet in model[3]:
        # Sub-unit precision matters across the long, almost square porch.
        facet[:2] = np.round(facet[:2] @ t @ to_roof, 3).tolist()
    v, faces, eaves = join(verts, model[3], model[5])
    models[i] = [*b[10][:2],v,faces,model[4],eaves]

# 308. The canopy hides the right-hand plane. Its hip meets the same
# gutter as the other planes above the recessed porch. A lower roof
# extends behind the step at the back of the house.
fit(50641, [
    [(.554,0,9.897),(-.554,0,8.246),(0,-.584,6.619),(0,.561,12.899)],
    [(.557,0,9.649),(-.566,0,7.77),(0,-.695,3.922),(0,.587,15.716),*ends(2,16.571)],
    [(.201,0,8.253),(-.4,0,7.37),(0,.581,14.419),(0,-.448,3.953),*ends(2,16.571)],
    [(.409,0,5.929),(-.442,0,5.512),(0,.513,12.935),(0,-.334,-1.109)],
    [(0,0,6.362),(0,.322,8.236)],
    [(0,0,3.482)]
],.394)

# 329. The front ridge ends in the slope below the large transverse
# ridge. A second, shorter gable lies over the steps on the left.
fit(50706, [
    [(.823,0,7.194),(-.804,0,6.997),*ends(.346,9.18)],
    [(.869,0,10.055),(-.919,0,3.232),*ends(3.398,9.027)],
    [(0,-.774,1.128),(0,.719,14.168)],
    [(.464,0,8.818),(-.368,0,6.649),(0,-1.118,-.679),(0,.612,17.737)],
    [(0,-.162,4.032),(0,0,4.23)]
])

# 356. Two hipped pavilions on either side of the lower street gable
# and a pair of long wings either side of the rear court.
fit(50646, [
    [(.358,0,4.292),(-.417,0,4.65),*ends(-.78,5.09)],
    [(0,-.47,2.637),(0,.487,8.87),(.517,0,7.476),(-.509,0,8.683)],
    [(.745,0,8.916),(-.63,0,3.541),(0,-.766,1.713),(0,.676,10.913)],
    [(.73,0,2.477),(-.787,0,11.085),(0,-.778,1.618),(0,.782,11.711)],
    [(.468,0,7.162),(-.447,0,3.387),(0,-.497,2.573),(0,.374,11.902)],
    [(.47,0,9.108),(-.437,0,3.357),(0,-.437,-1.342),(0,.426,13.236)],
    [(.373,0,1.429),(-.333,0,8.201),(0,-.333,1.661),(0,.352,11.903)],
    [(0,0,2.895)]
])

# 365. The front of the porch was traced around the upper bow. Its
# fascia is actually straight for 13 metres, ending beside the steps.
# The second storey extends across the setback of the right-hand room.
revised[64585] = [records[64585][4][:18] + [
    284.31,812.425, 284.471,816.708, 297.544,816.58,
    297.535,814.361, 305.451,814.284], 10]
fit(64585, [
    [(0,-.221,3.955),(0,0,4.428)],
    [(0,-.48,6.434),(0,.443,13.575),*ends(2.312,16.665),(60,0,278.237)],
    [(.72,0,5.712),(-.732,0,15.595),*ends(2.312,9.117)],
    [(0,.406,14.023),(0,-.478,6.485),*ends(2.312,16.665),(60,0,-412.38)],
    [(0,-.464,4.694),(0,.549,11.156),*ends(3.721,8.567)],
    [(.277,0,2.494),(-.193,0,6.73),*ends(14.116,21)],
    [(0,0,3.754)]
])

export('lincolnPitches',models,'Lincoln Avenue. Roof intersections from geo/lincolnPitches.py.')
with Path('geo/lincolnPitches.js').open('a') as out:
    out.write('export const lincolnOutlines='+json.dumps(revised,separators=(',',':'))+'\n')
