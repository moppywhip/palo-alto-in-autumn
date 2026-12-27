"""Smoke-test the native build's volume, decoding a few known probe sites."""
from ctypes import CDLL, create_string_buffer
from pathlib import Path
import re

root=Path(__file__).resolve().parent.parent
header=(root/'mac/Probes.hh').read_text()
defs={name:float(v) for name,v in re.findall(r'(Probe\w+)=([-\d.]+)',header)}
width,rows,height=[int(defs['Probe'+s]) for s in ('Width','Rows','Height')]
step=defs['ProbeSpacing']
origin=[defs['Probe'+k] for k in 'XYZ']
packed=(root/'build/ready/lamps.lzfse').read_bytes()
raw=create_string_buffer(4*width*rows*height)
n=CDLL('/usr/lib/libcompression.dylib').compression_decode_buffer(raw,len(raw),packed,len(packed),None,0x801)
assert n==len(raw)
def rgb_sky(x,y,z):
    a,b,c=[int((q-o)/step) for q,o in zip((x,y,z),origin)]
    i=4*((b*rows+c)*width+a)
    r,g,b,s=raw[i:i+4]
    return ((r/255)**2*4,(g/255)**2*4,(b/255)**2*4,s/255)
# Relative comparisons keep the test independent of display tone mapping.
road=rgb_sky(240,1.79,.1)
shaded=rgb_sky(241,1.79,-8)
lamp=rgb_sky(244,1.79,-13)
assert road[3]>.94 and road[3]>shaded[3]>lamp[3]
assert lamp[3]<.21 and lamp[0]>lamp[1]>lamp[2] and lamp[0]>road[0]+.1
assert rgb_sky(257,1.79,14)[3]>.31
print(f'{n//4:,} probes. Visible sky at road, sidewalk and inside',*[f'{p[3]:.1%}' for p in [road,shaded,lamp]])

# Verify the detached village field against daylight in the parking lot,
# the pergola shadows and the fluorescent lamps above the produce stands.
import math
origin=[defs['ProbeVillageX'],defs['ProbeY'],defs['ProbeVillageZ']]
packed=(root/'build/ready/village.lzfse').read_bytes()
n=CDLL('/usr/lib/libcompression.dylib').compression_decode_buffer(raw,len(raw),packed,len(packed),None,0x801)
assert n==len(raw)
def market(x,z):
    c,s=math.cos(.586),math.sin(.586)
    return rgb_sky(-447.73+c*x-s*z,1.893,567.12+s*x+c*z)
lot,porch,stand=market(242,96),market(253,81),market(262,85)
assert lot[3]>.97 and lot[3]>porch[3]>stand[3]
assert stand[3]<.05 and stand[1]>.39 and stand[2]>.27
print(f'{n//4:,} village probes. Open sky on the drive, under the pergola and at the produce stand',*[f'{p[3]:.1%}' for p in [lot,porch,stand]])
