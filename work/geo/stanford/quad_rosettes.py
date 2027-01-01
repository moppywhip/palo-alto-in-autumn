"""Sword leaves, woody fans and the old Nolina by the Quad's east walk."""
from math import pi

import numpy as np

from date_palms import direction, golden, strip, unit, up

plants=('beargrass','ponytail','cordyline','young cordyline','desert spoon','flax','agapanthus','clivia','aloe')


def fronds(mesh,rng,tips,lengths,count,kind):
    """Emit folded, tapering ribbons. Older ranks bend into a straw skirt
    under the newer growth. Both distances retain the same branch tips.
    """
    shag=kind in ('beargrass','ponytail')
    bush=kind in ('young cordyline','cordyline')
    lengths=np.asarray(lengths)
    steps=10 if mesh.near else 6
    phase=rng.random(len(tips))*2*pi
    if not mesh.near:
        count=round(count*.372)
    ends=np.repeat(tips,count,axis=0)
    rank=np.tile(np.arange(count),len(tips))
    age=rank/(count-1.)
    phi=rank*golden+np.repeat(phase,count)
    green=[171.,208.,146.]
    # Blade dimensions in the local plant, before scaling to the survey.
    breadth=.019 if shag else .034
    if kind=='beargrass':
        green=[122.,157.,172.]
        breadth=.0128
    elif kind=='desert spoon':
        green=[152.,203.,212.]
        breadth=.015
    elif kind=='flax':
        breadth=.041
        green=[174.,159.,119.]
        phi=(rank%2)*pi+np.repeat(phase,count)+rng.normal(0.,.225,len(rank))
    elif kind=='aloe':
        breadth=.071
        green=[151.,188.,136.]
    elif kind=='clivia':
        green=[98.,158.,104.]
        breadth=.049
    radial=direction(phi)
    side=direction(phi+pi/2)
    size=np.repeat(lengths,count)*rng.uniform(.792,1.148,len(ends))
    t=np.linspace(0.,1.,steps)[None,:]
    oldest=.576 if kind=='beargrass' else .90 if shag else .761 if bush else 1.19
    dry=(age>oldest)
    opening=age[:,None]**.74
    lean=t*(.113+.851*opening)
    height=t*(1.-.91*opening)
    if shag or bush:
        # The strongest bend is at the shoulder. At the bottom of each
        # crown the leaves hang nearly straight down for their last metre.
        bow=.94 if shag else .72
        lean=(1.-np.exp(-t*(1.36+2.02*opening)))*(.245+opening*.51)
        lean+=np.sin(t*pi)*(.258*opening)-.187*opening*t
        height+=.093*np.sin(t*pi)-bow*opening*(1.41*t**1.4-.324*t**3)
        height-=dry[:,None]*.218*t**1.52
        if kind=='beargrass':
            spread=rng.uniform(.79,1.22,(len(age),1))
            lean*=spread*(1.-.222*opening)
            # Some old blades are still silver-green. Let dead ones hang
            # vertically beneath the fountain rather than forming a ring.
            height-=.302*opening*np.sin(t*1.68)
            size*=1.+age*.274
            dry=age+rng.uniform(-.207,.191,len(age))>.742
    elif kind=='desert spoon':
        height+=t*.161-.36*opening*t**2
        lean+=opening*t*.128
    elif kind=='aloe':
        height+=t*.047+.31*opening*np.sin(t*4.002)
    else:
        height+=t*.316-.321*opening*t**2.81
        lean+=.27*t*(.12+opening)
    sweep=side[:,None]*np.sin(t*pi*1.16)[:,:,None]*rng.uniform(-.12,.12,(len(ends),1,1))
    trail=ends[:,None]+size[:,None,None]*(radial[:,None]*lean[:,:,None]+height[:,:,None]*up+sweep)
    width=np.interp(t,[0.,.11,.64,1.],[.71,1.,.86,.052])
    width=width*breadth*(1. if mesh.near else 1.947)*rng.uniform(.77,1.187,(len(ends),1))
    tangent=np.gradient(trail,axis=1)
    n=unit(np.cross(side[:,None],tangent))
    sideways=unit(np.cross(tangent,n))
    bend=sideways*width[:,:,None]
    crease=n*width[:,:,None]*(.49 if kind!='aloe' else .697)
    # Trace the green midrib of the cabbage tree atlas.
    p=trail[:,:,None]+np.stack([-bend+crease,np.zeros_like(crease),bend+crease],2)
    a=np.zeros(p.shape[:-1],mesh.dtype)
    a['p']=p
    a['uv'][...,1]=.572-.267*t[:,:,None]
    a['uv'][...,0]=[.493,.500,.507]
    n=n[:,:,None]+sideways[:,:,None]*np.array([[.42],[0.],[-.42]])
    a['n'][...,:3]=np.rint(126*unit(n))
    a['n'][...,3]=11
    a['c'][...,3]=3
    pigment=np.where(dry[:,None],np.array([246.,174.,98.]),green)
    if kind=='beargrass':
        pigment[dry]=[182.,156.,146.]
    gain=rng.uniform(.752,1.171,(len(ends),1))*(.703+.345*t)
    a['c'][...,:3]=np.clip(pigment[:,None,None]*gain[:,:,None,None],0,255)
    mesh.add(a,strip(len(ends),steps,3)[:,::-1])


def bent(mesh,points,radii,bark=0,sides=11):
    """Round over the bends in a branch and vary the flare between forks."""
    p=np.column_stack([points,radii])
    for _ in range(2 if mesh.near else 1):
        s=p[:-1]*.723+p[1:]*.277
        t=p[:-1]*.277+p[1:]*.723
        p=np.vstack([p[0],np.stack([s,t],axis=1).reshape(-1,4),p[-1]])
    mesh.wood(p[None,:,:3],p[None,:,3],bark,sides if mesh.near else 6)


def nolina(mesh,rng):
    # The two halves of the tree part just above the soil. Several
    # branches cross over the centre. The large low root goes down into
    # exposed earth on the south side, toward the inside of the bed.
    heel=[.04,.23,0.]
    l=[-.88,1.46,.115]
    r=[.73,1.68,-.26]
    under=[.08,.80,.14]
    high=[1.27,2.44,-.68]
    paths=[
        ([[.48,-.14,-1.04],[.191,.046,-.71],heel,under,l], [.19,.295,.396,.306,.238]),
        ([[-.39,-.13,.26],[-.33,.38,.26],[-.75,.97,.17],l], [.335,.291,.265,.228]),
        ([[-.36,-.16,-.44],heel,[.29,.754,-.29],[.47,1.29,-.41],r],[.191,.377,.271,.227,.213]),
        ([r,[.91,1.98,-.602],high],[.219,.186,.155]),
        ([heel,[.64,.64,.27],[.59,1.04,.18],r],[.248,.223,.149,.127]),
        ([under,[-.03,1.56,.49],[.14,2.48,.03]],[.202,.138,.121]),
    ]
    for points,radii in paths:
        bent(mesh,points,np.array(radii)*.83)
    forks=[
        (l,[-1.56,2.06,.36],[-1.95,2.64,.29]),
        (l,[-1.27,2.69,.11],[-1.42,3.66,-.06]),
        (l,[-.63,2.54,.72],[-.21,3.37,1.04]),
        (l,[-1.03,1.79,-.72],[-.87,2.48,-1.33]),
        (r,[.87,2.11,.83],[1.27,2.94,1.14]),
        (r,[.14,2.83,.21],[-.43,3.93,.39]),
        (high,[2.02,2.56,-.34],[2.21,3.18,-.05]),
        (high,[.73,3.22,-.91],[.76,3.72,-1.21]),
        (high,[1.86,2.53,-1.13],[1.941,2.76,-1.37]),
        ([.14,2.48,.03],[-.025,2.971,-.67],[-.49,3.25,-1.06]),
        ([.14,2.48,.03],[.79,3.62,.59],[.97,4.102,.51]),
    ]
    for o,el,t in forks:
        bent(mesh,[o,el,t],[.137,.088,.061])
    if mesh.near:
        # Bases of long-pruned branches and cut stubs.
        for row,radii in paths:
            p=np.array(row)
            for j in range(2,len(row)):
                a=rng.random()*pi*2
                end=p[j]+direction(a)*radii[j]*1.42+up*radii[j]*.409
                bent(mesh,[p[j],end,end+up*.028],[.129,.082,.012],8,8)
    fronds(mesh,rng,np.array([t for a,b,t in forks]),rng.uniform(.884,1.114,len(forks)),176,'beargrass')


def upright(mesh,rng,key):
    pony=key=='ponytail'
    tall=key=='cordyline'
    if pony:
        line=[[0.,-.089,0.],[.02,.082,0.],[.017,.29,.04],[.026,.67,.065],[.037,.977,.068],[.054,1.42,.06]]
        radii=[.48,.562,.528,.358,.228,.166]
    else:
        line=[[0.,-.111,0.],[.014,.346,.024],[.109,.987,.082],[.347,2.54,.097],
              [.438,3.018,-.092],[.615,4.86,-.29]] if tall else [
              [0.,-.119,0.],[.059,.271,.014],[-.014,.957,-.16],[-.167,2.56,-.26],[-.37,3.761,-.04]]
        radii=[.279,.222,.163,.141,.123,.106] if tall else [.229,.159,.148,.133,.109]
    bent(mesh,line,radii,38 if pony else 0,13)
    count=4 if pony else 5 if tall else 3
    phi=golden*np.arange(count)
    ext=direction(phi)*np.linspace(.159,1.16 if tall else .943,count)[:,None]
    start=line[-1]-.63*rng.uniform(0.,1.,count)[:,None]*up
    tips=line[-1]+ext+np.linspace(1.19 if pony else 1.532,.31,count)[:,None]*up
    for pt,e,t in zip(start,ext,tips):
        bent(mesh,[pt,pt+.27*e+.153*up,t-.31*up,t],[.124,.115,.072,.055],38 if pony else 0,8)
    fronds(mesh,rng,tips,np.linspace(1.24,.947,count),119 if pony else 83,key)


def build(mesh,key,seed):
    rng=np.random.default_rng(seed)
    if key=='beargrass':
        nolina(mesh,rng)
    elif key in ('ponytail','cordyline','young cordyline'):
        upright(mesh,rng,key)
    elif key=='desert spoon':
        bent(mesh,[[0.,-.066,0.],[0.,.31,.05],[.067,.527,.022]],[.154,.204,.102],38)
        fronds(mesh,rng,np.array([[.067,.527,.022]]),[.902],343,key)
    else:
        n={'clivia':5,'agapanthus':5,'flax':7,'aloe':3}[key]
        p=direction(golden*np.arange(n))*np.linspace(0.,.438,n)[:,None]
        p[:,1]=.136 if key=='aloe' else -.019
        fronds(mesh,rng,p,rng.uniform(.728,1.037,n),23 if key=='aloe' else 17,key)
