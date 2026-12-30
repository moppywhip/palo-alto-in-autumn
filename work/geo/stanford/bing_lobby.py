"""Stretched glass entrance, skylit galleries and foyer at Bing.

The outer glazing and its leaning mullions are from the campus map.
Between the two front returns fit seven pairs of leaves, all swinging
out to the plaza. Keep the piers outside the moving part of each pair.
"""
from math import cos, sin, pi
import numpy as np
import shapely as sh
from pieces import strip, along, unit
from bing import auditorium, atrium, ring, arc, door, entry, level, tile, wall, rail, lobby

bronze = (63,56,49)
satin = (168,160,143)
brass = (176,119,64)
concrete = (213,199,179)
buff = (239,229,207)
oak = (167,103,50)
ink = (39,33,28)
metal = 'anodized bronze'
stone = 'bing concrete'
boards = 'bing timber'
glass = 'clear glazing'
pane = (54,255,0)


def doors():
    p = atrium()
    pitch = 1.78785
    crown = 4.729
    head = 8.15
    def lintel(z, width, y, h, depth, c):
        p.box((door,z),depth,width,y,h,c,finish=metal)
    lintel(entry, pitch*7, crown-.086, .158, .218, bronze)
    lintel(entry, pitch*7, head-.127, .135, .209, bronze)
    for i in range(8):
        z = entry+pitch*(i-3.5)
        lintel(z,.082,level-.055,head-level+.02,.152,bronze)
    for i in range(7):
        z = entry+pitch*(i-3)
        width = .5*pitch-.051
        p.face(strip((door,z-width-.02),(door,z+width+.02),
                     crown+.04,head-crown-.096),pane,glass)
        for sign in (-1,1):
            hinge = z+width*sign
            centre = z+.5*width*sign
            leaf = atrium()
            leaf.face(strip((door,z),(door,hinge),level+.045,crown-level-.142),pane,glass)
            for side in (z+sign*.027,hinge-sign*.025):
                leaf.box((door,side),.069,.048,level+.014,crown-level-.098,
                         bronze,finish=metal)
            for y,h in ((level+.015,.115),(crown-.175,.092)):
                leaf.box((door,centre),.071,width-.06,y,h,bronze,finish=metal)
            pull = z+sign*.125
            leaf.pole((door-.124,pull),level+.828,.889,.016,satin,10,finish='brushed metal')
            rail(leaf,(door+.119,z+sign*.068),(door+.119,hinge-sign*.057),level+1.054,.021,satin)
            for y in (.941,1.583):
                rail(leaf,(door-.125,pull),(door,pull),level+y,.014,satin)
            for a in (pull,hinge-sign*.095):
                rail(leaf,(door+.118,a),(door,a),level+1.054,.015,satin)
            for y in (.024,2.57):
                leaf.pole((door,hinge),level+y,.096,.021,satin,8)
            yield from leaf.hinged((door,hinge),-sign)
    yield from p.finish()


def slopes(p):
    # A shallow, flush threshold. The expansion joint stops at the two
    # returns, clear of the slots for the concealed floor closers.
    for axis, span, low, high, colour, mat in [
            ((-41.72,door-.111),6.259,1.822,level-.004,(193,184,165),'bing landing'),
            ((door-.111,door+.144),6.262,level-.004,level,(147,143,129),'bing landing')]:
        x,r = axis
        p.face([(x,low,entry+span),(r,high,entry+span),
                (r,high,entry-span),(x,low,entry-span)],colour,mat)


def floors():
    p = atrium()
    slopes(p)
    # The source has a gap under the curved ticket windows. Continue the
    # raised plaza behind the stair, including its edge at the north wall.
    deck = sh.Polygon([(-45.613,-26.093),(-38.957,-26.093),(-38.975,-25.103),
                       (-34.109,-25.103),(-34.109,-16.076),(-45.613,-16.076)])
    tile(p,deck,1.846,(184,174,157),'bing terrazzo')
    for z in (-26.091,-16.078):
        p.face(strip((-45.616,z),(-38.931,z),1.079,.765),(161,153,141),stone)
    p.face(strip((-45.61,-26.086),(-45.61,-16.08),1.199,.646),(173,167,151),stone)
    yield from p.finish()
    p = auditorium()
    # The angled east-side service block meets the end of the arcade at
    # the edge of the choral terrace. Follow the inside face of the glass.
    outline = np.array([
        (-39.17,-25.76),(-36.46,-25.12),(-35.847,-23.61),(-35.68,-22.049),
        (-35.48,-20.66),(-35.37,-19.29),(-35.58,-17.98),(-37.01,-18.307),
        (-38.45,-17.912),(-39.18,-11.2),(-39.63,-4.17),(-41.08,-4.17),
        (-41.08,8.32),(-39.41,8.32),(-39.18,12.68),(-38.08,18.48),
        (-36.68,24.14),(-35.5,29.93),(-34.3,32.41),(-31.55,33.47),
        (-28.63,33.57),(-19.82,33.5),(-14.07,33.2),(-11.19,32.79),
        (-8.29,32.13),(-.06,29.53),(13.6,24.32),(29.86,18.),(38.,14.64),
        (39.8,-21.35),(31.4,-21.74),(30.8,-25.08),(-19.43,-25.08),(-19.59,-25.71)])
    shape = sh.Polygon(lobby(outline)).difference(sh.Polygon(arc(3.16)))
    tile(p,shape,level,(204,194,177),'bing terrazzo')
    yield from p.finish()


def foyer():
    yield from doors()
    p = atrium()
    # Back of the rehearsal block and the corridor that turns toward
    # the dressing rooms. The survey includes the outside loading doors.
    for a,b in (((29.2,-21.52),(37.7,-20.69)),((37.7,-20.69),(44.91,13.02)),
                ((44.91,13.02),(37.76,14.59))):
        wall(p,a,b,1.817,8.15,concrete,stone,.263)
    yield from p.finish()
