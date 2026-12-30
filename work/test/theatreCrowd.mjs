// A walker with a golden retriever and a queue outside Stanford Theatre
// used to force the visitor between the dog and the person with the lead.
// Sample actual positions while varying the arrival by fractions of a second.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Trail} from '../src/walk.js'
import {planPass,walkingPace} from '../src/guidePassing.js'
import {handlers} from '../src/canineRig.js'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const {life}=world,crowd=life.crowd,g=crowd.nav
const line=[[14.65,-10.25],[29.5,-10.25],[35.5,-9.5],[36.22,-10.21]]
let frames=0,dog=8,handler=8,queue=8,close=0
function check(hz,time,bike){
 const dt=1/hz,pace=bike?8.4:3.22
 const trail=new Trail(line,{}),p={x:line[0][0],z:line[0][1]}
 const w={bike,p,guiding:true,trail,speed:pace,g}
 for(const {a} of crowd.outings)a.dog.follow=null
 crowd.frameNo+=5
 let met=false
 for(let n=0;!trail.finished&&n<hz*13;n++){
  life.passers.length=0;life.count=0
  const t=time+n*dt
  crowd.update(life,p.x,p.z,t,dt,{active:true,w,speed:w.speed,omega:1,yaw:0})
  for(const {a} of crowd.outings){
   const q=a.dog.follow
   if(q?.time!==t||a.priorFrame!==crowd.frameNo||Math.hypot(a.lastX-p.x,a.lastZ-p.z)>5)continue
   assert(handlers.includes(a.k))
   met=true
   handler=Math.min(handler,Math.hypot(a.lastX-p.x,a.lastZ-p.z))
   for(const d of [-.256,0,.256]){
    const x=q.x+d*a.dog.s*Math.cos(q.yaw),z=q.z+d*a.dog.s*Math.sin(q.yaw)
    dog=Math.min(dog,Math.hypot(p.x-x,p.z-z))
   }
  }
  for(const q of life.passers){
   if(q.r>=.24)queue=Math.min(queue,Math.hypot(q.x-p.x,q.z-p.z))
  }
  const last=w.speed,target=Math.min(pace,1.2+trail.left*1.45)
  const next=last+(1-Math.exp(-5.34*dt))*(target-last)
  planPass(trail,g,p,life.passers,next,bike,dt)
  w.speed=walkingPace(trail,g,p,life.passers,next,dt,last,bike)
  trail.advance(g,p,dt*w.speed)
  frames++
 }
 assert(trail.finished)
 if(met)close++
}
for(let hz of [30,60,120]){
 for(let time of [513.936,514.05,514.248,514.638,514.872,515.55])check(hz,time,false)
 for(let time of [517.524,517.584,517.593,518.421])check(hz,time,true)
}
console.log({close,frames,dog,handler,queue})
assert.equal(close,30)
assert(dog>.55&&handler>.55&&queue>.54)
