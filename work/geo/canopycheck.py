"""Registration check. Compare estimated planted silhouettes with vegetation
coverage from the input laser survey, independently of the mesh renderer.
This is an in-sample check of canopy extent, not a count of verified trees.
"""
from base import *
from scipy import ndimage as ndi
import sys
a=np.load('geo/heights.npz')
x0,z0,s=[int(a[n])for n in ['ox','oz','s']]
raw=a['trees'];mask=ndi.gaussian_filter(ndi.maximum_filter(raw,3),.935)>3.83
trees=json.loads(Path(sys.argv[1]).read_text()) if len(sys.argv)>1 else get('world')['t']
m=np.zeros_like(mask)
for t in trees:
    x,z,kind,h,r,d,k=t[:7]
    form,dx,dz,u,v,e,f=t[8]if len(t)>8 and t[8] else [kind,0,0,0,0,0,0]
    n=math.ceil(1.57*r*s);x=(x+.01*dx-x0)*s;z=(z+.01*dz-z0)*s
    i,j=round(z),round(x)
    if i-n<0 or i+n>=m.shape[0]or j-n<0 or j+n>=m.shape[1]:continue
    q=np.arange(-n,n+1)+.5
    X=q-x+j;Z=q[:,None]-z+i
    a=np.arctan2(Z,X)
    rad=r*(1.+.001*(u*np.cos(a*2)+v*np.sin(a*2)+e*np.cos(a*3)+f*np.sin(a*3)))
    m[i-n:i+n+1,j-n:j+n+1]|=X**2+Z**2<(rad*s)**2
for name,x,z,X,Z in [('Downtown',-129,-161,630,255),('South',-124,276,584,686),('Professorville',100,698,602,1344),('Old PA',446,719,888,1328),('Addison',173,642,355,746),('Paly',-513,800,-226,1236),('T&C',-448,520,-220,773)]:
    key=np.s_[(z-z0)*s:(Z-z0)*s,(x-x0)*s:(X-x0)*s]
    real,game=mask[key],m[key]
    print(name,'lidar %.1f%% game nominal %.1f%% recall %.1f%% precision %.1f%%'%tuple(100*j for j in (real.mean(),game.mean(),game[real].mean(),real[game].mean())))

