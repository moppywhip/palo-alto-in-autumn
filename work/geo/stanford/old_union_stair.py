"""Make the existing open stairs meet the gallery at Tresidder."""
import numpy as np

from green_library import trim_wall
from tresidder_site import retain_front
from old_union_site import local, axis, iron, bronze, point, radial


hall = 'buildings/w26252222-tresidder-memorial-union.glb'
tier = 'garden walkway'
# The helix has 28 wedge treads. Set one axis tangent to the last edge
# and the other along its radius, measured from the centre of the stair.
centre = np.array([-115.88492,-116.71469])
across = radial(-4.961607-.1193425*.5)
up = np.array([across[1],-across[0]])
market = np.array([-101.349,-141.385])


def frame(v,spiral):
    q = local(v['p'])
    if spiral:
        plan = q[:,::2]-centre
        q[:,0],q[:,2] = np.einsum('ij,j->i',plan,up),np.einsum('ij,j->i',plan,across)
    else:
        q[:,::2] -= market
    return q


def cut(v,ix,low,high,spiral=False,pick=True):
    return trim_wall(v,ix,pick,frame(v,spiral),(low,high))


def retain(name,v,ix,library):
    ix = retain_front(name,v,ix)
    if name=='cx0b_tres_step':
        # A 286 mm foot spans two of the original shallow risers at once.
        # Give all four flights the same walking rule as the garden bridge.
        if library is not None:
            code = library.add(None,{'name':tier},'ground')
            v['c'][:,3] = code%256
            v['n'][:,3] = code//256-64
        # Only the two horizontal faces of the 17.456 m landing. Stop
        # short of the final tread, which ends six millimetres below it.
        pick = v['p'][ix,1].min(1)>17.452
        return cut(v,ix,(-2.696,17.41,.856),(.001,17.488,2.737),True,pick)
    if name in ('cx0b_tres_concrete','concrete','lasuen_dark_metal'):
        # Both the balcony and its soffit cross the upper steps. Trim
        # the thin metal edge as well, clear of the handrail itself.
        def fascia(faces):
            if name!='lasuen_dark_metal':
                return True
            y = faces[:,:,1]
            return (y.min(1)>17.195)&(y.max(1)<17.471)
        v,ix = cut(v,ix,(-1.149,16.33,-1.766),(1.103,17.49,.116),pick=fascia(v['p'][ix]))
        v,ix = cut(v,ix,(-2.696,16.33,.856),(.001,17.49,2.737),True,fascia(v['p'][ix]))
    if name=='lasuen_dark_metal':
        # Open the balcony guard at the two landings. Preserve the rails
        # flanking the steps, including the curved outer handrail.
        v,ix = cut(v,ix,(-.117,17.059,-1.649),(.189,18.55,1.688))
        v,ix = cut(v,ix,(.112,17.059,-1.649),(1.111,18.55,-1.418))
        v,ix = cut(v,ix,(-2.696,17.059,1.173),(.04,18.55,1.569),True)
        v,ix = cut(v,ix,(.637,17.362,1.002),(.903,18.55,2.362),True)
    if name=='tresidder_eave':
        # Two roof posts sit on the stair centre lines. Move each post
        # intact to the new return, keeping its original orientation.
        for spiral,q,offset in ((False,(.672,-1.205),(.597,0.)),
                               (True,(-.07,1.942),1.064*across)):
            p = frame(v,spiral)[ix]
            near = np.all(abs(p[:,:,::2]-q)<.134,axis=(1,2))
            pick = near&(p[:,:,1].min(1)>17.44)&(p[:,:,1].max(1)<21.7)
            v['p'][np.unique(ix[pick])] += np.array(offset)@axis[::2]
    return v,ix


def landing(p):
    # At the head of the market stairs the original wedge leaves two
    # triangular gaps. The spiral ends beside a slot in the gallery.
    p.box(market+(.002,.838),2.146,1.69,17.231,.234,(180,173,154),finish=tier)
    p.box(centre+.576*up+2.255*across,1.154,2.424,17.228,.239,
          (179,169,153),up,tier)


def rail(p,a,b):
    n = int(np.ceil(np.linalg.norm(b-a)/.155))
    for i,r in enumerate(np.linspace(a,b,n+1)):
        p.pole(r,17.435,1.005,.023 if i in (0,n) else .013,iron,6,
               caps=False,finish='iron')
    for h in (17.523,17.911,18.451):
        p.tube(point(a,h),point(b,h),.026,iron,7,finish=bronze)


def guard(p):
    for a,b in (((-1.038,.03),(-1.038,1.649)),((-1.038,1.649),(.089,1.649)),
                ((1.113,-1.518),(1.113,.051))):
        rail(p,market+a,market+b)
    # Return around the new edge to the top of the curved guard.
    elbow = centre-2.696*up+2.737*across
    rail(p,elbow,elbow-1.331*across)
    rail(p,elbow,centre+2.737*across)
    rail(p,centre+.115*up+1.14*across,centre+1.109*up+1.327*across)
