import assert from 'node:assert/strict'
import layout from '../geo/stanford/huang-seats.json' with {type:'json'}
globalThis.stanfordDistrict=true
const {huangVisitors,huangArea}=await import('../src/huang.js')
const {nearBench,openSeats,seatApproach}=await import('../src/benches.js')
const {shoulders}=await import('../src/person.js')
const {Crowd}=await import('../src/crowd.js')
const {pose,Stride,seated}=await import('../src/pose.js')

const nav={floor:p=>p.campusGround,inside:()=>false,occupied:()=>false}
const original=()=>{throw Error('Changed city crowd seed')}
const crowd={r:original,sequence:0,design:Crowd.prototype.design,nav,patrons:[],static:[]}
huangVisitors(crowd)
assert.equal(crowd.r,original)
const world={nav,life:{crowd}}
world.benches=openSeats(world)
const available=new Set([...world.benches.values()].flat())
assert.equal(available.size,nav.seatRows.length)
assert.equal(available.size,21)
const approaches=[],visitors=[]
const {frame:[x,z,c,s],base,terraces}=layout
const local=(a,b)=>[(c*(a-x)+s*(b-z))/(c*c+s*s),(c*(b-z)-s*(a-x))/(c*c+s*s)]
for(const seat of nav.seatRows){
 const [u,v,d]=seatApproach(seat)
 const p={x:seat.x+u*d,z:seat.z+v*d,campusGround:seat.base}
 assert.equal(nearBench(world,p),seat)
 assert.equal(huangArea(seat.x,seat.z),seat.site)
 assert.equal(nearBench(world,{...p,campusGround:p.campusGround+terraces.rise}),null)
 if(seat.aisle){
  assert.equal(seat.base,base)
  assert(seat.corner)
 }else{
  const [a,b]=local(p.x,p.z)
  const i=Math.round((seat.base-base)/terraces.rise)
  const edge=terraces.front+i*terraces.spacing
  assert(a<edge-.52&&a>edge-.62)
  assert(Math.abs(b-terraces.seats[i][0])<1e-5)
 }
 approaches.push([p.x,p.campusGround,p.z])
}
assert.equal(nav.seatRows.filter(a=>a.aisle).length,13)
assert.equal(crowd.static.length,5)
for(const {x,z,y,s:scale,k,phase,act,support} of crowd.static){
 assert.equal(act,seated)
 assert.equal(huangArea(x,z),'Huang Engineering Center')
 const height=support.table?layout.height:terraces.rise
 assert(Math.abs((support.raise+.465)*scale-height)<1e-6)
 for(const time of [0,1.39,8.61]){
  const out=new Float32Array(Stride)
  pose(out,0,act,time,0,1,0,1,phase,1,1,shoulders(k),null,support,null,null,k)
  assert(out.every(Number.isFinite))
 }
 visitors.push([x,y,z])
}
if(process.argv.includes('--points'))console.log(JSON.stringify({approaches,visitors}))
else console.log('Huang',available.size,'open seats and',visitors.length,'study guests')
