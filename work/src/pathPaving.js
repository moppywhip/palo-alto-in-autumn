// Surveyed paving is a patchwork of planar strips. Each patch carries
// its own paving, walking cost and grade. Reuse the same diagonal for
// the rendered triangles, the foot solver and the routes on the map.
import {abs,min,max,floor,ceil,hypot,mix,clamp,M} from './palette.js'
import {up,unit,normal,sub,bounds} from './mesh.js'
export const level=.168
const zones=new Map()
export const paving=[],edgeWalls=[],pathCuts=[]
const key=(i,j)=>i+j*256
export const position=(p,y)=>[p[0],y,p[1]]
export const between=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)]
export const top=(v,h)=>[v[0],v[1]+h,v[2]]
export function buildPatch(points,tag,color,mat,weight,opt={}){
 const loop=points.flatMap(([x,y,z])=>[x,z])
 const [x,z,X,Z]=bounds(loop)
 const q={x,z,X,Z,loop,tag,points,color,mat,weight,...opt}
 const tri=q.tri=[]
 for(let i=2;i<points.length;i++){
  const [a,b,c]=[points[0],points[i-1],points[i]]
  const dx=b[0]-a[0],dz=b[2]-a[2],du=c[0]-a[0],dv=c[2]-a[2],den=dx*dv-dz*du
  if(abs(den)<1e-8)continue
  tri.push({ox:a[0],oz:a[2],y:a[1],ax:dv/den,az:-du/den,bx:-dz/den,bz:dx/den,ay:b[1]-a[1],by:c[1]-a[1],down:den>0,i})
 }
 if(!tri.length)return
 paving.push(q)
 if(q.cut)pathCuts.push(loop)
 if(weight<0)return q
 for(let i=floor(x/8);i<=floor(X/8);i++)for(let j=floor(z/8);j<=floor(Z/8);j++){
  const k=key(i,j)
  if(!zones.has(k))zones.set(k,[])
  zones.get(k).push(q)
 }
 return q
}
export function pathLevel(x,z,under=false){
 if(z>1405){
  if(x< -274||x> -88||z<2420||z>2647)return null
 }else if(x< -777||x> -165||z< -158)return null
 const list=zones.get(key(floor(x/8),floor(z/8)))
 if(!list)return null
 let hit=null
 for(const q of list){
  if(x<q.x-.0001||x>q.X+.0001||z<q.z-.0001||z>q.Z+.0001||under&&!q.lower||!under&&q.roofed)continue
  for(const f of q.tri){
   const dx=x-f.ox,dz=z-f.oz,u=f.ax*dx+f.az*dz,v=f.bx*dx+f.bz*dz
   if(u<-.00015||v<-.00015||u+v>1.00015)continue
   const y=f.y+f.ay*u+f.by*v
   if(!hit||y>hit.y)hit={y,q}
   break
  }
 }
 return hit
}
export function installWalls(g){
 for(let {a,b,r,layer} of edgeWalls)g.wall(...a,...b,r,layer)
}
export function wall(a,b,r=.075,layer=0){
 if(hypot(a[0]-b[0],a[1]-b[1])>.001)edgeWalls.push({a,b,r,layer})
}
export function ribbon(a,b,c,d,y,h,...args){
 return buildPatch([position(a,y),position(b,y),position(c,h),position(d,h)],...args)
}
export function surf(b,q){
 const {color,mat,points:p}=q
 for(const {i,down} of q.tri){
  const a=p[0],t=p[down?i:i-1],u=p[down?i-1:i]
  const n=normal(sub(t,a),sub(u,a)),k=q.size||((mat===M.CONCRETE||mat===M.ROAD)?5.49:3.216)
  const start=b.vi
  b.space(3,3)
  for(const v of [a,t,u]){
   const [x,y,z]=v
   const uv=q.uv?q.uv(x,z):[x/k,-z/k]
   b.vert(v,n,color,mat,uv[0],uv[1],q.ao??1)
  }
  b.idx(start,start+1,start+2)
 }
}
export function pave(insert){
 for(const p of paving)insert((p.x+p.X)*.5,(p.z+p.Z)*.5,surf,p,hypot(p.X-p.x,p.Z-p.z)*.5+1)
}
