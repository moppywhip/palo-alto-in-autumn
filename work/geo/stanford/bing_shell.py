"""Suspended reflectors at Bing, from the longitudinal and cross sections.

The low point of the canopy is over the dais. The circular lighting
bridge is offset from the building centre and carries two cross bars.
Generate actual gaps in the reflector here so a view from the stage
sees through to the lanterns and the dark roof above them.
"""
from math import cos, sin, pi
import numpy as np
import shapely as sh
from pieces import unit
from streetscape import faces
from bing import level, rail, wall
from bing_bowl import wood, bronze, post, maple, exit_sign

black = (33,30,27)
velvet = (47,38,31)
flax = (230,220,205)
trim = 'house trim'
sail = 'acoustic sail'
plaster = 'sand cast reflector'
lamp = 'house lamp_glass'


def light(p,point,axis,lit=True,scale=1.):
    """Recessed barrel, aimable yoke and lens behind the black snoot."""
    centre = np.asarray(point)
    v = unit(axis)*scale
    p.tube(centre-v*.27,centre-v*.053,.136*scale,black,8,end_radius=.108*scale,
           caps=False,finish=trim)
    p.tube(centre-.087*v,centre,.115*scale,(39,37,36),8,caps=False,finish=trim)
    u = unit(np.cross(v,[1.,.05,0.]))*scale*.079
    t = unit(np.cross(v,u))*scale*.079
    c = centre-.019*v
    p.face([c-u-t,c+u-t,c+u+t,c-u+t],
           (255,248,229) if lit else (127,135,137),lamp if lit else trim)


def ceiling(x,z):
    return 12.37+.00781*x*x+.00866*z*z


def hood(p):
    # A curved reflector above the room, with an air space between the
    # white panels and the black cable loft. Divide into small strips to
    # follow the double curvature even in the uninterrupted centre.
    def ellipse(x,a,b,n):
        t = np.arange(n)*2*pi/n
        return sh.Polygon(np.column_stack((x+a*np.cos(t),b*np.sin(t))))
    outline = ellipse(.281,19.417,10.41,156)
    outer = ellipse(3.22,8.61,8.61,120)
    slots = outer.difference(ellipse(3.22,7.742,7.742,120))
    bridges = []
    for x,half,bow in ((-16.28,4.13,.46),(-11.13,7.69,.744),
                        (.292,7.46,.23),(6.17,7.42,.198),(15.21,5.81,.627)):
        z = np.linspace(-half,half,37)
        line = np.column_stack((x+np.sign(3.-x)*bow*(z/half)**2,z))
        bridges.append(line)
        slots = slots.union(sh.LineString(line).buffer(.381,cap_style=2))
    face = outline.difference(slots)
    def xyz(x,z,y=0.):
        return (x,ceiling(x,z)+y,z)
    def pt(v,h=0.):
        return xyz(*v,h)
    def tiles(poly,c,m,y):
        if poly.is_empty:
            return
        for tri in faces(poly):
            a,b,c1 = tri
            if np.linalg.det(tri[1:]-a)<0.:
                b,c1 = c1,b
            p.face([pt(a,y),pt(b,y),pt(c1,y),pt(c1,y)],c,m)
    for a in np.arange(-20,21,2):
        for b in np.arange(-12,11,2):
            patch = sh.box(a,b,a+2,b+2)
            tiles(face.intersection(patch),flax,sail,0.)
            tiles(slots.intersection(patch),(58,52,47),trim,.736)
    for panel in sh.get_parts(face):
        for border in (panel.exterior,*panel.interiors):
            chain = np.asarray(border.coords)
            for a,b in zip(chain,chain[1:]):
                p.face([pt(a),pt(b),pt(b,.467),pt(a,.467)],(58,50,45),trim)
    for line in bridges:
        for a,b in zip(line[::3],line[3::3]):
            p.tube(pt(a,.514),pt(b,.514),.035,bronze,5,caps=False,finish=trim)
        for j,r in enumerate(line[1::2]):
            pos = np.array(pt(r,.296))
            light(p,pos,(-.071*r[0],-2.,-.064*r[1]),j%4 in (1,2))
    loop = np.linspace(0.,2*pi,97)
    for j,(a,b) in enumerate(zip(loop,loop[1:])):
        def point(t,r=8.172):
            return np.array([3.22+r*cos(t),r*sin(t)])
        loc = point(a)
        p.tube(pt(loc,.462),pt(point(b),.462),.036,bronze,6,caps=False,finish=trim)
        if j%3==0:
            A,B = point(a,7.69),point(a,8.68)
            p.tube(pt(A,.251),pt(B,.251),.029,bronze,6,caps=False,finish=trim)
        light(p,pt(loc,.229),(-.635*cos(a),-1.,-.635*sin(a)),j%6 not in (2,3),1.18)
    # Small suspension eyes and the two access hatches in the centre bay.
    for z in (-4.74,4.74):
        pt0 = [2.419,z-.325]
        for i in range(4):
            edges = [[.921,0.],[0.,.65],[-.921,0.],[0.,-.65]]
            pt1 = np.add(pt0,edges[i])
            p.tube(pt(pt0,-.006),pt(pt1,-.006),.009,(151,132,111),
                   4,caps=False,finish=trim)
            pt0 = pt1
    p.box((0.,0.),50.4,25.83,17.97,.113,black,finish=trim)


def reflector(p,a,b,low,high,index):
    """Large curved wall panel. The top rolls forward into the canopy.
    A shallow crown carries light across each broad face. Thin joints are
    cut in the local frame so they follow the lean of the full sail.
    """
    start,stop = np.array(a),np.array(b)
    e = unit(stop-start)
    v = np.array([-e[1],e[0]])
    if v.dot(start)>0.:
        v = -v
    mid = (start+stop)*.5
    top = min(16.53,high)
    def pt(u,t,d=0.):
        crown = 1.-(2.*u-1.)**2
        radius = (1.-.192*t*t)
        base = mid+(u-.5)*(stop-start)*radius
        shift = .48*crown+1.75*t*t-.182*t+d
        q = base+v*shift
        return np.array([q[0],low+(top-low)*t-.49*crown,q[1]])
    rows = 9
    count = 13
    for i in range(count):
        u,w = i/count,(i+1)/count
        colour = tuple(np.clip(np.array(flax)+1.72*sin(i*.643+index*.911),0,255))
        for j in range(rows):
            k,l = j/rows,(j+1)/rows
            shape = [pt(u,k),pt(w,k),pt(w,l),pt(u,l)]
            if np.cross(shape[1]-shape[0],shape[3]-shape[0])[::2].dot(v)<0:
                shape.reverse()
            p.face(shape,colour,plaster)
            if j==0:
                p.face([pt(w,k),pt(u,k),pt(u,k,-.164),pt(w,k,-.164)],
                       (184,164,146),trim)
            if i in (0,count-1):
                m = w if i else u
                p.face([pt(m,k),pt(m,l),pt(m,l,-.164),pt(m,k,-.164)],
                       (157,149,135),trim)
            if i:
                p.face([pt(u,k,.002),pt(u+.00079,k,.002),pt(u+.00079,l,.002),
                        pt(u,l,.002)],(156,149,139),trim)


def reflector_banks(p):
    # The faces follow the fan of the house, narrowing at both ends.
    bank = [((-21.48,6.05),(-14.15,14.34),6.69),
            ((-12.82,15.19),(-2.07,17.34),5.196),
            ((-.70,17.936),(13.08,15.15),4.913),
            ((14.55,14.74),(22.16,6.148),5.754)]
    for side in (1,-1):
        last = None
        for i,(start,stop,y) in enumerate(bank):
            a,b = np.array(start)*[1,side],np.array(stop)*[1,side]
            reflector(p,a,b,y,16.4,i+side*3)
            if i:
                r = (last+a)*.5
                v = unit(-r)
                lateral = np.array([-v[1],v[0]])
                for j in range(5):
                    d = r+(.25+.073*j*j)*v
                    h = 5.62+2.032*j
                    rail(p,d-lateral*1.62,d+lateral*1.62,h,.047,bronze,trim)
                    for k in (-1.,1.):
                        q = d+v*.185+k*.251*lateral
                        light(p,(q[0],h-.174,q[1]),(v[0],-.49,v[1]),
                              (i+j)%5==1,1.26)
            last = b

def gypsum(p,side):
    # Ribbed perimeter between the heavy concrete lock doors and the
    # dark equipment wells. Keep two clear ways in from the promenade.
    run = np.array([[-22.59,5.8],[-19.95,11.71],[-17.177,14.295],
                    [-14.316,15.903],[-9.11,17.31],[-4.75,18.26],
                    [1.97,18.1],[8.88,17.08],[14.16,15.74],
                    [17.917,13.68],[20.183,11.22],[23.61,5.68]])*[1.,side]
    for i,(a,b) in enumerate(zip(run,run[1:])):
        wall(p,a,b,5.55,17.972,black,trim,.18)
        gap = i in (2,9)
        y0 = level+2.596 if gap else level-.057
        wall(p,a,b,y0,5.57,(157,144,122),'plaster relief',.17)
        e = unit(b-a)
        toward = np.array([side*e[1],-side*e[0]])
        top = 5.411
        rail(p,a+toward*.29,b+toward*.29,top,.038,bronze,trim)
        spans = int(np.linalg.norm(b-a)/1.48+.56)
        for j in range(spans):
            pt = a+(b-a)*(j+.5)/spans+toward*.299
            light(p,(pt[0],top-.126,pt[1]),(-toward[0]*.19,-1.,-toward[1]*.19),True,.706)
        if gap:
            jamb(p,a,b,side)
    for a,b in zip(run[:-1],run[1:]):
        # The high space over the galleries is closed to daylight.
        p.face([(0.,17.93,0.),(b[0],17.93,b[1]),(a[0],17.93,a[1]),(0.,17.93,0.)],black,trim)


def jamb(p,a,b,side):
    u = unit(b-a)
    outward = np.array([-side*u[1],side*u[0]])
    mid = (a+b)*.5
    y = level+2.561
    for j,s in enumerate((-1.,1.)):
        edge = mid+u*s*1.196
        wing = a if j==0 else b
        wall(p,wing,edge,level,y,maple,wood,.18)
        p.box(edge,.087,.371,level,y-level,bronze,u,post)
        # Thick doors are held open for entrance. Place the plates on
        # the corridor side so both routes into the hall are unobstructed.
        tip = edge+outward*1.11
        wall(p,edge,tip,level+.021,y-.015,(124,65,38),wood,.096)
        wall(p,edge+outward*.287-u*.075*s,tip-u*.075*s,
             level+1.061,level+1.112,bronze,post,.059)
    p.box(mid,2.485,.287,y-.045,.09,bronze,u,post)
    exit_sign(p,mid-outward*.159,u,-outward,y+.022)


def endwall(p,sign):
    """Two horizontal windows in the control booth and the taller light
    well behind the chorus. Splay and joint both with the concrete leaves.
    """
    def pt(z,y,inset=0.):
        t = max(0.,y-3.)
        r = .019*t*t+.0158*z*z
        return ((23.932 if sign>0 else -23.142)-sign*(r+inset),y,z)
    lines = np.linspace(-6.52,6.52,25)
    for a,b in zip(lines,lines[1:]):
        for h,w in ((level-.124,4.59),(4.59,5.403),(5.403,7.71),(7.71,10.688),
                    (10.688,12.61),(12.61,13.898),(13.898,16.13),(16.13,17.955)):
            glass = sign<0 and ((h==4.59 and abs(a+b)<11.7) or
                                (h==12.61 and abs(a+b)<10.1))
            colour = (41,50,60) if glass else ((178,192,207) if sign>0 else (193,171,148))
            quad = [pt(a,h),pt(b,h),pt(b,w),pt(a,w)]
            p.face(quad[::int(sign)],colour,'house metal' if glass else plaster)
            if glass:
                for y in (h,w):
                    p.tube(pt(a,y,.021),pt(b,y,.021),.047,bronze,6,caps=False,finish=trim)
                if abs(round(a*1.84))%2==0:
                    p.tube(pt(a,h,.018),pt(a,w,.018),.028,bronze,5,caps=False,finish=trim)
                if h<5. and 1.4<a<2.2:
                    p.face([pt(a,h+.4,.017),pt(b,h+.4,.017),
                            pt(b,h+.463,.017),pt(a,h+.463,.017)],
                           (134,191,180),lamp)
            else:
                p.face([pt(a,h,.004),pt(a+.009,h,.004),pt(a+.009,w,.004),
                        pt(a,w,.004)],(98,88,75),trim)
        p.face([pt(a,17.955),pt(b,17.955),(.01,17.97,0.),(.01,17.97,0.)],black,trim)
    # Return at the two upper corners. These wings reset behind the
    # last reflector so the slot stays dark all the way to the grid.
    for z in (-6.42,6.42):
        a = pt(z,level)
        b = (sign*24.38,level,z*.62)
        p.face([a,b,(b[0],17.94,b[2]),(a[0],17.94,a[2])],velvet,trim)
        p.face([a,(a[0],17.94,z),pt(z,17.94),pt(z,12.)],velvet,trim)


def acoustics(p):
    for side in (-1.,1.):
        gypsum(p,side)
        endwall(p,side)
    reflector_banks(p)
    hood(p)
