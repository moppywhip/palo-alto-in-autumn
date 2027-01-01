// 2111 El Camino Real occupies two street bays. The left entrance
// is set in behind the projecting window with the parking notice.
import {pi} from './palette.js'
import {ash} from './calAshPlan.js'

export const shopRow=f=>f.sub(-122.724,-293.816,1.8273681174157277)
export const odoriFloor=.162,doorX=8.364,doorZ=-.814,seatWall=4.804,barWall=13.663
export const backWall=10.549,divider=9.234
const row=shopRow(ash(null)),base=row.sub(divider,0),arrival=row.sub(doorX,1.218)
export const odoriArrival=[arrival.x,arrival.z,arrival.a-pi/2]
export function odoriPoint(x,z){
 const dx=x-row.x,dz=z-row.z
 return [dx*row.u+dz*row.v,dx*row.v-dz*row.u]
}
export const odoriRoom={
 name:'Odori Sushi',x:base.x,z:base.z,a:base.a,y:odoriFloor,half:4.433,depth:backWall,
 ceiling:2.932,grid:[-736.125,2230.625,136,128,19,47],lights:[],
 contains(x,z){
  const [u,d]=odoriPoint(x,z)
  return d>(u<divider?-doorZ+.011:.074)&&d<backWall&&u>seatWall&&u<barWall
 }
}
export const paperLamps=[[5.628,2.433],[5.628,4.472],[5.628,6.511],[5.628,8.55],
 [8.513,4.45],[8.513,8.213],[11.611,1.406],[11.667,3.819],[11.667,6.263],[11.601,8.866]]
for(let [x,d] of paperLamps){
 const q=row.sub(x,-d)
 odoriRoom.lights.push([q.x,2.601,q.z,3.533,1.087,0xffd8a1,.613])
}
export const booths=[2.433,4.472,6.511,8.55]
export const boothX=5.699,boothInset=.645,boothSeat=6.102
export const barSeat=10.952,barDepths=[1.991,2.821,3.651,4.481,5.311,6.141]
export const tableHeight=.753,barHeight=1.011,stoolHeight=.721
// The shared dining plan can use the same place settings and aisle
// positions as the free Q seats. In chair coordinates +Z is forward.
export function odoriTables(b){
 const q=shopRow(ash(b)).sub(0,0,0,odoriFloor),list=[]
 for(let [id,i,side,high]of [
  ['odori-glass',0,-1,false],['odori-wave',2,-1,false],
  ['odori-counter',0,1,true],['odori-corner',5,-1,true]
 ]){
  const chair=high?q.sub(barSeat,-barDepths[i],-pi/2):q.sub(boothSeat,-booths[i]-boothInset)
  const plate=chair.sub(0,high?.481:.462,pi,high?barHeight:tableHeight)
  const p=chair.sub(-side*(high?.943:.819),.038)
  list.push({id,chair,plate,approach:[p.x,p.z],top:high?stoolHeight:.465,outside:false,side,high,
   wristDepth:high?.342:.297,wristSpread:.197,
   foot:high?.239:0,rail:high?.181:0,packOffset:high?.484:.544})
 }
 return list
}
