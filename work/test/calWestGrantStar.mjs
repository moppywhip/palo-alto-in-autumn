// Both public entries, all three places and the actual serving path
// for each meal. A setting is a separate persistent actor.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
const {World}=await import('../src/world.js')
const {Walker}=await import('../src/walker.js')
const {starSeats,nearbyTable,diningGain,serve}=await import('../src/dining.js')
const {roomAt,rooms}=await import('../src/rooms.js')
const {walkInsFor}=await import('../src/directory.js')
const {handoff}=await import('../src/tableService.js')
const {mealMesh}=await import('../src/meals.js')
const {starRoom,starPoint,starArrival,radius,plateDist}=await import('../src/calWestGrantStarPlan.js')
const {starVisitors}=await import('../src/calWestGrantStarFurniture.js')
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,w=new Walker(world)
const {p,service,follow}=w
const [X,Z,a]=starArrival
const goal=walkInsFor(data).find(p=>p.id==='entry:Starbird')
assert.deepEqual([goal.x,goal.z,goal.a],[X,Z,a])
const room=p=>rooms[roomAt(p.x,p.z)]?.name
const coords=({x,z})=>starPoint(x,z).map(t=>+t.toFixed(3))
const tick=(n=1,drive=0,photo=false)=>{while(n-->0)w.stepFrame(1/60,0,drive,false,1,photo)}
const visible=()=>{
 const v=[]
 serve({count:0,push:(...a)=>v.push(a)},p.x,p.z,service)
 return v
}
follow.enabled=true
w.go(goal)
assert.equal(w.shot?.id,"starbird")
tick(12)
assert(!w.table)
assert.notEqual(room(p),starRoom.name)
tick(98,1)
assert.equal(room(p),starRoom.name)
assert(Math.abs(coords(p)[0]-.284)<.012)
const guests=[]
starVisitors((chair,x,z)=>guests.push(chair.sub(x,z)))
const hints=['at the Sherman windows','by El Camino','under a yellow umbrella']
assert.equal(starSeats.length,hints.length)
for(let [j,q]of starSeats.entries()){
 const {site,table}=q,{approach:[x,z],id,plate}=table
 assert.equal(q.location,hints[j])
 assert(!g.occupied(x,z,.281)&&!g.inside(x,z))
 assert(!guests.some(v=>Math.hypot(q.x-v.x,q.z-v.z)<.512))
 assert.equal(nearbyTable({x,z,below:true}),null)
 assert.equal(starRoom.contains(x,z),!table.outside)
 w.go({x,z,a,b:0})
 tick(7)
 assert.equal(w.table?.table.id,id)
 assert(w.sit())
 tick(5)
 let v=w.seat
 assert.equal(v.table,table)
 assert.equal(w.shot?.id,site)
 assert(Math.abs(q.base-w.height)<.015)
 assert(Math.abs(plate.y-q.base-.749)<.0001)
 assert(Math.abs(Math.hypot(plate.x-q.x,plate.z-q.z)-.463)<.0001)
 assert(!follow.active)
 assert.equal(diningGain(v),table.outside?.422:1)
 for(let choice of [1,2]){
  assert(service.order(v,choice))
  assert(!service.order(v,3-choice))
  const k=163+choice
  let previous=null,near=999,blocked=[],peak=0
  for(let t=0;t<199;t++){
   tick()
   const scene=visible()
   assert.equal(scene.filter(a=>a[0]===159).length,3)
   const plates=scene.filter(a=>a[0]>=164)
   assert.equal(plates.length,1)
   const [key,X,Y,Z,yaw]=plates[0]
   assert.equal(key,k)
   assert(Y>=plate.y)
   if(previous){
    assert(Y<=previous[1]+.0002)
    peak=Math.max(peak,Math.hypot(X-previous[0],Y-previous[1],Z-previous[2]))
   }
   previous=[X,Y,Z,yaw]
   const d=handoff(q,service.bill)
   if(d.root){
    const [u,,v]=d.root
    if(g.occupied(u,v,.184)||g.inside(u,v))blocked.push([t,coords({x:u,z:v})])
    for(let guest of guests)near=Math.min(near,Math.hypot(guest.x-u,guest.z-v))
   }
  }
  assert(peak<.022,"Tray speed at "+id)
  assert(near>.799,"Server too close to a diner at "+id)
  assert.equal(blocked.length,0,"Server crossed furniture near "+id)
  assert.deepEqual(previous,[plate.x,plate.y,plate.z,plate.a])
  const cam=follow.camera
  assert(service.served(v)&&service.framed(v,cam))
  for(let z of [-.103,.103])for(let y of [.018,k===164?.134:.115]){
   const pitch=Math.atan2(plate.y+y-cam.y,.463-z)
   assert(Math.abs(cam.b-pitch)<cam.fov*Math.PI/360,'Cropped tray at '+id)
  }
  w.aim(.77,.38)
  tick(3)
  assert(!service.framed(v,cam))
  service.frameDish(v)
  tick(35)
  assert(service.framed(v,cam))
  v.orbiting=true
  tick(6,0,true)
  assert(follow.active)
  v.orbiting=false
  w.stand()
  tick(5)
  assert(Math.hypot(p.x-x,p.z-z)<.001&&visible().some(a=>a[0]===k))
  assert(w.sit()&&service.served(w.seat))
  v=w.seat
  tick(41)
 }
 w.stand()
}
for(let l=0;l<3;l++)for(let id of [159,164,165]){
 const b=mealMesh(id,l)
 const lo=[1,1,1],hi=[-1,-1,-1]
 for(let j=0;j<5*b.vi;j+=5)for(let i=0;i<3;i++){
  const t=b.v[i+j]
  assert(Number.isFinite(t))
  lo[i]=Math.min(lo[i],t)
  hi[i]=Math.max(hi[i],t)
 }
 assert(Math.abs(lo[1])<.0011&&hi[1]<.181&&hi[1]>.109)
 // Positive z faces the diner's near edge, the tea and napkin sit
 // toward the centre. Leave the opposite cover clear for a second tray.
 const center=radius-plateDist
 assert(lo[0]>-.251&&hi[0]<.251&&hi[2]<.142)
 assert(lo[2]>-.37-center&&hi[2]<.37-center)
 assert(lo[2]-.105+2*center>.03,'Napkin reaches the opposite tray')
 if(id!==159)assert(Math.max(-lo[0],hi[0])<.15&&Math.max(-lo[2],hi[2])<.105)
}
console.log('Starbird has three interactive tables, six served meals and nine checked meshes')
