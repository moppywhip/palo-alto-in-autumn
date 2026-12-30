import assert from 'node:assert/strict'
globalThis.stanfordDistrict=true
const {concertGuests}=await import('../src/bingHall.js')
const {openSeats,nearBench,seatApproach}=await import('../src/benches.js')
const {Crowd}=await import('../src/crowd.js')
const nav={floor:p=>p.level,inside:()=>false,occupied:()=>false}
const crowd={sequence:0,design:Crowd.prototype.design,nav,patrons:[],static:[]}
concertGuests(crowd)
const world={nav,life:{crowd}}
world.benches=openSeats(world)
const available=new Set([...world.benches.values()].flat())
assert.equal(nav.seatRows.length,34)
assert.equal(available.size,34)
for(const seat of nav.seatRows){
 const [u,v,d]=seatApproach(seat)
 const spot={x:seat.x+u*d,z:seat.z+v*d,level:seat.base}
 const chosen=nearBench(world,spot)
 assert.equal(chosen,seat)
}

// Sample real rig transforms. Check that the middle fingertip is over
// the right key, both sleeves meet their hands at full extension, and
// movement between the extreme registers never detaches either arm.
const {playKeys}=await import('../src/keyboardPose.js')
const {pose,Stride,seated,transform}=await import('../src/pose.js')
const joints=new Float32Array(Stride),seat={}
let frames=0
function check(a,b,ticks){
 seat.chord=(a+1)|((b+1)<<7)
 for(let k=0;k<ticks;k++)playKeys(seat,1/60)
 pose(joints,0,seated,frames++/60,0,0,0,5302,.617,0,0,1,
      {jog:0,floor:()=>0,head:.301,pitch:-.17},{foot:0,raise:.021,piano:seat.hands})
 for(let j=0;j<2;j++){
  const sign=2*j-1,z=sign*.194
  const hand=transform(joints,j*6+8,[0,.843,z])
  const cuff=transform(joints,j*6+7,[0,.843,z])
  assert(Math.hypot(...hand.map((v,i)=>v-cuff[i]))<.002)
  const key=seat.hands.hands[j]
  if(a===b&&ticks>20&&key.weight>.99){
   const tip=transform(joints,j*6+8,[.015,.691,z-.032*sign])
   assert(Math.abs(tip[2]-key.z)<.004)
   assert(Math.abs(tip[1]-.008-(.732+.019*key.black))<.004)
   assert(Math.abs(tip[0]-(.549+.065*key.black))<.006)
  }
 }
}
for(let i=0;i<88;i++)check(i,i,32)
for(let i=0;i<88;i++)for(let j=i+1;j<88;j++)check(i,j,14)
for(let j=0;j<1000;j++){
 const a=(j*13)%88,b=(j*1447)%88
 check(Math.min(a,b),Math.max(a,b),1)
}
console.log('Bing seats',available.size,'Piano rig frames',frames)
