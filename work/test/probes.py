"""Read the packed illumination grid independently of Metal."""
from ctypes import CDLL, create_string_buffer
from pathlib import Path
import os
import re
import struct
import math
from functools import lru_cache

root=Path(__file__).resolve().parent.parent
header=(root/'mac/Probes.hh').read_text()
defs={name:float(v) for name,v in re.findall(r'(Probe\w+)=([-\d.]+)',header)}
cols,bands,span,nx,nz,ny=[int(defs['Probe'+k]) for k in ['Columns','Bands','Span','Across','Down','Height']]
ready=Path(os.environ.get('AUTUMN_READY',root/'build/ready'))
manifest=ready/'light-bands.txt'
layout=tuple(map(int,manifest.read_text().split())) if manifest.is_file() else (4,)
assert layout in ((4,), (6,), (4,5), (7,5), (int(defs['ProbeTownBands']),cols), (bands,cols))
bands,cols=layout if len(layout)==2 else (layout[0],4)
step=defs['ProbeSpacing']
origin=[defs['Probe'+k] for k in 'XYZ']
if cols < defs['ProbeColumns']:
    origin[0]=defs['ProbeLegacyX']
decompress=CDLL('/usr/lib/libcompression.dylib').compression_decode_buffer
side=span+2
stride=4*side*side*ny
@lru_cache(maxsize=8)
def load(i):
    packed=(ready/f'field{i}.lzfse').read_bytes()
    magic,idx,total,edge,w,h,height,encoding=struct.unpack_from('<8I',packed)
    assert (magic,idx,edge,w,h,height)==(0x50414c31,i,side,nx,nz,ny)
    table=list(struct.iter_unpack('<HBB',packed[32:32+4*nx*nz]))
    unique=set()
    for slot,kind,_ in table:
        assert (kind==0 and slot==0) or (1<=kind<=5 and slot<total)
        if kind:
            assert (slot,kind) not in unique
            unique.add((slot,kind))
    assert len(set(slot for slot,_ in unique))==total
    blob=packed[32+4*nx*nz:]
    raw=create_string_buffer(total*stride)
    if total:
        assert decompress(raw,len(raw),blob,len(blob),None,0x801)==len(raw)
    assert encoding in (0,1)
    return table,raw.raw,encoding

def pixel(cx,cz,x,y,z):
    table,raw,encoding=load(cx//nx+cz//nz*cols)
    slot,kind,_=table[(cz%nz)*nx+cx%nx]
    if kind==0:return (0,0,0,255)
    # New pages are stored as four Y-differenced planes. Decode only
    # the requested column, independently of the C++ vector transform.
    start=slot*stride
    at=(1+z)*side+1+x
    if encoding:
        def channel(k):
            j=start+k*(stride//4)+at
            return sum(raw[j:j+(y+1)*side*side:side*side])&255
        if kind!=1:return (0,0,0,channel(kind-2))
        r,g,b,sky=map(channel,range(4))
        return ((r+g)&255,g,(b+g)&255,sky)
    i=start+4*(y*side*side+at)
    if kind==1:return tuple(raw[i:i+4])
    return (0,0,0,raw[i+kind-2])

def rgb_sky(x,y,z):
    a,b,c=[math.floor((q-o)/step) for q,o in zip((x,y,z),origin)]
    assert 0<=a<cols*nx*span and 0<=b<ny and 0<=c<bands*nz*span
    r,g,b,s=pixel(a//span,c//span,a%span,b,c%span)
    return ((r/255)**2*4,(g/255)**2*4,(b/255)**2*4,s/255)

def market(x,z):
    c,s=math.cos(.586),math.sin(.586)
    return rgb_sky(-447.73+c*x-s*z,1.893,567.12+s*x+c*z)
if __name__=='__main__':
    road=rgb_sky(240,1.79,.1)
    shaded=rgb_sky(241,1.79,-8)
    lamp=rgb_sky(244,1.79,-13)
    assert road[3]>.94 and road[3]>shaded[3]>lamp[3]
    assert lamp[3]<.21 and lamp[0]>lamp[1]>lamp[2] and lamp[0]>road[0]+.1
    assert rgb_sky(257,1.79,14)[3]>.31
    lot,porch,stand=market(242,96),market(253,81),market(262,85)
    assert lot[3]>.97 and lot[3]>porch[3]>stand[3]
    assert stand[3]<.05 and stand[1]>.39 and stand[2]>.27
    cassis=rgb_sky(20,1.44,436)
    clothes=rgb_sky(22,1.82,439)
    hotel=rgb_sky(-338.9,1.96,194.4)
    # The new Homer fascia ends at 413.61 + 2.292. Follow the lamp
    # offset (0.833) of the shop bay before the bike racks. The former
    # sample is now on the outer lip and should see some open sky.
    light_x=(-20.128-14.555)*.5+.291*(20.128-14.555)
    canopy=rgb_sky(light_x,2.82,413.61+.833)
    lip=rgb_sky(-15,2.82,415.9)
    curb=rgb_sky(-15,2.82,419)
    aisle=rgb_sky(-28.6,1.65,381)
    assert clothes[0]>cassis[0]>.22 and cassis[3]<.1
    assert hotel[0]>hotel[1]>hotel[2]>.08 and hotel[3]<.56
    assert canopy[0]>.3 and canopy[3]<.21
    assert canopy[3]<lip[3]<curb[3] and canopy[0]>lip[0]>curb[0]
    assert aisle[0]>.41 and aisle[2]>.31 and aisle[3]<.21
    if cols>=5 and bands>=7:
        # The porch lantern, walk and eave are in the added eastern
        # column. Test a roof and an open point past the old south edge.
        porch=rgb_sky(1212.546,1.83,305.814)
        path=rgb_sky(1208.255,1.83,307.23)
        assert porch[0]>porch[1]>porch[2]>.8 and porch[3]<.12
        assert path[0]<.02 and path[3]>.93
        assert rgb_sky(-709,1.6,2870)[3]<.18 and rgb_sky(-806,1.83,2856)[3]>.89
    print('Open sky, covered walk and interior',*[f'{p[3]:.1%}' for p in [road,shaded,lamp]])
    print('Town & Country, Homer, Whole Foods and the Sheraton have local lighting.')


def check_edges():
    # Compare the copied edge with its neighbour across every bake join
    # plus within each region, for both RGBA and packed sky pages.
    worst=0
    checked=0
    for axis in (0,1):
        width,other=(nx,nz) if not axis else (nz,nx)
        regions,across=(cols,bands) if not axis else (bands,cols)
        for a in range(1,regions*width):
            seam=a%width==0
            if not seam and a%13:continue
            for b in range(other*across):
                for h,t in [(1,12),(4,7),(8,28),(16,6),(23,0)]:
                    for off in (-1,0):
                        if axis:
                            p=pixel(b,a-1,t,h,span+off)
                            q=pixel(b,a,t,h,off)
                        else:
                            p=pixel(a-1,b,span+off,h,t)
                            q=pixel(a,b,off,h,t)
                        d=max(abs(s-u) for s,u in zip(p,q))
                        if not seam:assert d==0
                        if seam:assert d<=3,(axis,a,b,h,t,off,p,q)
                        worst=max(d,worst)
                        checked+=1
    print(f'{checked:,} seam checks, largest channel difference {worst}/255')

if __name__=='__main__':check_edges()
