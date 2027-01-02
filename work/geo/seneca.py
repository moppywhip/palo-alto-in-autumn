"""Extend the surveyed town from Guinda Street to Seneca and Boyce.

Build from work/ after preparing geo/senecascan.py. The main game reads
only geo/world.json. Keep individual lidar returns, parcels and aerial
photography out of the distribution.
"""
from argparse import ArgumentParser
import json
from pathlib import Path
from subprocess import check_output

from infill import shapes, crowns
from northhomes import fit_houses, yard_plots, plant
from roofsurvey import Survey
import parkcircle
import southgate
import approach_fit
import senecastreets as streets
from senecascan import folder
from south import save
from southhomes import meet_sidewalk
import senecascan

region, bounds = streets.region, streets.lots
snapshot = 'e2bd0b1f6606ea8c7e8e6de1d0a8951a007f44ea:work/geo/world.json'


def build(data):
    if not data.get('oldPaloAlto') or data.get('seneca'):
        raise ValueError('Start with the southern extension before the Seneca fit')
    geoms = streets.ground(data)
    junctions = streets.junctions(data,streets.streets(data))
    survey = Survey(folder/'ridge.npy')
    houses = fit_houses(data,survey,shapes(data,geoms,region,bounds),lambda x,z:False,'Seneca')
    crowns(data,geoms,region,bounds,senecascan,
           lambda x,z:x>1018 and -204<z<578,'Seneca')
    plots,index,trunks = yard_plots(data,houses,geoms,region,bounds)
    plant(data,houses,plots,geoms,index,trunks)
    meet_sidewalk(data,geoms,region)
    streets.ramps(data,junctions)
    data['seneca'] = True
    southgate.fit(data)
    parkcircle.fit(data)
    approach_fit.fit(data)
    return data


if __name__=='__main__':
    cli = ArgumentParser(description=__doc__)
    cli.add_argument('--input',type=Path,help='A world built with geo/south.py')
    cli.add_argument('--output',type=Path,default=folder/'world.json')
    args = cli.parse_args()
    base = args.input.read_bytes() if args.input else check_output(
        ['git','show',snapshot],cwd=Path(__file__).parent)
    save(args.output,build(json.loads(base)))
