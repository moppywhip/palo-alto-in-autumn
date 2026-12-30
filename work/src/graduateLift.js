// The hotel has two public landings. The same pair of jambs, car and
// swept door coordinates are used on both sides of the ride.
import {abs} from './palette.js'
import {beginRide,ride,carParts} from './expressLift.js'

export const liftX=474.294,liftZ=22.617,landingX=475.314,lowerY=.162,upperY=22.568
export const terraceName='President’s Terrace',carName='Graduate Palo Alto · Elevator'
export const liftKeys=[144,145,146,147]
const enterX=474.658,releaseX=475.741
const hotel={x:liftX,z:liftZ,heading:0,pitch:.407,lower:lowerY,upper:upperY,
 closeAt:.687,moveAt:1.424,stopAt:6.427,openAt:6.719,doneAt:7.47}

// Both thresholds are flush. The nibs leave the same aperture as the
// visible sliding doors. There is space inside to turn to face the exit.
export function shaftWalls(rect){
 rect(473.193,21.497,473.476,23.763)
 rect(473.29,21.494,475.155,21.897)
 rect(473.29,23.335,475.171,23.764)
 rect(475.082,21.472,475.464,22.006)
 rect(475.082,23.228,475.464,23.761)
}

export function resetLift(w,up=false){
 w.liftGeneration=(w.liftGeneration||0)+1
 w.liftLock=false
 w.p.terrace=!!up
 w.p.lift=null
}
export function inCar(p){
 return !!p.lift||p.x<475.583&&p.x>473.302&&abs(p.z-liftZ)<.895
}
export function board(w){
 const p=w.p
 if(w.liftLock){
  if(p.x>releaseX||abs(p.z-liftZ)>1.062)w.liftLock=false
  else if(!(w.guiding&&p.terrace))return
 }
 if(p.x>enterX||p.x<473.493||abs(p.z-liftZ)>.531)return
 if(w.guiding&&!p.terrace)return
 const up=!p.terrace
 p.terrace=up
 beginRide(w,up,up?lowerY:upperY,up?'7  ·  President’s Terrace':'1  ·  Graduate lobby')
}
export function carry(w,dt,photo=false){
 ride(w,dt,photo,hotel)
}

export function liftActors(scene,w,px,pz,time){
 if(abs(px-liftX)>56||abs(pz-liftZ)>56||scene.count+8>2048){
  scene.previousLift=null
  return
 }
 const p=w?.p,r=p?.lift
 const y=r?r.y:p?.terrace?upperY:lowerY
 const emit=carParts(scene,'previousLift',w,y,time)
 emit(144,liftX,y,liftZ)
 for(let [x,h]of [[475.261,lowerY],[475.261,upperY],[475.153,y]]){
  const gap=h===y?(r?r.gap:1):0
  for(let d of [-1,1])emit(d<0?145:146,x,h,liftZ+d*(.315+.624*gap))
 }
 const level=(y-lowerY)/(upperY-lowerY)
 emit(147,475.088,y,liftZ+(level-.5)*.686)
}
