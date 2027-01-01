// Cover the whole route, including the closely spaced University Avenue
// portals and high trees along Alma. A support crossing the frame must
// never retract the camera or release it a frame later.
import assert from 'node:assert/strict'
import {trainCamera,railRadius,railAim,railPitch,railYaw} from '../src/caltrainCamera.js'
import {coachPose,service,paloStop,calTrip} from '../src/train.js'
import {calStop} from '../src/caltrainPlan.js'
const {abs,hypot,sin,cos,PI}=Math
let frames=0,worst=0,minimum=Infinity,turn=0
const offset=(p,c)=>[p.x-c.x,p.y-c.y-railAim,p.z-c.z]
const step=(a,b)=>hypot(...a.map((n,i)=>n-b[i]))
for(const d of [-1,1]){
 const t0=d>0?6:81-calTrip
 for(const rate of [30,60,120]){
  let z=d>0?paloStop:calStop,prior
  for(let i=0;i<rate*calTrip;i++){
   z=service(t0+i/rate,d,z).z
   const c=coachPose(z,d,false,true),a=c.angle+railYaw(d),b=railPitch
   const q=trainCamera(c,{a,b},64),v=offset(q,c)
   assert(abs(hypot(...v)-railRadius)<1e-8)
   assert(abs(v[0]+railRadius*cos(a)*cos(b))<1e-8)
   assert(abs(v[2]+railRadius*sin(a)*cos(b))<1e-8)
   minimum=Math.min(minimum,q.y-c.y)
   if(prior)worst=Math.max(worst,step(v,prior)*rate/60)
   frames++;prior=v
  }
  assert(abs(z-(d>0?calStop:paloStop))<.001)
 }
 // Full azimuth, including the angle wrap, while dragging at 60 Hz.
 const c=coachPose(388,d,false,true)
 let prior
 for(let i=0;i<=1257;i++){
  const a=(i*.01)%(2*PI)-PI,b=-.067-.96*(.5+.5*sin(1.3*i*.01))
  const q=trainCamera(c,{a,b},47),v=offset(q,c)
  assert(abs(hypot(...v)-railRadius)<1e-8)
  assert.equal(q.fov,47)
  assert(q.y>c.y+9.9)
  if(prior)turn=Math.max(turn,step(v,prior))
  prior=v
 }
}
assert(minimum>=10&&worst<.04&&turn<.37)
console.log('Caltrain exterior camera',{frames,minimum,worst,turn})
