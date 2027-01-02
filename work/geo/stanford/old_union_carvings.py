"""Old Union reliefs. Dimensions are in metres in the courtyard frame.

The lion and side leaves are shallow relief. Build the projection into
the stone so light can rake across it all the way down the approach.
"""
import math

import numpy as np

from old_union_site import axis, world, radial
from pieces import revolve, unit


centre = -.012
honey = (222,183,144)
sun = (231,195,155)
clay = (201,159,119)
stone = 'carved travertine'


def trim_mask(q):
    # Discard the flat badges, beads and plain upper urns only. Keep the
    # survey columns, plinths, pediment, volutes and balcony structure.
    x,y,z = q.T
    x = np.abs(x-centre)
    return (
        ((abs(x-4.941)<.641)&(y>14.746)&(y<16.006)&(z> -76.385)) |
        ((x<1.511)&(y>15.57)&(y<16.39)&(z> -76.0)) |
        ((abs(x-.85)<.097)&(y>17.501)&(y<19.21)&(z> -76.27)) |
        ((x<.923)&(y>19.58)&(y<19.94)&(z> -76.26)&(z< -76.201)) |
        ((abs(x-1.961)<.244)&(y>17.152)&(y<18.213)&(z> -76.313)))


def frieze(q):
    # Box spanning both columns. Test each triangle as a whole so that
    # its neighbours in the balcony are never partially discarded.
    x,y,z = q.T
    return (abs(x-centre)<2.213)&(y>16.012)&(y<16.363)&(z> -76.41)&(z< -75.99)


def cast(q,n,ix,rgb):
    return world(q),np.einsum('ij,jk->ik',n,axis),ix,rgb,dict(name=stone)


def lion():
    # A sculpted patch with a projecting muzzle and a scalloped mane.
    # Remap the square grid to a disk so that the outside edge can sit
    # flush in the shield. The centre of the nose is above the archivolt.
    a,b = np.meshgrid(np.linspace(-1.,1.,61),np.linspace(-1.,1.,65))
    x = a*np.sqrt(1.-.5*b*b)
    y = b*np.sqrt(1.-.5*a*a)
    u = abs(x)
    r = np.sqrt(x*x+y*y)
    angle = np.arctan2(y,u)
    fringe = .022*np.cos(14.*angle+.98*r)+.014*np.cos(22.*angle-4.04*r)
    def bump(cx,cy,w,h,slope=0.):
        return np.exp(-((u-cx)/w)**2-((y-cy-slope*(u-cx))/h)**2)
    # Heavy brow over deep sockets, high rounded cheeks, two lobes on the
    # upper lip, a short open mouth, then a tuft below the jaw.
    eyes = bump(.22,.147,.121,.058,.49)
    lids = bump(.224,.13,.069,.041,.346)
    nose = bump(0.,-.126,.149,.071,.165)
    nares = bump(.081,-.178,.044,.028,.54)
    lip = bump(.137,-.298,.141,.131,-.157)
    mouth = bump(0.,-.457,.203,.041,-.151)
    h = .021+.04*bump(0.,.011,.59,.71)
    h += .011*np.cos(21.*angle-5.*r)*bump(.478,-.393,.235,.327)
    h += .027*bump(.551,.338,.155,.182,.351)-.017*bump(.537,.323,.087,.102)
    h += .049*bump(0.,.305,.424,.345)+.033*bump(.23,.249,.193,.082,.47)
    h += .031*bump(.309,-.097,.174,.16,.616)-.028*eyes+.018*lids
    h += .048*bump(0.,.037,.151,.244)+.045*nose-.021*nares
    h += .046*lip+.047*bump(0.,-.293,.217,.218)-.027*mouth
    h += .056*bump(0.,-.515,.207,.147)-.013*bump(.31,-.457,.083,.217,.624)
    h += (.021+.62*fringe)*np.exp(-((r-.804)/.161)**2)
    h = (.024+h)*np.clip(8.*(1.-r),0.,1.)-.015
    edge = 1.+fringe*r**3
    p = np.stack((centre+.292*x*edge,15.926+.321*y*edge,-76.118+h),axis=-1)
    dy,dx = np.gradient(p,axis=(0,1))
    n = unit(np.cross(dx,dy))
    occlusion = 1.-.235*eyes-.096*nose-.311*nares-.27*mouth-.093*(1.-n[:,:,2])
    rgb = np.clip(occlusion[...,None]*sun,0.,255.).astype('u1')
    ids = np.arange(x.size).reshape(x.shape)[:-1,:-1]
    stride = x.shape[1]
    idx = ids[...,None]+[0,1,stride+1,0,stride+1,stride]
    yield cast(p.reshape(-1,3),n.reshape(-1,3),idx.reshape(-1,3),rgb.reshape(-1,3))


def mould(p,xy,v,width,rise,colour=honey,taper=False,closed=False):
    # Sweep an oval section around a line in the facade plane. A tapered
    # section finishes in a sharp leaf or the end of a curled ribbon.
    xy = np.asarray(xy)
    d = np.roll(xy,-1,axis=0)-np.roll(xy,1,axis=0)
    if not closed:
        d[0],d[-1] = xy[1]-xy[0],xy[-1]-xy[-2]
    direction = unit(d)
    t = np.linspace(0.,1.,len(xy))
    r = (.047+.97*np.sin(t*math.pi)**.81) if taper else np.ones(len(t))
    s = np.column_stack((-direction[:,1],direction[:,0]))*(width*r[:,None])
    profile = [(-1.,-.17),(-.68,.61),(0.,1.),(.68,.63),(1.,-.17)]
    rings = np.stack([np.column_stack((xy+i*s,v+rise*j*r)) for i,j in profile],axis=1)
    for i in range(0 if closed else 1,len(rings)):
        for j in range(1,len(profile)):
            p.face((rings[i-1,j-1],rings[i,j-1],rings[i,j],rings[i-1,j]),colour,stone)


def leaf(p,start,tip,bend,v,width,colour=honey):
    start,tip = np.array(start),np.array(tip)
    t = np.linspace(0.,1.,6)[:,None]
    q = start+(tip-start)*t
    q += 4*t*(1.-t)*bend*unit(np.array([start[1]-tip[1],tip[0]-start[0]]))
    mould(p,q,v,width,1.42*width,colour,True)


def curl(p,at,sign,phase,radius,v,width,colour=honey):
    t = np.linspace(0.,1.,21)
    a = phase+sign*math.tau*1.183*t
    points = np.column_stack([np.cos(a),np.sin(a)])
    mould(p,at+points*radius*(1.-.91*t[:,None]),v,width,width*1.17,colour)


def garland(p,x):
    centreline = np.array([x,15.343])
    a = np.linspace(0.,math.tau,32,endpoint=False)
    ring = np.column_stack([np.cos(a),np.sin(a)])
    for r,w,d,c in ((.381,.066,.073,clay),(.356,.028,.098,honey)):
        mould(p,centreline+r*ring,-76.366,w,d,c,closed=True)
    for i in range(24):
        t = i*math.tau/24.
        leaf(p,centreline+.404*radial(t),centreline+.357*radial(t+.38),
             .026,-76.308,.041,honey if i%3 else sun)
    for side in (-1,1):
        # Small tied bell pendants and the two circular scrolls at the bow.
        q = np.array([x+.029*side,14.937])
        end = np.array([x+.062*side,14.718])
        mould(p,[q,end],-76.362,.013,.023)
        leaf(p,end-[0.,.032],end+[0.,.044],0.,-76.346,.039)
        curl(p,[x+.192*side,15.924],side,.66 if side==1 else math.pi-.66,.108,-76.363,.029)
        for k in range(4):
            a = .13+.286*k
            u = np.array([side*math.cos(a),math.sin(a)])
            d = np.array([-side*math.sin(a),math.cos(a)])
            leaf(p,centreline+u*.38,centreline+.565*u+.098*d,-.037*side,-76.363,.042)
            leaf(p,centreline+u*.435,centreline+.597*u-.043*d,.027*side,-76.363,.034,sun)
    p.tube((x,15.896,-76.382),(x,15.896,-76.27),.069,honey,12,.047,finish=stone)


def crest(p):
    # The moulded base follows the drop beneath the centre of the frieze.
    x = centre
    p.box((x,-76.303),3.791,.181,15.818,.523,(216,176,138),finish=stone)
    for h,w,d in ((15.781,.031,.164),(15.841,.028,.193),(16.256,.061,.202)):
        p.box((x,-76.39+.5*d),3.571,d,h,w,honey,finish=stone)
    # Shallow shield extends down below the central course. Vary the
    # corner radii so its edge tucks into the lower scrolls.
    a = np.linspace(0.,math.tau,44,endpoint=False)
    around = np.column_stack((.429*np.cos(a)*(1.+.283*np.sin(a)),
                              .373*np.sin(a)+.028*np.sin(5*a)))
    path = np.array([x,15.943])+around
    for i,pt in enumerate(path):
        q = path[i-1]
        p.face(((*q,-76.381),(*pt,-76.381),(*pt,-76.129),(*q,-76.129)),clay,stone)
        p.face(((x,15.943,-76.129),(*q,-76.129),(*pt,-76.129),(*pt,-76.129)),honey,stone)
    mould(p,path,-76.137,.028,.04,clay,closed=True)
    mould(p,np.array([x,15.943])+.91*around,-76.136,.022,.033,sun,closed=True)
    for side in (-1.,1.):
        def at(u,h):
            return np.array([x+u*side,h])
        # Surround the lion with backward curls, acanthus in the spandrels,
        # and the smaller pair of mirrored scrolls under the balcony.
        curl(p,at(.405,16.081),side,.44 if side>0 else math.pi-.44,.166,-76.161,.057)
        curl(p,at(.134,16.255),side,.271 if side>0 else math.pi-.271,.108,-76.118,.041,sun)
        for u,h,dx,dy,b,w in (
            (.37,15.78,.294,.119,.108,.067),(.291,15.669,.312,.151,.056,.043),
            (.455,15.851,.201,.357,-.064,.066),(.508,15.887,.356,.223,-.084,.065),
            (.589,15.887,.335,-.006,.091,.051),(.763,15.974,.186,.208,-.051,.047),
            (.793,15.91,.316,.103,.081,.052),(.926,15.991,.266,.146,-.048,.042),
            (1.023,15.921,.229,-.023,.051,.038),(1.126,15.96,.242,.05,.074,.044)):
            leaf(p,at(u,h),at(u+dx,h+dy),b*side,-76.216,w)
        for k in range(4):
            leaf(p,at(.104+k*.049,15.703),at(.284+k*.071,15.847+k*.076),
                 .061*side,-76.142,.036,clay)
        for k in range(3):
            leaf(p,at(.056*k,16.184),at(.21+.086*k,16.337),.063*side,-76.138,.039,sun)


def pediment(p):
    # A garland below the segmental pediment and hanging fruit at the jambs.
    t = np.linspace(-1.,1.,25)
    mould(p,np.column_stack([centre+.776*t,19.268+.081*t*t]),-76.34,.048,.092)
    for side in (-1,1):
        x = centre+.847*side
        p.box((x,-76.238),.219,.118,18.949,.101,clay,finish=stone)
        for j in (-1,0,1):
            p.pole((x+j*.051,-76.204),19.044,.313,.021,honey,8,finish=stone)
        for j in range(6):
            y = 18.921-.224*j
            leaf(p,[x,y],[x-.044*side,y-.261],.044*side,-76.272,.046)
            leaf(p,[x,y-.051],[x+.042*side,y-.196],-.04*side,-76.257,.046,sun)
        for j in range(5):
            u = .137*j
            leaf(p,[centre+side*u,19.221+.13*u*u],[centre+side*(u+.179),19.267+.21*u*u],
                 .038*side,-76.264,.046)
        curl(p,[centre+.208*side,19.708],-side,1.47,.142,-76.247,.033,sun)
        for j in range(4):
            u = .137*j
            leaf(p,[centre+side*u,19.579],[centre+side*(u+.265),19.746-.234*u],
                 .052*side,-76.233,.043)


def vases():
    profile = [(.193,17.151),(.196,17.196),(.173,17.222),(.097,17.254),
               (.082,17.311),(.127,17.339),(.148,17.372),(.141,17.402),
               (.163,17.431),(.187,17.524),(.197,17.661),(.186,17.729),
               (.207,17.755),(.226,17.781),(.231,17.813),(.212,17.837),
               (.193,17.876),(.142,17.922),(.072,17.935),(.106,17.962),
               (.117,17.988),(.076,18.016),(.041,18.024),(.083,18.072),
               (.068,18.139),(.008,18.219)]
    for side in (-1,1):
        x = centre+side*1.961
        q,n,ix = revolve(profile,[x,0.,-76.159],24)
        yield cast(q,n,ix,honey)


def fittings(p):
    crest(p)
    pediment(p)
    for side in (-1,1):
        garland(p,centre+side*4.941)
        x = centre+side*1.961
        for j in range(-2,3):
            leaf(p,[x+.068*j,17.768],[x+.076*j,17.454+.022*abs(j)],
                 .034*side,-76.008-.032*abs(j),.048)
        x = centre+side*1.169
        p.box((x,-76.278),.146,.237,19.663,.25,clay,finish=stone)
        for h,r,t,s in ((19.901,.093,.059,.078),(19.952,.071,.137,.109),
                        (20.089,.103,.093,.041),(20.171,.052,.058,.024)):
            p.pole((x,-76.235),h,t,r,honey,12,s,finish=stone)


def sculpture():
    yield from lion()
    yield from vases()
