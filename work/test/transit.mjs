import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {service,railTraffic} from '../src/train.js'
import {trackX,railZone,platformGrade} from '../src/track.js'
import {places,paly} from '../src/places.js'
const w=new World(JSON.parse(readFileSync('geo/world.json')),null),g=w.nav
const walker=new Walker(w)
const platforms=[{x:-226.784,z:70.33},{x:-206.637,z:-53.9},{x:-228.56,z:-71.789}]
for(let pos of platforms){
 const {x,z}=pos
 for(let dest of [places[0],paly,places.at(-1)]){
  for(let [start,end] of [[pos,dest],[dest,pos]]){
   let t=walker.planner.build(start,end)
   assert.ok(t)
   let p={...start},i=0
   while(!t.finished&&i++<2e4){
    t.advance(g,p,.159)
    if(!p.cut&&railZone(p.x,p.z)&&Math.abs(p.z-1404)>6)assert.fail('Walked onto track')
    if(t.stalled>.8){console.log('Stalled',p,t.line.slice(t.index-1,t.index+3));break}
   }
   console.log([start.x,end.x].join(' to '),t.finished,Math.round(t.total))
   if(!t.finished)process.exitCode=1
  }
 }
}
let maxError=0
for(let d of [-1,1]){
 let last=null
 for(let t=0;t<343;t+=.05){
  let train=service(t,d)
  if(last&&(train.z>=-692&&train.z<1785||last.z>=-692&&last.z<1785))assert.ok(Math.abs(train.z-last.z)<1.12,'Visible train skipped')
  last=train
  if(train.door>.01)assert.equal(train.v,0)
  let x=trackX(train.z,d)
  let scene={push(key,x,y,z,a,color,scale,kind,pitch,k,speed){
   if(Math.abs(z-train.z)<13&&Math.abs(x-trackX(z,d))<2){
    assert.ok(Math.abs(Math.sin(a))>.97)
    maxError=Math.max(maxError,Math.abs(x-trackX(z,d)))
   }
  }}
  railTraffic(scene,x,train.z,t)
 }
}
console.log('Max curve discrepancy',maxError)
assert.ok(maxError<.084)
