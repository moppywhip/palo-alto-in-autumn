// Pop Tea Bar, 456 Cambridge. The glazed return is set farther
// back than the hair and nail shops, beyond the band of open joists.
import {pi} from './palette.js'
import {ash} from './calAshPlan.js'

export const front=-112.503,teaX=-79.071,teaFloor=.162,teaDoor=-1.258
export const teaFront=f=>f.sub(teaX,front)
const base=teaFront(ash(null)),arrival=base.sub(teaDoor,1.691)
export const teaArrival=[arrival.x,arrival.z,arrival.a-pi/2]
export function teaPoint(x,z){
 const dx=x-base.x,dz=z-base.z
 return [dx*base.u+dz*base.v,dx*base.v-dz*base.u]
}
export const teaRoom={
 name:'Pop Tea Bar',x:base.x,z:base.z,a:base.a,y:teaFloor,half:1.878,depth:7.611,
 ceiling:4.051,grid:[-677.375,2395.875,81,122,39,106],lights:[],
 contains(x,z){
  const [u,d]=teaPoint(x,z)
  return Math.abs(u)<1.878&&d>.081&&d<7.611
 }
}
export const teaLights=[[-1.131,1.306],[.776,1.212],[-.622,3.735],[.941,4.661],[-.603,6.252]]
for(let [x,d] of teaLights){
 const q=base.sub(x,-d)
 teaRoom.lights.push([q.x,3.524,q.z,3.852,1.231,0xffe6c6,.672])
}
