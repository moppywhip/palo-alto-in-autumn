"""Cross-check the USGS / Palo Alto street layer translation.

On University between High and Cowper, historic shop walls mostly lie
along the 75-foot right of way. Test the mode on each face separately.
Cross-check on class 2 street profiles to avoid fitting to roof overhangs.
Only inspects the offline points from scan.py.
"""
from base import *
a=np.load('build/events.npy',mmap_mode='r')
x,z,y,c,_=a.T
side=75*unit/2
block=85.414
res=[]
for i in range(-1,6):
    for s in [-1,1]:
        sel=(x>block*i+10)&(x<block*(i+1)-10)&(y>2.91)&(c!=5)&(z*s>9)&(z*s<14)
        rz=z[sel]-s*side
        n,e=np.histogram(rz,bins=np.arange(-2.5,2.51,.115))
        peak=e[np.argmax(n)]+.0575
        delta=np.median(rz[abs(rz-peak)<.20])
        print('University face',i,s,round(delta.item(),3),'m residual')
        res.append(delta)
print('Median wall residual',round(float(np.median(res)),3))
assert abs(np.median(res))<.20
# The pavement's lowest point is in the gutter, just before the curb.
stations=np.abs(x-block*np.round(x/block))>23.4
low=[]
for s in [-1,1]:
    m=(c==2)&stations&(z*s>5.65)&(z*s<9.7)
    Y,Z=y[m],z[m]*s
    u=np.arange(6.,9.4,.075)
    h=np.array([np.median(Y[abs(Z-t)<.221])for t in u])
    g=u[np.argmin(h)]*s
    print('Gutter',round(g,2),'m')
    low.append(g)
assert abs(np.mean(low))<.35
