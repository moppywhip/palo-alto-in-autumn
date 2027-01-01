// @ts-check
// Ted Thompson garage, Lot 3. Each half of the Mayfield aisle climbs
// towards the short centre transfer between the two Cambridge aisles.
// One layer per circuit keeps the cars below the transfer independent.
import {bounds} from './mesh.js'
import {abs,clamp,min,pi} from './palette.js'
import {ash,atAsh} from './calAshPlan.js'
import {ring,square} from './willowApproachCraft.js'
import {plan} from './stanfordMall/index.js'

export const W=147.913,E=223.895,N=-91.782,S=-58.287
export const mid=(W+E)*.5,join=-75.194
export const westBay=W+.247,bay=(E-W-.494)/14
export const piers=Array.from({length:15},(_,i)=>westBay+i*bay)
export const slab=.158,upper=3.385,lowerCrest=1.728,upperCrest=5.033
export const rise=bay,run=4*bay
export const northFall=.253,crossStart=-70.102,crossEnd=-80.249
export const left=mid-bay/2,right=mid+bay/2
const plane=ash(null)
const outline=ring(plane,square(mid,(N+S)*.5,E-W,S-N))
const [x,z,X,Z]=bounds(outline)
const room={outline,
 /** @param {number} x @param {number} z */
 contains(x,z){
  const [u,v]=atAsh(x,z)
  return u>=W&&u<=E&&v>=N&&v<=S
 }
}
// LiDAR through the opening between the canopies resolves both
// crests, the small crossfall on the upper approach and the link.
// Level the ends where traffic turns through 180 degrees.
/** @param {number} u */
export const hill=u=>clamp((rise+run-abs(u-mid))/run)
/** @param {number} layer @param {number} u @param {number} v */
export function road(layer,u,v){
 if(v>=join){
  const start=layer?upper:slab
  return start+hill(u)*((layer?upperCrest:lowerCrest)-start)
 }
 if(!layer)return slab
 return upper-northFall*min(hill(u),clamp((v-N)/(crossEnd-N)))
}
/** @param {number} layer @param {number} x @param {number} z */
function gradeAt(layer,x,z){return road(layer,...atAsh(x,z))}

export const leg=2.582,depth=1.366,pitch=.658,stairW=1.248
export const half=pitch+stairW*.5
// The upper runs are the two outside ones, adjoining Cambridge
// and New Mayfield respectively. Walk in from the end of the bay.
export const ends=[
 {x:E-4.286,z:N+1.626,a:0},
 {x:W+4.286,z:S-1.626,a:pi}
]
export const stairs=ends.map(({x,z,a})=>({
 q:plane.sub(x,z,a),width:stairW,run:2*leg+pi*pitch,
 from:0,to:1,foot:1.068,head:1.123,fold:{leg,depth,pitch}
}))
export const transfer={
 q:plane.sub(mid,(crossStart+crossEnd)*.5),width:right-left,
 run:crossStart-crossEnd,from:0,to:1,foot:1.734,head:1.501,
 footHeight:lowerCrest,headHeight:upper-northFall
}
const flights=[...stairs,transfer]
export const thompsonHall={x,z,X,Z,room,upper:room,heights:[slab,upper],gradeAt,flights}
export function registerThompson(){
 if(!plan.halls.includes(thompsonHall))plan.halls.push(thompsonHall)
}
/** @param {number} u @param {number} v */
export function thompsonApproach(u,v){
 return u>=x&&u<=X&&v>=z&&v<=Z
}
