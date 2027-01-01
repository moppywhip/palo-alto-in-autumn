// The restaurant occupies the corner bay of 2515 El Camino. Face the
// Sherman doors with positive x toward El Camino and depth into the shop.
// The street and arcade doors, counter line, kitchen and seating all use
// this frame. All lengths here are in metres.
import {pi} from './palette.js'
import {cal} from './calBirchPlan.js'

export const starFloor=.162,starHalf=6.746,starDepth=13.204,starCeiling=3.651
export const starDoor=.284,starOpen=1.987,starSide=2.317
export const starFront=b=>cal(b).sub(-166.737,119.675,pi,starFloor)
const base=starFront(null),arrival=base.sub(starDoor,2.983),door=base.sub(starDoor,.407)
export const starArrival=[arrival.x,arrival.z,arrival.a-pi/2]
export function starPoint(x,z){
 const dx=x-base.x,dz=z-base.z
 return [dx*base.u+dz*base.v,dx*base.v-dz*base.u]
}
export const starRoom={
 name:'Starbird',x:base.x,z:base.z,a:base.a,y:starFloor,ceiling:starCeiling,
 half:starHalf,depth:starDepth,lights:[],
 grid:[-748,2641,161,152,Math.round((door.x+748)*8),Math.round((door.z-2641)*8),starFloor],
 contains(x,z){
  const [u,d]=starPoint(x,z)
  return Math.abs(u)<starHalf&&d>.021&&d<starDepth
 }
}
export const pendants=[[-4.314,1.235],[-2.387,1.235],[2.292,1.235],[4.242,1.235],[5.611,3.09],[5.611,5.152]]
for(let [u,d]of pendants){
 const q=base.sub(u,-d)
 starRoom.lights.push([q.x,2.802,q.z,2.994,.964,0xffdda5,.636])
}
for(let x of [-4.537,-1.301,1.949,5.046]){
 const q=base.sub(x,-6.53)
 starRoom.lights.push([q.x,3.105,q.z,3.954,1.417,0xffebbf,.671])
}

// Side-by-side seats face along the glass. The long axis of each table
// faces the server. At the counter the screen and the queue stay clear
// of both the door from the arcade and the north–south path.
export const top=.749,radius=.669,plateDist=.463
export const pairs=[
 // x, depth, yaw, first chair, second chair, approach from the aisle
 [-4.314,1.235,-pi/2,31,24],
 [-2.387,1.235,-pi/2,'star-sherman',0,1],
 [2.292,1.235,-pi/2,0,27],
 [4.242,1.235,-pi/2,33,0],
 [5.611,3.09,0,23,0],
 [5.611,5.152,0,'star-corner',0,-1],
 [2.143,4.181,0,29,0],
 [2.143,6.191,0,0,0],
 [-4.013,-2.171,-pi/2,'star-sun',0,-1],
 [-6.339,-2.171,-pi/2,32,0],
 [7.392,-1.946,-pi/2,0,0],
 [9.746,-1.907,-pi/2,28,0]
]
export function starLayout(b,draw,seat){
 const q=starFront(b)
 for(let [j,[x,d,a,first,second,side]]of pairs.entries()){
  const f=q.sub(x,-d,a),outside=d<0
  draw?.(f,j,outside)
  for(let i=0;i<2;i++){
   const p=f.sub(0,i?radius:-radius,i*pi)
   seat?.(p,i?second:first,j,i,side,outside)
  }
 }
}
export function starTables(b){
 const list=[]
 starLayout(b,null,(chair,id,j,i,side,outside)=>{
  if(typeof id!=='string')return
  const plate=chair.sub(0,plateDist,pi,top),p=chair.sub(side*.975,.051)
  list.push({id,chair,plate,approach:[p.x,p.z],top:.465,wristDepth:.292,outside})
 })
 return list
}
