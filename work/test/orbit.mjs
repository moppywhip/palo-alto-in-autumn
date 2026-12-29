// A perfect sight line isolates orbit tracking from GPU load, field of
// view, geometry and traffic. The pressed mouse and a fresh camera at
// the same heading must agree even on the very first frame of a turn.
import assert from 'node:assert/strict'
import {Follow} from '../src/follow.js'
const {sin,cos,hypot,abs,atan2,PI}=Math
const signed=a=>atan2(sin(a),cos(a))
const prior=globalThis.cameraLimit
let frames=0,peak=0
try{
 globalThis.cameraLimit=()=>1
 for(const bike of [false,true])for(const hz of [30,35,60,90,120])for(const dx of [480,-480,694,-694]){
  const p={x:49.25,z:-1.3,y:1.636,a:2.89,b:.091,fov:60}
  const w={p,bike,dx:0,dz:0,height:0,g:{floor:()=>0,move(){}}}
  const camera=new Follow(w),step=dt=>({...camera.solve(dt,true)})
  let previous=step(1/hz),t=0
  for(let i=0;i<hz*2;i++){
   const dt=(i%7===1?1.7:i%7===2?.3:1)/hz
   t+=dt
   const turn=t<.4?.5-.5*cos(PI*t/.4):t<.66?1:t<1.08?.5+.5*cos(PI*(t-.66)/.42):0
   p.a=signed(2.89+.00455*dx*turn)
   p.b=.091+.11*sin(turn*2.6)
   const q=step(dt),ideal=new Follow(w).solve(dt,true)
   const error=hypot(q.x-ideal.x,q.y-ideal.y,q.z-ideal.z)
   peak=Math.max(peak,error)
   assert(error<1e-6,`orbit drifts ${error} m at ${hz} fps, bike=${bike}`)
   assert(abs(signed(q.a-ideal.a))<1e-6)
   if(t>1.08+dt)assert(hypot(q.x-previous.x,q.y-previous.y,q.z-previous.z)<1e-6,'camera coasted after release')
   previous=q;frames++
  }
 }
}finally{
 if(prior===undefined)delete globalThis.cameraLimit
 else globalThis.cameraLimit=prior
}
console.log(frames,'drag samples including pauses, ±π, reversals and dropped frames. Peak orbit error',peak)
