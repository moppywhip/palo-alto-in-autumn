// Test the same visitors and seating index as the game. Hand the exact
// approach points to green_library_walk.py for mesh clearance checks.
import assert from 'node:assert/strict'
globalThis.stanfordDistrict=true
const {libraryVisitors,libraryArea}=await import('../src/greenLibrary.js')
const {openSeats,nearBench,seatApproach}=await import('../src/benches.js')
const {Crowd}=await import('../src/crowd.js')
const {seated,pose,Stride}=await import('../src/pose.js')
const nav={floor:p=>p.campusGround,inside:()=>false,occupied:()=>false}
const original=()=>{throw Error('Shared crowd seed changed')}
const crowd={r:original,sequence:0,design:Crowd.prototype.design,nav,patrons:[],static:[]}
libraryVisitors(crowd)
assert.equal(crowd.r,original)
const world={nav,life:{crowd}}
world.benches=openSeats(world)
const available=new Set([...world.benches.values()].flat())
const approaches=[],visitors=[]
assert.equal(available.size,nav.seatRows.length)
assert.equal(available.size,108)
assert.equal(crowd.static.length,42)
assert.equal(crowd.static.filter(a=>a.act===seated).length,24)
for(const seat of nav.seatRows){
 const [u,v,d]=seatApproach(seat)
 const p={x:seat.x+u*d,z:seat.z+v*d,campusGround:seat.base}
 assert.equal(nearBench(world,p),seat)
 assert.equal(nearBench(world,{...p,campusGround:seat.base+4.257}),null)
 assert(['Green Library','Hohbach Hall','Coupa Café'].includes(seat.site))
 assert(Math.abs(Math.hypot(u,v)-1)<1e-8)
 assert.equal(libraryArea(p.x,p.z,seat.base+1.635),
  seat.base>10?'Lane Reading Room':seat.site)
 approaches.push([p.x,p.campusGround,p.z])
}
for(const guest of crowd.static){
 const {x,y,z,phase,k,support,act}=guest
 if(act!==seated)visitors.push([x,y,z])
 for(const time of [0,1.381,11.667]){
  const out=new Float32Array(Stride)
  pose(out,0,act,time,0,1,0,1,phase,1,1,1,null,support,null,null,k)
  assert(out.every(Number.isFinite))
 }
}
if(process.argv.includes('--points'))console.log(JSON.stringify({approaches,visitors}))
else console.log('Green Library',available.size,'free seats and',crowd.static.length,'visitors')
