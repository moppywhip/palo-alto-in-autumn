"""Reconcile the two large signal crossings with the RoadEdge polygons."""
from functools import lru_cache
import json
import subprocess
from shapely.geometry import LineString, Point
from shapely.ops import unary_union


@lru_cache(maxsize=1)
def plans():
    program = """import {crossings} from './src/evergreenPlan.js'
    process.stdout.write(JSON.stringify(crossings))"""
    return json.loads(subprocess.check_output(['node','--input-type=module','-e',program]))


def crossings(asphalt):
    # Open the last metre of each median where the walking band
    # continues through it. Retain the separate Stanford turn islands.
    for plan in plans():
        for x, z, X, Z, count in plan['walks'][:2]:
            middle = LineString([(.64*x+.36*X,.64*z+.36*Z),
                                 (.37*x+.63*X,.37*z+.63*Z)])
            asphalt = asphalt.union(middle.buffer(1.92,cap_style='flat'))
    return asphalt


def pads():
    # The residential planting strip ends before the concrete waiting
    # area. The small islands on Stanford are paved all the way around.
    corners = []
    for plan in plans():
        for x, z, *_ in plan['ramps'] + plan['masts']:
            corners.append(Point(x,z).buffer(2.45,quad_segs=6))
    return unary_union(corners)


def landings(cut, ramps):
    for plan in plans():
        for x,z,angle in plan['ramps']:
            w = 1.076
            cut(x,z,angle,w,1.496,.36)
            ramps.append([x,z,angle,w,''])
