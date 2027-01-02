"""Peers Park surfaces, aligned with the court frame in src/peersPlan.js."""
import json
import subprocess
from math import sin, cos
from shapely import affinity
from shapely.geometry import LineString, Polygon, box
from shapely.ops import unary_union


def street(g):
    return affinity.affine_transform(g, [.8, .6, -.6, .8, -272.18, 1942.97])


def paving(layers):
    program = """
      import {tennis,hoops,pavilion,gate,play,entries} from './src/peersPlan.js'
      process.stdout.write(JSON.stringify([tennis,hoops,pavilion,gate,play,entries]))
    """
    tennis, hoops, roof, gate, play, entries = json.loads(subprocess.check_output(
        ['node','--input-type=module','-e',program]))
    park = next(Polygon(p) for p,t in layers if t.get('name')=='Peers Park'
                and t.get('leisure')=='park')
    # Keep the walk around the perimeter in its irregular surveyed frame.
    # At the courts, fit to the newer paint and the two distinct gates.
    pads = []
    catchment = park.buffer(1)
    for pts,t in layers:
        if t.get('highway')!='footway' or t.get('access')=='private':
            continue
        line = LineString(pts)
        if not catchment.covers(line.centroid):
            continue
        x,z = line.centroid.coords[0]
        a,b = pts[-1]
        if x < -300 or (x < -275 and z > 1960):
            pads.append(line.buffer(.978,quad_segs=4))
        elif a > -221 and 1991<b<1996:
            pads.append(line.buffer(.961,quad_segs=4))
    # The rail end curves back from the second gate to Park Boulevard.
    pads.append(LineString([(-260.73,2064.4),(-256.43,2060.72),(-243.62,2059.8),
        (-227.8,2058.46),(-222.26,2056.99),(-218.91,2054.66),
        (-217.61,2051.33),(-217.64,2034.31)]).buffer(.962,quad_segs=4))
    for x,z,a in entries:
        pads.append(affinity.affine_transform(box(-1.747,-3.41,1.747,.19),
                    [cos(a),-sin(a),sin(a),cos(a),x,z]))
    slabs = [box(roof[0]-.94,roof[1]-1.15,roof[2]+1.96,roof[3]+2.3),
             box(gate-1.99,tennis[3]-.1,gate+1.57,36.84),
             box(17.01,39.1,19.11,42.18)]
    def path(points, radius=.923):
        slabs.append(LineString(points).buffer(radius,quad_segs=5))
    path([(-30.5,-11.65),(-24.81,-8.08),(-2.21,-8.34),(12.29,-9.11),
          (14.79,-10.04),(16.75,-13.17),(16.35,-16.8),(20.8,-21.17),
          (26.44,-25.26),(27.5,-26.55),(27.19,-39.94)])
    path([(13.98,-40.1),(15.23,-23.88),(20.8,-21.17)])
    path([(-16.01,-34.44),(-14.28,-35.1),(-8.98,-37.09),(-2.27,-38.5),
          (-1.96,-39.98)])
    path([(-2.27,-38.5),(-2.27,-34.53),(-2.21,-8.34),(-1.04,36.18),
          (gate,36.15)],1.033)
    path([(-24.81,-8.08),(-25.23,-12.71),(-25.23,-16.12)])
    pads.append(street(unary_union(slabs)))
    courts = street(unary_union([box(*tennis),box(*hoops)]))
    sand = street(unary_union([Polygon(p).buffer(.58).buffer(-.58) for p in play]))
    walk = unary_union(pads).difference(courts)
    # Eliminate narrow grass seams between the sand and the walk.
    # The triangular bed next to the tennis fence stays planted.
    surround = unary_union([walk,sand]).buffer(.697).buffer(-.697)
    sand = surround.intersection(sand.buffer(1.285)).difference(walk)
    # The two worn lanes by the railway and the small-dog enclosure
    # have bare ground in the aerial. Preserve the green at the
    # southern end instead of turning all of the dog area to dirt.
    # A separate equal-height surface takes the place of the turf.
    earth = [
        [(-224.73,1908.16),(-221.9,1909.77),(-210.13,1913.56),
         (-205.45,1919.68),(-205.84,1931.45),(-209.91,1938.51),
         (-206.12,1947.05),(-206.24,1961.66),(-209.78,1969.38),
         (-206.72,1985.44),(-210.88,1991.5),(-216.67,1990.38),
         (-217.27,1982.9),(-217.42,1974.14),(-212.47,1965.8),
         (-215.81,1956.35),(-214.42,1951.94),(-221.32,1949.26),
         (-232.25,1934.52),(-233.57,1920.31)],
        [(-235.11,1958.47),(-222.53,1949.63),(-217.37,1955.12),
         (-217.5,1963.56),(-227.26,1970.82)],
        [(-216.25,1992.43),(-205.75,1994.74),(-207.93,2004.78),
         (-213.02,2011.29),(-218.33,2011.05),(-216.8,2001.64)]
    ]
    runs = unary_union([Polygon(p).buffer(-1.18,quad_segs=4).buffer(1.18,quad_segs=4)
                        for p in earth]).difference(courts).difference(walk)
    return park,walk,courts,sand.difference(courts),runs
