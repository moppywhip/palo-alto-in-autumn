"""The upper entrances at either end of the fan and the two lower courts."""
import numpy as np
from PIL import Image

import hewlett as h
from pieces import along, strip
from varian_walks import steps

stone = (202,192,172)
slab = (191,180,163)
edge = (178,165,146)
chrome = (164,164,155)
wire = (105,107,103)
trim = (78,78,72)
wall = 'cast concrete'
tread = (179,170,155)
soil = (128,100,71)


def pt(q,y):
    return q[0],y,q[1]


def sidewalk(f):
    """Join the two south entrances all the way to the Via Pueblo curb."""
    x = np.unique(np.r_[h.curb[:,0],h.back.x[1:-1]])
    z = np.interp(x,h.curb[:,0],h.curb[:,1])
    y = np.interp(x,h.curb[:,0],h.curb[:,2])
    u = x.copy()
    u[[0,-1]] = h.west,h.east
    q = h.back.height(u,h.south)
    for i in range(len(x)-1):
        j = i+1
        f.print_face([(u[i],q[i],h.south),(x[i],y[i],z[i]),
                      (x[j],y[j],z[j]),(u[j],q[j],h.south)],
                     'pavement',h.south/5.07,u[j]/5.07,(z[i]+z[j])/10.14,u[i]/5.07)
    f.face([(h.west,q[0],h.south),(-97.061,7.066,142.149),
            (-96.961,y[0],142.151),(x[0],y[0],z[0])],stone,h.walk)
    # Meet the two short returns of the Sequoia crossing.
    end = (-38.338,6.607,143.51)
    f.face([(h.east,q[-1],h.south),(x[-1],y[-1],z[-1]),end,
            (-38.34,6.561,141.565)],stone,h.walk)
    f.face([(x[-1],y[-1],z[-1]),(-39.038,y[-1],143.493),end,end],stone,h.walk)


def paving(f):
    """Score the large concrete panels and pick out the wider movement joints."""
    rng = np.random.default_rng(40510)
    z,x = np.mgrid[:512,:512]
    tone = rng.normal(0.,3.4,x.shape)+rng.uniform(-3.,3.,(4,4))[z//128,x//128]
    tone -= 28.*((x%128==0)|(z%128==0))+32.*((x<2)|(z<2))
    tone += 9.*((x%128==2)|(z%128==2))
    f.palette('pavement',Image.fromarray(np.uint8(tone[...,None]+stone)),h.walk)
    sidewalk(f)
    for profile in h.profiles:
        for i,(a,b) in enumerate(zip(profile.x,profile.x[1:])):
            for j,(c,d) in enumerate(zip(profile.z,profile.z[1:])):
                u,v = profile.levels[j:j+2,i:i+2]
                q = [(a,u[0],c),(a,v[0],d),(b,v[1],d),(b,u[1],c)]
                if (profile is h.bed or (a>=-44.04 and c>=114.26 and d<=128.2)
                        or (a<=-84.26 and c>=88.59 and d<=95.32)
                        or (c>=140.16 and any(a>=lo and b<=hi for lo,hi in h.wells))
                        or (a>=-90.6 and b<=-84.26 and c>=139.18)):
                    f.face(q,soil,'earth')
                else:
                    f.print_face(q,'pavement',c/5.07,b/5.07,d/5.07,a/5.07)
    for a,c,b,d in h.slabs:
        f.print_face([(a,h.base,c),(a,h.base,d),(b,h.base,d),(b,h.base,c)],
                     'pavement',c/5.07,b/5.07,d/5.07,a/5.07)


def panel(p,a,b,bottom,top,color):
    """Vertical panel with independently pitched top and bottom edges."""
    p.face([pt(a,bottom[0]),pt(b,bottom[1]),pt(b,top[1]),pt(a,top[0])],color,wall)


def guard(p,a,b,rise=0.,mesh=True):
    """Stainless handrail over a dark wire grille and narrow sheet kick."""
    a,b = np.array(a),np.array(b)
    n = int(np.ceil(np.linalg.norm(a-b)/1.51))
    def point(t,y):
        return a+t*(b-a)+np.array([0.,y,0.])
    for t in np.linspace(0.,1.,n+1):
        p.tube(point(t,-rise),point(t,.957),.032,chrome,7,finish='metal')
    for y,r in ((.947,.034),(.106,.022),(.792,.019)):
        p.tube(point(0.,y),point(1.,y),r,chrome,8,finish='metal')
    if mesh:
        # The grille sits between the handrails. Only rails and structural
        # posts should affect camera offsets or the path grid.
        for s in np.linspace(0.,1.,n*8+1):
            p.tube(point(s,.12),point(s,.78),.009,wire,4,caps=False,finish=h.fine)
        for y in (.32,.50,.685):
            p.tube(point(0.,y),point(1.,y),.007,wire,4,caps=False,finish=h.fine)


def courts(f,p):
    paving(f)
    y = h.base
    steps(f,p,(-64.70,95.32),(0.,1.),4.30,1.15,3,h.low,y)
    steps(f,p,(-47.405,101.29),(0.,1.),6.73,2.73,7,h.toe,y)
    # Steps and inner cheek of the ramp are back to back. The high side
    # turns south at the elevator tower to reach the upper entry court.
    for z in (92.55,95.32):
        first = h.low if z==92.55 else y
        panel(p,(-62.55,z),(-54.22,z),(6.15,6.15),(first,y),slab)
        guard(p,(-62.46,h.low,z),(-54.22,y,z))
    panel(p,(-62.55,95.32),(-62.55,96.47),(h.low,h.low),(y,y),slab)
    p.face(strip((-54.22,92.55),(-50.77,92.55),6.2,y-6.2),slab,wall)
    guard(p,(-54.22,y,92.55),(-50.77,y,92.55))
    for x,a,b in ((-50.77,92.55,104.02),(-44.04,101.29,104.02)):
        p.face(strip((x,a),(x,b),6.18,y-6.18),slab,wall)
        p.box((x,(a+b)*.5),.216,b-a+.17,y-.139,.146,stone,finish=wall)
    guard(p,(-50.77,y,92.55),(-50.77,y,100.92))
    for x,sign in ((-50.77,1),(-44.04,-1)):
        for z,v in ((101.546,h.toe+.329),(102.321,h.toe+.608)):
            p.tube((x,v,z),(x+.033*sign,v,z),.108,trim,12,finish=h.fine)
            p.tube((x+.03*sign,v,z),(x+.042*sign,v,z),.086,
                   (235,221,189),12,finish='gallery lamp_glass')
    # A low cast return west of the main steps and a second wall along
    # the north planting bed. Flat coping follows the joint in the slabs.
    wall_plan = h.seats['wall']
    for a,b,z,d,top in ((-71.58,-66.85,95.895,1.15,y+.417),
                        (wall_plan['start'],wall_plan['end'],wall_plan['center'],
                         wall_plan['depth'],h.seats['base']+h.seats['height'])):
        p.box(((a+b)/2,z),b-a,d,6.21,top-6.28,edge,finish=wall)
        p.box(((a+b)/2,z),b-a+.04,d+.047,top-.071,.071,stone,finish=wall)
        for u in np.arange(a+1.522,b-.05,1.522):
            p.box((u,z),.012,d+.05,top-.068,.071,trim,finish=h.fine)


def flight(f,p,a,b,width,n,lo,hi):
    """A poured stair with exposed soffit and silver rails on both sides."""
    a,b = np.array(a),np.array(b)
    across = along((b-a)/np.linalg.norm(b-a),0.,.5*width)
    delta = (b-a)/n
    rise = (hi-lo)/n
    for i in range(n):
        u,v = a+i*delta,a+(i+1)*delta
        y = lo+rise*(i+1)
        f.face(strip(u+across,u-across,y-rise,rise),edge,h.walk)
        f.face([pt(u-across,y),pt(u+across,y),pt(v+across,y),pt(v-across,y)],tread,h.walk)
        p.face([pt(q+s*across,y+.004) for q,s in
                ((u+.086*delta,-1),(u+.086*delta,1),(u+.213*delta,1),(u+.213*delta,-1))],
               trim,h.fine)
        for side in (across,-across):
            panel(p,u+side,v+side,(y-rise-.212,y-.212),(y,y),slab)
    p.face([pt(a-across,lo-.212),pt(b-across,hi-.212),
            pt(b+across,hi-.212),pt(a+across,lo-.212)],edge,wall)
    for side in (.962*across,-.962*across):
        guard(p,pt(a+side,lo+rise),pt(b+side,hi),rise)


def landing(f,p,x1,x2,z1,z2,y):
    f.face([(x1,y,z1),(x1,y,z2),(x2,y,z2),(x2,y,z1)],slab,h.walk)
    # Keep the slab soffit in the building layer, clear of the walk.
    p.box(((x1+x2)*.5,(z1+z2)*.5),x2-x1,z2-z1,y-.261,.255,edge,finish=wall)


def galleries(f,p,rails):
    """The straight east stair rises south. The rear one doubles back."""
    y = h.upper
    flight(f,rails,(-55.57,106.33),(-55.57,113.02),2.42,22,h.base,y)
    landing(f,p,-59.31,-56.78,103.53,114.32,y)
    landing(f,p,-56.78,-54.36,113.02,114.32,y)
    landing(f,p,-60.34,-59.31,104.045,106.415,y)
    # Enclosed wall against the stair. The entry to the side court
    # remains open under the eaves, clear of the stair cheek.
    p.box((-56.94,108.93),.32,10.78,h.base,y-h.base-.212,stone,finish=wall)
    p.box((-58.06,103.72),2.31,.33,h.base,y-h.base-.212,stone,finish=wall)
    panel(p,(-54.362,106.69),(-54.362,113.02),(h.base,h.base),(h.base,y-.21),slab)
    p.box((-54.52,113.67),.32,1.31,h.base,y-h.base-.212,slab,finish=wall)
    guard(rails,(-56.79,y,103.59),(-56.79,y,113.02))
    guard(rails,(-54.39,y,113.02),(-54.39,y,114.32))

    half = (h.base+y)*.5
    flight(f,rails,(-84.86,135.12),(-81.42,135.12),1.85,11,h.base,half)
    landing(f,p,-81.42,-79.62,132.23,136.045,half)
    flight(f,rails,(-81.42,133.155),(-84.86,133.155),1.85,11,half,y)
    landing(f,p,-88.97,-84.86,132.23,134.08,y)
    for x,z,u,v,level in ((-81.42,132.26,-79.65,132.26,half),
                          (-79.65,132.26,-79.65,136.02,half),
                          (-79.65,136.02,-81.42,136.02,half),
                          (-87.78,132.26,-84.86,132.26,y),
                          (-87.78,134.05,-84.86,134.05,y)):
        guard(rails,(x,level,z),(u,level,v))
    p.box((-79.76,134.16),.254,3.75,h.base,half-h.base-.216,slab,finish=wall)
    p.box((-84.94,133.13),.24,1.79,h.base,y-h.base-.215,slab,finish=wall)
