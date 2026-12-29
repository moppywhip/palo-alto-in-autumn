// Walk directly toward the bin on University. Compare the same controls
// at three update rates, including the first acceleration from rest.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {delta} from '../src/walk.js'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=world.nav
const finish=[]
let turn=0,speed=0,clearance=2
for(let fps of [30,60,120]){
 const w=new Walker(world),p=w.p,f=w.follow
 f.enabled=true
 w.go({x:98.893,z:-8.322,a:0,b:.065})
 const start=Math.round(1.39*fps)
 let last=0
 for(let j=-12;j<start+Math.round(3.15*fps);j++){
  w.stepFrame(1/fps,0,+(j>=start),false)
  const time=548.22+Math.max(0,j/fps)
  world.life.frame(p.x,p.z,time,f)
  const rate=Math.abs(delta(f.yaw-last)*fps)
  last=f.yaw
  turn=Math.max(turn,Math.abs(f.yaw))
  speed=Math.max(speed,rate)
  assert.equal(p.a,0,'steering should never turn the lens')
  if(j<start)assert.equal(f.yaw,0)
  if(j>start+.3*fps)assert(f.speed>1.97,'slowed down on a clear sidewalk')
  assert(!g.occupied(p.x,p.z,.286))
  assert(g.height(p.x,p.z)>.104&&g.height(p.x,p.z+.251)>.104,'foot in the gutter')
  clearance=Math.min(clearance,Math.hypot(p.x-100.15,p.z+8.353)-.327172)
 }
 assert(p.x>105&&p.z< -8.965)
 finish.push(p.x)
}
assert(turn<.56&&speed<3.94)
assert(clearance>.347)
assert(Math.max(...finish)-Math.min(...finish)<.092)
console.log({turn,speed,clearance,finish})
