"""Globe standards and paired floodlights around Stanford's Inner Quad."""
from math import pi

import numpy as np

from memorial import anchor, axes
from pieces import Pieces, revolve, unit
from quad_gardens import beds, mulch


# The four white globes on each circle form a square of side 11.26 m.
# Six positions, on the two ends and facing the church, have spotlights.
offsets=np.array([(x,z) for x in (-5.63,5.63) for z in (-5.63,5.63)])
projectors={8:(-7.66,0.),4:(-7.66,0.),5:(7.66,0.),1:(7.66,0.),
            2:(0.,-7.88),3:(0.,-7.88)}
iron=(45,44,39)
enamel=(34,35,34)
trim='gallery metal'
glass='gallery lamp_glass'


def at(p,y):
    return anchor+p[0]*axes[0]+p[1]*axes[2]+y*axes[1]


def turned(p,profile,n,rgb,material,rough=.51):
    v,normal,f=revolve(profile,p,n)
    if callable(rgb):
        rgb=rgb(normal)
    return v,normal,f,rgb,dict(name=material,pbrMetallicRoughness={'roughnessFactor':rough})


def opal(n):
    # Milk glass is sky lit at the crown, darker above the metal cup.
    # The renderer uses the same warm-up curve as the arcade pendants.
    light=(n[:,1]+1.)*.5
    return (np.array([156.,155.,146.])+light[:,None]*[64.,67.,78.]).astype('u1')


def standard(point,root):
    p=at(point,root)
    profile=[(.152,-.062),(.152,.077),(.142,.091),(.141,.114),
             (.151,.124),(.152,.145),(.147,.158),(.12,.171),
             (.092,.206),(.081,.268),(.079,.398),(.09,.418),
             (.09,.443),(.073,.458),(.072,.505),(.062,.521),
             (.049,2.608),(.057,2.623),(.057,2.649),(.048,2.663),
             (.048,2.758),(.079,2.813),(.098,2.843),(.111,2.847),
             (.111,2.872),(.10,2.878),(.072,2.879)]
    # Only the body needs to be swept by the player and camera.
    yield turned(p,profile[:17],12,iron,'painted iron')
    yield turned(p,profile[16:],16,enamel,trim,.39)
    theta=np.linspace(-1.058,pi/2,15)
    lampshade=np.column_stack((.192*np.cos(theta),3.041+.192*np.sin(theta)))
    # One index triangle of each sector at the north pole degenerates.
    v,n,f,rgb,mat=turned(p,lampshade,22,opal,glass,.35)
    yield v,n,f[np.linalg.norm(v[f[:,1]]-v[f[:,2]],axis=1)>1.e-6],rgb,mat


def spotlights(point,target):
    """A yoke, two separately aimed cans and an electrical box on the riser."""
    out=Pieces(anchor,axes)
    # Axes are left-handed. Reflect both the chart and the local points
    # to preserve the winding of the tubular fittings.
    out.axis=axes*np.array([[1.],[1.],[-1.]])
    def point3(p,h):
        return np.array([p[0],h,-p[1]])
    def rod(a,b,r,color=enamel,sides=10,finish=trim):
        out.tube(a,b,r,color,sides=sides,finish=finish)
    line=unit(target-point)
    right=np.array([line[1],-line[0]])
    a=point3(point,mulch)
    t=point3(right,0.)
    up=np.array([0.,1.,0.])
    step=point3(line,0.)
    out.pole(a[::2],mulch-.044,2.749,.054,iron,12)
    out.box((a+.107*t)[::2],.114,.185,mulch+1.904,.321,(47,47,45),t[::2],trim)
    origin=a+2.692*up
    rod(origin-.159*t,origin+.159*t,.022)
    for sign in (-1,1):
        base=origin+.155*t*sign
        rod(base,base+.643*up,.018)
    for level,tilt in ((.272,.338),(.606,.502)):
        head=origin+level*up
        axis=unit(step+up*tilt)
        rod(head-.178*t,head+.178*t,.032,(58,54,49))
        rod(head-.207*axis,head+.145*axis,.138,iron,16)
        rod(head-.246*axis,head-.203*axis,.082)
        rod(head+.144*axis,head+.17*axis,.151,(32,33,32),16)
        rod(head+.169*axis,head+.174*axis,.119,(167,155,126),16,'stadium floodlight')
    yield from out.finish()


def courtyard():
    for i,c in beds.items():
        for point in c+offsets:
            yield from standard(point,mulch)
        if i in projectors:
            delta=np.asarray(projectors[i])
            target=np.array([-.994,28.8]) if i in (2,3) else c+3.1*delta
            yield from spotlights(c+delta,target)
