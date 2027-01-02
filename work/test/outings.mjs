// Approach the actual sidewalk anchors from a neighborhood stop with
// crossings and traffic, and check the jump and camera independently.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {stepInTraffic} from './stepInTraffic.js'
import {roomAt} from '../src/rooms.js'
import {places} from '../src/places.js'
import {targets,walkIns,walkInsFor} from '../src/directory.js'
import {outings,southernOutings,senecaOutings,terraceOutings,southgateOutings,mapLandmarks} from '../src/outings.js'
import {street as calTunnel,passage} from '../src/calUnderPlan.js'

assert.deepEqual(targets,[...places,...walkIns,...outings])
assert.deepEqual(mapLandmarks(places).map(t=>t.id),places.map(t=>t.id))
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const w=new Walker(world),g=world.nav,p=w.p,f=w.follow
const sights=outings.concat(world.data.oldPaloAlto?southernOutings:[],world.data.seneca?senecaOutings:[],
 world.data.collegeTerrace?terraceOutings:[],world.data.southgate?southgateOutings:[])
assert.deepEqual(w.targets,[...w.places,...walkInsFor(world.data),...sights.filter(t=>!w.places.includes(t))])
p.fov=60;f.enabled=true
const tick=(move=0)=>stepInTraffic(w,1/30,0,move,false,2)
let meters=0,frames=0
// Approach the shops and station through the public tunnel, then
// cross back under the railway on the way to the bicycle boulevard.
const approaches={
 'walk:bryant2257':'walk:churchill',
 'walk:cal-ave':'walk:bryant2257',
 'walk:cal-station':'walk:bryant-cross',
 'walk:bryant-cross':'walk:cal-ave',
 'walk:bikeway':'walk:cal-station',
 'walk:rail-cal':'walk:cal-station'
}
function approach(t,bike){
 w.bike=bike
 const from=approaches[t.id]||(t.z<0?'theatre':t.z>1100?'paly':t.z>700?'garage':'whole')
 const origin=w.targets.findIndex(l=>l.id===from)
 assert(origin>=0,'missing starting point '+from)
 w.go(origin)
 for(let i=0;i<21;i++)tick()
 assert.equal(w.guide(w.targets.indexOf(t)),1,t.name+' start route')
 meters+=w.trail.total
 const crossing=t.id==='walk:rail-cal'?passage:calTunnel
 let crossed=false
 // Allow time at signals and on the ramp switchbacks. The longest
 // southern walks now take over nine minutes even at the fastest pace.
 const limit=30*(115+w.trail.total/(bike?8.4:5.12))
 for(let i=0;w.guiding&&i<limit;i++,frames++){
  tick()
  if(p.cut?.street===crossing&&p.x> -196&&p.x< -192&&w.height< -2.6)crossed=true
 }
 if(approaches[t.id]&&from!=='walk:churchill')assert(crossed,'Missed '+crossing+' on the way to '+t.name)
 assert.equal(w.arrival?.id,t.id,from+' to '+t.name)
 assert(Math.hypot(p.x-t.x,p.z-t.z)<.17,t.name+' actual arrival')
 assert.equal(w.bike,bike,t.name+' travel mode')
}
for(const t of sights){
 assert(t.id.startsWith('walk:')&&t.name&&t.street&&!t.room)
 w.go(w.targets.indexOf(t))
 for(let i=0;i<21;i++)tick()
 assert(Math.hypot(p.x-t.x,p.z-t.z)<.02&&!g.occupied(p.x,p.z,.34),t.name+' on sidewalk')
 assert.equal(roomAt(p.x,p.z),-1,t.name+' exterior')
 assert(f.active&&f.visibility>.87,t.name+' arrival camera '+f.visibility)
 // The two rail stops face the opening in a parked train. Turn onto the
 // platform for the departure walk instead of walking into the tracks.
 if(t.id==='walk:rail-palo'||t.id==='walk:rail-cal'){
  assert.equal(w.platform,t.id==='walk:rail-palo'?3:4)
  p.a+=Math.PI/2
 }
 for(let i=0;i<26;i++)tick(1)
 assert(Math.hypot(p.x-t.x,p.z-t.z)>1.44,t.name+' first steps')
 approach(t,false)
}
if(world.data.oldPaloAlto)for(const t of sights.slice(outings.length))approach(t,true)
console.log({sights:sights.length,frames,meters:Math.round(meters)})
