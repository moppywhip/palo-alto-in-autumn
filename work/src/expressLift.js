// Both elevators stop before either set of doors can open. Timings
// are seconds from crossing the inner threshold, independent of FPS.
import {smooth,mix,sin,cos,clamp,abs} from './palette.js'

export function beginRide(w,up,origin,message,tower=false){
 const p=w.p
 p.lift={up,x:p.x,z:p.z,a:p.a,b:p.b,t:0,y:origin,gap:1,tower}
 w.velocity=0;w.endLook=0;w.lookWait=0
 w.footfall=false;w.notice=message
 w.resetSpeed()
}

export function ride(w,dt,photo,car){
 const p=w.p,r=p.lift
 const {x,z,heading,lower,upper,closeAt,moveAt,stopAt,openAt,doneAt}=car
 r.t+=dt
 const a=smooth(0,closeAt,r.t)
 p.x=mix(r.x,x,a);p.z=mix(r.z,z,a)
 r.gap=1-smooth(closeAt,moveAt-.107,r.t)+smooth(openAt,doneAt,r.t)
 const u=clamp((r.t-moveAt)/(stopAt-moveAt)),k=.227
 const s=u<k?u*u/(2*k*(1-k)):u>1-k?1-(1-u)**2/(2*k*(1-k)):(u-k*.5)/(1-k)
 r.y=mix(lower,upper,r.up?s:1-s)
 if(r.t>=stopAt)r.y=r.up?upper:lower
 // The express light runs over the doors. Turn towards it, then
 // lower the gaze to the landing. Looking around takes precedence.
 if(w.lookWait>0||photo)r.look=true
 if(!r.look){
  const t=smooth(.147,2.911,r.t),turn=heading-r.a
  p.a=r.a+t*Math.atan2(sin(turn),cos(turn))
  p.b=mix(r.b,.021,t)+car.pitch*smooth(1.326,2.855,r.t)*(1-smooth(stopAt-.936,openAt+.216,r.t))
 }
 if(r.tower)p.campusGround=r.y
 w.height=r.y;p.y=r.y+(w.bike?1.759:1.636)
 if(r.t>=doneAt){
  p.lift=null
  w.liftLock=r.tower?'tower':true
 }
 w.velocity=0;w.footfall=false
 w.follow.solve(dt,false)
}

// Motion vectors use the preceding rendered positions. Begin a fresh
// history when the viewer changes, or after a cut or a stall.
export function carParts(scene,id,w,y,time,angle=0){
 const previous=scene[id],generation=w?.liftGeneration
 const old=previous&&previous.w===w&&previous.generation===generation&&
  time>=previous.time&&time-previous.time<.391&&abs(y-previous.y)<2.957?previous.xyz:null
 const xyz=[]
 scene[id]={time,y,w,generation,xyz}
 return (key,x,h,z)=>{
  const i=xyz.length,prior=old||[x,h,z],j=old?i:0
  scene.push(key,x,h,z,angle,0xffffff,1,7,0,0,0,0,prior[j],prior[j+1],prior[j+2],angle)
  xyz.push(x,h,z)
 }
}
