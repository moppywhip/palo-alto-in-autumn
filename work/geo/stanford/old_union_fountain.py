"""Octagonal pool in the Old Union court.

The sandstone steps, pedestal and bowl already exist. Reference the
slightly irregular inner rim itself, including the small change of centre
between the plinth and the upper casting. The existing Claw stays separate.
"""
import numpy as np

from old_union_site import pool, circle, point, stone, trim, terrain
from pieces import unit


# Measured from the eight corners of the upper coping, in the Claw frame.
rim = np.array([(-2.2742,-53.7695),(-.6760,-55.2298),(1.4131,-55.1904),
                (2.9483,-53.6938),(2.9911,-51.4613),(1.4257,-49.964),
                (-.7576,-49.9692),(-2.3094,-51.5712)])-pool
spray = 'fountain spill'
water = 'fountain pool'
patina = 'fountain bronze'


def collar(p,inside,outside,base,top,colour,material=stone):
    a,b = pool+inside,pool+outside
    for i in range(len(a)):
        p.face((point(a[i-1],base),point(a[i],base),
                point(b[i],top),point(b[i-1],top)),colour,material)


def coping(p):
    # Rounded inner coping and the soil bed surrounding it. All the
    # returns land in the original masonry, just clear of its edges.
    profile = [
        (.992,10.753,(145,122,88)),(.992,10.929,(223,196,153)),
        (1.007,10.966,(232,211,172)),(1.029,10.979,(233,212,175)),
        (1.104,10.979,(210,184,149)),(1.128,10.954,(185,139,97)),
        (1.150,10.950,(180,144,109)),(1.18,10.938,(198,155,108)),
        (1.18,10.79,(206,173,133)),(1.196,10.754,(124,85,60)),
        (1.196,10.715,(145,107,83))]
    for (r,h,c),(s,k,_) in zip(profile,profile[1:]):
        collar(p,r*rim,s*rim,h,k,c)
    collar(p,1.19*rim,1.40*rim,10.731,10.629,(95,57,38),'earth')
    collar(p,1.387*rim,1.44*rim,10.681,10.668,(206,173,129))
    collar(p,1.387*rim,1.387*rim,10.59,10.683,(140,102,76))
    collar(p,1.44*rim,1.44*rim,10.668,10.432,(185,141,106))
    ground = terrain()
    rng = np.random.default_rng(1602)
    for i in range(8):
        u,v = rim[i-1],rim[i]
        d = unit(v-u)
        for j in range(4):
            # The recessed grate is split wherever the walk changes slope.
            a,b = u+(v-u)*(j/4.),u+(v-u)*((j+1)/4.)
            q = pool+np.array([1.434*a,1.434*b,1.507*b,1.507*a])
            y = ground(q)+.072
            p.face([point(r,h) for r,h in zip(q,y)],(88,67,54),trim)
            for k in range(8):
                s = (k+.5)/8
                r = pool+1.471*(a+(b-a)*s)
                h = (1.-s)*.5*(y[0]+y[3])+s*.5*(y[1]+y[2])
                p.face([point(r+e*d+f*np.array([-d[1],d[0]]),h+.005)
                        for e,f in ((-.023,.065),(.023,.065),(.023,-.065),(-.023,-.065))],
                       (47,39,32),trim)
        for j in range(2):
            # Pale seams at the joints between the long dressed stones.
            t = u+.5*j*(v-u)
            p.face([point(pool+scale*t+e*d,10.981)
                    for scale,e in ((1.032,-.006),(1.032,.006),(1.102,.006),(1.102,-.006))],
                   (152,126,95),trim)
        # Leave the near edge open for the low brass plaque.
        if i==6:
            at = pool+.649*(u+v)
            p.box(at,.795,.391,10.68,.074,(117,93,58),d,'bronze')
            p.box(at,.752,.349,10.75,.008,(148,117,71),d,'bronze')
            p.print_face([point(at+(u,v),10.762) for u,v in (
                (-.278,.043),(.278,.043),(.278,-.043),(-.278,-.043))],
                'letters',0.,0.,1.,.125)
            for x in (-.331,.331):
                for z in (-.14,.14):
                    p.pole(at+(x,z),10.756,.007,.014,(110,91,48),7,finish=trim)
            continue
        for j in range(8):
            if i in (0,2,4) and j==4:
                # Low spots in dark cylindrical housings, between the
                # plantings in the bed. The lenses tilt toward the bowl.
                foot = pool+.646*(u+v)
                inward = unit(pool-foot)
                p.pole(foot,10.567,.178,.146,(64,58,51),12,finish=trim)
                p.tube(point(foot,10.731),point(foot+.034*inward,10.798),
                       .128,(57,48,37),12,finish=trim)
                p.tube(point(foot+.034*inward,10.798),point(foot+.037*inward,10.806),
                       .094,(141,114,76),12,finish='gallery lamp_glass')
                continue
            q = pool+1.286*(u+(v-u)*(j+rng.uniform(.32,.73))/8.)
            leaf = (89+int(rng.integers(33)),117+int(rng.integers(28)),66)
            for a in circle(5,rng.random()*3.):
                t = np.array([-a[1],a[0]])
                b = q+a*rng.uniform(.097,.171)
                top = rng.uniform(10.795,10.926)
                p.face((point(q,10.676),point(b+.042*t,top-.058),
                        point(b+.03*a,top),point(b-.041*t,top-.031)),leaf,'yucca leaf')
            if j%3==1:
                p.pole(q,10.834,.059,.046,(207,132,129),6,end_radius=.016,finish=trim)


def bronze(p):
    # Coppery mineral deposits interrupt the verdigris in the sheltered
    # flutes. The wet lip stays bright against the falling sheet.
    rng = np.random.default_rng(1961)
    profile = [
        (.67,10.781,(124,102,73)),(.67,10.921,(148,117,72)),(.49,11.001,(148,113,68)),
        (.285,11.17,(132,95,51)),(.413,11.42,(128,87,49)),(.343,11.77,(98,91,56)),
        (.204,11.989,(132,103,56)),(.373,12.159,(98,104,72)),(1.234,12.441,(115,99,56)),
        (1.176,12.525,(98,94,67)),(1.396,12.613,(125,100,54)),(1.398,12.695,(151,144,103))]
    unit = circle(48,np.radians(.6))
    shade = rng.uniform(-.24,.46,(48,1))
    for (r,h,c),(s,k,_) in zip(profile,profile[1:]):
        a = pool+r*unit
        b = pool+s*unit
        tone = np.array(c)+shade*([-40,32,44] if k<12.156 else [-73,51,52])
        for i in range(48):
            p.face((point(a[i],h),point(a[i-1],h),point(b[i-1],k),point(b[i],k)),
                   tone[i],patina)
    collar(p,unit*1.207,unit*1.398,12.696,12.695,(112,92,56),patina)


def running(p):
    # Volumetric core and water surfaces. A broad frothy jet at the
    # centre divides into strands as it spills over the hammered edge.
    rng = np.random.default_rng(77405)
    collar(p,np.zeros_like(rim),rim*.996,10.794,10.794,(46,102,114),water)
    q = circle(32)
    collar(p,q*.015,q*1.344,12.706,12.705,(83,148,148),water)
    white = (207,225,219)
    for i in range(13):
        x = q[(5*i)%32]
        a = pool+.054*x
        b = pool+x*rng.uniform(.066,.197)
        y = 12.99+rng.uniform(.025,.222)
        p.tube(point(a,12.682),point(b,y),.047,white,5,
               end_radius=rng.uniform(.018,.071),caps=False,finish=spray)
        if i%2:
            p.tube(point(b,y),point(b+.047*x,y+.056),.038,white,4,end_radius=.018,finish=spray)
    count = 139
    rimline = circle(count)
    for i,d in enumerate(rimline):
        # Equal vertical displacements take successively less time.
        # Sampling at equal times makes the first few centimetres curl.
        t = np.array([0.,.153,.457,.77,1.])
        drift = rng.uniform(.006,.118)
        r = 1.345+drift*t+.094*np.minimum(1.,6.5*t)
        y = 12.718-1.946*t*t
        q = pool+d*r[:,None]
        perp = np.array([-d[1],d[0]])
        width = rng.uniform(.011,.034)
        half = perp*(.038-(.038-width)*t[:,None])
        col = rng.choice([(138,179,182),(195,211,206),(107,148,156),
                          (150,189,201),(175,201,195)])
        for j in range(1,len(q)):
            if j>1 and rng.random()<.205:
                continue
            p.face((point(q[j-1]-half[j-1],y[j-1]),point(q[j]-half[j],y[j]),
                    point(q[j]+half[j],y[j]),point(q[j-1]+half[j-1],y[j-1])),col,spray)
        # Break the repeating contour where the curtain hits the basin.
        pos = q[-1]
        for k in (-1.,1.):
            a = pos+k*d*rng.uniform(.019,.153)
            b = a+d*k*rng.uniform(.087,.244)
            bounce = rng.uniform(10.804,10.916) if k<0 else rng.uniform(10.799,10.858)
            p.face((point(pos-.068*perp,10.798),point(a-.053*perp,bounce),
                    point(b,10.793),point(a+.085*perp,bounce-.007)),white,spray)


def fountain(p):
    coping(p)
    bronze(p)
    running(p)
