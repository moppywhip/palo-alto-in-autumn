// Test the projections of both complete footprints on all four axes.
import {Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
const {abs,hypot}=Math
export function box([x,z,a,t,color,y]){
 const f=new Frame(null,x,z,a),[l,w]=specs[t]
 function limits(u,v){return [u*x+v*z,(abs(f.u*u+f.v*v)*l+abs(f.u*v-f.v*u)*w)/2]}
 return {x,z,y,f,l,w,limits,axes:[[f.u,f.v],[-f.v,f.u]]}
}
export function overlaps(a,b,margin=0){
 if(abs(a.y-b.y)>.1||hypot(a.x-b.x,a.z-b.z)>6.5)return false
 for(const [u,v]of [...a.axes,...b.axes]){
  const [m,r]=a.limits(u,v),[n,s]=b.limits(u,v)
  if(abs(m-n)>=r+s+margin)return false
 }
 return true
}
