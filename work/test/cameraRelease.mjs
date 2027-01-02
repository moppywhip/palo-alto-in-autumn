import assert from 'node:assert/strict'
import {Follow} from '../src/follow.js'

// A short clear stretch between display cases must be long enough to
// bring a faded walker back into view. Opening onto a whole street
// should take longer. Measure the move itself as well as the endpoint.
function release(hz,start,end){
 const f=new Follow({p:{x:0,z:0,a:0},g:{floor:()=>0}})
 f.arm=start
 let first=Infinity,peak=0,speed=0,acceleration=0
 for(let i=1;i<=2*hz;i++){
  const previous=f.arm
  f.adjustArm(1/hz,end,end,end)
  assert(f.arm>=previous-1e-9&&f.arm<=end)
  if(f.arm>1.068)first=Math.min(first,i/hz)
  const next=(f.arm-previous)*hz
  acceleration=Math.max(acceleration,Math.abs(next-speed)*hz)
  peak=Math.max(peak,next)
  speed=next
 }
 assert(Math.abs(f.arm-end)<.00002)
 // A moving obstacle can still close the gap in a single frame.
 f.adjustArm(1/hz,start,start,start)
 assert.equal(f.arm,start)
 assert.equal(f.reel,0)
 return {first,peak,acceleration}
}

for(const hz of [24,30,40,48,50,60,72,80,90,100,120,144]){
 const door=release(hz,.662,1.297)
 assert(door.first<.18+1/hz&&door.peak<4&&door.acceleration<120,JSON.stringify({hz,door}))
 const street=release(hz,.66,3.61)
 assert(street.peak<9.3&&street.acceleration<195,JSON.stringify({hz,street}))
}
