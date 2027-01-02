"""The flared crossing, pedestrian lanes and Math Corner cycle parking."""
from math import cos, pi, sin

import numpy as np
from PIL import Image
import shapely as sh

from green_library_garden import bicycle, hoop
from green_library_site import Library
import lomita as l
from pieces import picture, unit
from streetscape import faces

fine = 'gallery metal'
walk = 'campus pavement'
iron = (64,60,49)
aluminum = (166,166,151)


def arc(centre,radius,start,stop,n=10):
    angle = np.linspace(start*pi/180.,stop*pi/180.,n+1)
    return centre+radius*np.column_stack((np.cos(angle),np.sin(angle)))


# Flares at the ends of the CoDa drive and along the edge of the
# sandstone lawn. The two eastern radii are distinctly different.
palm = np.array([(53.15,39.48),*arc((55.93,45.72),2.78,180.,90.),(71.,48.5)])
turn = np.array([(53.15,91.),*arc((56.54,59.98),3.39,180.,270.),(71.,56.59)])
lawn = np.array([(64.83,91.),*arc((70.02,65.60),5.19,180.,270.),(71.,60.41)])
inside = arc((42.83,40.30),2.62,180.,90.)
outside = arc((43.48,45.69),3.16,0.,75.)
apron = np.array([(37.09,43.56),(38.04,35.41),(40.21,35.41),
                  *inside,(46.64,42.92),*outside,(39.89,48.48),(39.89,45.54)])
west = np.array([(-3.,48.68),(35.,48.92),(39.89,48.48)])
south = np.array([(-3.,56.08),(36.,56.53),(46.31,56.65),(47.63,58.31),(47.63,91.)])


def shapes():
    """The paved route through the oaks is narrower than the mall."""
    dark = sh.Polygon([*west,*outside[::-1],(46.64,42.92),(49.82,42.92),
                       (49.82,45.72),*palm[1:],*turn[::-1],*south[::-1]])
    drive = sh.Polygon(apron)
    soil = sh.union_all([
        sh.Polygon([(35.,32.),(35.,45.58),(39.89,45.58),*apron[:2],(40.21,32.)]),
        sh.Polygon([(40.21,35.41),(49.82,35.41),(49.82,42.92),*inside[::-1]]),
        sh.Polygon([(53.15,32.),(59.,32.),(59.,45.58),(53.15,45.58)]),
        sh.Point(31.8,46.2).buffer(1.11),
        sh.box(65.,75.99,68.86,79.),
        sh.box(16.85,60.,18.84,91.),sh.box(21.07,60.,23.,91.),
        sh.Polygon([(43.,60.),(47.63,60.),(47.63,91.),(43.,91.)])])
    turf = sh.Polygon([*lawn,(71.,91.)]).difference(sh.box(64.8,72.,71.,91.))
    edging = sh.union_all([sh.LineString(q).buffer(.086,cap_style='flat') for q in
                           (palm,turn,south,west,lawn[1:],outside)])
    # Successive differences keep the borders flush under both bicycle
    # wheels. The joints in the pale concrete follow the path axes.
    available = l.patch
    repairs = sh.union_all([sh.box(a,48.42,b,52.75)
                            for a,b in ((51.12,56.82),(59.65,62.01))])
    for mat,shape in [('edge',edging),('soil',soil),('grass',turf),
                      ('drive',drive.union(dark.intersection(repairs))),('lane',dark)]:
        yield mat,available.intersection(shape)
        available = available.difference(shape)
    yield 'walk',available


def surfaces():
    # These are continuous pedestrian and bicycle routes. Use the regular
    # pavement surface on the seal coat too. The motor road code would
    # make the campus planner bypass the crossing.
    materials = {}
    rng = np.random.default_rng(380389)
    z,x = np.mgrid[:384,:384]
    for name,color,grain in [('walk',(206,192,169),7.),('lane',(134,127,116),11.),
                             ('drive',(120,114,106),11.)]:
        tone = rng.normal(0.,grain,x.shape)
        if name=='walk':
            tone += rng.normal(0.,3.,(2,2))[z//192,x//192]
            tone -= 45.*((z%192==0)|(x%192==0))
            tone += 9.*((z%192==1)|(x%192==1))
        materials[name] = picture(Image.fromarray(np.uint8(tone[...,None]+color)))
    colors = {'soil':((143,118,85),'earth'),'grass':((110,140,68),'grass'),
              'edge':((209,203,182),walk)}
    cells = np.array([q for profile in l.profiles for q in profile.cells()])
    for key,shape in shapes():
        overlap = sh.intersects(cells,shape)
        triangles = [t for part in sh.intersection(cells[overlap],shape) for t in faces(part)]
        uv = np.asarray(triangles)
        cw = np.linalg.det(uv[:,1:]-uv[:,:1])<0.
        uv[~cw] = uv[~cw,::-1]
        x,z = uv.transpose(2,0,1)
        xyz = np.stack([x,l.grade(x,z),z],axis=-1)
        if key in colors:
            color,finish = colors[key]
            mat = dict(name=finish)
        else:
            color = (255,255,255)
            mat = dict(name=walk,sheet=materials[key],uv=uv.reshape(-1,2)/3.28)
        points = xyz@l.axis+l.origin
        a,b,c = points.transpose(1,0,2)
        normals = unit(np.cross(b-a,c-a))
        ix = np.arange(3*len(points)).reshape(-1,3)
        yield points.reshape(-1,3),np.repeat(normals,3,axis=0),ix,color,mat


def mark(p,corners,color,raise_by=.007):
    """Lay flush hardware and markings onto the local facets."""
    x,z = np.asarray(corners).T
    p.face(np.stack([x,l.grade(x,z)+raise_by,z],axis=1),color,fine)


def cover(p,q,r):
    for rad,color,rise in ((r,iron,.006),(.875*r,(96,91,78),.009)):
        points = q+rad*arc((0.,0.),1.,360.,0.,20)
        for i in range(0,20,2):
            mark(p,[q,*points[i:i+3]],color,rise)
    for d in np.linspace(-.6*r,.6*r,5):
        w = np.sqrt((.78*r)**2-d**2)
        mark(p,q+np.array([[-w,d],[-w,d+.019],[w,d+.019],[w,d]]),iron,.012)


def inlet(p,x,z,w,d):
    def slat(a,h,color,rise):
        mark(p,[(a,z),(a,z+d),(a+h,z+d),(a+h,z)],color,rise)
    slat(x,w,iron,.008)
    for a in np.arange(x+.017,x+w-.024,.068):
        slat(a,.028,(118,111,94),.011)


def street_fittings(p):
    from museum_way import lamp
    # Post at the south return, two drain inlets and the lids either
    # side of the turn. Keep the center of the bike path clear.
    lamp(p,55.76,61.31,l.grade(55.76,61.31))
    inlet(p,52.81,60.01,.37,1.14)
    inlet(p,56.14,48.83,.89,.36)
    cover(p,np.array([51.09,53.77]),.302)
    cover(p,np.array([62.63,58.96]),.346)
    for x,z in ((50.48,39.28),(50.93,41.20),(52.61,41.22),(54.94,49.98),
                (56.33,50.04),(60.65,50.13),(54.74,61.92)):
        mark(p,[(x,z),(x,z+.27),(x+.27,z+.27),(x+.27,z)],aluminum)
    white = (237,229,206)
    # The narrow white return by the palm and the short cross-hatching
    # along its inside edge are visible in the orthophoto.
    for a,b in zip(outside,outside[1:]):
        e = (b-a)/np.linalg.norm(b-a)
        n = np.array([e[1],-e[0]])*.099
        mark(p,[a,b,b+n,a+n],white)
    for z in np.arange(43.53,45.52,.33):
        mark(p,[(53.23,z),(53.23,z+.128),(53.52,z+.294),(53.52,z+.165)],white)


def parking():
    p = Library()
    p.origin,p.axis = l.origin,l.axis
    # Rows follow the slight angle of the hedge. The last two stop short
    # where the path climbs back up to the sandstone wall.
    paint = [(42,76,81),(168,74,43),(51,69,99),(135,43,36),(183,171,123),
             (48,47,45),(124,155,155)]
    for row,(x,start,count,low,high,parked) in enumerate((
            (73.27,78.16,11,5.322,5.409,(0,2,3,7,9)),
            (77.37,78.65,11,5.332,5.400,(1,4,8,9)),
            (82.28,85.65,5,5.361,5.375,(1,3)),
            (86.82,87.06,2,5.355,5.349,(0,)))):
        for i in range(count):
            q = np.array([x-.041*i, start+1.137*i])
            y = low+(high-low)*i/(count-1)
            hoop(p,q,(1.,.036),y)
            if i in parked:
                a = .064*sin(7.2*i+row)+.036+pi*((i+row)%2)
                bicycle(p,q+(.081,.176),(cos(a),sin(a)),y,paint[(i+3*row)%7],i%3==0)
    yield from p.finish()
