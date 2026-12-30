import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
import {campusFrame,campusGroup,campusPassing} from '../src/campusLife.js'
import {Crowd} from '../src/crowd.js'
import {riding,walk} from '../src/pose.js'

const model=()=>({sequence:0,design:Crowd.prototype.design})
const sim=model()
const plan=JSON.parse(readFileSync('geo/stanford/circuits.json'))
const asset=(process.env.AUTUMN_READY||'build/ready')+'/circulation.json'
const lanes=existsSync(asset)?campusGroup(sim,JSON.parse(readFileSync(asset))):null
let feet=0,wheels=0
for(const {name,points,lanes:rows}of plan){
 assert(name&&points.length>=3)
 for(const [x,z] of points)assert(Number.isFinite(x)&&Number.isFinite(z))
 for(const [n,speed] of rows){
  if(speed>3)wheels+=Math.abs(n)
  else feet+=Math.abs(n)
 }
}
assert(feet>300&&wheels>=90)
let frames=0,turn=0,dy=0
if(lanes){
 assert.equal(sim.sequence,feet+wheels)
 assert.equal(sim.r,undefined)
 const quad=lanes.filter(l=>l.name==='Quad palms')
 assert(quad.length&&quad.every(l=>!l.bike))
 for(const l of lanes){
  const actor=l.people[0],only=[{...l,people:[actor]}]
  const read=(px,pz,t)=>{
   let row=null
   campusFrame(only,px,pz,t-actor.off,(a,x,y,z,yaw,speed,run,dist)=>{
    row={a,x,y,z,yaw,speed,run,dist}
   })
   return row
  }
  const q=read(l.pos[0],l.pos[2],0)
  assert(!read(0,0,0))
  assert(q)
  let last=q
  const steps=Math.ceil(30*l.period)
  for(let k=1;k<=steps;k++){
   const p=read(last.x,last.z,k*l.period/steps)
   assert(p&&p.dist>last.dist)
   const delta=p.dist-last.dist
   const horizontal=Math.hypot(p.x-last.x,p.z-last.z)
   const vertical=Math.abs(p.y-last.y)
   const angle=Math.acos(Math.cos(p.yaw-last.yaw))
   assert(Math.abs(horizontal-delta)<.009&&vertical<.079&&angle<.131,
    l.name+' '+JSON.stringify({delta,horizontal,vertical,angle}))
   if(l.bike){
    assert(Math.abs(actor.slope)<.185&&Math.abs(actor.form.bank)<.25)
    assert.equal(actor.act,riding)
   }
   turn=Math.max(turn,angle)
   dy=Math.max(dy,vertical)
   last=p;frames++
  }
  assert(Math.abs(last.dist-l.length)<1e-6)
  assert(Math.hypot(last.x-q.x,last.z-q.z)<1e-6)
  assert(Math.cos(last.yaw-q.yaw)>.99999)
 }
}

// Let an approaching student pass a motionless player, test both
// directions at low and high refresh, and check the full re-entry.
const nav={height:()=>1,occupied:()=>false}
for(const act of [riding,walk])for(const hz of [30,60,120])for(const dir of [-1,1]){
 const speed=act===walk?1.438:6.19
 const a={act,campus:true}
 let prev,clear=9
 for(let frame=0;frame<hz*6;frame++){
  const clock=frame/hz
  const p={x:dir*(clock-3)*speed,y:1,z:0,yaw:dir===1?0:Math.PI,speed,a}
  campusPassing(nav,[p],0,0,clock,frame)
  clear=Math.min(clear,Math.hypot(p.x,p.z))
  if(prev)assert(Math.hypot(p.x-prev.x,p.z-prev.z)<(speed+1)/hz)
  a.priorTime=clock;a.priorFrame=frame
  prev=p
 }
 assert(clear>(act===walk?.78:1.02)&&Math.abs(prev.z)<.001)
}
console.log({feet,wheels,frames,turn,dy})
