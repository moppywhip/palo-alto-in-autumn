import assert from 'node:assert/strict'
import layout from '../geo/stanford/shriram-seats.json' with {type:'json'}
globalThis.stanfordDistrict=true
const {shriramVisitors,shriramArea}=await import('../src/shriram.js')
const {nearBench,openSeats,seatApproach}=await import('../src/benches.js')
const {shoulders}=await import('../src/person.js')
const {Crowd}=await import('../src/crowd.js')
const {pose,Stride,seated}=await import('../src/pose.js')

const nav={floor:p=>p.campusGround,inside:()=>false,occupied:()=>false}
const original=()=>{throw Error('Changed city crowd seed')}
const crowd={r:original,sequence:0,design:Crowd.prototype.design,nav,patrons:[],static:[]}
shriramVisitors(crowd)
assert.equal(crowd.r,original)
const world={nav,life:{crowd}}
world.benches=openSeats(world)
const available=new Set([...world.benches.values()].flat())
assert.equal(available.size,nav.seatRows.length)
assert.equal(available.size,7)
const approaches=[],visitors=[]
const {frame:[x,z,c,s],terrace,promenade}=layout
const local=(a,b)=>[(c*(a-x)+s*(b-z))/(c*c+s*s),(c*(b-z)-s*(a-x))/(c*c+s*s)]
for(const seat of nav.seatRows){
 const [u,v,d]=seatApproach(seat)
 const p={x:seat.x+u*d,z:seat.z+v*d,campusGround:seat.base}
 assert.equal(nearBench(world,p),seat)
 assert.equal(shriramArea(seat.x,seat.z),seat.site)
 assert.equal(nearBench(world,{...p,campusGround:p.campusGround+.488}),null)
 const {base,x,rows,spacing}=seat.base===terrace.base?terrace:promenade
 assert.equal(seat.base,base)
 const [a,b]=local(p.x,p.z)
 assert(Math.abs(a-x-.781)<.014)
 assert(rows.some(([pos])=>Math.abs(Math.abs(pos-b)-spacing*.5)<1e-5))
 approaches.push([p.x,p.campusGround,p.z])
}
assert.equal(nav.seatRows.filter(a=>a.base===terrace.base).length,4)
assert.equal(crowd.static.length,3)
for(const {x,z,y,s:scale,k,phase,act,support} of crowd.static){
 assert.equal(act,seated)
 assert(Number.isFinite(shoulders(k)),`unknown seated outfit ${k}`)
 assert.equal(shriramArea(x,z),'Shriram Center')
 const {height}=layout
 assert(Math.abs((support.raise+.465)*scale-height)<1e-6)
 for(const time of [0,1.39,8.61]){
  const out=new Float32Array(Stride)
  pose(out,0,act,time,0,1,0,1,phase,1,1,shoulders(k),null,support,null,null,k)
  assert(out.every(Number.isFinite))
 }
 visitors.push([x,y,z])
}
if(process.argv.includes('--points'))console.log(JSON.stringify({approaches,visitors}))
else console.log('Shriram',available.size,'open seats and',visitors.length,'study guests')
