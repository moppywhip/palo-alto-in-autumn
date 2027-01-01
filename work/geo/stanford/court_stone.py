"""Laid granite setts. A small tile of colour and normals for both pads.

The mortar and cobbles share one surface. Grass, kerbs and joints have no
coincident geometry, even at the extreme end of a camera pan.
"""
from functools import lru_cache
from io import BytesIO
import numpy as np
from PIL import Image


def encode(array):
    data = BytesIO()
    Image.fromarray(array.clip(0,255).astype('uint8')).save(data,'PNG',compress_level=3)
    return data.getvalue()


def relief(mm,pitch):
    # Tangents follow the chart. A decreasing V points up in the Metal
    # normal-map convention.
    u = np.roll(mm,1,1)-np.roll(mm,-1,1)
    v = np.roll(mm,-1,0)-np.roll(mm,1,0)
    normals = np.stack((u,v,np.full_like(u,2.*pitch)),axis=2)
    normals /= np.linalg.norm(normals,axis=2)[:,:,None]
    return encode(127.5+127.5*normals)


def noise(rng,n,f):
    # Interpolate from a periodic grid so birds-eye views see no
    # discontinuity or abrupt change of normal at the join.
    a = rng.standard_normal((f,f)).astype('f')
    p = np.arange(n)*f/n
    i = p.astype(int)
    j = (i+1)%f
    t = p-i
    t = (t*t*(3.-2.*t)).astype('f')
    a = a[:,i]+(a[:,j]-a[:,i])*t
    return a[i]+(a[j]-a[i])*t[:,None]


@lru_cache(None)
def granite():
    rng = np.random.default_rng(128305)
    n = 1024
    span = 3330.
    y,x = (np.indices((n,n),dtype='f')+.5)*(span/n)
    grit = noise(rng,n,415)
    chips = noise(rng,n,127)
    colour = noise(rng,n,42)
    x += 3.5*noise(rng,n,34)+1.63*chips+.92*grit
    y += 2.8*noise(rng,n,39)+1.45*noise(rng,n,186)
    grain = rng.standard_normal(x.shape).astype('f')
    rgb = np.zeros((n,n,3),dtype='f')
    depth = np.zeros_like(x)
    rows = np.r_[0.,np.cumsum(rng.uniform(124.,186.,22))]
    rows *= span/rows[-1]
    y %= span
    tones = np.array([[125,121,115],[142,142,137],[136,123,108],
                      [114,119,124],[142,131,122],[117,110,107],[145,136,129]])
    for low,high in zip(rows,rows[1:]):
        k = (y>=low)&(y<high)
        count = int(rng.integers(16,22))
        bounds = np.r_[0.,np.cumsum(rng.uniform(112.,230.,count))]
        bounds *= span/bounds[-1]
        ux = (x[k]+rng.uniform(0.,380.))%span
        j = np.searchsorted(bounds,ux,side='right')-1
        r = rng.uniform(8.,27.,count)[j]
        def inset():
            return rng.uniform(4.,10.,count)[j]
        v = np.minimum(ux-bounds[j],bounds[j+1]-ux)-inset()-r
        w = np.minimum(y[k]-low,high-y[k])-inset()-r
        dist = r-np.hypot(np.minimum(0.,v),np.minimum(0.,w))
        stones = tones[rng.integers(len(tones),size=count)]+rng.normal(0.,6.,(count,1))
        grout = np.clip(.48-.22*dist,0.,1.)
        edge = np.clip(dist/11.,0.,1.)
        rgb[k] = (stones[j]*(1.-grout[:,None])+[160.,150.,131.]*grout[:,None]
                  + (9.*(1.-edge)-24.*np.exp(-np.abs(dist)*.23))[:,None])
        depth[k] = (1.-(1.-edge)**2)*(rng.uniform(3.,8.,count)[j]+np.minimum(dist*.027,1.5))
    depth += .54*colour+.39*chips+.19*grit+.09*grain
    rgb += (4.*colour+3.53*chips+6.*grit+8.4*grain)[:,:,None]
    return encode(rgb),relief(depth,span/n)


@lru_cache(None)
def concrete():
    """Broomed lime-grey concrete, joint across each walk at 2.4 m."""
    rng = np.random.default_rng(1905)
    n = 1024
    y = (np.arange(n,dtype='f')[:,None]+.5)*(4800./n)
    dust = rng.standard_normal((n,n)).astype('f')
    grain = noise(rng,n,253)
    aggregate = noise(rng,n,451)
    smear = noise(rng,n,59)
    patch = 3.4*noise(rng,n,5)+1.9*noise(rng,n,21)+2.*smear
    rake = dust
    for d in [1,3,5]:
        rake = (rake+np.roll(rake,d,axis=1))*.5
    edge = np.abs((y+1200.)%2400.-1200.+.84*grain)
    seam = np.clip((7.1-edge)*.238,0.,1.)
    tool = np.clip((23.-edge)*.19,0.,1.)
    pigment = patch + 2.6*grain+3.*aggregate+2.6*dust+3.94*rake
    rgb = pigment+np.where(y<2400.,0.,-2.)+8.*tool-71.*seam
    rgb[aggregate< -1.82] -= 17.
    depth = .13*aggregate+.19*dust+.48*rake-2.54*seam-.37*tool
    return encode(rgb[:,:,None]+[191.,186.,171.]),relief(depth,4800./n)


def apply(mat,q,at,frame):
    setts = mat['name'] in ('court setts','court apron')
    sheet,normal = granite() if setts else concrete()
    mat['uv'] = (q-at)@frame.T/(3.33 if setts else 4.8)
    mat['sheet'] = sheet
    mat['relief'] = normal
    mat['normalTexture'] = {'scale': .877 if setts else .57}
    mat['pbrMetallicRoughness'] = {'roughnessFactor': .713 if setts else .804}
