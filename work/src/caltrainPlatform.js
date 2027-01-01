// @ts-check
// Use the same train pose as the doorway. The chord through the station
// is not exactly north-south, so the clearance varies along the platform.
import {paloStop,saloonPose} from './train.js'
import {calStop} from './caltrainPlan.js'
import {trainPoint} from './caltrainRide.js'
import {carBay,carModel,platformFloor,boardingOffset,accessibleCar,bikeCar} from './caltrainLayout.js'
import {abs,smooth} from './palette.js'

/** @param {number} z @param {number} d */
function platform(z,d){
 const doors=[]
 for(let j=0;j<7;j++){
  const c=saloonPose(z,d,j),key=carModel(j,d)
  const {doorAt}=carBay(key)
  for(const t of [-doorAt,doorAt]){
   const p=trainPoint(c,t,platformFloor,boardingOffset)
   doors.push({...p,c,t,key})
  }
 }
 return doors
}
/** @type {ReturnType<typeof platform>|undefined} */
let west
function westPlatform(){
 if(!west)west=platform(paloStop,1)
 return west
}

// Third and sixth car from the north. One assistance area beside the
// accessible car on each platform, with a passage toward the tactile edge.
export function boardingMarks(){
 const marks=[]
 for(const z of [paloStop,calStop])for(const d of [-1,1]){
  for(const {t,c,key} of platform(z,d)){
   const bike=key===bikeCar
   if(!bike&&(key!==accessibleCar||d*t>=0))continue
   // The lamp bases narrow the strip beside the subway in Palo Alto.
   const reach=bike?(z===paloStop?3.071:3.226):4.159
   const p=trainPoint(c,t,platformFloor,reach)
   const width=bike?2.049:1.856,depth=bike?.376:.858
   marks.push({...p,a:c.angle,bike,reach,width,depth})
  }
 }
 return marks
}

// Keep the through path on the landward side of the boarding queue.
// The path planner samples the fixed benches, subway walls and poles,
// and smoothly joins successive clear sections before anyone walks.
/** @param {number} x @param {number} z */
export function boardingSpace(x,z){
 for(const door of westPlatform()){
  const gap=abs(z-door.z)
  if(gap<3.81)return x>door.x+.99-1.93*smooth(3.81,1.637,gap)
 }
 return false
}

/** @param {number} z */
export function platformQueue(z){
 for(const door of westPlatform()){
  if(abs(z-door.z)<1.45)return door.z+(z<door.z?-1.715:1.715)
 }
 return z
}
