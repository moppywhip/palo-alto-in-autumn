// Drive the same third-person motor used in the app. Check the approach
// and actual distance spent on the path as well as the final coordinates.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {stepInTraffic} from './stepInTraffic.js'
import {places} from '../src/places.js'
import {nearTrail} from '../src/trackWalk.js'
import {villageLocal} from '../src/villagePlan.js'
import {local,soffit,span} from '../src/homerPlan.js'

const g=new World(JSON.parse(readFileSync('geo/world.json')),null),w=new Walker(g)
const f=w.follow,p=w.p,cam=f.camera
f.enabled=true
const tick=()=>stepInTraffic(w,1/30,0,0,false,2)
let count=0,cases=0,shown=0,steps=0,bridge=0
for(const id of ['theatre','path','station','tunnel','whole','bells','gates','macarthur']){
 const k=places.findIndex(a=>a.id===id)
 assert(k>=0)
 w.go(k);tick()
 assert.equal(w.shot?.id,id)
 if(id==='macarthur'||id==='station')assert.equal(w.place,places[k].name)
 assert.equal(!!p.cut,!!places[k].under)
 for(const [a,b] of [[k,9],[9,k]]){
  w.go(a)
  w.bike=a===9
  assert.equal(w.guide(b),1)
  const guide=w.trail
  let meters=0,through=0,frames=0
  while(w.guiding&&frames++<12000){
   const {x,z}=p
   tick()
   const dist=Math.hypot(p.x-x,p.z-z)
   if(nearTrail(p.x,p.z))meters+=dist
   const [u,v]=villageLocal(p.x,p.z)
   if(u>=222.695&&u<=228&&v> -35.69&&v< -4.74){
    through+=dist;steps++
    if(f.visibility>.76)shown++
   }
   const [s,t]=local(cam.x,cam.z)
   if(p.cut&&s>1&&s<span-1&&Math.abs(t)<2.679){
    assert(cam.y<soffit-.041,'Roof at '+[s,t,cam.y]);bridge++
   }
   assert([cam.x,cam.y,cam.z,cam.a,cam.b].every(Number.isFinite))
   if(w.guiding)assert.equal(w.trail===guide,true,'Unplanned detour on '+[a,b,p.x,p.z])
   count++
  }
  assert.equal(w.arrival?.id,places[b].id)
  assert(Math.hypot(p.x-places[b].x,p.z-places[b].z)<.09)
  if(!['gates','macarthur'].includes(id)){
   assert(meters>(['whole','tunnel'].includes(id)?140:517),'Rail path distance '+[a,b,meters])
   assert(through>30,'Village passage '+[a,b,through])
  }
  cases++
 }
}
console.log({cases,count,steps,shown,bridge})
assert(bridge>=120&&shown>.77*steps)
