// Exercise actual riding inputs from the station down the west side
// of the tracks. This used to hit the map boundary partway through.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {stepInTraffic} from './stepInTraffic.js'
import {withinMap} from '../src/grounding.js'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const w=new Walker(world),{p,follow}=w
follow.enabled=true
let frames=0,minEye=Infinity,peak=0,drift=0
for(const s of [-1,1])for(const hz of [60,120]){
 const a=s*Math.PI/2,x=-224.8,z=s>0?2522.48:2696.11
 w.bike=true
 w.go({x,z,a,b:0})
 let last
 for(let i=0;i<hz*24;i++){
  stepInTraffic(w,1/hz,0,1,false)
  const cam=follow.camera
  const d=Math.hypot(p.x-cam.x,p.z-cam.z)
  minEye=Math.min(minEye,d)
  if(last)peak=Math.max(peak,Math.hypot(cam.x-last.x,cam.y-last.y,cam.z-last.z)*hz)
  drift=Math.max(drift,Math.abs(p.x-x))
  assert(w.bike&&withinMap(p.x,p.z,world.data))
  last={...cam}
  frames++
  if((p.z-z)*s>173.48)break
 }
 assert((p.z-z)*s>173.47,'Boundary or obstacle at '+p.z)
}
assert(drift<.08,'Rider was deflected from the parking aisle')
assert(minEye>3.8,'Camera compressed on an open straightaway')
assert(peak<9.2,'Camera snapped along the trackside wall')
console.log({frames,drift,minEye,peak})
