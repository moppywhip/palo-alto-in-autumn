import assert from 'node:assert/strict'
globalThis.stanfordDistrict=true
const {churchVisitors,atChurch,churchFloor,church}=await import('../src/memorialChurch.js')
const {openSeats,nearBench,seatApproach}=await import('../src/benches.js')
const {Crowd}=await import('../src/crowd.js')
const nav={floor:p=>church.y,inside:()=>false,occupied:()=>false}
const crowd={sequence:0,design:Crowd.prototype.design,nav,patrons:[],static:[]}
churchVisitors(crowd)
const world={nav,life:{crowd}}
world.benches=openSeats(world)
const available=new Set([...world.benches.values()].flat())
assert.equal(nav.seatRows.length,54)
assert.equal(available.size,54)
for(const seat of nav.seatRows){
 const [u,v,d]=seatApproach(seat)
 const point={x:seat.x+u*d,z:seat.z+v*d}
 assert.equal(nearBench(world,point),seat)
 assert.equal(churchFloor(point),1)
 assert.equal(churchFloor(seat),2)
 assert.equal(seat.site,'Memorial Church')
 assert(Math.abs(u*seat.u+v*seat.v)<1e-9)
 const at=atChurch(0,-22.12)
 assert((at.x-seat.x)*seat.u+(at.z-seat.z)*seat.v>14)
 const bag={x:seat.x+u*seat.packOffset+.091*seat.u,z:seat.z+v*seat.packOffset+.091*seat.v}
 assert.equal(churchFloor(bag),1)
}
for(const p of crowd.static)assert.equal(churchFloor(p),2)
for(const [x,z,f] of [[0,30,0],[0,26,3],[0,22.4,1],[0,4.6,1],[0,-13,1],[0,-15,3],[0,-23.1,3],
 [-20,-8.44,2],[21,-5.3,2],[10,-13.4,2],[6,-15.8,3],[11,10,0],[17,-19,0],[19,5,0],[.65,-28.1,0]]){
 assert.equal(churchFloor(atChurch(x,z)),f,x+' '+z)
}
console.log(available.size,'aisle seats with clear approaches, room surfaces and',crowd.static.length,'visitors')
