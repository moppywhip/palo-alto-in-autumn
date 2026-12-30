"""The glazed reception area and loose tables under the colonnade.

The outdoor furniture in the Ennead west elevation has dark mesh backs,
round tops, splayed frames and a single bent tube at each arm. The
reception chairs inside are lighter, with folding wooden rails.
"""
from math import sin, cos, pi
from pathlib import Path
import json
import numpy as np
from pieces import along, unit
from bing import atrium, auditorium, level, rail
from bing_foyer import desk, copper
from bing_lobby import bronze, satin, boards, brass, metal, oak, buff, ink

iron = (49,46,41)
silver = (110,103,91)
champagne = (223,191,135)
top = (181,162,137)
mesh = 'bing weave'
tube = 'house trim'


def point(pos,y):
    return (pos[0],y,pos[1])


def leg(p,a,b,base,top,r,tint=iron):
    p.tube(point(a,base),point(b,top),r,tint,6,caps=False,finish=tube)


def chair(p,at,a,y):
    u = (cos(a),sin(a))
    def xz(x,z):
        return at+along(u,x,z)
    colour = (71,66,56)
    for s in (-1,1):
        for i in (-1,1):
            foot = xz(s*.258,.246*i)
            p.pole(foot,y,.024,.017,ink,6,finish=tube)
            leg(p,foot,xz(s*.23,.186*i),y+.013,y+.437,.013)
        # One rounded return up from the front socket to the arm pad.
        path = [(.167,.442),(.167,.561),(.148,.599),(.104,.622),
                (-.117,.624),(-.184,.607),(-.199,.574),(-.186,.416)]
        for (z,h),(d,k) in zip(path,path[1:]):
            leg(p,xz(s*.236,z),xz(s*.236,d),y+h,y+k,.012)
        p.box(xz(s*.236,-.027),.039,.233,y+.622,.018,colour,u,tube)
    p.box(at,.488,.428,y+.396,.039,iron,u,metal)
    p.box(at,.463,.402,y+.434,.009,colour,u,mesh)
    # The sling is bowed in plan, with the roll at the top mirrored in
    # the metal rim. Smooth the lean across the whole width.
    def rib(t,h):
        return xz(.227*t,-.192-.094*h-.046*(1.-t*t))
    knots = np.linspace(-1.,1.,7)
    for s in (-1.,1.):
        leg(p,rib(s,0.),rib(s,1.),y+.428,y+.843,.014)
    for i,j in zip(knots,knots[1:]):
        face = [point(rib(o,t),y+.479+.338*t) for o,t in ((i,.12),(j,.12),(j,.943),(i,.943))]
        p.face(face,colour,mesh)
        for t,h in ((1.,.841),(.1,.513)):
            rail(p,rib(i,t),rib(j,t),y+h,.014,iron,tube)


def outside(p,pt,a,y):
    c = np.array(pt)
    p.pole(c,y+.684,.029,.407,iron,32,finish=tube)
    p.pole(c,y+.709,.023,.471,(58,55,47),32,finish=metal)
    p.pole(c,y+.734,.006,.449,(77,72,61),32,finish=mesh)
    for j in range(4):
        t = j*pi*.5+a
        v = np.array([cos(t),sin(t)])
        toe = c+v*.409
        leg(p,toe,c+v*.089,y+.019,y+.344,.017)
        leg(p,c+v*.089,c+v*.295,y+.344,y+.693,.018)
        p.pole(toe,y,.029,.024,iron,6,finish=tube)
    p.pole(c,y+.304,.069,.114,iron,12,finish=tube)


def folding(p,at,t):
    u = np.array([cos(t),sin(t)])
    def where(x,z):
        return at+along(u,x,z)
    # Crossing rails and a bowed hardwood back with a small clearance
    # underneath the upper slat. Hold the feet slightly proud of the seat.
    for s in (-1,1):
        for i in (-1,1):
            def pivot(z,h):
                return point(where(.216*s+i*.016,z*i),level+h)
            p.tube(pivot(.211,.007),pivot(-.172,.466),.021,champagne,4,finish=tube)
        leg(p,where(.216*s,-.167),where(.216*s,-.277),level+.446,level+.826,.019,champagne)
        p.pole(where(.215*s,-.218),level+.605,.026,.022,brass,6,finish=tube)
    for h in (.675,.761):
        p.box(where(0.,-.243-(h-.675)*.26),.451,.028,level+h,.062,
              (212,168,96),u,boards)
    p.box(at,.447,.408,level+.432,.058,(175,91,50),u,boards)
    p.box(at,.412,.393,level+.483,.041,(212,178,124),u,'plush')
    rail(p,where(-.191,.128),where(.191,.128),level+.108,.018,champagne,tube)


def carafe(p,at,y):
    # Rim, shoulders and slender neck of a bottle of water.
    for h,k,r,d in ((0.,.195,.045,.045),(.195,.039,.045,.02),(.234,.075,.02,.018)):
        p.pole(at,y+h,k,r,(99,126,118),10,d,finish=tube)
    p.pole(at,y+.066,.074,.046,(225,211,177),10,finish=tube)
    p.pole(at,y+.303,.021,.019,silver,10,finish=tube)


def stem(p,at,y):
    p.pole(at,y,.006,.031,satin,8,finish=tube)
    p.pole(at,y+.005,.084,.004,satin,5,finish=tube)
    p.pole(at,y+.087,.046,.012,(192,178,150),8,.046,finish=tube)
    p.pole(at,y+.131,.057,.046,(61,231,0),8,.036,finish='clear glazing')
    p.pole(at,y+.186,.003,.036,buff,8,finish=tube)


def reception(p,pt,angle,index):
    at = np.array(pt)
    for s in (-1,1):
        u = np.array([cos(angle),sin(angle)])
        for i in (-1,1):
            v = along(u,s*.327,i*.312)
            leg(p,at+v,at+v,level+.003,level+.724,.024)
    p.pole(at,level+.69,.046,.713,bronze,32,finish=metal)
    # Draped linen, with an irregular hanging edge.
    angles = np.arange(60)*(2.*pi/60.)
    def skirt(r,h,s):
        return [point(at+np.array([cos(a),sin(a)])*(r+s*.039*cos(a*13.)),
                      level+h+s*.037*sin(a*19.+angle)) for a in angles]
    a,b = skirt(.724,.754,0.),skirt(.748,.169,1.)
    col = (196,157,107) if index==2 else (235,218,189)
    p.pole(at,level+.729,.025,.729,col,36,finish='linen')
    for j in range(len(angles)):
        p.face((a[j-1],a[j],b[j],b[j-1]),col,'linen')
    y = level+.756
    for j in range(6):
        t = angle+j*pi/3.+.069*sin(index*7+j*5)
        u = [cos(t),sin(t)]
        if j%2==index%2:
            stem(p,at+along(u,.448),y)
    carafe(p,at+along(u,.119),y)
    p.pole(at,y,.094,.052,copper,16,finish=tube)
    p.pole(at,y+.093,.024,.038,(248,221,173),12,finish='house lamp_glass')


def counter(p):
    at = np.array([3.467,22.437])
    u = np.array([1.,0.])
    desk(p,at,u,5.146,'bar')
    # Lit bottle shelves on the crest of the solid pier between the
    # second pair of glass gardens. Follow the tilt of the wall.
    u = unit(np.array([1.,-.076]))
    foot = np.array([3.289,20.534])
    p.box(foot,5.149,.518,level,3.65,(124,73,49),u,'bing slat')
    p.box(foot+along(u,0.,.302),4.823,.093,level+1.134,2.112,(76,52,44),u,boards)
    for j in range(4):
        shelf = level+1.176+j*.543
        p.box(foot+along(u,0.,.481),4.916,.346,shelf,.047,oak,u,boards)
        p.box(foot+along(u,0.,.553),4.753,.066,shelf-.018,.024,(253,225,181),u,'house lamp_glass')
        if j==3:
            continue
        for k in range(15):
            if j==0:
                stem(p,foot+along(u,.122*k-.87,.528),shelf+.05)
            elif 2<=k<=9:
                carafe(p,foot+along(u,.17*k-1.143,.517),shelf+.05)
    for s in (-1,1):
        for d in (1.119,2.376):
            p.box(foot+along(u,s*d,.464),.077,.318,level+1.211,1.626,brass,u,metal)
    # Two insulated urns with black lids, inset taps and catch trays.
    for i in (-1.,1.):
        pos = foot+along(u,i*1.716,.516)
        y = level+1.228
        p.pole(pos,y,.08,.156,ink,18,finish=tube)
        p.pole(pos,y+.077,.338,.144,satin,18,finish='brushed metal')
        p.pole(pos,y+.412,.039,.151,ink,18,.103,finish=tube)
        p.box(pos+along(u,0.,.161),.044,.102,y+.145,.059,ink,u,tube)
        p.box(pos+along(u,0.,.19),.033,.031,y+.189,.059,bronze,u,tube)
        p.box(pos+along(u,0.,.182),.157,.139,y+.019,.021,silver,u,tube)
    y = level+1.135
    for h in range(2):
        for i in range(6):
            stem(p,at+np.array([.482+i*.145,h*.135-.166]),y)
    for i in range(3):
        pos = at+np.array([-1.145+.137*i,-.187])
        p.pole(pos,y,.196,.046,(243,233,212),10,.056,finish=tube)
        for j in range(6):
            p.pole(pos,y+.116+j*.013,.005,.058,buff,10,finish=tube)


def setting(print_set):
    p = atrium()
    plan = json.loads(Path(__file__).with_name('bing-tables.json').read_text())
    for item in plan['veranda']:
        x,z,a = item['at']
        outside(p,(x,z),a,item['y'])
        for cx,cz,yaw,_ in item['chairs']:
            chair(p,np.array([cx,cz]),yaw-pi*.5,item['y'])
    for i,item in enumerate(plan['lounge']):
        x,z,a = item['at']
        reception(p,(x,z),a,i)
        for cx,cz,yaw,_ in item['chairs']:
            folding(p,np.array([cx,cz]),yaw-pi*.5)
    yield from p.finish()
    p = auditorium()
    p.maps.update(print_set)
    counter(p)
    yield from p.finish()
