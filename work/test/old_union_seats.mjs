// Confirm the real Q index and nearby-seat query use the same plan as the baker.
import assert from 'node:assert/strict'
import plan from '../geo/stanford/old_union_seats.json' with {type:'json'}

import shops from '../geo/stanford/tresidder.json' with {type:'json'}
import coffee from '../geo/stanford/coho_seats.json' with {type:'json'}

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

const inside=coffee.tables.flatMap((t,i)=>t[2].filter(([,model,side],j)=>
 (model||side)&&!coffee.orders.some(([u,v])=>u===i&&v===j)))
const slots=inside.length+2*plan.benches.length+plan.lounge.length+
 plan.tables.reduce((count,t)=>count+t[4].length,0)
const guests=inside.filter(([,model])=>model).length+plan.benches.filter(b=>b[4]).length+plan.lounge.filter(a=>a[5]).length+
 plan.tables.reduce((count,t)=>count+t[4].filter(c=>c[2]).length,0)
const windows=Object.values(shops).flatMap(room=>room.people)
assert.equal(crowd.static.length,guests+2+windows.length)
const shopVisitors=crowd.static.slice(-windows.length)
assert.equal(new Set(shopVisitors.map(a=>a.index)).size,windows.length)
for(const [i,a] of shopVisitors.entries()){
 assert(a.act!==seated&&Number.isFinite(a.a)&&a.y>=12.799&&a.y<=14.567)
 assert(a.x>=-2255&&a.x<=-2174&&a.z>=805&&a.z<=881)
 assert.equal(a.c,parseInt(windows[i][4],16))
}
const staff=crowd.static.slice(0,-windows.length).filter(a=>a.act!==seated)
assert.equal(staff.length,2)
for(const a of staff)assert(a.y===13.481&&a.x< -2220&&a.z>849)
for(const a of crowd.static.filter(a=>a.act===seated)){
 assert.equal(a.act,seated)
 assert(a.support.bench)
 assert(Math.abs((a.support.raise+.465)*a.s-.45)<.04)
}
const world={nav,life:{crowd}}
world.benches=openSeats(world)
const available=new Set([...world.benches.values()].flat())
assert.equal(nav.seatRows.length,slots-guests)
assert.equal(available.size,slots-guests)
assert.equal([...available].filter(q=>q.site==='CoHo').length,inside.filter(([,model])=>!model).length)
for(const seat of nav.seatRows){
 const [u,v,d]=seatApproach(seat)
 const p={x:seat.x+u*d,z:seat.z+v*d,campusGround:seat.base}
 assert.equal(nearBench(world,p),seat)
 assert.equal(nearBench(world,{...p,campusGround:seat.base+4.55}),null)
 assert(Math.abs(Math.hypot(u,v)-1)<1e-8)
 if(seat.site==='CoHo')assert(seat.aisle&&seat.corner)
 else assert.equal(seat.site,seat.aisle?'Tresidder Memorial Union':'Old Union')
}
console.log('Old Union and Tresidder',available.size,'open seats and',guests,'seated visitors')
