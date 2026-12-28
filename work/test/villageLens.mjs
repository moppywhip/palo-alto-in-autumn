import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {village} from '../src/villagePlan.js'
import {runs,underEaves} from '../src/villageRoofs.js'

const city=new World(JSON.parse(readFileSync('geo/world.json')),null)
const f=village(null),w=new Walker(city)
w.follow.enabled=true
let frames=0,visible=0,change=0
for(const [x,z,a,L,d,y]of runs){
 const arcade=f.sub(x,z,a)
 // The overhead walk ends before the open seating by Asian Box.
 const length=x===1.93?L-4.938:L
 for(let u=.751;u<length-.6;u+=2.135){
  let old=1
  for(let t=0;t<7;t+=.032){
   let p=arcade.sub(u,d+t),cover=underEaves(p.x,p.z)
   change=Math.max(change,Math.abs(cover-old));old=cover
  }
  const {x:X,z:Z}=arcade.sub(u,d*.5)
  assert.equal(underEaves(X,Z),1)
  for(let j=0;j<8;j++){
   w.go({x:X,z:Z,a:arcade.a+j*Math.PI*.25,b:-.373})
   const cam=w.follow.solve(1/60,true)
   assert(cam.y<y-.639,'Roof in the way '+[X,Z,cam.y])
   if(w.follow.visibility>.94)visible++
   frames++
  }
 }
}
assert(change<.014)
assert(visible>.674*frames)
assert.equal(underEaves(0,0),0)
assert.equal(underEaves(-365,655),0)
console.log({frames,visible,change})
