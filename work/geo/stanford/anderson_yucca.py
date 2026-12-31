"""The giant yucca in the Anderson Collection forecourt.

Ground-relative elevations and crown extents follow the 2020 point cloud.
The trunk divides very low. Large lower arms lean out across the walk
while the highest forks rise at the back, toward the north oaks.
"""
from math import pi
import numpy as np
from PIL import Image

from anderson_plan import room
from pieces import unit


root = np.array((74.565,2.695,1.44))
up = np.array([0.,1.,0.])
# Principal forks, then the tips of their secondary stems. All relative
# to the root flare, with +z toward the street.
branches = (
    ((-1.966,3.28,.24),[
        (-3.28,4.58,-1.17),(-3.452,4.73,-.08),(-3.385,4.58,1.26),
        (-2.784,5.11,2.356),(-2.693,5.78,-.657),(-2.888,6.222,.885)]),
    ((-1.652,4.94,1.95),[
        (-2.724,6.18,3.36),(-2.341,6.78,2.264),(-2.255,7.734,1.034),
        (-1.588,7.724,2.481),(-1.146,6.82,3.481),(-1.146,5.691,4.07)]),
    ((-.288,3.363,2.51),[
        (-.872,5.045,4.472),(.194,5.289,4.314),(.763,6.865,4.221),
        (1.721,7.389,3.441),(.166,7.873,3.268),(-.246,8.254,2.12)]),
    ((1.955,3.512,1.586),[
        (2.755,4.932,3.014),(3.322,5.871,1.129),(2.854,6.921,1.624),
        (3.42,5.456,-.116),(1.523,5.77,3.629),(1.983,6.961,2.433)]),
    ((1.833,5.239,-.51),[
        (2.188,8.368,1.335),(2.428,8.156,2.19),(2.941,8.133,-.125),
        (2.781,7.481,-1.414),(3.065,6.232,-2.101),(2.127,8.491,-2.792)]),
    ((-.941,3.75,-2.428),[
        (-2.567,4.034,-3.413),(-1.721,4.136,-4.13),(-.654,4.722,-4.25),
        (-2.807,5.944,-2.138),(-1.883,6.327,-2.845),(.332,5.91,-3.872)]),
    ((.725,5.23,-2.821),[
        (-.532,7.573,-3.82),(.211,8.856,-4.074),(1.562,8.403,-3.657),
        (1.744,9.311,-2.681),(.63,9.612,-2.951)]),
    ((-1.214,6.361,-.625),[
        (-2.32,7.568,-1.543),(-1.864,8.334,-.083),(-2.679,8.352,.387),
        (-1.267,8.682,1.398),(-1.529,9.916,-.726),(-1.776,9.382,-2.118)]),
    ((1.084,6.711,.649),[
        (.711,9.492,2.493),(1.871,9.212,2.235),(1.996,9.838,.113),
        (.924,10.175,.432),(1.33,9.445,-1.356),(.411,9.963,-.817)]),
    ((-.276,8.261,-1.076),[
        (-.431,10.292,1.946),(-.541,10.293,.384),(-.524,10.218,-.783),
        (-.598,10.428,-2.284),(.368,10.958,-2.727),(-.371,11.32,-3.487)])
)


def rind():
    # Long, shallow furrows interrupted by diagonal leaf scars. Wrap
    # both coordinates, including the warped edge of each channel.
    rng = np.random.default_rng(191)
    y,x = np.mgrid[:512,:512].astype('f')/512.
    def grain(nx,ny):
        raw = rng.normal(0.,1.,(ny,nx)).astype('f')
        xx = (x*nx).astype(int)
        yy = (y*ny).astype(int)
        a,b = x*nx-xx,y*ny-yy
        top = (1.-a)*raw[yy,xx]+a*raw[yy,(xx+1)%nx]
        bottom = (1.-a)*raw[(yy+1)%ny,xx]+a*raw[(yy+1)%ny,(xx+1)%nx]
        return (1.-b)*top+b*bottom
    u = x+.009*grain(9,5)+.0031*grain(12,15)
    v = y+.011*grain(7,11)+.002*grain(55,37)
    fibre = np.sin(2*pi*(49*u+grain(26,8)*.29))
    scars = np.sin(2*pi*(13*v+3*u))
    light = (12*grain(33,5)+15*grain(107,23)+11*grain(275,57)+6*grain(512,512)
             +7*fibre-48*np.maximum(0.,fibre-.66)**.63
             -23*np.maximum(0.,scars-.395)+8*grain(52,47))
    rgb = np.array([140,118,93])+light[:,:,None]*[1.,.913,.742]
    return Image.fromarray(np.uint8(np.clip(rgb,8,242)))


def stem(p,sections,n,rng):
    path = np.array([a for a,r in sections])
    t = unit(np.gradient(path,axis=0))
    # Carry one tangential direction around the bends. Independent
    # perpendiculars would twist the fluting into a rope.
    guide = np.array([1.,0.,0.]) if abs(t[0,0])<.8 else np.array([0.,0.,1.])
    a = np.linspace(0.,2*pi,n,endpoint=False)
    flutes = 1.+rng.normal(0,.06,n)+.063*np.sin(5*a)
    repeats = max(1,round(n/8))
    start = rng.random()
    h = np.r_[0.,np.cumsum(np.linalg.norm(np.diff(path,axis=0),axis=1))]/1.473
    prev = None
    for k,((centre,r),normal) in enumerate(zip(sections,t)):
        tangent = unit(np.cross(normal,guide))
        guide = np.cross(tangent,normal)
        ring = np.cos(a[:,None])*guide+np.sin(a[:,None])*tangent
        bark = root+centre+r*(flutes+rng.normal(0.,.026,n))[:,None]*ring
        if prev is not None:
            for i in range(n):
                shape = (prev[i-1],prev[i],bark[i],bark[i-1])
                a0,a1 = (i-1)*repeats/n,i*repeats/n
                b0,b1 = start+h[k-1],start+h[k]
                p.art['rind'].append((shape,[(a0,b0),(a1,b0),(a1,b1),(a0,b1)]))
        prev = bark


def rosettes(p,tips,rng):
    """One continuous pointed ribbon per leaf. Outer leaves bend down
    under their weight. The dried leaves stay attached below each head.
    """
    count = 115
    n = len(tips)*count
    here = np.repeat(np.array(tips)+root,count,axis=0)
    k = np.tile(np.arange(count),len(tips))
    a = 2.399963*k+rng.uniform(-.22,.22,n)+np.repeat(rng.uniform(-pi,pi,len(tips)),count)
    radial = np.column_stack([np.cos(a),np.zeros(n),np.sin(a)])
    tangent = np.cross(up,radial)
    dry = k>=88
    s = k/87.
    # Restrict the highest young fans. The broader old leaves give
    # the cluster its spherical outline and the hanging straw skirt.
    size = np.repeat(rng.uniform(.86,1.138,len(tips)),count)
    length = size*rng.uniform(.771,1.148,n)
    dist = length*np.sqrt(np.maximum(0.,4.*s*(1.-.831*s)))
    height = length*(1.-1.654*s)+rng.normal(0,.131,n)
    height[dry] = -rng.uniform(.811,1.831,dry.sum())
    dist[dry] = rng.uniform(.19,.496,dry.sum())
    droop = np.where(dry,.098,.14+.182*s)*length
    extent = height[:,None]*up+dist[:,None]*radial
    arc = droop[:,None]*up+np.where(dry,.356,.039)[:,None]*radial
    arc += rng.normal(0,.038,(n,1))*tangent
    half = rng.uniform(.029,.059,(n,1))*size[:,None]
    # Young centres are yellow green, the outer blades silver sage.
    fresh = np.array([127,142,68])+s[:,None]*[-31,-19,14]
    tint = np.where(dry[:,None],[162,131,89],fresh)*rng.uniform(.705,1.31,(n,1))
    tint += rng.normal(0.,5.84,(n,3))
    verts,normals,colour = [],[],[]
    for t,w in ((.054,.771),(.424,1.),(.747,.592),(1.,0.)):
        direction = unit(extent+4*(1-2*t)*arc)
        face = unit(np.cross(direction,tangent))
        point = here+t*extent+4*t*(1.-t)*arc
        for side in ((1,-1) if w else (0,)):
            verts.append(point+tangent*side*w*half)
            normals.append(unit(face+side*tangent*.256+radial*.268+up*.094))
            colour.append(tint*(.634+.42*t+side*.059))
    order = np.array([[0,1,2],[2,1,3],[2,3,4],[4,3,5],[4,5,6]])
    ix = 7*np.arange(n)[:,None,None]+order
    def flat(rows):
        return np.stack(rows,axis=1).reshape(-1,3)
    pos = np.einsum('ij,jk->ik',flat(verts),p.axis)+p.origin
    normals = np.einsum('ij,jk->ik',flat(normals),p.axis)
    rgb = np.uint8(flat(colour).clip(0,255))
    yield pos,normals,ix.reshape(-1,3),rgb,dict(name='yucca leaf')


def specimen():
    p = room()
    p.palette('rind',rind(),'yucca bark',.97)
    rng = np.random.default_rng(7114)
    stem(p,[((.00,-.11,.00),1.442),((.03,.141,-.023),1.31),
            ((.07,.43,-.054),1.145),((.091,1.07,-.082),.923),
            ((.092,1.77,-.127),.782),((.043,2.59,-.18),.712),
            ((-.072,3.618,-.282),.441),((.012,4.271,-.417),.298)],42,rng)
    for a in np.linspace(.115,2*pi,14,endpoint=False):
        axis = np.array([np.cos(a),0.,np.sin(a)])
        stem(p,[(axis*.545+1.043*up,.336),(axis*.965+.472*up,.347),
                (axis*1.381+.147*up,.231),(axis*rng.uniform(1.71,2.17)-.126*up,.109)],9,rng)
    tips = []
    for i,(branch,ends) in enumerate(branches):
        b = np.array(branch)
        foot = np.array([.06,1.621+.171*i,-.122])
        mid = b*.426+foot*.574+[-.041,.113,.063]
        stem(p,[(foot,.413),(mid,.316),(.707*b+.293*mid,.245),(b,.224)],11,rng)
        for j,tip in enumerate(ends):
            t = np.array(tip)
            start = b-(.011*j)*(b-mid)
            elbow = .541*t+.459*start+rng.normal(0,.131,3)
            elbow[1] -= .263
            stem(p,[(start,.128),(elbow,.102),(.777*t+.223*elbow,.084),(t,.065)],7,rng)
            tips.append(tip)
    yield from p.finish()
    yield from rosettes(p,tips,rng)
