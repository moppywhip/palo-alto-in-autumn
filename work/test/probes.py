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

