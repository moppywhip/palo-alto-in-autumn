"""Metric control for the Anderson Collection, in the Cantor frame.

u points along Lomita towards Campus Drive. v points out of the lobby.
The two envelopes and both inset window boxes are independent surveys,
so none of the walls is assumed parallel to the one across from it.
"""
import json
from pathlib import Path

import numpy as np
import shapely as sh

from cantor import axis, origin
from pieces import Pieces, strip, unit
from streetscape import faces


# Local furniture axes and positions are also used in src/anderson.js.
seating = json.loads(Path(__file__).with_name('anderson-seats.json').read_text())
lobby = 3.033
soffit = 5.87
gallery = 7.29
base = np.array(((65.869,-23.334),(95.025,-21.217),(91.457,-58.382),
                 (91.586,-77.796),(66.076,-75.607),(68.046,-53.409)))
parapet = np.array(((63.590,-21.364),(97.387,-18.909),(93.588,-58.477),
                    (93.732,-80.118),(63.765,-77.547),(65.909,-53.392)))
lantern = np.array(((67.316,-22.916),(94.875,-20.983),
                    (89.507,-77.095),(67.282,-75.130)))
front = unit(base[1]-base[0])
door = base[0]+5.56*front
bay = np.array(((71.487,-21.332),(90.442,-19.955)))
south = np.array(((64.944,-70.378),(66.182,-56.429)))

# The staircase tapers towards the landing. The south side of the void
# stays straight all the way down to the corridor beside the staircase.
left = 76.21
nose = -32.16
risers = 42
step = (gallery-lobby)/risers
edges = nose-np.r_[np.arange(30)*.384,13.616+np.arange(12)*.384]
head = edges[-1]
opening = -25.74
end = -51.53


def spine(v):
    return 83.15+.0808*(v-nose)


def inner(v):
    return 79.52+.035*(v-nose)


def width(v):
    return spine(v)-inner(v)-.154


atrium = sh.Polygon(((left,opening),(spine(opening),opening),
                     (spine(head),head),(inner(head),head),
                     (inner(head),end),(left,end)))
walls = (-33.08,-41.48,-49.88,-58.28)
downstairs = sh.Polygon(base)
upstairs = sh.Polygon(parapet).buffer(-.148,join_style='mitre')
deck = upstairs.difference(atrium)
# Core and rear return faces.
west = -62.80
rear = -66.95

white = (244,242,235)
ivory = (232,229,216)
chalk = (250,249,246)
ash = (211,204,188)
iron = (51,50,46)
drip = (39,42,47)
satin = (173,169,158)
skirt = (121,111,98)
plaster = 'museum plaster'
zinc = 'painted metal'
glass = 'clear glazing'
pane = (54,255,0)
tier = 'garden walkway'


def room():
    return Pieces(origin,axis)


def pt(a,y):
    return (a[0],y,a[1])


def wall(p,a,b,low,high,width=.22,colour=white,material=plaster):
    line = np.subtract(b,a)
    p.box(np.add(a,b)*.5,np.linalg.norm(line),width,low,high-low,
          colour,unit(line),material)


def rail(p,a,b,y,r=.021,colour=iron,material=zinc):
    p.tube(pt(a,y),pt(b,y),r,colour,caps=False,finish=material)


def level(p,shape,y,rgb,material=plaster,down=False,uv=None):
    area = 0.
    for tri in faces(shape):
        signed = .5*np.linalg.det(tri[1:]-tri[0])
        if abs(signed)<1.e-9:
            continue
        area += abs(signed)
        if (signed>0.)!=down:
            tri = tri[::-1]
        quad = tri[[0,1,2,2]]
        xyz = [pt(a,y) for a in quad]
        if uv is None:
            p.face(xyz,rgb,material)
        else:
            p.art[material].append((xyz,uv(quad)))
    if abs(area-shape.area)>.00001:
        raise ValueError(f'Incomplete Anderson floor at {y} ({area} of {shape.area})')


def glass_rail(p,a,b,y):
    """Solid glass guard, bottom shoe and continuous dark zinc cap."""
    p.face(strip(a,b,y,1.076),pane,glass)
    wall(p,a,b,y-.018,y+.096,.062,satin,zinc)
    wall(p,a,b,y+1.052,y+1.088,.052,iron,zinc)
    span = np.subtract(b,a)
    for i in np.linspace(0,1,1+round(np.linalg.norm(span)/1.52)):
        p.box(a+span*i,.009,.022,y+.044,1.024,(121,150,145),unit(span),zinc)


def perimeter(poly):
    return zip(poly,np.roll(poly,-1,axis=0))


def point_on(edge,coordinate,value):
    a,b = edge
    return a+(b-a)*((value-a[coordinate])/(b[coordinate]-a[coordinate]))


def arc(x,z):
    """Height of the gallery ceiling at the track and pier centres.

    Invert the bilinear lantern quadrilateral. The lowest point lies over
    the stair landing. The glass edge stays at a constant height on all
    four sides, including the wider east end.
    """
    a,b,c,d = lantern
    u = (x-a[0])/(b[0]-a[0])
    for _ in range(3):
        v = (z-a[1]-u*(b[1]-a[1]))/(d[1]-a[1]+u*(c[1]-b[1]-d[1]+a[1]))
        u = (x-a[0]-v*(d[0]-a[0]))/(b[0]-a[0]+v*(c[0]-b[0]-d[0]+a[0]))
    return 14.836-3.554*np.maximum(0.,16*u*v*(1.-u)*(1.-v))
