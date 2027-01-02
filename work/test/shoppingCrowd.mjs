// Follow the window shoppers down Garden Walk. The old fixed palette
// filled up on faraway customers before the people being passed on foot.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
import {Walker} from '../src/walker.js'
import {Stride} from '../src/pose.js'
import {angle,pos} from '../src/stanfordMall/axis.js'

setPrinter(()=>[0,0,1,1])
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const life=world.life,crowd=life.crowd,rider=new Walker(world)
const emit=crowd.emitPose
const seen=new Map()
crowd.emitPose=function(scene,actor,...args){
 assert(!seen.has(actor),'duplicate person in the same frame')
 const slot=this.used,offset=scene.count*16
 emit.call(this,scene,actor,...args)
 seen.set(actor,{slot,offset,history:this.used-slot===2*Stride})
}
let peak=0,nearest=0,visible=0,history=0,people=0,missing=0
let last=new Map(),frame=0
// Deliberately vary distance and turn back on the same shops. Crossing
// the 49 metre solver boundary changes insertion order but never identity.
for(const dx of [-88,-99,-112,-124,-136,-144,-152,-160,-175,-186,-196,-179,-151,-130,-107]){
 const [x,z]=pos(dx,6.94)
 rider.go({x,z,a:(dx< -174?0:Math.PI)+angle,b:.11})
 rider.bike=true
 rider.follow.enabled=true
 for(let i=0;i<3;i++){
  const dt=1/60,t=36.09+dt*frame++
  rider.stepFrame(dt,0,.738,false,1,false)
  seen.clear()
  const {x:px,z:pz}=rider.p
  const [count,stream,joints,used]=life.frame(px,pz,t,rider.follow)
  const info=' at '+[dx,i]
  assert(count*16<=stream.length&&used<=joints.length,info)
  assert.equal(stream[(count-1)*16],65,'rider missing'+info)
  peak=Math.max(peak,used/Stride)
  people=Math.max(people,count)
  const current=new Map()
  for(const a of crowd.static){
   const dist=Math.hypot(a.x-px,a.z-pz)
   if(dist>=115.99)continue
   visible++
   if(dist<9)nearest++
   const hit=seen.get(a)
   if(!hit){missing++;continue}
   const {slot,offset,history:paired}=hit
   assert.equal(stream[offset+7],5)
   assert.equal(stream[offset+11]*4,slot)
   assert(Math.hypot(a.x-stream[offset+1],a.z-stream[offset+3])<.002)
   if(dist>=40.99)continue
   assert(paired,'lost a nearby pose pair'+info)
   const old=last.get(a)
   if(old){
    assert.deepEqual(joints.subarray(slot+Stride,slot+2*Stride),old,'lost pose history'+info)
    history++
   }
   current.set(a,joints.slice(slot,slot+Stride))
  }
  last=current
 }
}
console.log({frame,peak,people,nearest,visible,history,missing})
assert.equal(missing,0,'a shop visitor was omitted from the actor stream')
assert(peak>1024&&nearest>25&&history>2500)
