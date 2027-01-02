"""Old Union's octagonal pool. All distances are in the Claw frame.

Use the survey for the coping and the mounting centre, and the relative
proportions in the head-on and oblique courtyard photographs for the
casting. OldUnion.metal supplies the moving water above the two surfaces.
"""
import numpy as np

from old_union_site import pool, circle, point, stone, trim, terrain, local, axis, world
from pieces import revolve, unit


# Measured from the eight corners of the upper coping, in the Claw frame.
rim = np.array([(-2.2742,-53.7695),(-.6760,-55.2298),(1.4131,-55.1904),
                (2.9483,-53.6938),(2.9911,-51.4613),(1.4257,-49.964),
                (-.7576,-49.9692),(-2.3094,-51.5712)])-pool
water = 'fountain pool'
patina = 'fountain bronze'


def collar(p,inside,outside,base,top,colour,material=stone):
    a,b = pool+inside,pool+outside
    for i in range(len(a)):
        p.face((point(a[i-1],base),point(a[i],base),
                point(b[i],top),point(b[i-1],top)),colour,material)


def tile_band(p,u,v):
    # Two courses of glazed tile beneath the lip. Set them ahead of the
    # stone and make the dark joints wider under the waterline.
    count = round(np.linalg.norm(v-u)/.058)
    tessera = ((44,71,68),(29,47,48),(32,56,60),(60,77,67),(37,61,66))
    for row,y in enumerate((10.796,10.854)):
        for j in range(count):
            a,b = [pool+.989*(u+(v-u)*t/count) for t in (j+.032,j+.968)]
            colour = tessera[(row*3+j*j+2*j+int(17*u[0]))%len(tessera)]
            p.face((point(a,y),point(b,y),point(b,y+.055),point(a,y+.055)),colour,trim)


def covers(p,u,v):
    # A matched pair of light aggregate covers with round inspection lids.
    # Their outer edges lie slightly below the curb surrounding the bed.
    d = unit(v-u)
    inward = np.array([-d[1],d[0]])
    centre = pool+1.293*(u+v)*.5
    for side in (-1,1):
        c = centre+side*.533*d
        p.box(c,1.059,.445,10.625,.062,(118,106,92),d,trim)
        p.box(c,1.052,.432,10.68,.035,(184,170,153),d,trim)
        p.pole(c,10.713,.006,.173,(126,110,92),24,finish=trim)
        p.pole(c,10.717,.004,.16,(160,140,121),24,finish=trim)
        for t in (-1,1):
            p.pole(c+t*.091*d,10.72,.003,.013,(69,55,53),6,finish=trim)
            for s in (-1,1):
                lug = c+t*.479*d+s*.163*inward
                p.pole(lug,10.712,.007,.018,(93,80,65),8,finish=trim)
                p.pole(lug,10.717,.005,.009,(145,127,101),6,finish=trim)


def sedge(p,rng,base):
    # Fine arching blades rooted in one crown. Dry outer leaves curl
    # down onto the mulch while the shorter new leaves remain upright.
    for j,a in enumerate(circle(19,rng.random()*6.)):
        spread = rng.uniform(.014,.222)
        high = rng.uniform(.147,.262)-.267*spread
        side = np.array([-a[1],a[0]])
        curl = rng.uniform(-.061,.061)*side
        half = rng.uniform(.004,.011)*unit(side+rng.uniform(-.72,.72)*a)
        root = base+spread*a*.162
        colour = [(42,79,34),(62,96,40),(96,121,53),(125,138,59),(67,93,34)][j%5]
        dry = (166,125,68) if spread>.174 or j%9==0 else colour
        q = root
        w,y = half*.71,10.647
        for t,k,h in ((.22,1.,.72),(.61,.88,1.),(1.,.108,1.13-2.76*spread)):
            r = root+a*spread*t+curl*t*t
            top = 10.683+h*high
            p.face((point(q-w,y),point(q+w,y),point(r+k*half,top),point(r-k*half,top)),
                   dry if t==1. else colour,'yucca leaf')
            q,w,y = r,k*half,top


def coping(p):
    # Rounded inner coping and the soil bed surrounding it. All the
    # returns land in the original masonry, just clear of its edges.
    profile = [
        (.992,10.753,(19,34,34)),(.992,10.913,(175,154,131)),
        (.986,10.922,(204,183,154)),(.986,10.941,(233,214,187)),
        (1.007,10.966,(232,211,172)),(1.029,10.979,(233,212,175)),
        (1.104,10.979,(229,207,181)),(1.128,10.963,(222,198,169)),
        (1.141,10.946,(220,194,165)),(1.154,10.942,(224,197,165)),
        (1.162,10.928,(205,177,143)),(1.162,10.907,(177,149,126)),
        (1.151,10.886,(223,203,179)),(1.151,10.871,(228,202,179)),
        (1.187,10.788,(200,175,143)),(1.196,10.774,(163,130,107)),
        (1.196,10.691,(145,107,83))]
    for (r,h,c),(s,k,_) in zip(profile,profile[1:]):
        collar(p,r*rim,s*rim,h,k,c)
    collar(p,1.19*rim,1.40*rim,10.708,10.659,(70,48,36),'earth')
    collar(p,1.387*rim,1.44*rim,10.724,10.718,(177,154,135))
    collar(p,1.387*rim,1.387*rim,10.59,10.724,(141,111,90))
    collar(p,1.44*rim,1.44*rim,10.718,10.564,(148,120,99))
    collar(p,1.44*rim,1.423*rim,10.564,10.541,(116,92,73))
    collar(p,1.423*rim,1.423*rim,10.541,10.432,(129,107,93))
    ground = terrain()
    rng = np.random.default_rng(1602)
    for i in range(8):
        u,v = rim[i-1],rim[i]
        d = unit(v-u)
        tile_band(p,u,v)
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
        if i==6:
            covers(p,u,v)
        for j in range(8):
            if i==6 and j in range(1,7):
                continue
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
            q = pool+rng.uniform(1.258,1.328)*(u+(v-u)*(j+rng.uniform(.32,.73))/8.)
            sedge(p,rng,q)


# Preserve the stone and the other fountains in these shared materials.
# The broad, shallow survey bowl would otherwise show through the spill.
def retain_pool(name,coords,ix):
    if name not in ('ground_cf5abbcb','ground_a76e1f4d'):
        return ix
    q = local(coords)
    x,y,z = q.T
    d2 = (x-pool[0])**2+(z-pool[1])**2
    if not (d2<3.68**2).any():
        return ix
    centre = (d2<1.4**2)&(y>10.75)&(y<12.7)
    remove = centre[ix].all(1)
    if name=='ground_cf5abbcb':
        # The original stepped plinth extended through the new planting
        # bed. Retain the pool wall, footing and the survey waterline.
        tread = (d2<3.68**2)&(d2>2.78**2)&(abs(y-10.71)<.002)
        outer = (d2<3.68**2)&(d2>3.44**2)&(y>10.53)&(y<10.72)
        remove |= tread[ix].all(1)|outer[ix].all(1)
    return ix[~remove]


def bronze():
    # Radial section, from the submerged plinth through the beaded neck
    # and the return on the rolled rim. Use shared normals on the broad
    # arcs so highlights follow the curve even at touching distance.
    section = [
        (.274,10.742),(.274,10.966),(.268,10.999),(.251,11.016),
        (.218,11.023),(.179,11.061),(.149,11.109),(.128,11.153),
        (.129,11.166),(.153,11.169),(.161,11.179),(.163,11.199),
        (.153,11.211),(.135,11.216),(.136,11.231),(.177,11.255),
        (.213,11.328),(.248,11.453),(.265,11.588),(.266,11.672),
        (.254,11.737),(.230,11.794),(.203,11.837),(.154,11.886),
        (.117,11.912),(.109,11.928),(.109,11.958),(.128,11.964),
        (.144,11.976),(.148,11.994),(.145,12.009),(.134,12.021),
        (.177,12.048),(.240,12.067),(.387,12.094),(.566,12.149),
        (.749,12.224),(.829,12.262),(.901,12.309),(.949,12.352),
        (.981,12.356),(.996,12.365),(1.000,12.385),(.995,12.409),
        (.981,12.421),(.963,12.424),(.944,12.417),(.912,12.362)]
    q,n,ix = revolve(section,point(pool,0.),64)
    yield world(q),np.einsum('ij,jk->ik',n,axis),ix,(165,111,65),dict(name=patina)


def fountain(p):
    coping(p)
    # Keep the edge of the pool within the coping. Its centre is below
    # the solid plinth, so no collapsed triangles are needed there.
    collar(p,rim*.061,rim*.996,10.794,10.794,(46,102,114),water)
    q = circle(64)
    collar(p,q*.026,q*.966,12.426,12.426,(83,148,148),water)
    p.pole(pool,12.395,.039,.029,(80,72,44),16,finish=trim)
