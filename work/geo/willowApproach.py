"""Resolve the overlapping gables at 64 Willow Place into single roof faces.

Run from the project root with the regular geo environment. All dimensions
are local metres. A valley is the intersection of the two measured slopes.
Only their upper faces survive. The plan leaves the equipment court open.
"""
from itertools import combinations
from pathlib import Path

from shapely.geometry import Polygon, LineString, Point, box
from shapely.ops import polygonize, unary_union

ROOT = Path(__file__).resolve().parents[1]
parts = []


def plane(poly, a, b, c):
    parts.append((poly, (a, b, c)))


def gable(x, z, X, Z, spine, peak, cross=False, pitch=.332):
    if cross:
        plane(box(x, z, X, spine), 0, pitch, peak - pitch * spine)
        plane(box(x, spine, X, Z), 0, -pitch, peak + pitch * spine)
    else:
        plane(box(x, z, spine, Z), pitch, 0, peak - pitch * spine)
        plane(box(spine, z, X, Z), -pitch, 0, peak + pitch * spine)


# The front and rear firewalls are offset. Both end wings flatten out
# between the pairs of vents. The narrow upper roof ends either side of
# the well, enclosing it with a raised fascia.
gable(-29.1, -13.74, -5.9, -.18, -7.09, 9.816, True)
gable(-13.81, -18.05, 12.45, -9.96, -10.18, 9.596, True)
gable(-4.28, -19.83, 5.09, -12.41, .405, 8.986)
gable(7.731, -21.985, 18.72, -7.36, 13.09, 9.632)
gable(12.45, -8.52, 32.22, .032, -2.279, 9.885, True)
plane(box(-15.267, -6.59, -5.9, -2.315), 0, 0, 9.68)
plane(box(12.45, -1.778, 22.41, 1.322), 0, 0, 9.758)
plane(box(-22.396, -2.315, -.36, 5.561), 0, -.332, 8.91142)
plane(box(11.511, -.259, 29.814, 8.468), 0, -.332, 9.255)
plane(box(-.498, 5.674, 18.272, 13.22), 0, -.332, 11.326)
gable(-7.59, -2.315, 4.985, 15.065, -1.499, 9.921)
# Crop the small overlapping slivers at the inside corners of the well.
well = Polygon([(-5.9, -9.96), (12.45, -9.96), (12.45, -.259),
                (11.511, -.259), (11.511, 5.674), (-.498, 5.674),
                (-.498, -2.315), (-5.9, -2.315)])
parts = [(p.difference(well), n) for p, n in parts]
outline = unary_union([p for p, _ in parts])
assert outline.geom_type == 'Polygon' and len(outline.interiors) == 1


def height(slope, x, z):
    a, b, c = slope
    return a*x + b*z + c


# Split every overlap along its equal-height line and keep the exposed face.
cuts = [p.boundary for p, _ in parts]
for (p, s), (q, t) in combinations(parts, 2):
    if not p.intersects(q):
        continue
    a, b, c = (v - w for v, w in zip(s, t))
    if abs(a) > 1.e-6:
        line = LineString([((-b*z-c)/a, z) for z in (-100, 100)])
    elif abs(b) > 1.e-6:
        line = LineString([(-100, -c/b), (100, -c/b)])
    else:
        continue
    if line.intersects(p.intersection(q)):
        cuts.append(line)
cells = {}
for face in polygonize(unary_union(cuts)):
    q = face.representative_point()
    above = [n for p, n in parts if p.covers(q)]
    if above:
        high = max(above, key=lambda n: height(n, q.x, q.y))
        cells.setdefault(high, []).append(face)
panels = []
for normal, group in cells.items():
    poly = unary_union(group).simplify(1.e-6)
    for p in ([poly] if poly.geom_type == 'Polygon' else poly.geoms):
        if p.area > 1.e-5:
            assert len(p.interiors) == 0
            panels.append((p, normal))
assert abs(sum(p.area for p, _ in panels) - outline.area) < 1.e-4


def segments(lines):
    if lines.geom_type == 'LineString':
        a = list(lines.coords)
        yield from zip(a, a[1:])
    elif hasattr(lines, 'geoms'):
        for s in lines.geoms:
            yield from segments(s)


def format_coords(coords):
    return ','.join(f'{round(float(v), 5):.8g}' for v in coords)


def path(p):
    return format_coords(v for point in list(p.exterior.coords)[:-1] for v in point)


# For the soffit, valleys and end walls, retain each change in direction
# of the section through a sloping roof. The edge table uses the same
# intersections as the roofing to avoid cracks in the returns.
sections = []
trim = []
nodes = unary_union([p.boundary for p, n in panels])
for (x, z), (X, Z) in segments(nodes):
    if (x-X)**2 + (z-Z)**2 < 1.e-8:
        continue
    line = LineString([(x, z), (X, Z)])
    mid = line.interpolate(.5, normalized=True)
    same = [n for p, n in panels if p.boundary.distance(mid) < 1.e-5]
    same.sort(key=lambda n: height(n, mid.x, mid.y))
    y, Y = (height(same[-1], *a) for a in ((x, z), (X, Z)))
    h, H = (height(same[0], *a) for a in ((x, z), (X, Z)))
    if len(same) == 1:
        h, H = y-.185, Y-.185
        if well.boundary.distance(mid) < .00001:
            h, H = 7.255, 7.255
    if max(y-h, Y-H) > .004:
        near = Point(mid.x-(Z-z)*.00001, mid.y+(X-x)*.00001)
        if any(poly.contains(near) for poly, n in panels if n == same[-1]):
            x, X, z, Z, y, Y, h, H = X, x, Z, z, Y, y, H, h
        sections.append([x, z, y, X, Z, Y, h, H])
    elif (x-X)**2+(z-Z)**2 > .48:
        trim.append([x, y, z, X, Y, Z])

walls = [(-27.62,-12.54),(-12.77,-12.54),(-12.77,-16.74),(-3.21,-16.74),(-3.21,-18.66),
         (4.09,-18.66),(4.09,-16.74),(8.77,-16.74),(8.77,-20.83),(17.01,-20.83),
         (17.01,-7.57),(30.552,-7.57),(30.552,-.67),(28.75,-.67),(28.75,5.61),
         (26.62,5.61),(26.62,7.581),(16.91,7.581),(16.91,11.797),(4.29,11.797),
         (4.29,14.443),(-6.76,14.443),(-6.76,4.727),(-21.35,4.727),
         (-21.35,-1.057),(-27.62,-1.057)]
assert outline.exterior.is_simple
wall_tops = []
for a, b in zip(walls, walls[1:]+walls[:1]):
    edge = LineString([b, a])
    assert outline.covers(edge), (a, b)
    for p, slope in panels:
        for (x, z), (X, Z) in segments(edge.intersection(p)):
            if (X-x)**2+(Z-z)**2 > .0001:
                wall_tops.append([x, z, height(slope, x, z), X, Z, height(slope, X, Z)])


def rows(name, items):
    return f'export const {name}=[\n ' + ',\n '.join('[' + format_coords(item) + ']' for item in items) + '\n]\n'


target = ROOT / 'src/willowApproachRidges.js'
result = '// Generated by geo/willowApproach.py from the 64 Willow Place roof stations.\n'
result += 'export const tiles=[\n ' + ',\n '.join('[' + format_coords(n) + ',[' + path(p) + ']]' for p, n in panels) + '\n]\n'
result += 'export const well=[' + path(well) + ']\n'
result += 'export const walls=[' + path(Polygon(walls)) + ']\n'
result += rows('returns', sections) + rows('caps', trim) + rows('heights', wall_tops)
target.write_text(result)
print(f'{len(panels)} tile planes, {len(sections)} returns, {len(trim)} seams')
