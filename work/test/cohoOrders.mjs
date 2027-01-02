// Six handoffs across three settings. Native walks additionally check
// the two doors, the raised aisle and the ground heights at these seats.
import assert from 'node:assert/strict'
import plan from '../geo/stanford/coho_seats.json' with {type:'json'}
import {cafeFrame,cohoPoint,inCoho} from '../src/cohoPlan.js'
import {Service,cohoSeats,nearbyTable,diningGain,serve,mealKeys} from '../src/dining.js'
import {handoff,serverPose} from '../src/tableService.js'
import {Stride} from '../src/pose.js'
import {mealMesh} from '../src/meals.js'

globalThis.stanfordDistrict=true
const {placesFor}=await import('../src/places.js')
const spots=placesFor({oldPaloAlto:true})
assert.equal(spots[54].id,'coho')
assert.equal(spots[53].id,'odori')
assert.equal(mealKeys.length,new Set(mealKeys).size)
const near=(a,b)=>assert(Math.abs(a-b)<.00001,[a,b].join(' / '))
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const chairs=plan.tables.flatMap(([x,d,people])=>people.map(([a,guest])=>({
 ...cafeFrame(x-plan.reach*Math.cos(a),d-plan.reach*Math.sin(a),a),guest
})))
const arm=new Float32Array(Stride)
assert.equal(cohoSeats.length,3)
let gap=3,peak=0
for(const [i,seat] of cohoSeats.entries()){
 const {table,center,base,venue}=seat
 assert.equal(venue,6)
 const [u,v]=plan.orders[i]
 assert.equal(plan.tables[u][2][v][1],0)
 near(distance(seat,chairs[u*4+v]),0)
 const {approach:[x,z],plate}=table
 const p={x,z,y:base+1.637}
 assert.equal(nearbyTable(p),seat)
 assert.equal(nearbyTable({...p,y:p.y+4.7}),null)
 assert(inCoho(x,z,p.y))
 near(plate.y,base+.794)
 near(distance(seat,plate),.608)
 near(diningGain(p),1)
 const [tx,td]=cohoPoint(plate.x,plate.z)
 const [sx,sd]=plan.tables[u]
 assert(Math.abs(tx-sx)<.23&&Math.abs(td-sd)<.04)
 for(const choice of [1,2]){
  const service=new Service(),diner=service.sit(seat,65)
  assert(service.order(diner,choice))
  assert(!service.order(diner,3-choice))
  let prev
  for(let n=0;n<217;n++){
   service.advance(1/60,p,diner)
   service.camera(diner,1/60,false,65)
   const visible=[]
   serve({push:(...actor)=>visible.push(actor),count:0},x,z,service)
   assert.equal(visible.filter(a=>a[0]===172).length,3)
   const meals=visible.filter(a=>a[0]===169+choice)
   assert.equal(meals.length,1)
   const [,X,Y,Z]=meals[0]
   assert(Y>=plate.y-.0001)
   if(prev)peak=Math.max(peak,Math.hypot(X-prev[0],Y-prev[1],Z-prev[2]))
   prev=[X,Y,Z]
   const pose=handoff(seat,service.bill)
   if(!pose.root)continue
   const [a,,b]=pose.root
   for(const chair of chairs)gap=Math.min(gap,distance({x:a,z:b},chair))
   assert(inCoho(a,b,p.y))
   serverPose(arm,0,pose,service.bill.t)
   assert(arm.every(Number.isFinite))
  }
  assert.deepEqual(prev,[plate.x,plate.y,plate.z])
  near(diner.a,center)
  const camera={...diner,fov:diner.view}
  assert(service.served(diner)&&service.framed(diner,camera))
  assert(!service.framed(diner,{...camera,a:center+1}))
  assert(service.served(service.sit(seat,65)))
  service.advance(1/60,{x:0,z:0},null)
  assert.equal(service.bill,null)
 }
}
assert(gap>.446,'Server touches a chair '+gap)
assert(peak<.026,'Jump during service '+peak)
for(const key of [170,171,172]){
 let last=0
 for(let l=0;l<=2;l++){
  const b=mealMesh(key,l)
  assert(b.vi>0&&b.vi<42000&&b.ii>last)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
  const vertices=b.v.subarray(0,b.vi*5)
  assert(vertices.every(Number.isFinite))
  for(let j=0;j<vertices.length;j+=5){
   const [x,y,z]=vertices.subarray(j,j+3)
   assert(y>-.01&&y<.29)
   if(key!==172)assert(Math.hypot(x,z)<.155)
  }
  last=b.ii
 }
}
console.log('CoHo, 6 orders, 9 detail meshes. Closest chair',gap.toFixed(3),'m, peak plate travel',peak.toFixed(3),'m')
