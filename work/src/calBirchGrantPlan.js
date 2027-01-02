// 270 Grant sits almost exactly diagonally across the street grid.
// Coordinates here start at the corner nearest Sherman. The high wings
// and low connecting roof share this frame with the pedestrian routes.
import {bounds,inside} from './mesh.js'
import {cal} from './calBirchPlan.js'
import {ring} from './willowApproachCraft.js'

export const court=f=>f.sub(144,116.77,.7832440656521734)
export const base=.147,threshold=1.023
export const first=42.677,second=58.323,west=25.779,north=-7.651,south=33.937
export const footprint=[0,0,0,west,29.937,west,29.937,26.407,34.961,26.407,34.961,west,
 first,west,first,south,second,south,second,21.291,66.012,21.291,66.012,21.794,
 76.106,21.794,76.106,4.636,66.012,4.636,66.012,5.148,second,5.148,
 second,north,first,north,first,0,34.913,0,34.913,-.532,29.846,-.532,29.846,0]
export const pad=[124.637,115.706,125.729,114.515,127.836,113.568,232.886,113.883,235.673,116.924,
 235.803,191.786,233.314,194.277,128.117,194.078,124.847,191.672]
const street=cal(null),diagonal=court(street),foot=ring(street,pad)
export const grantExtent=bounds(foot)
// Public entries share a low stoop with six risers. The side handrails
// follow both the clinic ramp and the shorter stair at the front door.
export const upper=[5.688,-1.659,7.746,-1.659,7.746,-.002,5.688,-.002]
export const incline=[-.463,-1.659,5.688,-1.659,5.688,-.002,-.463,-.002]
export const bend=[-2.057,-1.659,-.463,-1.659,-.463,.164,-2.057,.164]
export const returnPath=[-2.057,.164,-.463,.164,-.463,4.632,-2.057,4.632]
export const main=[38.118,25.617,42.709,25.617,42.709,28.731,38.118,28.731]
export const flights=[[5.688,7.746,-1.659,-3.506],[38.118,42.709,28.731,30.621]]
const midway=base+(threshold-base)*.431
export const firstRise=(u,v)=>base+(midway-base)*(4.632-v)/(4.632-.164)
export const lastRise=u=>midway+(threshold-midway)*(u+.463)/(5.688+.463)
export const platforms=[[upper,()=>threshold],[incline,lastRise],[bend,()=>midway],[returnPath,firstRise],[main,()=>threshold]]
export function grantGrade(x,z){
 if(!inside(x,z,foot))return null
 const a=x-diagonal.x,b=z-diagonal.z,u=diagonal.u*a+diagonal.v*b,v=diagonal.u*b-diagonal.v*a
 if((u<7.747&&u> -2.06&&v<4.64)||(u>38.11&&u<42.71&&v>25.61&&v<30.63)){
  for(let [l,r,t,end]of flights){
   const x=(v-end)/(t-end)
   if(u>=l&&u<=r&&x>=0&&x<=1)return base+(threshold-base)*Math.min(6,Math.floor(6*x)+1)/6
  }
  for(let [p,h]of platforms)if(inside(u,v,p))return h(u,v)
 }
 return base
}
