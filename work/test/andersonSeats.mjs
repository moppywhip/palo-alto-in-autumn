import assert from 'node:assert/strict'
globalThis.stanfordDistrict=true
const {andersonVisitors}=await import('../src/anderson.js')
const {openSeats,nearBench,seatApproach}=await import('../src/benches.js')
const {Crowd}=await import('../src/crowd.js')
const {seated}=await import('../src/pose.js')
const nav={floor:p=>p.campusGround,inside:()=>false,occupied:()=>false}
const original=()=>{throw Error('Shared crowd seed changed')}
const crowd={r:original,sequence:0,design:Crowd.prototype.design,nav,patrons:[],static:[]}
andersonVisitors(crowd)
assert.equal(crowd.r,original)
const world={nav,life:{crowd}}
world.benches=openSeats(world)
const available=new Set([...world.benches.values()].flat())
assert.equal(nav.seatRows.length,37)
assert.equal(available.size,37)
assert.equal(crowd.static.filter(p=>p.act===seated).length,4)
assert.equal(crowd.static.length,11)
for(const seat of nav.seatRows){
 const [u,v,d]=seatApproach(seat)
 const p={x:seat.x+u*d,z:seat.z+v*d,campusGround:seat.base}
 assert.equal(nearBench(world,p),seat)
 assert.equal(nearBench(world,{...p,campusGround:seat.base+4.257}),null)
 assert.equal(seat.site,'Anderson Collection')
 assert(Math.abs(Math.hypot(u,v)-1)<1e-8)
}
console.log('Anderson Collection',available.size,'seats and',crowd.static.length,'visitors')
