// Cross-check the playable seats against the dining rooms, real
// navigation and each food model. No GPU or local save state required.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {radius as seatRadius,plateDist} from '../src/calWestGrantStarPlan.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Stride,transform} from '../src/pose.js'
import {places} from '../src/places.js'
import {diningSeats,serve,mealKeys,nearbyTable,diningGain} from '../src/dining.js'
import {mealMesh} from '../src/meals.js'
import {zolaGuests} from '../src/zolaPlan.js'
import {unionGuests} from '../src/union271.js'
import {wildGuests} from '../src/wildTables.js'
import {villagePos} from '../src/villagePlan.js'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null),nav=world.nav
const w=new Walker(world),{p,service,follow}=w
follow.enabled=true
const index=id=>places.findIndex(q=>q.id===id)
const dt=1/60
let frames=0,images=0
const step=(n=1,forward=0,photo=false)=>{
 for(let i=0;i<n;i++){w.stepFrame(dt,0,forward,false,1,photo);frames++}
}
const guests=[]
unionGuests(chair=>guests.push(chair),()=>{})
wildGuests((f,x,z)=>guests.push(f.sub(x,z)))
zolaGuests(q=>guests.push(q),()=>{})
const view=()=>{
 const rows=[]
 serve({count:0,push:(...a)=>rows.push(a)},p.x,p.z,service)
 return rows
}
for(const site of ['local271','wildseed']){
 const i=index(site)
 assert(i>=0)
 w.go(i)
 step(60)
 assert.equal(w.shot?.id,site)
 assert(!w.table&&follow.active)
 // Walk in a straight line from the map pin at normal walking speed.
 let start=0,stop=0
 for(let j=1;j<360;j++){
  step(1,1)
  if(!start&&w.table)start=j
  if(start&&!w.table){stop=j;break}
 }
 assert(start&&stop-start>=33,site+' table prompt flashed by too fast')
}
// The doorway, arcade, garden and adjacent shops have different sound
// levels. Sample a full crossing in 15 mm increments, including both walls.
for(const [length,route] of [
 [28,d=>[134.43,-4-d]],
 [21,d=>[180+d,125.093]],
 [24,d=>[180+d,117.647]],
 [25,d=>[188.184,112+d]],
 [33,d=>villagePos(163+d,78.128)],
 [36,d=>villagePos(175.966,60+d)]
]){
 let last=0,peak=0
 for(let d=0;d<length;d+=.015){
  const [x,z]=route(d),level=diningGain({x,z})
  assert(level>=0&&level<=1)
  assert(Math.abs(level-last)<.031,'Abrupt change of dining ambience')
  last=level;peak=Math.max(peak,level)
 }
 assert(last===0&&peak===1)
}
// Check the two outside approaches from the sidewalk as well as from
// the seat. A through walker and a visitor arriving at the pin must
// both be able to reach the doorway without taking an outside place.
for(let z=-11.89;z< -8.793;z+=.031)assert(!nearbyTable({x:134.93,z}))
for(let x=131.31;x<=138.52;x+=.053)assert(!nearbyTable({x,z:-9.054}))
const byId=new Set()
const hints={
 '585-dining':'in the dining room','585-bar':'across from the bar',
 '271-window':'by the doors','271-curb':'in the parklet','271-bar':'at the bar',
 '271-2b':'by the windows','271-6a':'by the chalkboards','271-8a':'by the planters',
 '271-16a':'at a high-top','oak':'on the patio','teal':'in the lounge',
 'shibori':'by the banquette','poppies':'by the windows'
}
assert.equal(diningSeats.filter(x=>x.venue===1).length,10)
assert.equal(diningSeats.filter(x=>x.venue===2).length,5)
assert.equal(diningSeats.filter(x=>x.venue===3).length,2)
for(const q of diningSeats){
 const {table,site,venue}=q,{id,plate,approach:[x,z]}=table
 assert(!byId.has(id));byId.add(id)
 assert(!guests.some(k=>Math.hypot(q.x-k.x,q.z-k.z)<.44),'Two diners on '+id)
 assert(!nav.occupied(x,z,.269)&&!nav.inside(x,z),id+' blocked stand-up')
 assert.equal(nearbyTable({x,z,below:true}),null)
 w.go({x,z,a:0,b:0})
 step(7)
 assert.equal(w.table?.table.id,id)
 assert(w.table.location)
 if(hints[id])assert.equal(w.table.location,hints[id])
 assert.equal(w.seat==null,true)
 assert(!service.order(null,1))
 assert(w.sit())
 step(2)
 let v=w.seat
 assert(!follow.active&&v.table===table)
 const level=diningGain(v)
 if(table.outside){
  assert(nav.inside(q.x,q.z)&&!nav.inside(x,z))
  assert(!world.life.crowd.static.some(g=>Math.hypot(g.x-q.x,g.z-q.z)<.432),'occupied outside seat')
 }
 if(id==='oak'||id==='sun'||table.outside)assert(level>=.29&&level<=.51)
 else assert(level>=.9&&level<=1,id+' room volume '+level)
 assert.equal(w.shot?.id,site)
 assert(Math.abs(q.base-w.height)<.015)
 const dx=plate.x-q.x,dz=plate.z-q.z
 assert(Math.hypot(dx,dz)>.35&&Math.hypot(dx,dz)<.52)
 assert(Math.abs(dx*q.v-dz*q.u)<1e-8&&dx*q.u+dz*q.v>.35)
 if(table.bar){
  assert.equal(id,'271-bar')
  assert(Math.abs(plate.y-q.base-1.098)<.0001)
  assert(Math.abs(q.raise-.251)<.0001)
  assert(Math.abs(dx-.449)<.0001&&Math.abs(dz)<.0001)
 }else assert(plate.y-q.base-q.raise>.73&&plate.y-q.base-q.raise<.8)
 assert(!service.order(v,0)&&!service.order(v,3))
 for(const choice of [1,2]){
  const key=150+(venue-1)*2+choice-1
  assert(service.order(v,choice))
  assert(!service.order(v,choice===1?2:1))
  let prev=null,lastY=Infinity
  for(let j=0;j<130;j++){
   step()
   const rows=view()
   const setting=rows.filter(a=>a[0]===155+venue)
   assert(setting.some(a=>Math.hypot(a[1]-plate.x,a[2]-plate.y,a[3]-plate.z)<.00005))
   const ordered=rows.filter(a=>a[0]<=155)
   assert.equal(ordered.length,1)
   if(ordered.length){
    const [k,X,Y,Z,angle]=ordered[0]
    assert.equal(k,key)
    assert(Y>=plate.y&&Y<=lastY+.0002)
    if(prev)assert(Math.hypot(X-prev[0],Y-prev[1],Z-prev[2])<.022,[id,j,key,X,Y,Z,...prev])
    lastY=Y;prev=[X,Y,Z,angle]
   }
  }
  assert(service.served(v))
  assert.deepEqual(prev,[plate.x,plate.y,plate.z,plate.a])
  const cam=follow.camera
  assert(cam.fov>=30&&cam.fov<=42)
  assert(Math.abs(cam.a-q.center)<1e-5)
  assert(service.framed(v,cam))
  // Check both sides of the plate and the top of a raised serving tray.
  const radius=[.156,.151,.145,.16,.15,.156][key-150]
  const top=key===153?.101:.016
  for(const d of [-radius,radius]){
   const pitch=Math.atan2(plate.y+top-cam.y,Math.hypot(dx,dz)+d)
   assert(Math.abs(cam.b-pitch)<cam.fov*Math.PI/360,id+' rim cropped at '+key)
  }
  images++
  w.aim(.79,.51)
  step(3)
  assert(Math.abs(cam.a-q.center)>.21)
  assert(!service.framed(v,cam))
  service.frameDish(v);step(34)
  assert(Math.abs(cam.a-q.center)<1e-5)
  const previous=globalThis.cameraLimit
  globalThis.cameraLimit=()=>1
  v.orbiting=true;v.b=-.131;step(8)
  assert(follow.active&&!service.framed(v,cam))
  assert(Math.abs(cam.a-q.center)>1.78,'Third-person picture hides the plate')
  const crowd=world.life.crowd
  for(let t=0;t<40;t++){
   crowd.used=0
   follow.emit({count:0,stream:[],crowd,push(){}},t*.28)
   assert.equal(crowd.used,2*Stride)
   assert(crowd.joints.subarray(0,crowd.used).every(Number.isFinite))
   for(let j of [0,1]){
    const wrist=[0,.843,.194*(2*j-1)]
    const hand=transform(crowd.joints,6*j+8,wrist)
    const cuff=transform(crowd.joints,6*j+7,wrist)
    assert(Math.hypot(...hand.map((n,k)=>n-cuff[k]))<.002,'Detached wrist')
    const tip=transform(crowd.joints,6*j+8,[0,.681,wrist[2]])
    assert(Math.abs(tip[2])>.174&&tip[1]>plate.y-q.base,'Fingers inside plate')
   }
  }
  // The shutter can be used in either seated view. Zoom crops the
  // portrait from the same point even at the end of the lens range.
  const before={...cam},base=p.fov
  for(const factor of [1,1.5,3,5,.74]){
   p.fov=Math.atan(Math.tan(Math.PI/6)/factor)*360/Math.PI
   step(5,0,true)
   assert(follow.active&&v.orbiting&&!service.framed(v,cam))
   assert(Math.hypot(cam.x-before.x,cam.z-before.z,cam.y-before.y)<.001)
   assert(Math.abs(Math.tan(cam.fov*Math.PI/360)*factor-Math.tan(before.fov*Math.PI/360))<.0001)
  }
  p.fov=base;v.orbiting=false
  globalThis.cameraLimit=previous
  step(5,0,true);assert(!follow.active)
  w.stand();step(4)
  assert(follow.active&&Math.hypot(p.x-x,p.z-z)<.001)
  assert(view().some(a=>a[0]===key))
  assert(w.sit()&&service.served(w.seat))
  v=w.seat;step(42)
 }
 step(1,1)
 assert(!w.seat&&follow.active)
 assert.equal(w.guide(index('paly')),1,'No guided exit '+id)
 w.go(index('theatre'));step()
 assert(!service.bill&&!view().length&&diningGain(p)===0)
}
assert.equal([...byId].filter(id=>id.startsWith('271-')).length,10)
assert.equal(byId.size,17)
assert.equal(new Set(world.life.catalog).size,world.life.catalog.length)
let faces=0
for(const key of mealKeys)for(let l=0;l<=2;l++){
 const b=mealMesh(key,l)
 assert(b.vi>0&&b.ii>0&&b.ii%3===0)
 let base=1,highest=0
 for(let i=0;i<b.vi;i++){
  const k=i*5
  for(let j=0;j<5;j++)assert(Number.isFinite(b.v[k+j]))
  // The Starbird drink sits behind the tray. Its origin is at the
  // tray centre, 206 mm closer to the customer than the table centre.
  const x=b.v[k],z=b.v[k+2]
  if(key===159)assert(Math.abs(x)<.251&&Math.abs(z+seatRadius-plateDist)<.37)
  // The Coffee House vase is across the table. The plate is 209 mm
  // from its centre, with room for the slight rotation of each chair.
  else if(key===172)assert(Math.hypot(x,z+.209)<.45)
  else assert(Math.abs(x)<.263&&Math.abs(z)<.182)
  base=Math.min(base,b.v[k+1])
  highest=Math.max(highest,b.v[k+1])
 }
 assert(Math.abs(base)<.001&&highest<(key===172?.23:.20)&&highest>.05,key+' meal height')
 assert(b.i.subarray(0,b.ii).every(v=>v<b.vi))
 faces+=b.ii/3
}
console.log({seats:byId.size,images,frames,faces})
