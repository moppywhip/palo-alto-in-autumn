// Confirm the real Q index and nearby-seat query use the same plan as the baker.
import assert from 'node:assert/strict'
import plan from '../geo/stanford/old_union_seats.json' with {type:'json'}

globalThis.stanfordDistrict=true
const {oldUnionVisitors}=await import('../src/oldUnion.js')
const {openSeats,nearBench,seatApproach}=await import('../src/benches.js')
const {Crowd}=await import('../src/crowd.js')
const {seated}=await import('../src/pose.js')
const nav={floor:p=>p.campusGround,inside:()=>false,occupied:()=>false}
const seed=()=>{throw Error('Unexpected use of the shared crowd seed')}
const crowd={r:seed,sequence:0,design:Crowd.prototype.design,nav,patrons:[],static:[]}
oldUnionVisitors(crowd)
assert.equal(crowd.r,seed)

const slots=2*plan.benches.length+plan.lounge.length+
 plan.tables.reduce((count,t)=>count+t[4].length,0)
const guests=plan.benches.filter(b=>b[4]).length+plan.lounge.filter(a=>a[5]).length+
 plan.tables.reduce((count,t)=>count+t[4].filter(c=>c[2]).length,0)
assert.equal(crowd.static.length,guests)
for(const a of crowd.static){
 assert.equal(a.act,seated)
 assert(a.support.bench)
 assert(Math.abs((a.support.raise+.465)*a.s-.45)<.04)
}
const world={nav,life:{crowd}}
world.benches=openSeats(world)
const available=new Set([...world.benches.values()].flat())
assert.equal(nav.seatRows.length,slots-guests)
assert.equal(available.size,slots-guests)
for(const seat of nav.seatRows){
 const [u,v,d]=seatApproach(seat)
 const p={x:seat.x+u*d,z:seat.z+v*d,campusGround:seat.base}
 assert.equal(nearBench(world,p),seat)
 assert.equal(nearBench(world,{...p,campusGround:seat.base+4.55}),null)
 assert(Math.abs(Math.hypot(u,v)-1)<1e-8)
 assert.equal(seat.site,seat.aisle?'Tresidder Memorial Union':'Old Union')
}
console.log('Old Union and Tresidder',available.size,'open seats and',guests,'seated visitors')
