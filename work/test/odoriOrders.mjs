// Play both orders at both booths and both stools. Check the door,
// server, camera and saved location with actual game coordinates.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
const {World}=await import('../src/world.js')
const {Walker}=await import('../src/walker.js')
const {walkInsFor}=await import('../src/directory.js')
const {roomAt,rooms}=await import('../src/rooms.js')
const {odoriSeats,nearbyTable,diningGain,serve}=await import('../src/dining.js')
const {handoff,serverPose}=await import('../src/tableService.js')
const {Stride}=await import('../src/pose.js')
const {mealMesh}=await import('../src/meals.js')
const {fish,rice}=await import('../src/odoriKitchen.js')
const {odoriGuests}=await import('../src/calOxfordOdoriTables.js')
const {odoriRoom,odoriArrival,odoriPoint,tableHeight,barHeight}=await import('../src/calOxfordOdoriPlan.js')

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,w=new Walker(world)
const {p,service,follow}=w
const {abs,hypot,atan2,PI}=Math
const id='odori'
const door=walkInsFor(data).find(p=>p.id==='entry:Odori Sushi')
const landmark=w.places.find(p=>p.id===id)
assert(landmark&&door)
for(const q of [door,landmark])assert.deepEqual([q.x,q.z,q.a],odoriArrival)
assert.equal(w.places[53],landmark,'preserve Odori photo IDs')
assert.equal(new Set(world.life.catalog).size,world.life.catalog.length)
const room=q=>rooms[roomAt(q.x,q.z)]?.name
const local=q=>odoriPoint(q.x,q.z).map(t=>+t.toFixed(3))
let ticks=0
function tick(n=1,strafe=0,drive=0,photo=false){
 while(n-->0){w.stepFrame(1/60,strafe,drive,false,1,photo);ticks++}
}
const visible=()=>{
 const v=[]
 serve({count:0,push:(...a)=>v.push(a)},p.x,p.z,service)
 return v
}
follow.enabled=true
w.go(landmark)
tick(8)
assert.equal(w.shot?.id,id)
assert(!w.table)
assert.notEqual(room(p),odoriRoom.name)
assert(diningGain(p)<.001)
for(let j=0;j<206&&hypot(door.x-p.x,door.z-p.z)<3.94;j++)tick(1,0,1)
tick(8)
assert.equal(room(p),odoriRoom.name)
assert(hypot(door.x-p.x,door.z-p.z)>3.91,'Room across the doorway at '+local(p))
for(let j=0;j<121&&!w.table;j++)tick(1,-1)
tick(8)
assert.equal(w.table?.table.id,'odori-glass','First booth at '+local(p))
const guests=[]
odoriGuests((f,x,z)=>guests.push(f.sub(x,z)))
assert.equal(guests.length,7)
const names=['in the window booth','by the wave mural','at the sushi counter','at the far stool']
const arm=new Float32Array(Stride)
let chefGap=Infinity,serverGap=Infinity,peak=0
assert.equal(odoriSeats.length,names.length)
for(const [i,q]of odoriSeats.entries()){
 const {table,site,base,venue}=q,{approach:[x,z],plate,high}=table
 assert.equal(q.location,names[i])
 assert.equal(site,id)
 assert.equal(venue,5)
 assert(!g.occupied(x,z,.28)&&!g.inside(x,z))
 assert.equal(nearbyTable({x,z,below:true}),null)
 assert(odoriRoom.contains(x,z))
 assert(abs(plate.y-base-(high?barHeight:tableHeight))<.001)
 assert(abs(hypot(plate.x-q.x,plate.z-q.z)-(high?.481:.462))<.001)
 assert.equal(table.foot,high?.239:0)
 assert.equal(table.packOffset,high?.484:.544)
 assert.equal(diningGain(q),1)
 const pack=table.chair.sub(-table.side*table.packOffset,.091)
 assert(!g.occupied(pack.x,pack.z,.138),'Pack touches furniture at '+table.id)
 w.go({x,z,a:q.center,b:0})
 tick(4)
 assert.equal(w.table?.table,table)
 assert(w.sit())
 tick(6)
 let v=w.seat
 assert(!follow.active&&v.table===table)
 assert.equal(w.shot?.id,site)
 assert(abs(w.height-q.base)<.01)
 for(const choice of [1,2]){
  assert(service.order(v,choice))
  assert(!service.order(v,3-choice))
  const dish=165+choice
  let prev=null
  for(let j=0;j<197;j++){
   tick()
   const scene=visible()
   assert.equal(scene.filter(t=>t[0]===168).length,3)
   assert.equal(scene.filter(t=>t[0]===169).length,1)
   const orders=scene.filter(t=>t[0]===166||t[0]===167)
   assert.equal(orders.length,1)
   const [key,X,Y,Z,a]=orders[0]
   assert.equal(key,dish)
   assert(Y>=plate.y-.0001)
   if(prev){
    assert(Y<=prev[1]+.0001)
    peak=Math.max(peak,hypot(X-prev[0],Y-prev[1],Z-prev[2]))
   }
   prev=[X,Y,Z,a]
   const d=handoff(q,service.bill)
   if(!d.root)continue
   const [u,,v]=d.root
   assert(odoriRoom.contains(u,v)&&!g.inside(u,v)&&!g.occupied(u,v,.194),
    'Server touches furniture at '+[table.id,j,local({x:u,z:v})])
   for(const guest of guests)chefGap=Math.min(chefGap,hypot(u-guest.x,v-guest.z))
   serverGap=Math.min(serverGap,hypot(u-q.x,v-q.z))
   serverPose(arm,0,d,service.bill.t)
   assert(arm.every(Number.isFinite),'Invalid serving pose at '+[table.id,j])
  }
  assert.deepEqual(prev,[plate.x,plate.y,plate.z,plate.a])
  const eye=follow.camera
  assert(service.served(v)&&service.framed(v,eye))
  const reach=hypot(plate.x-q.x,plate.z-q.z)
  for(const dz of [-.106,.106])for(const h of [.01,.058]){
   const pitch=atan2(plate.y+h-eye.y,reach-dz)
   assert(abs(eye.b-pitch)<eye.fov*PI/360,'Cropped plate from '+table.id)
  }
  w.aim(.97,.33)
  tick(3)
  assert(!service.framed(v,eye))
  service.frameDish(v)
  tick(37)
  assert(service.framed(v,eye))
  v.orbiting=true
  tick(7,0,0,true)
  assert(follow.active&&!service.framed(v,eye))
  v.orbiting=false
  w.stand()
  tick(5)
  assert(hypot(p.x-x,p.z-z)<.001&&visible().some(a=>a[0]===dish))
  assert(w.sit()&&service.served(w.seat))
  v=w.seat
  tick(41)
 }
 w.stand()
}
assert(chefGap>.76&&serverGap>.669,'Blocked aisle '+[chefGap,serverGap])
assert(peak<.026,'Unsteady handoff '+peak)
w.go(0)
tick(7)
assert.equal(service.bill,null)
let total=0
for(const k of [166,167,168,169]){
 let previous=0
 for(let l=0;l<3;l++){
  const b=mealMesh(k,l)
  assert(b.ii>previous&&b.ii<265000&&b.vi<65536,[k,l,b.vi,b.ii].join(' '))
  previous=b.ii
  total+=b.ii/3
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  assert(b.i.subarray(0,b.ii).every(j=>j<b.vi))
  const mat=new Set()
  let left=Infinity,right=-Infinity
  for(let i=0;i<b.vi;i++){
   const x=b.v[i*5],y=b.v[i*5+1],z=b.v[i*5+2],m=b.n[i*4+3]
   assert(y>=-.001&&y<.12&&abs(z)<.161,'Off tabletop '+[k,l,x,y,z])
   assert(abs(x)<(k<168?.154:.243),'Beyond booth edge '+[k,l,x,y,z])
   mat.add(m)
   if(y>.070){left=Math.min(left,x);right=Math.max(right,x)}
  }
  if(k<168)assert(mat.has(fish)&&mat.has(rice),'Missing cuts or rice at '+[k,l])
  else if(k===168)assert(left>.16&&right<.241)
  else assert(left>-.241&&right<-.16)
 }
}
console.log({seats:odoriSeats.length,orders:names.length*2,ticks,peak,chefGap,serverGap,triangles:total})
