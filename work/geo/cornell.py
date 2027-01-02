"""Join College Terrace to Stanford, west from Wellesley to Amherst.

Run geo/cornellscan.py once before fitting the neighbourhood. Only the
fitted world is a game asset. Individual returns, aerials, lot records and
intermediate measurements stay in the local build directory.
"""
from argparse import ArgumentParser
import json
from pathlib import Path
from subprocess import check_output

import approach_fit
import cornellscan as scan
import cornellstreets as streets
import dartmouth
from cornellstreets import region, lots, east
import infill
import miramonte
from northhomes import fit_houses, yard_plots, plant
from ramps import district
from roofsurvey import Survey
from south import save
from southhomes import meet_sidewalk

snapshot = 'ca10d35e504d67bb233dcbfa4c04c95aef23a35f:work/geo/world.json'


def research_park(x,z):
    return x>-1557 and z>2564-.0835*(x+1183)


def cornell_pair(front, rear):
    """Two 1950 dwellings on one Cornell parcel just above California.

    The parcel appears twice in the land records. The second frontage
    was facing through the house and parked car on California Avenue.
    Use one set of outer fences and the clear north passage to Cornell.
    The front door position on the rear cottage is an estimate.
    """
    if front[5] != 3 or rear[4][:2] != [-1146.72, 2527.51]:
        raise ValueError('Review the shared Cornell frontage')
    rear[5:8] = [2, 22.31, [2, 3]]
    # Preserve the porch offset from the roof fit. Turn inside the
    # court before the northeast corner of the front house, then keep
    # the path south of the two measured trees in the side yard.
    rear[11] = ['', 4, [18.88, -8.82, 8.12, None],
                [1.16, [2, .09, 2, 2.97, 1.7, 3.51, 1.13, 3.74,
                        -4.63, 3.74, -5.57, 4.07, -6.13, 4.84,
                        -6.19, 10.3, -6.34, 17.94, -6.34, 19.04]],
                [[7, -9.26, 10.75, -9.47, 16.83],
                 [8, -3.31, .29, -4.96, .29],
                 [8, -4.71, 6.11, -5.02, 13.71]], []]


def join_gardens(data, houses):
    """Resolve the Wellesley seam and the two drives on the north of Amherst Court."""
    by_id = {r[0]: r for r in data['b']}
    # The centre of this house was in the earlier survey. Only the new
    # ground contains the complete walk and both tyre tracks at College.
    college = by_id[44299]
    cornell_pair(by_id[44368], by_id[44369])
    approach_fit.fit_entries(data, [*houses, college])
    if len(college[11][2][3]) != 4:
        raise ValueError('Check the College driveway where the two surveys meet')

    # The inner sidewalk edge is 32.25 to 32.38 m behind the facade.
    # The parcel boundary coincides with the walk along its full length.
    # Join the rear panel to the freshly trimmed ends of both side fences.
    fence = by_id[44259][11][4]
    if fence[3][:3] != [5, 9.71, -32.58]:
        raise ValueError('Check the Wellesley rear garden against the curved kerb')
    fence[3][1:5] = [*fence[1][3:5], *fence[4][1:3]]

    # There is no continuous public sidewalk across the small court.
    # Fit the driveway edge to the *nearer* end of the skewed kerb.
    # The second one touches the radiused corner at the mouth of the court.
    for key, centre, end in [(66238, 5.987, 5.947), (66240, 9.315, 8.648)]:
        plan = by_id[key][11][2]
        offset, reach = plan[3]
        plan[3] = [offset, reach, 2.84, [centre, plan[0], 0, end]]


def build(data):
    if not data.get('approachFit') or data.get('collegeTerrace'):
        raise ValueError('Start with the complete Seneca and Southgate survey')
    first = {k:len(data[k]) for k in ('s','k','b','t')}
    axes = list(streets.axes())
    geoms = streets.ground(data,axes)
    corners = streets.junctions(data,streets.streets(data,axes))
    shapes = infill.shapes(data,geoms,region,lots)
    print(len(axes),'street sections,',len(corners),'junctions,',len(shapes),'buildings')
    houses = fit_houses(data, Survey(scan.folder/'ridge.npy'), shapes,
                        research_park, 'College Terrace')
    infill.crowns(data,geoms,region,lots,scan,
                  lambda x,z:x<east+65 and z>2070,'College Terrace')
    plots,index,trunks = yard_plots(data,houses,geoms,region,lots)
    plant(data,houses,plots,geoms,index,trunks)
    meet_sidewalk(data,geoms,region)
    join_gardens(data, houses)
    ids = {k:range(first[k],len(data[k])) for k in ('s','k')}
    district(data,ids,corners,houses,data['t'][first['t']:],
             aprons=geoms['approaches'], verge=1.254)
    data['terraceWalks'] = dartmouth.circuits(geoms['streets'])
    miramonte.fit(data)
    data['collegeTerrace'] = True
    return data


if __name__=='__main__':
    cli = ArgumentParser(description=__doc__)
    cli.add_argument('--input',type=Path,help='Survey after the Southgate frontage fit')
    cli.add_argument('--output',type=Path,default=scan.folder/'world.json')
    args = cli.parse_args()
    base = args.input.read_bytes() if args.input else check_output(
        ['git','show',snapshot],cwd=Path(__file__).parent)
    save(args.output,build(json.loads(base)))
