// Stay under the timber gallery all the way around Building 4. Also use
// the actual walking directory and the smaller navigation grid indoors.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
import {Batch} from '../src/mesh.js'
import {Walker} from '../src/walker.js'
import {villagePos,arcadeGrade} from '../src/villagePlan.js'
import {suiteFront} from '../src/villageSuitePlan.js'
import {units} from '../src/villageDirectory.js'
import {roomAt,rooms} from '../src/rooms.js'
import {targets,walkIns} from '../src/directory.js'
import {bakeryZones,boichik,manresa} from '../src/bakeryPlan.js'
import {pastryGuests} from '../src/bakeryStreet.js'
import {boichikRoom} from '../src/boichik.js'
import {manresaRoom} from '../src/manresa.js'
import {tour} from './sidewalkTour.mjs'

const w=new World(JSON.parse(readFileSync('geo/world.json')),null),g=w.nav
const player=new Walker(w),labels=new Set(),arrivals=[]
const near=(a,b)=>assert(Math.abs(a-b)<.0001,[a,b])
setPrinter(id=>{labels.add(id);return [0,0,1,1]})
let lamps=0,occupied=0,guided=0
for(let i=0;i<2;i++){
 const [s,draw,unit]=[[boichik,boichikRoom,'115'],[manresa,manresaRoom,'138']][i]
 const door=walkIns.find(p=>p.room===s.name)
 const v=units.find(p=>p.text===s.name)
 assert(door.street.endsWith(unit)&&String(v.unit)===unit)
 const zone=bakeryZones[i]
 const f=suiteFront(null,s),p=f.sub(s.offset,i===0?1.647:2.249)
 near(p.x,door.x)
 near(p.z,door.z)
 near(Math.cos(p.a-Math.PI/2-door.a),1)
 near(zone.x,f.x)
 near(zone.z,f.z)
 near(zone.y,f.y)
 assert.equal(zone.name,s.name)
 for(const [x,y,z,range,power]of zone.lights){
  const u=x-f.x,t=z-f.z,d=u*f.v-t*f.u
  assert(Math.abs(u*f.u+t*f.v)<zone.half&&d>0&&d<zone.depth)
  assert(rooms[roomAt(x,z)].name===s.name)
  assert(y>zone.y&&y<zone.ceiling&&range>0&&power>0)
  lamps++
 }
 for(let l=0;l<=2;l++){
  const b=new Batch()
  draw(suiteFront(b,s),v,l)
  for(let i=0;i<b.ii;i++)assert(b.i[i]<b.vi,'triangle outside of '+s.name)
  for(let j=0;j<b.vi;j++){
   const k=5*j,u=b.v[k]-f.x,t=b.v[k+2]-f.z,h=b.v[k+1]-f.y
   const x=u*f.u+t*f.v,z=t*f.u-u*f.v
   assert(Number.isFinite(x+z+h))
   // Neither of the adjoining rooms can accept misplaced bakery props.
   if(z<-.279)assert(Math.abs(x)<=zone.half+.005&&z>=-zone.depth-.007,s.name+' '+[l,x,h,z])
  }
 }
 arrivals.push(door)
}
for(const key of ['boichik • queue','boichik • frame 10','boichik • porcelain','boichik • market tote',
 'manresa • instant portraits','manresa • oven mark','manresa • sack Waffle mix','manresa • lettering'])
 assert(labels.has(key),'missing '+key)
for(const name of ['Croissant','Pain au chocolat','Guava danish','Kouign amann','Walnut cookie','Monkey bread'])
 assert([...labels].some(id=>id.startsWith(name+'/')),'missing '+name+' card')
pastryGuests((q,k)=>{
 const a=w.life.crowd.static.find(a=>Math.hypot(a.x-q.x,a.z-q.z)<.001)
 assert(a&&a.k===k)
 near(a.y,arcadeGrade)
 near(g.floor({x:q.x,z:q.z}),q.y)
 near(Math.cos(a.a-q.a-Math.PI/2),1)
 assert(g.inside(q.x,q.z)&&g.occupied(q.x,q.z,.245))
 assert.equal(roomAt(q.x,q.z),-1)
 occupied++
})
assert.equal(occupied,12)
const path=a=>a.map(p=>villagePos(...p))
const walk=tour(w,{
 coastalOak:path([[169.694,50.344],[169.694,61.461],[169.694,78.421],[169.694,82.337]]),
 tableCourt:path([[169.694,82.337],[189.516,82.337],[197.173,82.337],[204.317,82.337]]),
 throughBothDoors:path([[171.901,61.461],[169.694,61.461],[169.694,78.421],[169.694,82.337],[197.173,82.337],[197.173,78.242],[196.421,77.701]])
},{threshold:.94})
arrivals.push(walkIns.find(p=>p.room==='WILDSEED'))
for(const from of arrivals)for(const to of arrivals){
 if(from===to)continue
 player.go(from)
 for(let i=0;i<128;i++)player.stepFrame(1/60,0,1,false,1,false)
 assert.equal(player.place,from.room)
 assert.equal(player.guide(targets.indexOf(to)),1)
 for(let n=0;n<1930&&player.guiding;n++)player.stepFrame(1/30,0,0,false,2)
 assert.equal(player.arrival?.id,to.id,from.room+' to '+to.room)
 assert(Math.hypot(player.p.x-to.x,player.p.z-to.z)<.07)
 guided++
}
console.log({walk,lamps,occupied,guided})
