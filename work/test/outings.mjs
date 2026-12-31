// Approach the actual sidewalk anchors from a neighborhood stop with
// crossings and traffic, and check the jump and camera independently.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {stepInTraffic} from './stepInTraffic.js'
import {roomAt} from '../src/rooms.js'
import {places} from '../src/places.js'
import {targets,walkIns} from '../src/directory.js'
import {outings,mapLandmarks} from '../src/outings.js'

assert.deepEqual(targets,[...places,...walkIns,...outings])
assert.deepEqual(mapLandmarks(places).map(t=>t.id),places.map(t=>t.id))
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const w=new Walker(world),g=world.nav,p=w.p,f=w.follow
p.fov=60;f.enabled=true
const tick=(move=0)=>stepInTraffic(w,1/30,0,move,false,2)
let meters=0,frames=0
for(const t of outings){
 const index=targets.indexOf(t)
 assert(t.id.startsWith('walk:')&&t.name&&t.street&&!t.room)
 w.go(index)
 for(let i=0;i<21;i++)tick()
 assert(Math.hypot(p.x-t.x,p.z-t.z)<.02&&!g.occupied(p.x,p.z,.34),t.name+' on sidewalk')
 assert.equal(roomAt(p.x,p.z),-1,t.name+' exterior')
 assert(f.active&&f.visibility>.87,t.name+' arrival camera '+f.visibility)
 for(let i=0;i<26;i++)tick(1)
 assert(Math.hypot(p.x-t.x,p.z-t.z)>1.44,t.name+' first steps')

 const from=t.z<0?'theatre':t.z>1100?'paly':t.z>700?'garage':'whole'
 w.go(places.findIndex(l=>l.id===from))
 for(let i=0;i<21;i++)tick()
 assert.equal(w.guide(index),1,t.name+' start walking')
 meters+=w.trail.total
 for(let i=0;w.guiding&&i<14000;i++,frames++)tick()
 assert.equal(w.arrival?.id,t.id,from+' to '+t.name)
 assert(Math.hypot(p.x-t.x,p.z-t.z)<.17,t.name+' actual arrival')
}
console.log({sights:outings.length,frames,meters:Math.round(meters)})
