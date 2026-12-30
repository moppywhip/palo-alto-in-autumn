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

# Waverley. The two-storey mass stops short of a low rear extension.
fit(50987, [
    [(0,-.462,6.257),(0,.424,9.857),(.499,0,6.691),(-.361,0,11.274),*ends(-3.425,9.281)],
    [(0,0,5.986),*ends(-3.425,9.281)],
    [(0,0,3.685)]
])

# 405. The axes on the upper chamber run square to the parcel. The
# original 0.53 m stagger belongs to the overhanging eave, not the wall.
revised[64590] = [records[64590][4][0:20]+[
    356.627,821.874, 361.824,821.874, 362.711,823.422, 365.55,823.422,
    365.61,826.41, 371.81,826.41],14]
fit(64590, [
    [(.315,0,6.798),(-.365,0,6.36),*ends(1.705,8.014),(60,0,164),(-60,0,152)],
    [(.329,0,8.662),(-.348,0,5.847),*ends(7.793,13.475),(-60,0,102)],
    [(.329,0,8.662),(-.348,0,5.847),*ends(6.413,15.395),(60,0,408),(-60,0,102)],
    [(.351,0,7.977),(0,-.311,2.792),*ends(-1,13.475),(-60,0,-136)],
    [(.28,0,7.344),(-.489,0,5.506),*ends(13.482,20.136),(60,0,386),(-60,0,173)],
    [(.427,0,7.741),(0,.455,11.33),(-60,0,-189),*ends(12,18.446)],
    [(0,.338,10.203),(0,0,3.164)]
])

# 409. Half-round tiles at the gable of the deep projecting wing.
fit(50714, [
    [(0,-.508,5.406),(0,.599,10.091),(60,0,155)],
    [(.481,0,2.929),(-.506,0,10.211),*ends(-7.579,7.769)],
    [(0,0,4.351)]
])

# 427. The middle is flat. The tile skirt is only about two metres deep.
fit(50774, [
    [(.578,0,9.41),(-.509,0,9.322),(0,-.581,6.614),(0,0,7.68)]
],.266)

# 436. The short portico with two round columns stops below the
# upper floor. Continue the roof plane behind its gabled canopy.
revised[51006] = [records[51006][4][:10]+[410.76,861.49,410.77,870.68,415.24,870.68],4]
fit(51006, [
    [(0,-.525,6.308),(0,.519,11.322)],
    [(.463,0,9.014),(-.478,0,7.598),*ends(5.42,17.16)],
    [(0,0,3.246)]
])

# 439. Twin wings enclosing a diagonal door. Rear outbuildings are
# one storey and sit well below the two long hipped slopes.
fit(50761, [
    [(.783,0,8.566),(-.84,0,8.448),(0,-.834,5.746),(0,.798,18.723),*ends(-2,16.533)],
    [(0,-.797,-2.261),(0,.824,19.472),(.723,0,16.057),(-.653,0,8.435),*ends(7.512,16.538)],
    [(0,0,3.481)]
])

# 451. The tiles rise and turn down towards a flat section in the centre.
fit(50979, [
    [(0,-.401,5.65),(0,.399,7.419),(.369,0,7.737),(-.351,0,7.7)],
    [(0,-.372,3.549),(0,.491,11.045),(.376,0,7.866),(-.387,0,7.962),*ends(-.713,11.16)],
    [(.387,0,7.814),(-.427,0,5.421),(0,-.408,5.681),(0,.406,10.223),*ends(-.713,11.16)],
    [(-.408,0,8.015),(.364,0,5.466),(0,-.398,5.803),(0,.413,10.086),*ends(-.713,11.16)],
    [(0,0,5.814),*ends(-.713,11.16)],
    [(0,0,3.244)]
])

# 467. The stair gable is offset from the longer wing to the west.
# The small bay on its left has a single-storey hipped roof.
fit(51039, [
    [(0,-.936,5.036),(0,.954,13.093),(60,0,267.163),*ends(-.394,13.458)],
    [(0,-.87,5.132),(0,.849,10.728),*ends(-.538,10.798)],
    [(.998,0,6.838),(-1.015,0,7.061),*ends(-.725,4.634)],
    [(1.008,0,7.184),(-.907,0,7.336),*ends(5.83,13.333)],
    [(.397,0,5.775),(-.386,0,1.059),(0,-.425,3.722),*ends(-2.721,3.216)],
    [(0,0,2.746)]
])

# Cowper. The two short ridges sit above the enclosed porch, behind
# the scrolled copings. The central roof has a broad flat lantern.
fit(50974, [
    [(.49,0,8.025),(-.342,0,7.514),(0,-.51,2.236),(0,.501,13.953),(0,0,6.207)],
    [(.463,0,7.654),(-.532,0,1.661),*ends(-.413,6.883)],
    [(.498,0,1.827),(-.467,0,7.733),*ends(-.428,6.313)],
    [(0,-.099,3.162),*ends(-1,4.283)],
    [(0,0,3.667),(0,-.059,3.142)]
], eave=.049)

# 510. The rear rooms and hipped east wing run across the long ridge.
fit(51059, [
    [(0,-1.107,5.03),(0,1.073,11.663),(1.047,0,13.862),(-1.019,0,14.196)],
    [(-1.084,0,4.187),(1.074,0,10.293),(0,.713,13.857),*ends(2.937,13.913)],
    [(.982,0,-1.538),(-.954,0,11.624),*ends(1.963,13.475)],
    [(.979,0,20.598),(-1.125,0,-7.798),(0,-1.029,-.173),(0,.991,15.274),*ends(3.383,13.631)],
    [(0,0,3.355)]
])

# 528. Low front gable. The far gable ends against the side hedge.
fit(51024, [
    [(0,-.507,1.731),(0,.479,8.135)],
    [(.561,0,4.44),(-.57,0,4.228)],
    [(.309,0,1.421),(-.428,0,7.191),*ends(2.013,12.479)],
    [(0,0,2.655)]
])

# 536. Central gable flanked by a pair of hips.
fit(51061, [
    [(.913,0,8.983),(-.958,0,10.347),(0,-1.591,6.141),(0,.951,20.363)],
    [(0,0,6.12)]
])

# 539. Front-to-back returns along the east side to the garage.
fit(51036, [
    [(0,-.537,5.176),(0,.479,9.305),(60,0,318),(-60,0,351)],
    [(.329,0,4.586),(-.406,0,8.801),*ends(3.682,12.745)],
    [(0,0,3.601),*ends(3.243,8.26)],
    [(0,-.235,2.957),(0,0,3.214),*ends(-.978,3.361)],
    [(.445,0,1.619),(-.416,0,6.324),*ends(19.947,31.794)],
    [(0,0,2.695)]
])

# 585. The flat top of the two main slopes breaks for the smaller
# projecting gable on the right and the glazed porch to its left.
fit(51042, [
    [(.95,0,10.955),(-.923,0,9.703),(0,0,8.708),*ends(1.873,18.21)],
    [(1.078,0,7.472),(-.923,0,9.703),(60,0,44.1),*ends(-.419,2.902)],
    [(0,-.334,3.488),(0,0,5.028)]
])

export('lincolnPitches',models,'Lincoln Avenue. Roof intersections from geo/lincolnPitches.py.')
with Path('geo/lincolnPitches.js').open('a') as out:
    out.write('export const lincolnOutlines='+json.dumps(revised,separators=(',',':'))+'\n')
