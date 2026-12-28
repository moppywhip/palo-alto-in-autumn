// The hotel has two public landings. The same pair of jambs, car and
// swept door coordinates are used on both sides of the ride.
import {smooth,mix,cos,sin,abs,clamp} from './palette.js'

export const liftX=474.294,liftZ=22.617,landingX=475.314,lowerY=.162,upperY=22.568
export const terraceName='President’s Terrace',carName='Graduate Palo Alto · Elevator'
export const liftKeys=[144,145,146,147]
const enterX=474.658,releaseX=475.741
const closeAt=.687,moveAt=1.424,stopAt=6.427,openAt=6.719,doneAt=7.47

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
 p.lift={up,x:p.x,z:p.z,a:p.a,b:p.b,t:0,y:up?lowerY:upperY,gap:1}
 w.velocity=0;w.endLook=0;w.lookWait=0
 w.notice=up?'7  ·  President’s Terrace':'1  ·  Graduate lobby'
 w.resetSpeed()
}
export function carry(w,dt,photo=false){
 const p=w.p,r=p.lift
 r.t+=dt
 const a=smooth(0,closeAt,r.t)
 p.x=mix(r.x,liftX,a);p.z=mix(r.z,liftZ,a)
 r.gap=1-smooth(closeAt,moveAt-.107,r.t)+smooth(openAt,doneAt,r.t)
 // A short acceleration and deceleration ramp gives a constant-speed
 // middle interval and zero velocity while the doors are in motion.
 const u=clamp((r.t-moveAt)/(stopAt-moveAt)),k=.227
 const s=u<k?u*u/(2*k*(1-k)):u>1-k?1-(1-u)**2/(2*k*(1-k)):(u-k*.5)/(1-k)
 r.y=mix(lowerY,upperY,r.up?s:1-s)
 // Turn to the doors on the way up or down. Looking around manually
 // takes over for the rest of this ride.
 if(w.lookWait>0||photo)r.look=true
 if(!r.look){
  const t=smooth(.147,2.911,r.t),d=Math.atan2(sin(-r.a),cos(-r.a))
  p.a=r.a+t*d
  // The express light runs over the doors. Raise the gaze to follow
  // it in transit, settle back as the threshold comes into sight.
  p.b=mix(r.b,.021,t)+.407*smooth(1.326,2.855,r.t)*(1-smooth(5.491,6.935,r.t))
 }
 w.height=r.y;p.y=r.y+(w.bike?1.759:1.636)
 if(r.t>=doneAt){
  p.lift=null
  w.liftLock=true
 }
 w.velocity=0;w.footfall=false
 w.follow.solve(dt,false)
}

// Six sliding leaves share two meshes. Use the preceding *rendered*
// positions, or the current ones after a jump, a missed frame or a new
// viewer. No pose is shared across street-life instances.
export function liftActors(scene,w,px,pz,time){
 if(abs(px-liftX)>56||abs(pz-liftZ)>56||scene.count+8>2048){
  scene.previousLift=null
  return
 }
 const p=w?.p,r=p?.lift
 const y=r?r.y:p?.terrace?upperY:lowerY
 const previous=scene.previousLift
 const old=previous&&previous.w===w&&previous.generation===w?.liftGeneration&&
  time>=previous.time&&time-previous.time<.391&&abs(y-previous.y)<2.957?previous.xyz:null
 const xyz=[]
 const emit=(key,x,h,z)=>{
  const i=xyz.length,prior=old||[x,h,z],j=old?i:0
  scene.push(key,x,h,z,0,0xffffff,1,7,0,0,0,0,prior[j],prior[j+1],prior[j+2],0)
  xyz.push(x,h,z)
 }
 emit(144,liftX,y,liftZ)
 for(let [x,h]of [[475.261,lowerY],[475.261,upperY],[475.153,y]]){
  const gap=h===y?(r?r.gap:1):0
  for(let d of [-1,1])emit(d<0?145:146,x,h,liftZ+d*(.315+.624*gap))
 }
 const level=(y-lowerY)/(upperY-lowerY)
 emit(147,475.088,y,liftZ+(level-.5)*.686)
 scene.previousLift={time,w,generation:w?.liftGeneration,y,xyz}
}
