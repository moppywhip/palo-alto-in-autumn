// Heading to the Stanford Theatre, the east end of the underpass
// still counts as a cut until the rider leaves the flat apron.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Trail} from '../src/walk.js'
import {planPass} from '../src/guidePassing.js'
import {passageAt} from '../src/under.js'
const g=new World(JSON.parse(readFileSync('geo/world.json')),null).nav
const visitor={x:-97.27417,y:.148,z:-10.52742,r:.30462,fx:0,fz:0}
const straight=[[-135.5,-9.5],[-81.5,-10.25]]
let gap=5,trips=0
for(const hz of [24,30,60,90,120])for(const speed of [1.8,3.22,8.4,12.2]){
 const [x,z]=straight[0],p={x,z,cut:passageAt(x,z)}
 const path=new Trail(straight,{}),dt=1/hz
 let near=5
 for(let frame=0;!path.finished;frame++){
  assert(frame<hz*40)
  const list=Math.hypot(p.x-visitor.x,p.z-visitor.z)<7.3?[visitor]:[]
  planPass(path,g,p,list,speed,speed>7,dt)
  path.advance(g,p,speed*dt)
  const d=Math.hypot(p.x-visitor.x,p.z-visitor.z)
  if(d<4)assert(Math.abs(g.floor(p)-visitor.y)<.079,'left the sidewalk')
  near=Math.min(near,d)
 }
 assert(near>=.655,JSON.stringify({speed,hz,near}))
 gap=Math.min(gap,near)
 trips++
}
console.log({trips,gap})

// A person directly above on the platform must neither make the bike
// swerve nor prevent it from passing a second person below.
for(const below of [false,true]){
 const line=new Trail([[-218,-9.5],[-204,-9.5]],{})
 const p={x:-218,z:-9.5,cut:passageAt(-218,-9.5)}
 const platform={...visitor,x:-211.86,z:-9.54}
 const tunnel={...platform,y:g.floor(p)}
 assert(tunnel.y< -5)
 let offset=0,near=100
 for(let frame=0;!line.finished;frame++){
  assert(frame<180)
  planPass(line,g,p,below?[platform,tunnel]:[platform],8.4,true,1/60)
  line.advance(g,p,8.4/60)
  assert(Math.abs(g.floor(p)-tunnel.y)<.06)
  offset=Math.max(offset,Math.abs(p.z+9.5))
  near=Math.min(near,Math.hypot(p.x-tunnel.x,p.z-tunnel.z))
 }
 if(below)assert(near>.65)
 else assert(offset<.001)
}
