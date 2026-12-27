// Caltrain should run off both ends of the expanded view continuously.
// Exercise a queue at the angled grade crossing for three service cycles.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {service} from '../src/train.js'
import {gateClosed,crossX,crossZ,crossingPhase,servicePeriod,crossAxis,crossHeight} from '../src/track.js'
const data=JSON.parse(readFileSync('geo/world.json')),w=new World(data,null),g=w.nav
const lanes=w.life.traffic.filter(l=>l.rail!==null)
assert.equal(lanes.length,2)
for(let l of w.life.traffic)for(let i=0;i<l.valid.length;i++){
 const [x,z]=l.point(i)
 if(x>=-584&&x<=884&&z>=-863&&z<=1453)assert(l.valid[i],l.name+' leaves the roadway at '+[x,z])
}
let yieldFrames=0,clearFrames=0,passages=0
let gap=Infinity
for(let j=1;j<42*3*servicePeriod;j++){
 const t=j/42
 w.life.move(1/42,t,8888,8888)
 for(let d of [-1,1]){
  const z=service(t,d).z,old=service(t-1/42,d).z
  if(Math.abs(z-old)>1.2)assert(Math.min(Math.abs(z),Math.abs(old))>1210)
  if(Math.abs(z-crossZ)<103)assert(gateClosed(t))
  if((z-crossZ)*d>=0&&(old-crossZ)*d<0&&Math.abs(z-old)<1.2){
   passages++
   assert(Math.abs(crossingPhase(t))<.1)
  }
 }
 for(let lane of lanes)for(let car of lane.tracks){
  const distance=lane.side*(lane.rail-car.at)
  if(distance>14.12&&distance<16&&car.v<.051)yieldFrames++
  if(Math.abs(distance)<.16&&!gateClosed(t))clearFrames++
  if(gateClosed(t)&&crossingPhase(t)> -12.1)gap=Math.min(gap,Math.abs(distance))
 }
}
assert.equal(passages,6)
assert(gap>12&&yieldFrames>300&&clearFrames>10)
for(let dir of [-1,1])for(let v of [-6.42,6.42]){
 const x=crossX-dir*9.4,p={x,z:crossAxis(x)+v/.682}
 g.gatesDown=true
 for(let i=0;i<110;i++)g.move(p,.084*dir,.084*dir*20.46/19.08)
 assert((crossX-p.x)*dir>6.13)
 g.gatesDown=false
 for(let i=0;i<205;i++){
  g.move(p,.084*dir,.084*dir*20.46/19.08)
  const y=crossHeight(p.x,p.z)
  if(y!==null)assert(Math.abs(g.floor(p)-y)<.013)
 }
 assert((p.x-crossX)*dir>9.04)
}
console.log({passages,yieldFrames,clearFrames,gap})
