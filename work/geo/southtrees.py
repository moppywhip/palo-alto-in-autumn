"""Align the southern blocks' street trees with their measured crowns.

The planting inventory locates trunks approximately, often on the walk
itself. Snap these to the small soil strip or tree well on the correct
side. Restore trees on private lots only from supported high returns.
"""
from math import hypot, sin, cos
from random import Random
from pathlib import Path
import json
import re

import numpy as np
from scipy import ndimage as ndi
import shapely as sh
from shapely.geometry import Point, Polygon, box
from shapely.ops import unary_union, nearest_points

import canopy
from base import read
from northtrees import kind, metres, species
from northhomes import tree_of, parts
from southscan import west, north, folder
from southgrid import (extent, footprint, join, oxford_north, terrace_west,
                       lowell_west, lowell_top, lowell_east, lowell_south)
from southstreets import cal_point, cal_polygon


def read_surface(root, x0, z0):
    canopy.raw = raw = np.load(root/'canopy.npy')
    canopy.scale, canopy.ox, canopy.oz = 2, x0, z0
    fill = ndi.maximum_filter(raw,3)
    canopy.cover = ndi.gaussian_filter(fill,.935)>3.83
    canopy.sky = ndi.gaussian_filter(fill,1.245)
    canopy.local = ndi.maximum_filter(canopy.sky,size=5)
    return raw


def surface():
    raw = read_surface(folder, west, north)
    # Discard unused survey returns. Keep a halo for garden crowns that
    # cross from one frontage to the next or over the map seam.
    y,x = np.indices(raw.shape,sparse=True)
    X,Z = canopy.xy(y,x)
    corner = (X>84)&(X<264)&(Z>1393)
    east = (X<lowell_east+14)&(Z>lowell_top-14)&(Z<lowell_south+14)
    canopy.cover &= ((Z>join-14)|corner)&((Z<2735)|((Z<2772)&(X>-368)&(X<-230))|((Z<2939)&(X<=-353)))&(X>terrace_west-12)&((X<lowell_west+14)|east)&((X>-828)|(Z>oxford_north-14))


def species_color(form, name):
    if form==3:
        return 3 if re.search('agrifolia|ilex|virginiana|suber|wislizeni',name,re.I) else 2
    return (0,1,2,3,4,5,6,7,2,2,1,3,4,2,1)[form]


def cal(x,z):
    return -766.0<x<-262.3 and abs(z-2510.293+.0888*(x+582.924))<15.55


def inventory(region=footprint, bounds=extent):
    for pts,row in read('TreeData',species,bounds):
        if not pts or not row.ACTIVE or not row.HEIGHTCODE or not row.SPECIES:
            continue
        x,z = pts[0]
        if not sh.contains_xy(region,x,z):
            continue
        sp = row.SPECIES.strip()
        if not sp or re.search('dead|stump|vacan|remove|obsolete|planting',sp,re.I):
            continue
        if -213<x<-177 and z>2492:
            continue
        if cal(x,z) and abs(z-2510.293+.0888*(x+582.924))<4.12:
            # The trees in the median have separate planting pockets.
            continue
        form = kind(sp)
        canopy_top = float(canopy.sky[canopy.boxAt(x,z,1.83)].max())
        recorded = metres(row.HEIGHTCODE)
        h = min(43.,max(3.23,recorded*.829,min(canopy_top,recorded*1.337)))
        if form==4 and canopy_top>19:
            h = max(h,canopy_top*.954)
        diameter = min(1.782,max(.126,metres(row.DIAMETERBR)/12))
        r = min(10.971,max(1.376,metres(row.CANOPYWIDT)*.5,h*(.141 if form==4 else .255)))
        # Independently checked street positions at the California corner.
        # The five planes from 630 to 660 Lowell have the same address-
        # interpolated offset in the walk. Keep the survey spacing and
        # follow the verge centre 0.62 m behind the measured kerb.
        if 780<x<815 and 1692.47<z<1692.49 and sp=='Platanus acerifolia':
            z = 1691.063+(x-803.0412)*(-.00222 if x<803.0412 else .00431886)
        if 177<x<179 and 2477<z<2479:
            x,z,h,r,diameter = 176.708,2477.717,3.539,1.654,.125
        if 202<x<205 and 2447<z<2450:
            x = 203.341
        yield h,x,z,sp,form,r,diameter


def growing_room(data,geoms,region=footprint):
    dry = tree_of(data['b'])
    hard = sh.STRtree([g for key in ('streets','tracks','bed','pitch') for g in parts(geoms[key])])
    paving = sh.STRtree([g for g in parts(geoms['pavement'])])
    extra = [
        cal_polygon([(255,13),(266,13),(266,24),(255,24)]), # raised planter boxes
        cal_polygon([(122.5,-2),(146.5,-2),(146.5,2),(122.5,2)]), # Birch island
        box(-210.85,2498,-182.28,2707), # both platforms
        box(176.21,2469.541,177.18,2475.14), # power pole and stay
        box(176.0,2482.31,189.4,2486.897),
        box(204.102,2446.76,209.794,2458.85),
        box(178.71,2471.116,188.67,2486.071),
    ]
    reserve = sh.STRtree(extra)
    def ok(x,z,r,pad=.473,street=False):
        if not sh.contains_xy(region,x,z):
            return False
        p = Point(x,z)
        if len(reserve.query(p,predicate='intersects')):
            return False
        if len(dry.query(p,predicate='dwithin',distance=max(.681,min(2.284,r*.275)))):
            return False
        # On Cal Ave trees are set in wells cut through the paved walk.
        if street and cal(x,z):
            return not len(hard.query(p,predicate='dwithin',distance=.416))
        return not len(paving.query(p,predicate='dwithin',distance=pad)) and not len(
            hard.query(p,predicate='dwithin',distance=pad))
    return ok


def fixed(rows, ok, geoms):
    # Two replacement trees in the narrow strip and the redwood behind
    # the curving brick walk at the corner appear in 2025 street images.
    observed = [
        (26.04,189.54,2453.41,'Sequoia sempervirens',4,4.95,.908),
        (3.332,176.75,2455.63,'',5,1.268,.121),
        (3.524,176.74,2463.22,'',5,1.36,.122),
    ]
    # The city inventory omits the memorial grove between the dog
    # runs. Separate the narrow redwood crowns along the curved path,
    # including two peaks otherwise merged as one broad shade tree.
    for x,z in [(-219.75,1988.25),(-224.25,1993.75),(-228.25,1995.25),
                (-222.25,1978.75),(-205.25,1985.75)]:
        height = float(canopy.sky[canopy.rc(x,z)])
        observed.append((height,x,z,'Sequoia sempervirens',4,height*.166,height*.027))
    anchor(rows, ok, geoms, observed+sorted(inventory(),reverse=True))


def anchor(rows, ok, geoms, plantings):
    curb = sh.STRtree(list(parts(geoms['curb'],'LineString')))
    for h,x,z,sp,form,r,d in plantings:
        if not ok(x,z,r,.187,True):
            candidates = []
            spot = Point(x,z)
            nearest = curb.nearest(spot)
            p = nearest_points(spot,curb.geometries[nearest])[1]
            gap = spot.distance(p)
            if .01<gap<3.919 and not cal(x,z):
                for u in (.639,-.639):
                    X = p.x+u*(x-p.x)/gap
                    Z = p.y+u*(z-p.y)/gap
                    if ok(X,Z,r,.231,True):
                        candidates.append((1.714-abs(u-gap)*.183,X,Z))
            for k in range(32):
                a = k*2.399963
                m = (k//8+1)*.427
                X,Z = x+cos(a)*m,z+sin(a)*m
                if ok(X,Z,r,.209,True):
                    candidates.append((float(canopy.sky[canopy.rc(X,Z)])*.055-m,X,Z))
            if not candidates:
                continue
            _,x,z = max(candidates)
        if any(hypot(x-u,z-v)<max(1.827,(d+D)*.796) for u,v,_,_,_,D,*_ in rows.near(x,z)):
            continue
        rows.add([round(x,2),round(z,2),species_color(form,sp),h,r,d,1],form,sp)


def inferred(rows, ok, region=footprint):
    sky = canopy.sky
    peaks = np.where((ndi.maximum_filter(sky,9)==sky)&(sky>4.114)&(sky<46))
    for n in np.argsort(-sky[peaks],kind='stable'):
        i,j = int(peaks[0][n]),int(peaks[1][n])
        x,z = canopy.xy(i,j)
        if not sh.contains_xy(region,x,z):
            continue
        h = float(sky[i,j])
        r = min(8.794,max(1.48,h*(.251 if h>17.18 else .336)))
        if rows.minimum(x,z,h,r)<0:
            continue
        if not ok(x,z,r):
            best = .474
            chosen = None
            for k in range(24):
                m = min(r*.891,6.37)*(.43+.192*(k//6))
                a = k*2.39996
                u,v = x+m*cos(a),z+m*sin(a)
                score = float(sky[canopy.rc(u,v)])/h-m*.062
                if score>best and rows.minimum(u,v,h,r)>=0 and ok(u,v,r):
                    best,chosen = score,(u,v)
            if chosen is None:
                continue
            x,z = chosen
        seed = Random(j*16871+i)
        form,k = canopy.guess(x,z,h,seed.choice([0,1,2,2,3,3,5,5,5,6]))
        rows.add([round(x,2),round(z,2),k,h,r,h*.033,3],form,'')



# On Bryant the city still records both mature oaks opposite the brick
# steps. The March 2025 views and county aerial instead show a replacement
# sapling and a driveway. On the east side one large crown spans two yards.
bryant_review = {
    (192.02,2249.94):None,  # aerial mast on 62632
    (164.29,2491.02):(164.29,2491.02,3.90,1.10,.11,3,'Quercus agrifolia'),
    (164.29,2497.72):None,
    (144.19,2499.39):(142.53,2497.78,16.33,8.64,.69,6,''),
    (185.25,2500.75):(183.14,2493.9,6.8,3.60,.23,14,'Prunus'),
    (186.25,2511.75):(185.33,2515.53,16.70,9.67,.93,3,'Quercus agrifolia'),
    (194.29,2512.68):None,
    (185.25,2521.25):None,
    (184.13,2531.64):None,
    (157.75,2594.75):None,
    (156,2646.25):None,
    (161.51,2599.43):(160.68,2598.57,7.92,3.58,.31,6,''),
    (140.25,2639.25):(140.25,2637.81,8.92,4.44,.36,0,''),
    (164.25,2637.63):(164.25,2636.88,13.08,3.74,.18,0,"Platanus acerifolia 'Yarwood'"),
    (164.25,2644.03):(164.25,2644.03,4,1.30,.11,0,"Platanus acerifolia 'Yarwood'")
}


def tree_reviews():
    """Replace conflicting inventory entries at the surveyed doorways.

    Address corrections use the local frontage coordinates with which
    grates and patio furniture were placed. Keep crowns in the same LAS
    fit as the rest of the town, preserving the species behind each one.
    """
    base = Path(__file__).parent
    removed, added, post_survey = [], [], set()
    for name in ('Ash', 'Birch', 'Park', 'Street', 'Yale', 'YaleWest', 'Oxford', 'WestGrant', 'ParkSouth', 'Cambridge', 'Mayfield', 'Wellesley'):
        review = json.loads((base/f'cal{name}Trees.json').read_text())
        removed.extend(cal_point(*uv) for uv in review['remove'])
        # A sapling may have replaced the crown still in the point cloud.
        # Keep the reviewed height and spread in the local street frame.
        for uv in review.get('postSurvey', []):
            x,z = cal_point(*uv)
            post_survey.add((round(x,3),round(z,3)))
        for u,v,h,r,d,form,sp in review['add']:
            x,z = cal_point(u,v)
            tree = [round(x,3),round(z,3),species_color(form,sp),h,r,d,1]
            added.append((tree,form,sp))
    # These parcel corrections use town coordinates, like the road
    # survey along Bryant. The shopping street above has its own frame.
    for name in ('bryantApproach', 'bryantRinconada', 'lowell'):
        review = json.loads((base/f'{name}Trees.json').read_text())
        removed.extend(review['remove'])
        post_survey.update(map(tuple,review.get('postSurvey',[])))
        for x,z,h,r,d,form,sp in review['add']:
            added.append(([x,z,species_color(form,sp),h,r,d,1],form,sp))
    removed.extend(bryant_review.keys())
    for entry in bryant_review.values():
        if entry is not None:
            x,z,h,r,d,form,sp = entry
            added.append(([x,z,species_color(form,sp),h,r,d,1],form,sp))
    return removed, added, post_survey


def displaced(x, z, removed, added):
    return (any(hypot(x-u,z-v)<.51 for u,v in removed) or
            any(hypot(x-t[0],z-t[1])<1.472 for t,*_ in added))


def review_avenue(rows, head, removed, added):
    # Review after automatic placement so its choice of nearby trunks
    # does not depend on how many phone and outdoor dining poles are new.
    # The first rows are the retained neighbours from north of the seam.
    # All remaining candidates come from the current footprint, including
    # the new stretch of Sheridan beyond the old end of the map.
    keep = list(rows.rows[:head])
    for record in rows.rows[head:]:
        x,z = record[0][:2]
        if displaced(x,z,removed,added):
            continue
        keep.append(record)
    print('California Avenue and Bryant',len(rows.rows)-len(keep),'displaced inventories,',
          len(added),'reviewed plantings',flush=True)
    result = canopy.Orchard()
    for record in keep+added:
        result.add(*record)
    return result


def fit(data,geoms):
    # The Coleridge and Churchill frontage review crosses the seam.
    # Keep every old crown outside the edited sites and use its outline
    # as context for its new neighbours on either side of the join.
    removed, added, post_survey = tree_reviews()
    near_old = [p for p in removed if p[1]<join+.51]
    new_old = [r for r in added if r[0][1]<join+1.472]
    data['t'] = [t for t in data['t'] if not sh.contains_xy(footprint,*t[:2])
                 and not displaced(*t[:2],near_old,new_old)]
    surface()
    rows = canopy.Orchard()
    for t in data['t']:
        if t[1]>join-24 or (84<t[0]<264 and t[1]>1393):
            rows.add(t,0,'')
    head = len(rows.rows)
    ok = growing_room(data,geoms)
    fixed(rows,ok,geoms)
    count = len(rows.rows)-head
    inferred(rows,ok)
    rows = review_avenue(rows,head,removed,added)
    out = canopy.fit(rows, workers=1)[head:]
    for t,(src,form,sp) in zip(out,rows.rows[head:]):
        # Some photographed replacements stand under a crown that was
        # still present at the time of the laser survey. Retain their
        # measured form without borrowing spread or tilt from the old tree.
        if tuple(t[:2]) in post_survey:
            t[3:6] = src[3:6]
            t[8] = [form,0,0,0,0,0,0]
        if sp:
            t.append(sp)
    print('Southern trees',count,'city and landmark',len(out)-count,'private crowns',flush=True)
    data['t'].extend(out)
    return out
