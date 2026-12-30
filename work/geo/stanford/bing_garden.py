"""Glazed bamboo gardens and the two files of planes at Bing Concert Hall.

See references/stanford.md. The survey already has the low concrete and
sloping reveals of the light wells. Trace their individual arcs, including
the tighter ends, before adding the glass and the planting.
"""
from math import cos, pi, sin
import numpy as np
from bing import auditorium, facade, level, local, plaza, rail, ring, seating
from pieces import strip, unit

# Angles of the four cutouts in the surveyed roof. The outer edge of the
# bed is a scaled ellipse, not a constant offset from the base of the drum.
wells = ((-2.9036,-2.5016),(.9646,1.3516),(1.5616,2.0416),(2.4916,2.8876))
edge = 1.1485


def courtyard(plant,keys,models,bounds):
    left,upper,right,lower = bounds
    def contains(x,z):
        return left<=x<right and upper<=z<lower

    near = np.flatnonzero((abs(plant[:,0]-plaza[0])<91)&(abs(plant[:,2]-plaza[2])<91))
    points = plant[near,:3].astype(float)
    x,_,z = local(points).T
    X,_,Z = seating(points).T
    rho = np.hypot(X/30.56,Z/20.399)
    theta = np.arctan2(Z/20.399,X/30.56)
    garden = np.zeros(len(near),bool)
    for a,b in wells:
        garden |= (theta>=a-.04)&(theta<=b+.04)
    # Replace only the ground cover inside the four planting beds.
    inside = garden&(rho>.965)&(rho<1.156)
    keep = np.ones(len(plant),bool)
    keep[near[inside]]=False
    # Two plane trees flank the opening in the 2020 returns. The campus
    # model puts one directly in the middle of the approach. Match the
    # gap and retain the actual models and tints of the adjoining trees.
    plants = [keys['london_plane_'+str(i)] for i in range(3)]
    replace = (abs(x+50.889)<.06)&(abs(z-1.38)<.06)&np.isin(plant[near,7],plants)
    x0,_,z0 = plaza+np.array([-50.889,0.,1.38])@facade
    if contains(x0,z0) and replace.sum()!=1:
        raise ValueError('Check Bing plaza against the updated tree survey')
    keep[near[replace]]=False
    new = []
    for u,v,h,r,a,t in [(-52.193,-6.346,11.67,4.194,2.942,.968),
                         (-52.817,-12.731,13.43,4.612,.688,.937),
                         (-59.861,-12.635,12.61,4.213,3.91,1.013),
                         (-59.176,10.646,10.42,3.984,1.726,.975)]:
        key=plants[1]
        _,height,radius,_=models[key]
        X,Y,Z = plaza+np.array([u,1.52,v])@facade
        if not contains(X,Z):
            continue
        scale=r/radius
        new.append((X,Y,Z,h/height,scale*cos(a),scale*sin(a),t,key))
    if not new:
        return plant[keep]
    return np.vstack([plant[keep],np.array(new,dtype='<f4')])


trim = 'house trim'
stem = 'bamboo stem'
lamina = 'bamboo leaves'
brass = (154,132,93)
dark = (52,47,41)
sill = (169,156,134)
head = 8.151
soil = 1.986


def leaves(p,tip,v,count,rng):
    """The side branch bends. Each alternate leaf folds along the midrib."""
    u = np.array([-v[1],v[0]])
    start = tip
    prior = tip
    tint = rng.uniform(.87,1.21)
    def blade(q,dir,length,drop):
        transverse = np.array([-dir[1],0.,dir[0]])
        ray = np.array([dir[0],drop,dir[1]])*length
        half = length*.095*transverse
        rib = q+.421*ray+np.array([0.,.045,0.])
        m = rib-.014*np.array([0.,1.,0.])
        end = q+ray
        c = tint*rng.uniform(.81,1.126)
        p.face((q,rib,end,m+half),np.array([105,144,52])*c,lamina)
        p.face((q,m-half,end,rib),np.array([87,127,41])*c,lamina)
    for j in range(count):
        t = (j+1.)/count
        pt = start+np.array([v[0]*.436*t,.16*t-.158*t*t,v[1]*.436*t])
        if j%2==1 or j==count-1:
            p.tube(prior,pt,.0037,(121,134,65),3,caps=False,finish=stem)
            prior = pt
        side = 1 if j%2 else -1
        ray = unit(v*(.52+.47*t)+side*u*(1.-.571*t))
        blade(pt,ray,rng.uniform(.164,.304),rng.uniform(-.78,-.16))
    blade(pt,v,.286,-.377)


def cane(p,base,h,lean,tint,rng):
    # Slender, tapering culms with a raised joint at each node.
    def pt(t):
        q = base+lean*(.197*t+.803*t*t)
        return np.array([q[0],soil+h*t,q[1]])
    phase = rng.uniform(0.,2.*pi)
    n = int(h/.381+.5)
    hue = np.array([108,127,49])*tint
    start = pt(0.)
    w = .0195*tint
    for j in range(1,n+1):
        t = j/n
        end = pt(t)
        r = w*(1.-.621*t*t)
        p.tube(start,end,r,hue,5,end_radius=r*.944,caps=False,finish=stem)
        p.tube(end-[0.,.009,0.],end,r*1.113,(165,161,89),5,caps=False,finish=stem)
        if t>.227 and (t>.62 or j%2):
            phi = phase+j*2.399
            v = np.array([cos(phi),sin(phi)])
            length = rng.uniform(.183,.384)
            q = end+np.array([v[0]*length,.316*length,v[1]*length])
            p.tube(end,q,.006,(116,123,57),4,caps=False,end_radius=.0039,finish=stem)
            leaves(p,q,v,int(rng.integers(5,9)),rng)
        start = end


def bay(p,a,b,rng):
    angles = np.linspace(a,b,15)
    count = 0
    for left,right in zip(angles,angles[1:]):
        u,v = ring(left),ring(right)
        x,z = u*edge,v*edge
        shell = [u*1.004,v*1.004,v*1.146,u*1.146]
        if np.linalg.det(np.stack([shell[1]-shell[0],shell[3]-shell[0]]))>0:
            shell.reverse()
        p.face([(point[0],soil,point[1]) for point in shell],(168,158,143),'ornamental gravel')
        if count%2==0:
            end = min(14,count+2)
            pane(p,x,ring(angles[end])*edge)
        count+=1
    for angle in (a,b):
        v = ring(angle)
        pane(p,v,v*(.5+.5*edge))
        pane(p,v*(.5+.5*edge),v*edge)
        column(p,v*edge)
    # Keep all the leaves within the glass even at the narrow ends.
    for s in np.linspace(a+.044,b-.044,7):
        for j in range(3):
            t = s+rng.uniform(-.008,.008)
            base = ring(t)*rng.uniform(1.073,1.098)
            v = unit(ring(t+.04)-ring(t-.04))
            lean = rng.uniform(-.39,.39)*v
            cane(p,base,rng.uniform(2.55,5.953),lean,rng.uniform(.852,1.15),rng)


def column(p,q):
    axis = unit([-q[1],q[0]])
    p.box(q,.068,.14,level,head-level,dark,axis,trim)


def pane(p,a,b):
    u = unit(b-a)
    outward = unit(a+b)
    column(p,a)
    def bar(y,h,d,c):
        p.box((a+b)*.5,np.linalg.norm(b-a)+.008,d,y,h,c,u,trim)
    bar(level-.009,.173,.21,sill)
    bar(level+.162,.062,.166,dark)
    bar(5.652,.057,.117,dark)
    bar(head-.097,.097,.129,dark)
    p.face(strip(a,b,level+.186,head-level-.214),(51,239,0),'clear glazing')
    # A bronze reveal around the timber-edged recess in the soffit.
    for d,r in ((.131,.026),(.238,.013)):
        rail(p,a+outward*d,b+outward*d,head-.014,r,dark,trim)


def gardens():
    p = auditorium()
    rng = np.random.default_rng(871121)
    for a,b in wells:
        bay(p,a,b,rng)
    yield from p.finish()
