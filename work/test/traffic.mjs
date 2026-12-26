import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {signalPhase} from '../src/traffic.js'
const w=new World(JSON.parse(readFileSync('geo/world.json')),null)
const {traffic,list}=w.life
console.log(list.length,'parked,',traffic.reduce((s,l)=>s+l.tracks.length,0),'driving')
for(let l of traffic){
 let through=0,tail=0
 for(let i=0;i<l.valid.length;i++)if(!l.valid[i]){
  const [x,z]=l.point(i)
  if(x>=-584&&x<=884&&z>=-344&&z<=1453)through++
  else tail++
 }
 assert.equal(through,0,l.name+' leaves the pavement')
}
let min=1e6,bad=0,frames=0
for(let i=0;i<2500;i++){
 let time=i*.063
 w.life.frame(62,-.91,time)
 for(let l of traffic){
  for(let j=0;j<l.tracks.length;j++){
   let car=l.tracks[j],next=l.tracks[(j+1)%l.tracks.length]
   min=Math.min(min,(next.at-car.at+l.len)%l.len)
   if(!Number.isFinite(car.v+car.at))bad++
  }
 }
 assert.ok(signalPhase(time,true)===0||signalPhase(time,false)===0)
 frames++
}
assert.equal(bad,0);assert.ok(min>5.8)
console.log(frames,'updates, closest spacing in metres',min.toFixed(2))
