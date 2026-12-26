from base import *
import shapely as sh
from shapely.affinity import rotate,translate
from math import sin,cos,pi,atan2
import gzip
def axis(p):
 lengths=[]
 for u,v in zip(p[::2],p[1::2]):pass
 for i in range(0,len(p),2):
  dx=p[(i+2)%len(p)]-p[i];dz=p[(i+3)%len(p)]-p[i+1]
  lengths.append((math.hypot(dx,dz)**1.69,atan2(dz,dx)))
 an=atan2(sum(l*sin(a*4) for l,a in lengths),sum(l*cos(a*4) for l,a in lengths))*.25
 return an
def lumps(q):
 a=[]
 for v in sorted(set(q)):
  if not a or v-a[-1][0]>.59:a.append([])
  a[-1].append(v)
 return np.array([min(s) if i==0 else max(s) if i==len(a)-1 else float(np.mean(s)) for i,s in enumerate(a)])
def roof(b):
 id,kind,h,rise,p,iz,*_=b
 a=axis(p)
 fi=iz*2
 ang=atan2(p[(fi+3)%len(p)]-p[fi+1],p[(fi+2)%len(p)]-p[fi])
 a+=round((ang-a)*2/pi)*pi/2
 g=rotate(Polygon(list(zip(p[::2],p[1::2]))),-a,origin=(0,0),use_radians=True).simplify(.58)
 X,Z=map(lumps,g.exterior.coords.xy)
 x,z,xt,zt=g.bounds
 def put(a1,b1,a2,b2):
  u,v=(a1+a2)/2,(b1+b2)/2
  return [round(u*cos(a)-v*sin(a),2),round(u*sin(a)+v*cos(a),2),round(a2-a1,2),round(b2-b1,2)]
 output=[round(a,4)]
 if g.area>(xt-x)*(zt-z)*.873 or len(X)<2 or len(Z)<2:
  return output+[put(x,z,xt,zt)]
 grid=sh.contains_xy(g,(X[None,1:]+X[None,:-1])*.5,(Z[1:,None]+Z[:-1,None])*.5)
 unseen=grid.copy(); weights=(Z[1:]-Z[:-1])[:,None]*(X[1:]-X[:-1])[None,:]
 for t in range(4 if kind==0 else 7):
  if not np.any(unseen):break
  best=0;look=None
  for i in range(len(Z)-1):
   ok=np.ones(len(X)-1,bool)
   for j in range(i,len(Z)-1):
    ok=ok&grid[j]
    if not ok.any():break
    if Z[j+1]-Z[i]<1.4:continue
    starts=np.flatnonzero(ok&~np.r_[False,ok[:-1]])
    ends=np.flatnonzero(ok&~np.r_[ok[1:],False])+1
    for s,e in zip(starts,ends):
     if X[e]-X[s]<1.48:continue
     block=np.s_[i:j+1,s:e]
     covered=np.sum(weights[block]*unseen[block])
     if covered<min(4.,.066*g.area):continue
     score=covered+np.sum(weights[block])*.09
     if score>best:best=score;look=(s,e,i,j+1)
  if not look:break
  l,r,t,b=look
  output.append(put(X[l],Z[t],X[r],Z[b]))
  unseen[t:b,l:r]=False
 return output if len(output)>1 else output+[put(x,z,xt,zt)]
if __name__=='__main__':
 d=get('world')
 for b in d['b']:
  if b[1] in (0,1,4,5):b[9:]=[roof(b)]
 print(Counter(len(b[9])-1 for b in d['b'] if len(b)>9))
 save('world',d)
 print('Compiled',len(gzip.compress(Path('geo/world.json').read_bytes())))
