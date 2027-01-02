"""Recover homes in the original commercial backdrop beyond Churchill.

The first downtown export already contains the city roof outlines here.
The southern survey therefore skips them as duplicates. Fit them in place
after both sides of the street have their sidewalks and street trees.
"""
import json
from subprocess import check_output

import numpy as np
import shapely as sh

from approach_fit import surfaces
from northhomes import fit_houses, plant, yard_plots
from roofmodel import roof_entry, assembly
from roofsurvey import Survey, Building
from southhomes import meet_sidewalk
import southgate_streets
from southscan import feet_bounds, folder, sample


region = sh.box(-630, 1441, -193, 1690)


def existing_sites():
    """The hand-built Churchill row includes a second row on Manzanita."""
    return set(json.loads(check_output([
        'node', '--input-type=module', '-e',
        "import {churchillSouth} from './src/palySouth.js';"
        "console.log(JSON.stringify(churchillSouth.map(site=>site.id)))"
    ])))


def ground(data):
    # Merge the tiled pavement on BOTH sides of the old survey boundary.
    # There is no creek or underpass within these residential blocks.
    area = region.buffer(42)
    def layer(kind):
        index = surfaces(data,kind)
        pieces = index.geometries[index.query(area,predicate='intersects')]
        return sh.union_all(pieces).intersection(area)
    streets,walk = layer(1),layer(2)
    return dict(streets=streets,walk=walk,bed=sh.Polygon(),
                pavement=sh.union_all([streets,walk,layer(5),layer(6)]))


def portola_gable(row):
    """The small garage under the Portola trees has no class 6 returns.

    The two low planes in the raw returns are separate from the canopy.
    Keep the tree, and use only points in the eave-to-ridge band inside
    the City outline. Never fit a roof to the canopy maxima.
    """
    outline = np.reshape(row[4],(-1,2))
    pts = sample(sh.Polygon(outline).buffer(.42).bounds)
    low = pts[(pts[:,2]>2)&(pts[:,2]<4.69),:3]
    model = Building(row,outline,low)
    model.fit()
    if len(model.planes)!=2 or sum(len(p.support) for p in model.planes)<90:
        raise ValueError('Check the raw returns at the Portola garage')
    row[10] = roof_entry(model)
    if not row[10]:
        raise ValueError('No gable under the tree at Portola')
    elevations = np.array(row[10][2][2::3])/1000
    row[2] = round(float(elevations.min()),2)
    row[3] = round(float(elevations.max()-elevations.min()),2)


def mariposa_roof(row, scan):
    """The south apron, tar-and-gravel deck and stucco bungalow gable.

    In the roof survey frame the last 4 m slope down towards the sides.
    Across the south pitch the low returns run from 3.3 to 4.4 m, then
    disappear under the tree. Mirror the slope through the chimney axis.
    The street photograph and orthophoto show the two tile boundaries.
    """
    model = scan.building(row)
    if not np.allclose(model.origin,(-270.75,1529.18),atol=.02):
        raise ValueError('Mariposa survey frame moved')
    deck = [(0,0,4.378),(.21,0,5.56),(0,-12,4.378+12*6.19)]
    apron = [(.234,0,4.169),(-.234,0,5.323),(0,12,4.378-12*6.19)]
    row[10] = assembly(model,[deck,apron])
    if not row[10]:
        raise ValueError('Check Mariposa eaves')


def approaches(homes):
    """Street-facing details that cannot be determined from ridge height."""
    rows = {b[0]:b for b in homes}
    for style,ids in {
        'colonial': (49936,),
        'craft': (49897,),
        'mission': (67012,),
        'tudor': (49855,),
    }.items():
        for i in ids:
            rows[i][11][0] = style
    # One narrow drive serves the doors between the two houses. A
    # separate full-width lane for each was wider than the space available.
    blue = rows[49936]
    if blue[5]!=3 or not 12.6<sh.LineString(np.reshape(blue[4],(-1,2))[3:5]).length<12.9:
        raise ValueError('Verify the Escobita portico alignment')
    blue[6] = 11.73
    blue[11][2] = [8.21,-9.84,9.52,[-8.173,16.75]]
    rows[49897][11][2][3] = None
    # A recessed side arch opens to the raised brick walk. Register
    # the curb and drive against that edge, not the chimney elevation.
    mariposa = rows[67012]
    mariposa[5:7] = [10,9.61]
    mariposa[11][2] = [6.25,-7.92,10.35,[-4.54,5.34]]
    # The long drive on the north edge of the Portola lot extends to
    # the freestanding garage tucked below the crowns.
    rows[49656][11][2][3] = [6.768,18.422]


def fit(data):
    if data.get('southgate'):
        raise ValueError('Southgate already fitted')
    protected = existing_sites()
    # The former rear structure on Mariposa is absent in the 2026
    # orthophoto. The scan has ground returns throughout the outline.
    retired = {67011}
    shapes = []
    for row in data['b']:
        if row[0] in retired or row[1]!=3 or len(row)!=9 or row[0] in protected or row[8]:
            continue
        outline = np.reshape(row[4],(-1,2))
        if row[0]==49936:
            # At Escobita the City outline includes the *low* entry
            # canopy. The street-facing slope ends at 6.1 m, the ridge
            # under it is only 3.7 m high. Stop both the roof fit and
            # solid building at the line between the two outer corners.
            if len(outline)!=12:
                raise ValueError('Escobita outline changed')
            outline = np.concatenate([outline[:4],outline[8:]])
        poly = sh.Polygon(outline)
        if region.contains(poly.centroid):
            shapes.append((row[0],poly,''))
    if not shapes:
        raise ValueError('No original Southgate roof outlines')
    ids = {i for i,g,label in shapes}
    original = [row for row in data['b'] if row[0] not in retired]
    data['b'] = [row for row in original if row[0] not in ids]
    # The crown centroid is over the garden. The trunk rises behind
    # the gable at its north return (not in front of the two casements).
    for tree in data['t']:
        if tree[:2]==[-259.25,1524.75] and tree[6]==3:
            tree[:3] = [-263.13,1521.87,3]
            tree[8] = [3,24,-10,-22,36,24,-24]
    southgate_streets.fit(data)
    geoms = ground(data)
    scan = Survey(folder/'ridge.npy',bounds=region.buffer(40).bounds)
    homes = fit_houses(data,scan,shapes,lambda x,z:False,'Southgate')
    portola_gable(next(row for row in homes if row[0]==49694))
    mariposa_roof(next(row for row in homes if row[0]==67012),scan)
    area = region.buffer(30)
    plots,index,trunks = yard_plots(data,homes,geoms,area,feet_bounds(area))
    approaches(homes)
    plant(data,homes,plots,geoms,index,trunks)
    meet_sidewalk(dict(b=homes),geoms,area)

    # Keep the original order for seeded props and the streamed mesh pages.
    updates = {row[0]:row for row in homes}
    data['b'] = [updates.get(row[0],row) for row in original]
    updates[49936][11][2][3].append(3.062)
    data['southgate'] = True
    return homes
