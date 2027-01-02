"""The four-way stop at Yale and Stanford, including the Williams approach.

All dimensions are metres along Stanford Avenue. Use the actual oblique
cut through the city lots for the south boundary, not a rectangle around
the intersection. Paving, raised walks and paint share the contact mesh.
"""
from math import cos, sin, pi
import numpy as np
import shapely as sh
from shapely import affinity

from road_letters import stencil
from streetscape import Flatwork

bearing = -.0855
seal = 'ground_ddfad42e'
cement = 'concrete'
asphalt, sidewalk, stripe = 0x55545a, 0xbeb6a9, 0xe4dfce


class Yale(Flatwork):
    def __init__(self, south):
        super().__init__(-934.93,2124.66,bearing)
        def border(x):
            return (south-self.origin[1]-x*self.basis[0,1])/self.basis[1,1]
        west, east = -108.37, 28.5
        self.plot = sh.Polygon([(west,-11.71),(-13.17,-11.71),(-13.17,-18.92),
                                (14.13,-18.92),(14.13,-11.71),(east,-11.71),
                                (east,border(east)),(west,border(west))])
        self.seam = sh.Polygon(self.world(self.plot.exterior.coords))
        # Stanford comes in on a slight skew. Yale is wider on the
        # College Terrace side, where parallel parking starts again.
        # The source narrows by a parking lane at the ends of the block.
        # Ease back to the exact kerb coordinates on both sides of the cut.
        self.avenue = sh.Polygon([(-125,-6.532),(40,-6.111),(40,3.421),
                                  (27,3.386),(15.5,5.22),(-92,4.69),
                                  (-107.5,3.044),(-125,2.998)])
        road = sh.union_all([self.avenue,sh.box(-5.596,0,5.571,23),
                             sh.box(-3.29,-23,3.92,0)])
        self.road = road.buffer(3.73,quad_segs=12).buffer(-3.73,quad_segs=12)
        # The curb at the far end of Williams is continuous. The
        # pedestrian connection is inset from the two parking strips.
        self.path = sh.union_all([
            sh.Polygon([(-124,-11.24),(-108,-11.24),(-94,-10.382),(14,-10.382),
                        (28.5,-10.93),(39,-10.93),(39,-7.92),(28.5,-7.92),
                        (14,-8.694),(-94,-8.694),(-108,-8.24),(-124,-8.24)]),
            sh.Polygon([(-124,6.83),(39,7.62),(39,9.05),(-124,8.269)]),
            sh.box(-8.26,4.8,-6.808,21.), sh.box(6.877,4.8,8.326,21.),
            sh.Polygon([(-7.61,-21),(-5.81,-21),(-5.393,-8),(-6.957,-8)]),
            sh.Polygon([(6.16,-21),(7.96,-21),(7.023,-8),(5.467,-8)]),
            sh.box(-94.928,4.55,-92.225,9.17),
            sh.box(-8.45,-10.385,8.531,-5.426),
            sh.box(-8.632,4.889,8.725,9.621)])
        self.corners = []
        for u,v in [(-5.596,5.113),(5.571,5.179),(-3.29,-6.22),(3.92,-6.2)]:
            ray = sh.LineString([(u,v),np.array([u,v])+3*np.sign([u,v])])
            self.corners.append(self.road.boundary.intersection(ray).coords[0])

    def local(self,x,z):
        a,b = self.basis[0]
        return (x-self.origin[0])*a+(z-self.origin[1])*b, (z-self.origin[1])*a-(x-self.origin[0])*b

    def join(self,x,y,z,material):
        """Stitch the old mesh into the west, north and east mouths."""
        near = np.flatnonzero((z>=2103)&(z<=2140.01)&(x>=-1046)&(x<=-902))
        if not len(near):
            return
        pick = near[sh.distance(sh.points(x[near],z[near]),self.seam.boundary)<.00039]
        if not len(pick):
            return
        u,v = self.local(x[pick],z[pick])
        paved = sh.contains_xy(self.road,u,v)
        # Preserve the order of the coincident grass, road and paint faces
        # on the other side of each edge. The city street surface is y=0.
        if material in ('grass','earth'):
            y[pick] = np.where(paved,-.028,.105)
        elif material in ('ground_c61548b2','ground_268dde80','ground_1e9f5329'):
            y[pick] = 0.
        elif material in ('ground_cf5abbcb','ground_eb1b81ca'):
            y[pick] = .006
        elif material in ('ground_3abfe81c','ground_a76e1f4d'):
            y[pick] = .139

    def planting(self,x,y,z,keep):
        # Both inventories include the same pistache at the Yale driveway.
        # Keep the city stem, which lines up with the parking strip.
        keep[(x+940.48)**2+(z-2139.69)**2 < .05] = False
        # The independent Stanford road runs 1–2 metres narrower. Move
        # affected canopy centres into the two strips behind the new curb.
        for old_x,old_z,u,v in [(-988.55,2136.47,-54.44,6.061),
                                 (-945.39,2133.37,-11.16,6.243),
                                 (-910.45,2116.39,25.1,-7.373),
                                 (-922.22,2130.59,12.16,6.334)]:
            pick = (x-old_x)**2+(z-old_z)**2 < .05
            x[pick],z[pick] = self.world([u,v])
            y[pick] = .105

    def paint(self):
        def bar(x,z,X,Z,w=.1,ink=stripe):
            self.lines([(x,z),(X,Z)],.007,w,'ground_eb1b81ca',ink)
        for x in (-8.276,-5.384,5.426,7.957):
            bar(x,-6.091,x,5.139,.176)
        for y in (-10.055,-7.213,5.408,8.575):
            bar(-3.21 if y<0 else -5.494,y,3.81 if y<0 else 5.468,y,.174)
        # The two white bicycle-lane lines, parking edge, limit lines
        # and a broken approach beside the west crosswalk.
        for a,b in [(-108.365,-8.46),(8.148,28.49)]:
            bar(a,-4.765+a*.00256,b,-4.765+b*.00256,.103)
            bar(a,-1.584+a*.00256,b,-1.584+b*.00256,.105,0xe8b641)
            bar(a,1.894+a*.00256,b,1.894+b*.00256,.128)
        for x in np.arange(-26.37,-9.2,3.646):
            bar(x,.847,x+1.243,.847,.119)
        bar(8.15,.915,19.88,.948,.092)
        for x,z,X,Z in [(-9.795,-.62,-9.795,3.331),(9.293,-4.268,9.293,-.76),
                        (-3.26,-11.687,.047,-11.687),(.004,10.74,5.5,10.74)]:
            bar(x,z,X,Z,.29)
        for x,z,angle in [(1.989,12.227,0.),(-1.795,-13.04,pi),
                          (-12.137,-.161,pi/2),(11.737,-2.683,-pi/2)]:
            for j,letter in enumerate(stencil('STOP')):
                shape = affinity.scale(letter,.435,2.322,origin=(0.,0.))
                shape = affinity.translate(shape,x-1.058+.564*j,z-1.161)
                shape = affinity.rotate(shape,angle,origin=(x,z),use_radians=True)
                self.surface(shape,.008,'ground_eb1b81ca',0xddd9ce)

    def draw(self):
        self.geometry.clear()
        street = self.plot.intersection(self.road)
        self.surface(street,0.,seal,asphalt)
        # Sawcut gutter and curb. Only the real curb faces are extruded,
        # never the edges where pavement continues into the other survey.
        self.surface(street.difference(self.road.buffer(-.336)),.004,cement,0x96928c)
        concrete = self.path.union(self.road.buffer(.184)).intersection(self.plot).difference(street)
        self.surface(self.plot.difference(street).difference(concrete),.105,'grass',0x88934b)
        pads = []
        for x,z in self.corners:
            # The concrete at each diagonal ramp falls to the gutter.
            # Build a separate strip here so the two sidewalks stay level.
            d = np.sign([x,z])/np.sqrt(2)
            along = np.array([-d[1],d[0]])
            def band(a,b,w):
                return sh.Polygon([[x,z]+k*d+j*along for k,j in
                                  ((a,-w),(a,w),(b,w),(b,-w))])
            def slope(u,v):
                t = (u-x)*d[0]+(v-z)*d[1]
                return .017+.122*np.clip((t-.357)/1.237,0,1)
            pad = band(-.35,1.594,1.033).intersection(concrete)
            pads.append(pad)
            for a,b,h in [(-.35,.357,.017),(.357,1.594,slope)]:
                part = band(a,b,1.033).intersection(pad)
                self.surface(part,h,cement,0xbcb5a8)
                for j in (-1.033,1.033):
                    self.rise([[x,z]+k*d+j*along for k in (max(a,-.07),b)],h,.139,cement,0x9c968c)
            warning = band(.061,.325,.884).intersection(pad)
            self.surface(warning,.021,cement,0xd4aa45)
            for k in (.115,.194,.268):
                for j in np.arange(-.844,.85,.077):
                    p = [x,z]+j*along+k*d
                    if warning.contains(sh.Point(p)):
                        self.surface(sh.Point(p).buffer(.016,quad_segs=2),.024,cement,0xf0cc72)
        pad = sh.union_all(pads)
        self.surface(concrete.difference(pad),.139,cement,sidewalk)
        def rise(edge,height):
            for path in sh.get_parts(edge):
                if path.geom_type=='LineString':
                    self.rise(path.coords,-.011,height,cement,0xa39b91)
        edge = self.road.boundary.intersection(self.plot)
        rise(edge.difference(pad.buffer(.0001)),.139)
        rise(edge.intersection(pad.buffer(.0001)),.017)
        # Close exposed soil edges under the sidewalk. Limit the risers
        # to the planted perimeter, keeping the street ramps open.
        garden = self.plot.difference(street).difference(concrete)
        rise(garden.boundary.intersection(concrete.boundary),.139)
        for x in np.arange(-107.68,28.,1.834):
            for a,b in ((-10.38,-8.704),(6.83,9.049)):
                line = sh.box(x,a,x+.013,b).intersection(concrete).difference(pad)
                self.surface(line,.141,cement,0x988e81)
        self.paint()

    def fixtures(self):
        from palm_signs import stop
        from pieces import Pieces
        for u,v,a in ((6.042,10.253,0),(-4.094,-11.625,pi),
                      (-9.832,5.663,pi/2),(9.714,-6.72,-pi/2)):
            x,z = self.world([u,v])
            q = bearing+a
            frame = np.array([[cos(q),0.,sin(q)],[0.,1.,0.],[-sin(q),0.,cos(q)]])
            p = Pieces(np.array([x,.105,z]),frame)
            stop(p)
            yield from p.finish()
