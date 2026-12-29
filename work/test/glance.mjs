// Check the pose the renderer receives as well as the attention controller.
// A quiet observer, a camera orbit and a full-speed encounter on University.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {passingGlance} from '../src/glance.js'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const other=world.life.crowd
const w=new Walker(world),p=w.p,f=w.follow
f.enabled=true
const dt=1/60
let last,peak=0,frames=0
function head(time){
 const [n,stream,j]=world.life.frame(p.x,p.z,time,f)
 assert(n>0&&stream[16*n-9]===5&&stream[16*n-8]===1)
 const i=stream[16*n-5]*4+12
 const angle=[j[i+8],j[i+4]]
 if(last)peak=Math.max(peak,Math.hypot(angle[0]-last[0],angle[1]-last[1])/dt)
 last=angle
 frames++
 return angle
}
for(const [stop,id,sign] of [[{x:46.13,z:-10.045,a:.035,b:.116},'theatre',1],[8,'paly',-1]]){
 w.go(stop)
 const {x,z,a,b}=p
 last=null
 for(let j=0;j<235;j++){
  w.stepFrame(dt,0,0,false)
  const [y,r]=head(77+j*dt)
  if(j===72){
   assert.equal(f.glance.target?.id,id)
   assert(f.glance.attend>.95&&y*sign>.035&&r>.147)
  }
  assert.equal(p.a,a);assert.equal(p.b,b)
  assert.equal(p.x,x);assert.equal(p.z,z)
 }
 assert(f.glance.attend<.01)
}
w.go({x:121.5,z:-8.811,a:.032,b:.022})
last=null
for(let j=0;j<=360;j++){
 p.a=.032+j*Math.PI/180
 w.stepFrame(dt,0,0,false)
 head(13+j*dt)
 assert(Math.abs(f.glance.yaw)<.592)
 if(j===100)assert(f.glance.yaw>.54)
 if(j===185)assert(Math.abs(f.glance.yaw)<.105)
 if(j===272)assert(f.glance.yaw<-.54)
}
w.go({x:102.72,z:-9.36,a:0,b:.109})
assert.equal(f.glance.target,null)
let nod=0,warm=0,turn=0,response=0
const emit=other.emitPose
other.emitPose=function(scene,a,...rest){
 if(a.greeted?.gaze===f.glance){
  let t=a.greeted.target
  assert(t.person&&t.fz<p.z)
  response=Math.max(response,this.joints[this.used+20]*-1)
 }
 emit.call(this,scene,a,...rest)
}
last=null
for(let j=-12;j<191;j++){
 w.stepFrame(dt,0,+(j>=0),false)
 head(31+Math.max(0,j*dt))
 warm=Math.max(warm,f.glance.welcome)
 turn=Math.max(turn,-f.glance.yaw)
 nod=Math.min(nod,f.glance.pitch)
}
other.emitPose=emit
assert(warm>.86&&turn>.189&&nod<-.043&&response>.24)
assert(!f.glance.hello(0,0)&&f.glance.welcome<.001)
assert(peak<3.24)
w.go({x:102.72,z:-9.36,a:0,b:.109})
const hello=()=>passingGlance(f,{},1,p.x+3,f.ground,p.z-1,Math.PI)
const real=w.g.occupied
w.g.occupied=()=>true
assert.equal(hello(),null)
assert.equal(f.glance.target,null)
w.g.occupied=real
assert.equal(passingGlance(f,{},1,p.x+3,f.ground,p.z-1,0),null)
assert.equal(f.glance.target,null)
hello()
assert(f.glance.target?.person)
console.log({frames,peak,nod,turn,warm,response})
