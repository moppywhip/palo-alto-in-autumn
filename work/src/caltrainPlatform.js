// @ts-check
// Use the same train pose as the doorway. The chord through the station
// is not exactly north-south, so the clearance varies along the platform.
import {paloStop,saloonPose} from './train.js'
import {trainPoint} from './caltrainRide.js'
import {carBay,carModel,platformFloor,boardingOffset} from './caltrainLayout.js'
import {abs,smooth} from './palette.js'

/** @type {{x:number,z:number}[]|undefined} */
let doors
function westPlatform(){
 if(doors)return doors
 doors=[]
 for(let j=0;j<7;j++){
  const c=saloonPose(paloStop,1,j)
  const {doorAt}=carBay(carModel(j,1))
  for(const t of [-doorAt,doorAt])
   doors.push(trainPoint(c,t,platformFloor,boardingOffset))
 }
 return doors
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
