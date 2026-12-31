// The former Fine Arts on California Avenue. Positive x goes toward
// Mediterranean Wraps from the middle of the old theatre. Depth is
// measured from the outer face of the building.
import {pi} from './palette.js'
import {ash} from './calAshPlan.js'
export const catFloor=.162,catHalf=4.823,catDepth=24.318
export const catEntry=1.865,entryDepth=1.296,entryWidth=1.948
export const catFront=b=>ash(b).sub(-56.59,13.016,pi,catFloor)
const base=catFront(null),arrival=base.sub(catEntry,2.141)
export const catArrival=[arrival.x,arrival.z,arrival.a-pi/2]
export function loungePoint(x,z){
 const dx=x-base.x,dz=z-base.z
 return [dx*base.u+dz*base.v,dx*base.v-dz*base.u]
}
export const catTown={
 name:'Mini Cat Town',x:base.x,z:base.z,a:base.a,y:catFloor,ceiling:5.554,half:catHalf,
 depth:catDepth,lights:[],grid:[-644,2525.5,111,233,30,6],
 contains(x,z){
  const [u,d]=loungePoint(x,z)
  return Math.abs(u)<catHalf&&d<catDepth&&d>(u<.671?.214:entryDepth-.027)
 }
}
export const spots=[2.193,5.688,9.347,13.274,17.233,21.461]
for(let [i,d]of spots.entries())for(let s of [-1,1]){
 const front=i<2
 const q=base.sub(2.184*s,-d)
 catTown.lights.push([q.x,front?2.899:3.369,q.z,front?4.209:4.938,front?1.183:1.262,0xffe7ce,.642])
}
