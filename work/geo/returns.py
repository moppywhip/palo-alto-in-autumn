"""Keep individual class 6 returns for fitting planes instead of a raster DSM.
Only normalized ground height and geometry are retained by the game."""
from base import *
from concurrent.futures import ThreadPoolExecutor
from scipy import ndimage as ndi
import laspy
m=pyproj.Transformer.from_crs(3857,2227,always_xy=True)
ox=-835;oz=-550;pitch=3;h=796;w=666
def readfile(f):
 a=laspy.read(f,laz_backend=laspy.LazBackend.Lazrs)
 c=np.asarray(a.classification)
 mask=(c==6)|(c==2)
 x,z=p(*m.transform(np.asarray(a.x)[mask],np.asarray(a.y)[mask]))
 hgt=np.asarray(a.z)[mask]
 k=c[mask]
 sel=(x>ox)&(z>oz)&(x<ox+w*pitch-3)&(z<oz+h*pitch-3)
 out=np.array([x[sel],z[sel],hgt[sel]],dtype='f').T
 return out[k[sel]==6],out[k[sel]==2]
counts=np.zeros((h,w),dtype=np.int32)
elevation=np.zeros_like(counts,dtype='d')
buildings=[]
with ThreadPoolExecutor(5) as workers:
 for roof,ground in workers.map(readfile,sorted((survey/'scan').glob('*.laz'))):
  x,z,Y=ground.T
  i,j=((z-oz)/pitch).astype('i'),((x-ox)/pitch).astype('i')
  np.add.at(counts,(i,j),1)
  np.add.at(elevation,(i,j),Y)
  if len(roof):buildings.append(roof)
raw=np.vstack(buildings)
elevation/=np.maximum(counts,1)
elevation=elevation[tuple(ndi.distance_transform_edt(counts<2,return_distances=False,return_indices=True))]
elevation=ndi.median_filter(elevation,size=3)
x,z,Y=raw.T
raw[:,2]-=ndi.map_coordinates(elevation,[(z-oz)/pitch-.5,(x-ox)/pitch-.5],order=1)
print('Returns',len(raw),'classified building',counts.sum(),'ground', np.percentile(Y,[5,50,98]))
np.save('geo/roofs.npy',raw[(Y>1.7)&(Y<80)])
