// These patrons use their own stable clothing, pose phases and identities.
// Changing station attendance never advances a neighbourhood crowd seed.
import {pi,hypot,abs} from './palette.js'
import {phone,coffee,looking} from './pose.js'
import {coachGroup} from './shuttleSeats.js'
import {trainPoint} from './caltrainRide.js'
import {coachFloor,upperFloor,windowSide,windowPlace,lowerRows,upperBankAt,bikeCar,accessibleCar} from './caltrainLayout.js'
import {calOffset} from './calUnderCuts.js'

const waiting=[
 [-200.913,2512.27,.61,coffee,38,0x73433d],
 [-200.633,2524.39,-.87,looking,29,0x3f565a],
 [-201.61,2542.62,.19,phone,36,0x66405e],
 [-200.47,2552.48,-.311,looking,25,0xc06e37],
 [-200.65,2573.27,.43,phone,37,0x335069],
 [-201.322,2580.381,-.164,coffee,39,0x956452],
 [-200.31,2599.263,-.92,looking,24,0x3d5555],
 [-200.488,2614.415,-.162,phone,36,0xa46a34],
 [-201.113,2634.077,-.83,looking,31,0x35445e],
 [-200.646,2651.373,.11,phone,37,0x824345],
 [-185.825,2511.491,2.584,looking,22,0x765758],
 [-186.294,2542.72,3.412,phone,36,0xa1603c],
 [-186.084,2553.023,2.463,looking,27,0x67465a],
 [-187.168,2584.711,3.487,coffee,39,0x415063],
 [-187.442,2597.365,3.217,phone,37,0xb16636],
 [-187.858,2611.253,2.414,looking,35,0x315e59],
 [-186.404,2625.525,3.61,phone,36,0x463c50],
 [-186.723,2645.864,2.736,coffee,38,0x734c3a],
 [-186.561,2662.217,3.016,looking,21,0x3e5569]
]
export function stationPassengers(crowd){
 const g=crowd.nav
 for(const [i,[x,v,a,act,k,c]] of waiting.entries()){
  const z=v+calOffset,y=.455
  if(g.occupied(x,z,.467)||g.inside(x,z)||abs(g.floor({x,z})-y)>.01)continue
  if(g.seatRows?.some(q=>hypot(x-q.x,z-q.z)<1.33))continue
  const s=.956+(i*3%7)*.013
  crowd.static.push({x,y,z,a,act,k,c,s,index:54370+i,phase:i*2.577%6.28,delta:i*.725%1})
 }
}
// Keep the two lower walk-up pairs and all four upper window tables
// available. The remaining riders sit above and below the same axles.
const low=[
 [-lowerRows[2][0],-windowSide,-1,coachFloor],
 [lowerRows[0][0],-windowSide,-1,coachFloor],
 [lowerRows[1][0],windowSide,1,coachFloor]
]
const centre=low.concat([[windowPlace,-windowSide,1,coachFloor],[-windowPlace,-windowSide,-1,coachFloor]])
// Use only untabled rows. Keeping both halves of a table vacant also
// keeps the window-seat transition clear of passing heads and hands.
const patterns=[
 [[1,-1,-1],[2,1,1],[0,1,1]],
 [[0,-1,-1],[1,1,1],[2,-1,1],[1,1,1,.641]],
 [[2,1,-1],[0,1,-1],[1,-1,1],[2,-1,1]]
]
const layouts=new Map()
export function occupants(key,j){
 const id=key*10+j
 if(!layouts.has(id)){
  const lower=key===bikeCar?[]:key===accessibleCar?low.slice(0,2):j===3?centre:low
  const upstairs=patterns[j%patterns.length].map(([index,side,end,l=windowSide])=>{
   const [x,d]=upperBankAt(key,side*end).free[index]
   return [x*end,l*side,d*end,upperFloor]
  })
  layouts.set(id,lower.concat(upstairs))
 }
 return layouts.get(id)
}
export function trainPassengers(scene,place,seated,colors){
 if(!scene.railCabins?.length)return
 const sets=scene.railRiders??=[]
 for(const c of scene.railCabins){
  // Calling the next train leaves the visible departure in place.
  // Its replacement stays beyond the passenger radius until it clears.
  const k=(c.j===3?0:c.j<3?c.j+1:c.j)*2+(c.d<0?1:0)
  const seats=occupants(c.key,c.j)
  const riders=sets[k]??=coachGroup(k+4,seated,colors,seats.length)
  for(const [i,[t,l,s,floor]] of seats.entries()){
   const {a}=riders[i],p=trainPoint(c,t,floor,l)
   a.index=55380+k*10+i
   a.support.raise=.488/a.s-.465
   a.support.window=Math.sign(l)*s
   place(a,p.x,p.y,p.z,c.angle+(s<0?pi:0),0,0,0,1.34)
  }
 }
}
