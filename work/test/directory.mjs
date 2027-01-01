// The address and the door selected on the map must refer to the same room.
// Walk a little way inside from every arrival pose before asking for the
// next route. This exercises both the fine room grid and the city network.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {stepInTraffic} from './stepInTraffic.js'
import {rooms,roomAt} from '../src/rooms.js'
import {places} from '../src/places.js'
import {targetsFor,walkInsFor} from '../src/directory.js'
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const w=new Walker(world),g=world.nav,p=w.p,f=w.follow
const walkIns=walkInsFor(world.data),targets=targetsFor(world.data)
p.fov=60;f.enabled=true
assert.deepEqual(targets.slice(0,places.length),places)
assert.equal(new Set(targets.map(t=>t.id)).size,targets.length)
const activeRooms=world.data.oldPaloAlto?rooms:rooms.filter(r=>!['Mini Cat Town','Jack in the Box','Starbird',
 'Odori Sushi','Real Produce International Market','Pop Tea Bar'].includes(r.name))
assert.deepEqual(walkIns.map(t=>t.room).sort(),activeRooms.map(r=>r.name).sort())
let meters=0,frames=0
function tick(move=0){
 stepInTraffic(w,1/30,0,move,false,2)
 frames++
}
for(const t of walkIns){
 const j=targets.indexOf(t),id=rooms.findIndex(r=>r.name===t.room)
 const next=walkIns[(walkIns.indexOf(t)+1)%walkIns.length]
 assert(t.street&&!t.street.includes('undefined')&&!t.street.endsWith(' '),t.room)
 w.go(j)
 for(let i=0;i<21;i++)tick()
 assert(Math.hypot(p.x-t.x,p.z-t.z)<.02&&!g.occupied(p.x,p.z,.34),t.name+' on sidewalk')
 assert.equal(roomAt(p.x,p.z),-1,t.name+' exterior')
 assert(f.active&&f.visibility>.87,t.name+' arrival camera '+f.visibility)
 let inside=0
 for(let i=0;i<82&&inside<1.35;i++){
  const {x,z}=p
  tick(1)
  if(roomAt(p.x,p.z)===id)inside+=Math.hypot(p.x-x,p.z-z)
 }
 // At the deli you turn left as soon as you come through the door.
 assert(inside>(t.room==='New York New York'?.63:1.12),t.name+' doorway '+inside)
 assert.equal(w.place,t.room)
 const index=targets.indexOf(next)
 assert.equal(w.guide(index),1,t.name+' exit')
 const path=w.trail
 assert.equal(w.guide(index),2)
 assert.equal(w.guide(index),1)
 assert(w.trail===path,'resume '+t.name)
 // The Shopping Center to California Avenue trip alone is 3.7 km.
 // Budget 4.8 m/s for the accelerated guide, plus a signal cycle.
 const limit=Math.max(22000,Math.ceil(path.total*30/4.8)+36*30)
 for(let n=0;n<limit&&w.guiding;n++){
  tick()
  assert(!w.guiding||w.trail===path,'replan from '+t.name+' at '+[p.x,p.z])
 }
 assert.equal(w.arrival?.id,next.id,t.name+' to '+next.name)
 assert(Math.hypot(p.x-next.x,p.z-next.z)<.07,'short of '+next.name)
 for(let i=0;i<50;i++)tick()
 assert(Math.cos(p.a-next.a)>.999,'facing '+next.name)
 meters+=path.total
}
console.log({walkIns:walkIns.length,frames,meters:Math.round(meters)})
