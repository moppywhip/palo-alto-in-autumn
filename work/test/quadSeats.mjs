// Use the campus registry, with the same condition as the native game.
import assert from 'node:assert/strict'
import plan from '../geo/stanford/quad-seats.json' with {type:'json'}
globalThis.stanfordDistrict=true
const {quadVisitors}=await import('../src/quadSeats.js')
const {openSeats,nearBench}=await import('../src/benches.js')
const {Crowd}=await import('../src/crowd.js')
const {people,shoulders}=await import('../src/person.js')
const {seated,pose,Stride}=await import('../src/pose.js')
const nav={floor:p=>p.campusGround,inside:()=>false,occupied:()=>false}
const original=()=>{throw Error('Shared crowd seed changed')}
const crowd={r:original,sequence:0,design:Crowd.prototype.design,nav,patrons:[],static:[]}
quadVisitors(crowd)
assert.equal(crowd.r,original)
const world={nav,life:{crowd}}
world.benches=openSeats(world)
const available=new Set([...world.benches.values()].flat())
assert.equal(crowd.static.length,4)
assert.equal(available.size,28)
assert.equal(available.size+crowd.static.length,4*plan.pairs.length)
assert.equal(available.size,nav.seatRows.length)
const approaches=[],native=[]
for(const s of available){
 const {x,z,u,v,base}=s
 assert.equal(s.site,'Main Quad')
 for(const d of [.72,.93]){
  const p={x:x+u*d,z:z+v*d,campusGround:base}
  assert.equal(nearBench(world,p),s)
  assert.equal(nearBench(world,{...p,campusGround:base+4.26}),null)
  if(d>.8){
   approaches.push([p.x,base,p.z])
   native.push([p.x,p.z,Math.atan2(-v,-u)].join(' '))
  }
 }
 for(const a of crowd.static)assert(Math.hypot(a.x-x,a.z-z)>.83)
}
for(const a of crowd.static){
 assert.equal(a.act,seated)
 assert(people.includes(a.k),`Visitor ${a.k} has no model`)
 assert(shoulders(a.k)>0)
 const out=new Float32Array(Stride)
 pose(out,0,a.act,2.535,0,1,0,1,a.phase,1,1,1,null,a.support,null,null,a.k)
 assert(out.every(Number.isFinite))
}
if(process.argv.includes('--points'))console.log(JSON.stringify(approaches))
else if(process.argv.includes('--native'))console.log(native.join('\n'))
else console.log('Main Quad',available.size,'free positions and',crowd.static.length,'visitors')
