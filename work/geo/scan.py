from base import *
from concurrent.futures import ThreadPoolExecutor
import laspy
from scipy.spatial import cKDTree
from scipy import ndimage as ndi
from PIL import Image
ox=-860;oz=-560
s=2;w=2020*s;h=2370*s
m=pyproj.Transformer.from_crs(3857,2227,always_xy=True)
terrain=np.full((h//12+1,w//12+1),np.nan,np.float32)
roofMap=np.zeros((h,w),np.uint16)
canopyMap=np.zeros_like(roofMap)
def task(f):
 l=laspy.read(f,laz_backend=laspy.LazBackend.Lazrs)
 kinds=np.asarray(l.classification)
 X,Y=m.transform(np.asarray(l.x),np.asarray(l.y))
 x,z=p(X,Y)
 x=np.int32(s*(x-ox));z=np.int32(s*(z-oz))
 mask=(x>=0)&(x<w)&(z>=0)&(z<h)&(kinds>=2)&(kinds<=6)
 return x[mask],z[mask],kinds[mask],np.float32(np.asarray(l.z)[mask])
with ThreadPoolExecutor(5) as ex:
 for x,z,k,e in ex.map(task,sorted((survey/'scan').glob('*.laz'))):
  t=k==2
  terrain[z[t]//12,x[t]//12]=e[t]
  t=k==6
  np.maximum.at(roofMap,(z[t],x[t]),np.uint16(100*e[t]))
  t=(k==4)|(k==5)
  np.maximum.at(canopyMap,(z[t],x[t]),np.uint16(100*e[t]))
missing=np.isnan(terrain)
print('Lidar coverage',1-missing.mean())
terrain=ndi.median_filter(terrain[tuple(ndi.distance_transform_edt(missing,return_distances=False,return_indices=True))],3)
elev=ndi.zoom(terrain,12,order=1)[:h,:w]
height=np.float32(roofMap)/100-elev; canopy=np.maximum(0,np.float32(canopyMap)/100-elev)
np.savez('geo/heights.npz',roof=np.maximum(0,height),trees=canopy,ox=ox,oz=oz,s=s)
Image.fromarray(np.uint8(np.clip(np.dstack([height*10+30,canopy*10+30,height*8+30]),0,255))).resize((1010,1185)).save("test/lidar.png")
