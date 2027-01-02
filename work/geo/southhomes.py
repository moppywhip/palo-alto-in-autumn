"""Attach local city roofs and match the residential walks to their own doors.

The city footprint layer predates a few redevelopments, including Bryant
at N California. Keep each surviving building's city key. For a replacement
on the same site the key addresses the game's facade and roof override.
"""
from collections import Counter
import json
import subprocess
from math import cos, sin
from pathlib import Path

import numpy as np
import shapely as sh
from shapely.geometry import box, Polygon, LineString, Point
from shapely.geometry.polygon import orient

from base import read
from northhomes import tree_of, parts, present, fit_houses, yard_plots, plant
from roofsurvey import Survey
from roofplan import roof
from southgrid import extent, footprint
from southscan import folder
import calsites

# The depot and platform canopies are part of the train model.
station = box(-211,2498,-182,2705)
# The house was under construction in the 2020 point cloud. The
# irregular detached garage from the 2022 surface survey is part of
# 48106. Leave the older, square 48107 outline out of the generic pass.
bryant = [186.28,2473.93,186.28,2479.862,187.984,2479.862,187.984,2481.95,
          194.812,2481.95,194.812,2479.925,204.431,2479.925,204.431,2474.227,
          192.52,2474.227,192.52,2473.93]

# 658 Lowell has an attached garage facing the long drive. The former
# rear outbuilding has no roof returns in the county surface grid.
lowell = [800.16,1700.91,803.47,1700.91,803.47,1699.1,807.93,1699.1,
          807.93,1702.39,808.63,1702.39,808.63,1708.22,807.02,1708.22,
          807.02,1712.65,812.48,1712.65,812.48,1719.03,809.54,1719.03,
          809.54,1724.04,800.16,1724.04]

# At Middlefield the city outline was too far back from Lowell. Keep
# the low wings and the offset garage in the bounds for tile visibility
# and garden fitting. The front door is under the raised centre roof.
lowell_corner = [
    823.42,1701.46,830.02,1701.46,830.02,1700.31,836.92,1700.31,
    836.92,1701.46,841.57,1701.46,841.57,1707.88,839.34,1707.88,
    839.34,1715.81,840.14,1715.81,840.14,1721.27,833.12,1721.27,
    833.12,1711.76,829.91,1711.76,829.91,1708.68,827.99,1708.68,
    827.99,1710.38,823.42,1710.38
]

california = [
    187.55,2459.435,187.55,2467.388,193.36,2467.388,193.36,2468.46,
    199.146,2468.46,199.146,2467.388,202.33,2467.388,202.33,2467.926,
    204.305,2467.926,204.305,2468.478,210.288,2468.478,210.288,2461.768,
    204.305,2461.768,204.305,2465.792,202.33,2465.792,202.33,2459.435,
    194.373,2459.435,194.373,2460.08,192.398,2460.08,192.398,2459.435
]

# Retain even the smallest rear outbuildings and arcades where the interiors
# or street entrances are measured independently. Some are below 10 m².
shop_rows = {
    44608, # flat 8.77 m² auxiliary roof behind the west Cambridge shops
    44604,44605, # Shell canopy, shop and service yard at College
    59425,59421,59420,59423,59422,44744,44745,59732,59733,59731,
    44754,59427,59426,44748,59408,59407,44746,59424,44724,59727,59726,
    59725,44742,59728,59729,59730,44753,67576,67577,67578,67579,44756,
    44757,44759,59455,59456,59454,59453,43243,59734,43237,43238,59737,
    65537,59735,59736,65538,59265,59266,65545,65547,65548,65549,
}


# 2140–2142 Bryant changed between the elevation flights and the 2025
# ortho. Use the new flat roofs and their independent foundation runs.
bryant_rebuilt = {
    47909: (3.371,2,[102.5,2301.96,102.5,2311.32,111.88,2311.32,111.88,2301.96]),
    48191: (3.712,2,[120.674,2309.865,120.674,2313.254,132.701,2313.254,
                     132.701,2302.012,125.921,2302.012,125.921,2309.865]),
    48192: (4.015,8,[132.766,2301.963,132.766,2311.271,140.401,2311.271,
                     140.401,2312.968,142.41,2312.968,142.41,2311.271,
                     146.914,2311.271,146.914,2307.352,149.19,2307.352,
                     149.19,2314.107,157.432,2314.107,157.432,2301.941,
                     149.19,2301.941,149.19,2305.881,148.627,2305.881,
                     148.627,2301.963])
}


# Surveyed wall lines near Rinconada. The western attached garage shares
# its back wall with the house. Opposite, keep both ledges on the corner
# porch and the setback beside the drive instead of filling the court.
rinconada = {
    47873: [
        147.49,2066.97,147.49,2074.24,149.24,2074.24,150.38,2075.67,
        152.41,2076.58,152.41,2082.31,147.71,2082.31,147.71,2086.67,
        149.99,2086.67,149.99,2091.31,158.46,2091.31,158.46,2088.16,
        159.03,2087.42,159.03,2085.97,158.57,2085.26,158.57,2073.26,
        156.72,2073.26,156.72,2066.97
    ],
    47877: [
        185.79,2088.37,185.79,2094.47,190.17,2094.47,190.17,2102.67,
        191.76,2102.67,191.76,2103.28,195.06,2103.28,195.06,2104.79,
        198.68,2104.79,198.68,2100.02,209.76,2100.02,209.76,2104.94,
        215.11,2104.94,215.11,2100.47,218.35,2100.47,218.35,2097.91,
        219.31,2097.91,219.31,2089.95,212.49,2089.95,212.49,2092.81,
        207.83,2092.81,207.83,2091.02,207.51,2091.02,207.51,2088.36,
        204.63,2088.36,204.63,2091.02,198.8,2091.02,198.8,2089.81,
        191.12,2089.81,191.12,2088.37
    ],
}


def city_shapes(data, geoms):
    known = tree_of(data['b'])
    # New roofs replace the two Bryant corner houses. Former 59342
    # was already missing from the 2020 returns and 2025 driveway.
    used = {b[0] for b in data['b']} | {48105,48106,48107,49073,49079,49080,59342} | set(bryant_rebuilt) | calsites.retired
    source = []
    road = geoms['streets']
    sh.prepare(road)
    for q, r in read('BuildingRoof', ['GID'], extent):
        key = r.GID
        if len(q)<4 or key in used:
            continue
        g = max(parts(Polygon(q).buffer(0)),key=lambda g:g.area,default=None)
        if g is None or not footprint.contains(g.centroid) or station.contains(g.centroid):
            continue
        if key in rinconada:
            g = Polygon(np.reshape(rinconada[key],(-1,2)))
        if key == 44385:
            # The earlier Yale outbuilding has ground returns along
            # its full length. The gable above the two present doors
            # is a separate cluster 10 m nearer the street.
            from southstreets import cal_polygon
            g = cal_polygon([(-337.46,-162.11),(-330.55,-162.11),
                             (-330.55,-155.12),(-337.46,-155.12)])
        if key == 65546:
            # The older roof outline projects into the Sherman turning
            # head. The twin porticos end at the outer edge of the walk.
            from southstreets import cal_polygon
            g = g.intersection(cal_polygon([(252,0),(330,0),(330,100.546),(252,100.546)]))
        if key not in shop_rows:
            if g.area<10.42 or present(g,known):
                continue
            if road.intersects(g):
                shared = road.intersection(g).area
                # A broken road-edge loop can fill an entire block before
                # the normal footprint filter sees it. Distinguish that
                # from porch projections at the edge of the pavement.
                if shared>12 and shared>g.area*.13:
                    raise ValueError(f'Road surface covers {shared:.1f} m² of roof {key}')
                if shared>min(4.9,g.area*.086):
                    continue
        source.append((key,g))
    source.sort(key=lambda p:(p[0] not in shop_rows,-p[1].area,p[0]))
    index = sh.STRtree([g for _,g in source])
    accepted, out = set(), []
    for n,(key,g) in enumerate(source):
        if key not in shop_rows and any(j in accepted and
                g.intersection(index.geometries[j]).area>min(9,.21*g.area)
                for j in index.query(g)):
            continue
        g = g.simplify(.07 if key in shop_rows else .157)
        if g.geom_type!='Polygon' or key in used:
            continue
        out.append((key,orient(g,-1),'retail' if key in shop_rows else 'city'))
        used.add(key)
        accepted.add(n)
    if not shop_rows.issubset(used):
        raise ValueError(f'Unmatched California Avenue survey {sorted(shop_rows-used)}')
    return sorted(out,key=lambda p:p[0])


def shops(x,z):
    return x< -246 and z>2289 and x> -806


def attach(data, geoms):
    shapes = city_shapes(data,geoms)
    print('South lots',len(shapes),flush=True)
    scan = Survey(folder/'ridge.npy')
    added = fit_houses(data,scan,shapes,shops,'South')
    # The two-storey house was under construction when 3DEP flew this
    # block. Its low gable and high rear roof are supplied by the site.
    corner = [
        [48105,0,5.05,1.348,california,15,10.95,[0,13,15,17,19],''],
        [48106,0,6.81,1.47,bryant,0,10.11,[0],''],
        [49073,0,5.63,1.00,lowell_corner,2,14.98,[2],''],
        [49079,0,6.31,2.25,lowell,2,14.13,[2],''],
    ]
    for gid,(height,front,outline) in bryant_rebuilt.items():
        corner.append([gid,3,height,0,outline,front,round(169.78-max(outline[::2]),2),[front],''])
    for row in corner:
        row.extend([roof(row),None])
    corner.extend(calsites.returns())
    added.extend(corner)
    data['b'].extend(corner)
    return added


def gardens(data, buildings, trees, geoms):
    # The double bay of 1955 Bryant opens north of its front path.
    # Its measured entry replaces the estimated drive through the pole.
    skip = {47854,48105,48106,49073,63612} | set(bryant_rebuilt) | shop_rows | set(calsites.corners)
    plots,index,trunks = yard_plots(data,buildings,geoms,footprint,extent)
    for row in buildings:
        if row[0] in skip:
            plots.pop(row[0],None)
            del row[11:]
    plant(data,buildings,plots,geoms,index,trunks)
    meet_sidewalk(data,geoms)

def meet_sidewalk(data, geoms, region=footprint):
    """Match front walks to the new back edge of the sidewalk.

    Some houses south of Coleridge were already in the distant context
    of the northern survey. The new curb offsets and tree positions apply
    to those houses as well as the newly measured roofs.
    """
    rows = [b for b in data['b'] if len(b)>11 and b[11] and len(b[11])>3
            and b[11][3] and region.intersects(Polygon(np.reshape(b[4],(-1,2))))]
    entries = json.loads(subprocess.check_output(
        ['node','geo/entries.mjs','-'],input=json.dumps(dict(b=rows)).encode()))
    changed = 0
    for b in rows:
        entry = entries.get(str(b[0]))
        if not entry:
            continue
        x,z,a = entry[:3]
        u,v = cos(a),sin(a)
        path = b[11][3][1]
        if b[0]==49990:
            # Alma south of Coleridge. The new survey places the tree
            # 1.5 m further east in the grass strip. Ease to its north.
            path[:] = [0,.09,0,3.28,-.116,3.94,-.487,4.839,-.786,5.66,
                       -.92,6.27,-.949,7.39]
        i,j = path[-2:]
        X,Z = x+i*u-j*v,z+i*v+j*u
        pos = Point(X,Z)
        if geoms['walk'].covers(pos):
            continue
        # Continue along the parcel axis. Stop on the near walk and do
        # not connect through a cross street, parking drive or alley.
        probe = LineString([(X,Z),(X-2.71*v,Z+2.71*u)])
        hits = probe.intersection(geoms['walk'])
        if hits.is_empty:
            continue
        d = pos.distance(hits)
        end = Point(X-(d+.079)*v,Z+(d+.079)*u)
        if not geoms['walk'].covers(end) or LineString([pos,end]).intersects(geoms['streets']):
            continue
        path[-1] = round(j+d+.079,3)
        changed += 1
    print('Walks extended through planting strip',changed)
