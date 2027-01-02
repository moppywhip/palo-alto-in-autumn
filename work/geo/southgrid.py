"""Survey limits shared by streets, roofs, trees and the south join.

The player turns back a little way inside these boundaries. A full block
of context keeps the next intersection in view at the far ends of streets.
"""
from shapely.geometry import box, Polygon
from southscan import feet_bounds

join = 1520
# Match campusEdge from the Churchill crossing to the elbow by Yale.
# Retain the full width of the two carriageways in the city survey.
southgate_west = -634 - 28*(join-1404)/192
evergreen = Polygon([(southgate_west,join),(-662,1596),(-728,1832),
                     (-808.903,2140),(-380,2140),(-380,join)])
oxford_north = 2140
# East of Waverley retain the original survey through the oblique
# Embarcadero junction. Splice into the straight sections south of it.
lowell_west, lowell_top, lowell_east, lowell_south = 466, 1608, 938, 1925
lowell = box(lowell_west, lowell_top, lowell_east, lowell_south)
footprint = lowell.union(box(-380, join, lowell_west, 2720)).union(box(-953, oxford_north, -380, 2720))
footprint = footprint.union(evergreen).union(box(-953,2719,-353,2929))
# North pavement of Page Mill behind the south touchline.
footprint = footprint.union(box(-953,2928,-753,2941))
footprint = footprint.union(box(-354,2719,-236,2770))
terrace_west = -1153
# Include the neighbouring yards, the roads and the crowns seen at
# the far ends of College, Oxford and California. The south horizon
# and Stanford ground meet this rectangle at z 2805.
footprint = footprint.union(box(terrace_west,oxford_north,-953,2805))
extent = feet_bounds(footprint.buffer(25, join_style=2))


def map_layers():
    """Read only public map features used to lay out the new blocks."""
    from southscan import folder
    cache = folder/f'map-evergreen-{oxford_north}-{abs(terrace_west)}-{lowell_east}-{lowell_south}.json'

    def relevant(x, z):
        return (terrace_west-22 < x < lowell_east+22 and 1310 < z < 2840
                and (x > -854 or z > oxford_north - 5)
                and (x < 562 or z < lowell_south+22))

    return survey_layers(cache,relevant)


def survey_layers(cache, relevant):
    """Select the same labelled features for any local street survey."""
    import json
    import osmium
    from base import ll, src, trans, x0, y0

    if cache.is_file():
        return json.loads(cache.read_text())
    cache.parent.mkdir(parents=True, exist_ok=True)
    mx, my = trans.transform(x0, y0, direction='INVERSE')
    labels = ('name', 'building', 'building:levels', 'footway', 'tunnel', 'bridge',
              'highway', 'barrier', 'amenity', 'railway', 'access', 'bicycle', 'service',
              'parking', 'leisure', 'surface', 'sport', 'shop', 'addr:housenumber',
              'addr:street', 'crossing', 'public_transport', 'man_made', 'natural')
    ways, nodes = [], []

    class Handler(osmium.SimpleHandler):
        def node(self, node):
            if not node.tags or abs(node.location.lat-my) > .03 or abs(node.location.lon-mx) > .038:
                return
            x, z = ll(node.location.lon, node.location.lat)
            if relevant(x, z):
                tags = {k: v for k, v in node.tags if k in labels}
                if tags:
                    nodes.append([x, z, tags])

        def way(self, way):
            if not way.tags or len(way.nodes) < 2:
                return
            n = way.nodes[0]
            if not n.location.valid() or abs(n.lat-my) > .04 or abs(n.lon-mx) > .048:
                return
            x, z = ll(n.lon, n.lat)
            if not relevant(x, z) and 'railway' not in way.tags:
                return
            tags = {k: v for k, v in way.tags if k in labels}
            if not tags:
                return
            points = [ll(n.lon, n.lat) for n in way.nodes if n.location.valid()]
            if len(points) > 1 and any(relevant(*p) for p in points):
                ways.append([points, tags])

    Handler().apply_file(str(src/'paloalto.osm.pbf'), locations=True)
    result = {'nodes': nodes, 'ways': ways}
    cache.write_text(json.dumps(result, separators=(',', ':'), ensure_ascii=False))
    return result


if __name__ == '__main__':
    print({k: len(v) for k, v in map_layers().items()})
