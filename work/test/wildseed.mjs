// Validate the room, the corner beneath the oak and the actual settings,
// including transitions between indoor and open-air guided walking.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch,Frame} from '../src/mesh.js'
import {wildChair} from '../src/wildChairs.js'
import {setPrinter} from '../src/atlas.js'
import {roomAt,rooms} from '../src/rooms.js'
import {Walker} from '../src/walker.js'
import {villagePos,villageLocal,arcadeGrade} from '../src/villagePlan.js'
import {targets,walkIns} from '../src/directory.js'
import {paly} from '../src/places.js'
import {wildRoom} from '../src/wildseed.js'
import {wildTables,wildGuests,wildLayout,oakFloor} from '../src/wildTables.js'
import {wildLights,gardenLights,boothZ,divider} from '../src/wildPlan.js'
import {deckExit} from '../src/parkletPlan.js'
import {tour} from './sidewalkTour.mjs'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=world.nav,walker=new Walker(world),door=walkIns.find(p=>p.room==='WILDSEED')
const room=rooms.findIndex(v=>v.name===door.room)
assert(room>=0)
const clear=(x,z,r)=>!g.occupied(x,z,r)&&!g.inside(x,z)
const near=(a,b,t=.001)=>assert(Math.abs(a-b)<t,[a,b])
const short=(x,z,q)=>Math.hypot(q.x-x,q.z-z)<.001
assert(short(...villagePos(168.528,78.128),door))
const seats=wildTables(null),reserved=new Map(seats.map(t=>[t.id,t]))
assert.deepEqual([...reserved.keys()].sort(),['oak','poppies','shibori','sun','teal'])
let inside=0,out=0,served=0,customers=0
wildLayout(null,null,(q,s,t)=>{
 const patio=['garden','arcade'].includes(t?.kind)
 if(patio)out++;else inside++
 assert(!clear(q.x,q.z,.1))
 near(q.y,patio?arcadeGrade:oakFloor)
 if(typeof s.k==='string'){
  const r=reserved.get(s.k)
  assert(short(q.x,q.z,r.chair))
  near(r.top,.465)
  near(r.plate.y,q.y+t.y)
  near(Math.cos(r.plate.a-q.a),-1)
  assert(short(q.x-q.v*.462,q.z+q.u*.462,r.plate))
  assert(Math.hypot(r.approach[0]-q.x,r.approach[1]-q.z)<1.06)
  assert(clear(...r.approach,.336))
  assert.equal(roomAt(...r.approach),patio?-1:room)
  assert(!world.life.crowd.patrons.some(a=>Math.hypot(a.x-q.x,a.z-q.z)<.419))
 }
})
assert.deepEqual([inside,out],[96,50])
wildGuests((q,u,v,a,p,k,s,support)=>{
 const [x,y,z]=q.p(u,0,v)
 const guest=world.life.crowd.patrons.find(t=>short(x,z,t))
 assert(guest)
 near(guest.y,y)
 near(Math.cos(guest.a-a-q.a),1)
 assert(!clear(x,z,.185))
 if(support?.top){
  assert.equal(guest.s,1)
  assert.equal(guest.support.rail,support.rail)
  near(guest.support.raise+.465,support.counterSeat===11?.64:.76)
  assert(support.top-guest.support.raise>.74)
 }
 if(support?.shift){
  assert.equal(guest.c,support.shift)
  assert.equal(guest.s,1)
  assert.equal(guest.k,k)
  if(p===13||p===14)assert.equal(guest.act,p)
  else assert.equal(guest.support.station,k)
 }
 if(p===15){
  assert.deepEqual(guest.support?.course,support.course)
  assert.equal(guest.s,1)
  served++
 }
 customers++
})

const labels=new Set()
setPrinter(id=>{labels.add(id);return [0,0,1,1]})
for(let level=0;level<=2;level++){
 // Check the actual swept brass edge on all seven round tops. The back
 // curves beyond the feet, including on the chair facing the bar.
 const wire=new Batch()
 let chairs=0
 wildLayout(wire,null,(q,s,t)=>{
  if(t?.kind!=='lounge')return
  wildChair(q,s,level)
  chairs++
 })
 assert.equal(chairs,26)
 let gap=Infinity
 for(let i=0;i<wire.vi;i++){
  const [x,z]=villageLocal(wire.v[5*i],wire.v[5*i+2])
  // Both the plinth and the return project beyond the face of the panel.
  const face=boothZ-(wire.v[5*i+1]-oakFloor<.2?.206:.186)
  gap=Math.min(gap,face-z,divider[1]-.051-x)
 }
 assert(gap>.065,'wire chair clearance at level '+level+' is '+gap.toFixed(3)+' m')
 // Two discs on the same plane used to shimmer when the camera panned
 // past an empty oak stool. Check the actual triangles under the diner.
 const stool=new Batch()
 wildChair(new Frame(stool),{style:'oak'},level)
 for(const r of [.008,.048,.082,.114,.145]){
  const x=.811*r,z=-.585*r
  let layers=0
  for(let j=0;j<stool.ii;j+=3){
   let inside=true
   for(let k=0;k<3;k++){
    const a=5*stool.i[j+k],b=5*stool.i[j+(k+1)%3],p=stool.v
    const up=(x-p[a])*(p[b+2]-p[a+2])-(z-p[a+2])*(p[b]-p[a])
    if(p[a+1]<.75||up<=0)inside=false
   }
   if(inside)layers++
  }
  assert.equal(layers,1,'stool seat at radius '+r+' level '+level)
 }
 const b=new Batch()
 wildRoom(b,level)
 for(let i=0;i<b.vi;i++){
  const x=b.v[i*5],y=b.v[i*5+1],z=b.v[i*5+2]
  assert(Number.isFinite(x+y+z))
  if(y<arcadeGrade+.755||y>oakFloor+1.35)continue
  // Leave a 54 by 38 cm space for service. No stems, glasses, spare
  // linens or the far diner's utensils should occupy the same cover.
  for(const {id,plate:q} of seats){
   if(y<q.y+.001)continue
   const u=x-q.x,v=z-q.z
   assert(Math.abs(u*q.u+v*q.v)>.27||Math.abs(v*q.u-u*q.v)>.19,'setting '+id)
  }
 }
}
for(let id of ['poppies','tiger and greens','transom','patio cotton 0'])assert(labels.has('wildseed • '+id),id)
for(let venue of [wildLights,gardenLights]){
 for(let [x,y,z,r,k] of venue.lights){
  const u=x-venue.x,v=z-venue.z
  assert(Math.abs(u*venue.u+v*venue.v)<venue.half)
  assert(u*venue.v-v*venue.u>0&&u*venue.v-v*venue.u<venue.depth)
  assert(y<venue.ceiling&&y>venue.y+.33&&r>0&&k>0)
 }
}
const local=(...p)=>villagePos(...p)
const path=arr=>arr.map(p=>local(...p))
const end=id=>reserved.get(id).approach
const walk=tour(world,{
 toBanquette:[...path([[168.528,78.128],[172.101,78.128],[173.123,78.082],[179.374,77.911]]),end('shibori')],
 toWindow:[...path([[172.319,78.082],[174.877,77.969]]),end('poppies')],
 toLounge:[...path([[182.449,77.81],[188.956,77.829],[188.89,75.559],[188.544,72.364],[188.421,72.181]]),end('teal')],
 toPatio:[...path([[168.528,78.128],[168.897,82.113],[169.298,83.078],[169.361,84.216],[169.644,85.26],[170.742,86.171]]),end('sun')],
 toOak:[end('sun'),...path([[173.356,86.16]]),end('oak'),...path([[175.762,86.193],[180.428,86.192]])],
 underSlats:path([[169.531,81.946],[181.656,81.919],[190.384,81.817]]),
 toOtherGuests:path([[169.745,78.861],[169.727,71.717],[169.775,66.346]])
},{threshold:.84})

// Forward from the walking directory must carry through both moving
// leaves, past the window tables, all the way to the floral wall.
walker.follow.enabled=true
walker.go(door)
for(let i=0;i<618;i++)walker.stepFrame(1/60,0,1,false,1,false)
const [endX,endZ]=villageLocal(walker.p.x,walker.p.z)
assert(endX>189&&Math.abs(endZ-78.128)<.14)

for(const {id,approach:[x,z]} of seats){
 near(g.floor({x,z}),reserved.get(id).chair.y)
 walker.go({x,z,a:.586,b:0})
 walker.stepFrame(1/60,0,0,false,1,false)
 assert.equal(walker.guide(targets.indexOf(paly)),1,id)
 const trail=walker.trail
 for(let i=0;i<9800&&!trail.finished;i++)trail.advance(g,walker.p,.153)
 assert(trail.finished,id)
}
let terraceSamples=0
for(let u=170.442;u<=180.842;u+=.178){
 const [x,z]=local(u,86.16)
 const deck=deckExit(x,z)
 assert(clear(x,z,.327)&&deck)
 const line=walker.planner.fromStore([x,z],deck.name,deck.grid)
 assert(line)
 const [a,b]=villageLocal(...line.at(-1))
 assert(a<171&&b>85.4)
 terraceSamples++
}
console.log({inside,out,customers,served,walk,terraceSamples})
