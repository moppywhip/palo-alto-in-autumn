import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {location,excursion} from '../src/sidewalk.js'
import {position,followLead} from '../src/dogWalks.js'
import {rigs,handlers,leadKey} from '../src/canineRig.js'
import {upperPavement} from '../src/creekLife.js'
import {Stride} from '../src/pose.js'
const w=new World(JSON.parse(readFileSync('geo/world.json')),null),c=w.life.crowd,g=w.nav
assert.equal(c.outings.length,24)
assert.equal(c.outings.filter(q=>q.way.tag==='bridge').length,2)
let frames=0,samples=0,passes=0,slow=0,missing=0,close=0
for(const [i,{a,way}]of c.outings.entries()){
 assert(handlers.includes(a.k)&&a.leash.k===leadKey&&a.support.lead)
 const size=rigs[a.dog.index].size*a.dog.s
 const point=t=>{
  const [u,d,v,h]=excursion(a,t),[x,y,z,rot]=location(way.path,a.start+u,d*a.lane*v)
  return [x,y,z,rot+Math.PI*h,v]
 }
 let prev
 const period=2*(a.length/a.speed+a.hold+.573)
 // A handler can pause next to an arcade column. Test short and
 // long animation steps over the same complete out-and-back.
 for(const dt of [.055,1/30,1/60]){
  prev=null
  a.dog.follow=null
  for(let t=0;t<period;t+=dt){
   const [x,y,z,yaw,v]=point(t),target=position(g,x,y,z,yaw,t,a)
   assert(target)
   const p=followLead(g,a,x,y,z,target,t,v,0)
   for(const f of [-.306,0,.354]){
    const u=p.x+Math.cos(p.yaw)*f*size,b=p.z+Math.sin(p.yaw)*f*size
    assert(!g.occupied(u,b,.137*size)&&!g.inside(u,b))
    assert(Math.abs(p.y-upperPavement(g,{x:u,z:b}))<.14)
    samples++
   }
   const gap=Math.hypot(x-p.x,z-p.z)
   assert(gap<1.17&&gap>.367)
   if(prev)assert(Math.hypot(p.x-prev.x,p.z-prev.z)<2.57*dt)
   if(p.motion<.1)slow++
   prev=p
   frames++
  }
 }
 // Drive the actual crowd at a walking pace, including the allowance
 // for a player and passing pedestrians in the same stretch of sidewalk.
 prev=null
 for(let j=0;j<96;j++){
  const time=33+j/17,[x,,z,a0]=point(time)
  const nearby=[],px=x-Math.cos(a0)*3.3,pz=z-Math.sin(a0)*3.3
  c.update({count:0,push(k,x,y,z,yaw,color,s,kind,prior,fade,velocity,joint){
   if(Math.abs(x-px)>8||Math.abs(z-pz)>8)return
   if(k!==leadKey)nearby.push({k,x,z})
   else{
    assert(joint*4+Stride<=c.used+Stride)
    assert(c.joints.subarray(joint*4,joint*4+Stride).every(Number.isFinite))
   }
  }},px,pz,time,1/17)
  if(a.dog.priorFrame!==c.frameNo||a.leash.priorFrame!==c.frameNo){missing++;continue}
  const {lastX:X,lastZ:Z}=a.dog
  if(prev)assert(Math.hypot(X-prev[0],Z-prev[1])<.152)
  const other=nearby.filter(p=>Math.hypot(X-p.x,Z-p.z)<.334)
  if(other.length>1)close++
  passes++
  prev=[X,Z]
 }
}
console.log({frames,samples,slow,passes,missing,close})
assert.equal(missing,0)
assert.equal(close,0)
assert(slow>300)
