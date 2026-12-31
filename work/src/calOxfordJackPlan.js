// 2280 El Camino Real. A1.0 in the permit set uses the east entrance
// as the front of the dining room. Local x runs along that wall toward
// College, and depth is measured back from the door toward the kitchen.
import {pi} from './palette.js'
import {ash} from './calAshPlan.js'

export const jackFloor=.162,door=-.839,gap=1.828,half=5.445,back=13.448
export const jackFront=f=>f.sub(-213.849,-120.513,.27617-pi/2)
const base=jackFront(ash(null)),arrival=base.sub(door,1.842)
export const jackArrival=[arrival.x,arrival.z,arrival.a-pi/2]
export function jackPoint(x,z){
 const dx=x-base.x,dz=z-base.z
 return [dx*base.u+dz*base.v,dx*base.v-dz*base.u]
}
export const jackRoom={
 name:'Jack in the Box',x:base.x,z:base.z,a:base.a,y:jackFloor,half,depth:5.091,
 ceiling:2.924,grid:[-814.125,2402.125,90,112,73,66],lights:[],
 contains(x,z){
  const [u,d]=jackPoint(x,z)
  return Math.abs(u)<half-.083&&d>.066&&d<(u>.545?4.923:2.571)
 }
}
export const pendants=[[-3.588,1.263],[-1.117,1.272],[1.404,1.191],
 [3.974,1.372],[1.923,3.452],[4.36,3.621]]
for(let [x,d] of pendants){
 const q=base.sub(x,-d)
 jackRoom.lights.push([q.x,2.727,q.z,3.448,1.033,0xffe6c3,.607])
}
