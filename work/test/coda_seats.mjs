import assert from 'node:assert/strict'
import layout from '../geo/stanford/coda-seats.json' with {type:'json'}
globalThis.stanfordDistrict=true
const {codaVisitors,codaArea}=await import('../src/coda.js')
const {openSeats,nearBench,seatApproach}=await import('../src/benches.js')
const {Crowd}=await import('../src/crowd.js')
const {person,shoulders}=await import('../src/person.js')
const {pose,Stride,seated,browsing,talk,transform}=await import('../src/pose.js')

const nav={floor:p=>p.campusGround,inside:()=>false,occupied:()=>false}
const original=()=>{throw Error('Unexpected draw from the city crowd seed')}
const crowd={r:original,sequence:0,design:Crowd.prototype.design,nav,patrons:[],static:[]}
codaVisitors(crowd)
assert.equal(crowd.r,original)
const world={nav,life:{crowd}}
world.benches=openSeats(world)
const available=new Set([...world.benches.values()].flat())
assert.equal(available.size,nav.seatRows.length)
assert.equal(available.size,25)
const students=crowd.static.filter(a=>a.act===seated)
assert.equal(students.length,11)
assert.equal(crowd.static.length,13)
const approaches=[],visitors=[]
for(const s of nav.seatRows){
 const [u,v,d]=seatApproach(s)
 assert(Math.abs(Math.hypot(u,v)-1)<1e-8)
 const p={x:s.x+u*d,z:s.z+v*d,campusGround:s.base}
 assert.equal(nearBench(world,p),s)
 assert.equal(nearBench(world,{...p,campusGround:p.campusGround+3.8}),null)
 assert.equal(codaArea(s.x,s.z,s.base+1.18),s.site)
 approaches.push([p.x,p.campusGround,p.z])
}
const {frame:[x,z,c,s]}=layout
const at=(a,b,y)=>codaArea(x+c*a-s*b,z+s*a+c*b,y)
assert.equal(at(-16,-8,5.47),'Voyager Craft Coffee')
assert.notEqual(at(-16,-8,9.37),'Voyager Craft Coffee')
for(const y of [5.479,9.32,13.22,16.77])assert.equal(at(-1,-9,y),'The Hive')
assert.equal(at(-26,24,4.25),undefined)
assert.equal(students.filter(a=>a.support.rests[0]).length,layout.laptops.length)
for(const guest of students){
 const {x,y,z,phase,k,act,support}=guest
 assert.equal(act,seated)
 assert.equal(y,layout.base)
 assert(Math.abs((.465+support.raise)*guest.s-layout.height)<1e-6)
 visitors.push([x,y,z])
 for(const time of [0,1.38,8.79]){
  const out=new Float32Array(Stride)
  pose(out,0,act,time,0,1,0,1,phase,1,1,shoulders(k),null,support,null,null,k)
  assert(out.every(Number.isFinite))
 }
}
const staff=crowd.static.find(a=>a.act===browsing),customer=crowd.static.find(a=>a.act===talk)
const body=person(staff.k,2),till=layout.register,out=new Float32Array(Stride)
const standing=[staff,customer].map(a=>[a.x,a.y,a.z])
for(const a of [staff,customer]){
 assert.equal(codaArea(a.x,a.z,a.y+1.63),'Voyager Craft Coffee')
}
const u=(c*(staff.x-x)+s*(staff.z-z))/(c*c+s*s)
const v=(c*(staff.z-z)-s*(staff.x-x))/(c*c+s*s)
for(const time of [1.87,2.59,3.796,7.893,8.754,9.243,10.24]){
 pose(out,0,staff.act,time,0,0,0,staff.index,staff.phase,0,1.34,shoulders(staff.k),null,staff.support,null,null,staff.k)
 let gap=Infinity
 for(let i=0;i<body.vi*5;i+=5){
  if(body.v[i+3]!==8)continue
  const [dx,h,dz]=transform(out,8,body.v.subarray(i,i+3))
  if(Math.abs(h*staff.s-till.y)>till.height/2||Math.abs(v+dz*staff.s-till.z)>till.width/2)continue
  gap=Math.min(gap,till.x-u-dx*staff.s)
 }
 assert(gap>=.002&&gap<.004,'missed the till at '+time+' s, gap '+gap)
}
if(process.argv.includes('--points'))console.log(JSON.stringify({approaches,visitors:[...visitors,...standing],standing}))
else console.log('CoDa',available.size,'free chairs and',students.length,'study guests, barista and customer')
