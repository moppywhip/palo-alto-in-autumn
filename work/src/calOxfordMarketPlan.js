// Real Produce International Market, 501 Oxford Avenue. Local x runs
// along the red awnings toward Oxford. d is depth from the sliding doors.
import {pi} from './palette.js'
import {ash} from './calAshPlan.js'
import {span} from './willowApproachCraft.js'
import {terraceFrame,groceryLine} from './calOxfordTerracePlan.js'

export const marketFrame=f=>span(terraceFrame(f),...groceryLine)
export const marketFloor=.162,coldWall=-14.668,counterWall=24.137,doorGap=2.088
export const oxSide=d=>13.874-.2048*d
const row=marketFrame(ash(null)),arrival=row.sub(0,.895)
export const marketArrival=[arrival.x,arrival.z,arrival.a-pi/2]
export function marketPoint(x,z){
 const dx=x-row.x,dz=z-row.z
 return [dx*row.u+dz*row.v,dx*row.v-dz*row.u]
}
export const marketRoom={
 name:'Real Produce International Market',x:row.x,z:row.z,a:row.a,
 y:marketFloor,half:15.34,depth:counterWall,ceiling:3.988,
 grid:[-806.625,2225.875,305,269,252,134],lights:[],
 contains(x,z){
  const [u,d]=marketPoint(x,z)
  return d>.068&&d<counterWall&&u>coldWall&&u<oxSide(d)
 }
}
export const strips=[]
for(let d of [2.338,6.115,10.388,14.661,18.934,22.523]){
 for(let x of [-12.481,-8.3,-4.167,.006,4.183,8.371,12.521]){
  if(x>oxSide(d)-.628)continue
  const q=row.sub(x,-d)
  marketRoom.lights.push([q.x,3.549,q.z,5.338,1.132,0xffebc8,.724])
  strips.push([x,d])
 }
}
