import {Frame,inside,bounds} from '../mesh.js'
import {cos,sin,atan2,hypot,floor,ceil,pi} from '../palette.js'
import {mallBoundary} from './plan.js'

// The +x axis follows the straight end of Garden Walk towards El Camino.
// The restaurant and deck bearings differ. Every test and prop uses the
// same transform, including skewed benches and the world map.
export const angle=.09895
const ux=cos(angle),uz=sin(angle),ox=-473.42,oz=-491.7
export const grade=.15
export const pos=(x,z)=>[ox+ux*x-uz*z,oz+uz*x+ux*z]
export const local=(x,z)=>[(x-ox)*ux+(z-oz)*uz,(z-oz)*ux-(x-ox)*uz]
export const site=(b,y=0)=>new Frame(b,ox,oz,angle,y)
export const toWorld=points=>points.flatMap(([x,z])=>pos(x,z))
export const perimeter=mallBoundary.map(p=>local(...p))
export function point(f,x,z){
 const [u,,v]=f.p(x,0,z)
 return [u,v]
}
export const along=(f,A,B,y=0)=>{
 const dx=B[0]-A[0],dz=B[1]-A[1]
 const q=f.sub((A[0]+B[0])/2,(A[1]+B[1])/2,atan2(dz,dx),y)
 q.len=hypot(dx,dz)
 return q
}
export function rectangle(X,Z,w,d){
 return [[X-w*.5,Z-d*.5],[X+w*.5,Z-d*.5],[X+w*.5,Z+d*.5],[X-w*.5,Z+d*.5]]
}
export const range=(x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]]
export function arc(x,z,r,a=0,b=2*pi,n=12,R=r){
 const p=[]
 for(let i=0;i<=n;i++){
  let t=a+(b-a)*i/n
  p.push([x+r*cos(t),z+R*sin(t)])
 }
 return p
}
export function footprint(f,p){
 return p.flatMap(([x,z])=>point(f,x,z))
}
export function room(name,p,entry,y=.162){
 const [x,z,X,Z]=bounds(p)
 const width=ceil((X-x)*8)+3,height=ceil((Z-z)*8)+3
 const a=x-.173,b=z-.173
 return {name,outline:p,contains:(u,v)=>inside(u,v,p),grid:[a,b,width,height,floor((entry[0]-a)*8),floor((entry[1]-b)*8),y]}
}
