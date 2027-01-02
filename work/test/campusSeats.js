import assert from 'node:assert/strict'
globalThis.stanfordDistrict=true
const {nearBench,openSeats,seatApproach}=await import('../src/benches.js')
const {shoulders}=await import('../src/person.js')
const {Crowd}=await import('../src/crowd.js')
const {pose,Stride,seated}=await import('../src/pose.js')

// Run the native pose inputs as well as checking that each public seat
// can be selected. The companion walking tests consume the same coordinates.
export function checkSeats({site,add,area,frame,capacity,guests,level=.488,seatCheck,seatHeight}){
 const nav={floor:p=>p.campusGround,inside:()=>false,occupied:()=>false}
 const original=()=>{throw Error('Changed city crowd seed')}
 const crowd={r:original,sequence:0,design:Crowd.prototype.design,nav,patrons:[],static:[]}
 add(crowd)
 assert.equal(crowd.r,original)
 const world={nav,life:{crowd}}
 world.benches=openSeats(world)
 const available=new Set([...world.benches.values()].flat())
 assert.equal(available.size,nav.seatRows.length)
 assert.equal(available.size,capacity)
 const approaches=[],visitors=[]
 const [x,z,c,s]=frame
 const local=(a,b)=>[(c*(a-x)+s*(b-z))/(c*c+s*s),(c*(b-z)-s*(a-x))/(c*c+s*s)]
 assert.equal(crowd.static.length,guests)
 for(const seat of nav.seatRows){
  const [u,v,d]=seatApproach(seat)
  const p={x:seat.x+u*d,z:seat.z+v*d,campusGround:seat.base}
  assert.equal(nearBench(world,p),seat)
  assert.equal(area(seat.x,seat.z),site)
  assert.equal(seat.site,site)
  assert.equal(nearBench(world,{...p,campusGround:p.campusGround+level}),null)
  seatCheck(seat,local(p.x,p.z),local(seat.x,seat.z))
  approaches.push([p.x,p.campusGround,p.z])
 }
 for(const guest of crowd.static){
  const {x,z,y,s:scale,k,phase,act,support}=guest
  assert.equal(act,seated)
  assert.equal(area(x,z),site)
  const height=seatHeight(guest)
  assert(Math.abs((support.raise+.465)*scale-height)<1e-6)
  const width=shoulders(k)
  assert(Number.isFinite(width),'invalid outfit '+k)
  for(const time of [0,1.39,8.61]){
   const out=new Float32Array(Stride)
   pose(out,0,act,time,0,1,0,1,phase,1,1,width,null,support,null,null,k)
   assert(out.every(Number.isFinite))
  }
  visitors.push([x,y,z])
 }
 if(process.argv.includes('--points'))console.log(JSON.stringify({approaches,visitors}))
 else console.log(site,available.size,'open seats and',visitors.length,'study guests')
 return nav.seatRows
}
