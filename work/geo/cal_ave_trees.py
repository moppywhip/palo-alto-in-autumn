"""Grow individual crowns on California and Cambridge avenues.

Run from work after the southern survey. Use the final wells in world.json
and the public point tiles collected by southscan.py. Only the small clusters
of new shoots ship with the game. Keep tall, clear forks by the storefronts.
"""
from argparse import ArgumentParser
from pathlib import Path
import json
import math

from side_street_trees import sites, run
from southscan import sample

BOUNDS=(-785, 2291, -253, 2566)
ANGLE=-.0885746164359


def district(t,k):
    x,z,_,h,r,d,site=t[:7]
    if site!=1 or k in (4,7,12) or (len(t)>10 and t[10]):
        return False
    if h<5.88 or r<1.81 or d<.143:
        return False
    # Match the two pairs of walks in src/calBirchPlan.js, including
    # the last small groves in the pedestrian blocks toward El Camino.
    x+=582.92351731
    z-=2510.29289510
    u=x*math.cos(ANGLE)+z*math.sin(ANGLE)
    v=z*math.cos(ANGLE)-x*math.sin(ANGLE)
    birch=(119.7<u<121 and (-86<v<-46 or -138<v<-111)) or (106.8<u<107.4 and -137<v<-114)
    cambridge=287<=u<309 and -109<v<-106
    park=317<u<321 and -176<v<-147
    college=(283<u<319 and -183<v<-180) or (124<u<274 and -184<v<-179)
    return birch or cambridge or park or college or (-168<u<287 and (abs(v)<13 or abs(v+101)<12))


if __name__=='__main__':
    parser=ArgumentParser()
    parser.add_argument('--output',type=Path,default=Path('geo/calAveCrowns.js'))
    parser.add_argument('--verbose',action='store_true')
    args=parser.parse_args()
    cloud=sample(BOUNDS)
    records=run(sites(BOUNDS),cloud,args.verbose,district,keep_fork=True)
    with args.output.open('w') as f:
        f.write('// Generated with geo/cal_ave_trees.py from the local 3DEP survey.\n')
        f.write('export const calAveRecords=[\n')
        for row in records:
            f.write(' '+json.dumps(row,separators=(',',':'))+',\n')
        f.write(']\n')
