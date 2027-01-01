// 2300 Wellesley. The coordinate origin is the crossing under the high
// truss. +z looks out over the young readers' window and south court.
// The room plan uses the same axis but starts at its outermost wall.
import {ash,atAsh} from './calAshPlan.js'

export const cx=-491.084,cz=-103.553
export const crossing=f=>f.sub(cx,cz)
export const east=10.468,west=-11.181,north=-9.422,south=9.341
export const half=3.497,across=3.102,doorX=-7.449,doorWidth=1.736,doorWall=-5.928,doorZ=1.844
export const floor=.423,brickY=.149,deckY=.405,porchY=.291
export const bookStep=.884,seatTop=.458
const base=crossing(ash(null)),front=base.sub(0,9.934),arrival=base.sub(doorX-.368,doorZ)
export const terraceArrival=[arrival.x,arrival.z,arrival.a]
export function terracePoint(x,z){
 const [u,v]=atAsh(x,z)
 return [u-cx,v-cz]
}
// Square gallery posts narrow the four corners a little. Keep the
// porch and day-care wing outdoors for the ceiling cut and room label.
export function reading(x,z){
 if(x> -half&&x<half&&z>north&&z<south)return true
 // Enter under the twin arches and turn right into the double doors.
 if(x< -half)return x>doorWall&&z>.464&&z<across
 return x<east&&Math.abs(z)<across
}
export const terraceRoom={
 name:'College Terrace Library',x:front.x,z:front.z,a:front.a,y:floor,half:11.323,
 depth:19.697,ceiling:4.851,grid:[-1095.125,2438.375,219,195,56,185],lights:[],
 // On the city grid the arcade piers isolate the landing. Extend the
 // 12.5 cm room grid through both arches to the main brick path. The
 // gallery is outdoors for the camera, lights and room label.
 approach(x,z){
  const [u,v]=terracePoint(x,z)
  return u>west&&u<doorWall&&v>.464&&v<8.61
 },
 contains(x,z){return reading(...terracePoint(x,z))}
}
export const lanterns=[]
for(let z of [-7.676,-4.748,-1.563,1.563,4.748,7.676])for(let s of [-1,1])
 lanterns.push([1.981*s,z,3.122])
for(let x of [4.816,8.587])for(let z of [-1.417,1.417])lanterns.push([x,z,2.996])
// The two outdoor bays have flush-mounted lights under their own soffit.
for(let x of [-9.416,-6.412,-4.336])lanterns.push([x,-1.62,2.923])
lanterns.push([-4.336,1.805,2.923])
for(let [x,z,h]of lanterns){
 if(!reading(x,z))continue
 const r=base.sub(x,z)
 terraceRoom.lights.push([r.x,h-.115,r.z,3.725,.843,0xffe7c9,.643])
}
