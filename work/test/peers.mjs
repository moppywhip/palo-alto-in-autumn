// node test/peers.mjs [path to a staged world]
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Frame,Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {seatApproach} from '../src/benches.js'
import {parkDogs,path} from '../src/peersDogs.js'
import {peersHouse} from '../src/peers.js'
import {atPeers,entries,peers,gate,toStreet,tennis,hoops} from '../src/peersPlan.js'
import {southernOutings} from '../src/outings.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,actor=new Walker(world)
const rec=data.b.find(b=>b[0]===peersHouse.id)
assert(rec)
assert(data.localSites.includes(rec[0]))
const home=southernOutings.find(p=>p.id==='walk:peers')
actor.go(home)
assert(!g.occupied(home.x,home.z,.391)&&g.here(actor.p)===peers)
const ink=new Set()
setPrinter(id=>{ink.add(id);return [0,0,1,1]})
const batch=new Batch(4096),jobs=[[peersHouse.draw,rec]]
peersHouse.extra(world,(x,z,fn,value,r)=>{
 assert([x,z,r].every(Number.isFinite))
 jobs.push([fn,value])
})
const totals=[]
for(const l of [0,1,2]){
 let total=0
 for(const [fn,object] of jobs){
  batch.ii=batch.vi=0
  fn(batch,object,l)
  assert(batch.v.subarray(0,5*batch.vi).every(Number.isFinite))
  assert(batch.i.subarray(0,batch.ii).every(i=>i<batch.vi))
  total+=batch.ii/3
 }
 totals.push(total)
}
assert(totals[2]>totals[1]&&totals[1]>totals[0])
for(const id of ['peers-dogs-Mixed-Size','peers-dogs-Small','peers-grove'])assert(ink.has(id),id)
const visitors=world.life.crowd.static.filter(p=>p.index>=56580&&p.index<56586)
assert.equal(visitors.length,6)
const seats=g.seatRows.filter(p=>p.site===peers)
assert.equal(seats.length,41)
for(const s of seats){
 const [u,v,d]=seatApproach(s),x=s.x+u*d,z=s.z+v*d
 actor.go({x,z,a:s.center,b:0})
 assert.equal(actor.bench,s,'blocked seat '+[x,z])
 assert(actor.sit()&&actor.seat.site===peers)
 actor.stand()
 assert(Math.hypot(actor.p.x-x,actor.p.z-z)<.005)
}
for(const [x,z,,h] of data.t){
 if(!atPeers(x,z))continue
 const u=.8*(x+272.18)-.6*(z-1942.97),v=.6*(x+272.18)+.8*(z-1942.97)
 for(const [a,b,c,d] of [tennis,hoops])assert(u<a||u>c||v<b||v>d,'court tree '+[x,z,h])
}
assert(data.t.filter(t=>t[0]>-232&&t[0]<-204&&t[1]>1972&&t[1]<1998&&
 t.at(-1)==='Sequoia sempervirens').length>=4)
let checks=0
function clear(x,z,r=.311){
 assert(!g.occupied(x,z,r),'blocked walk '+[x,z])
 assert(atPeers(x,z))
 checks++
}
for(const e of entries){
 const f=new Frame(null,...e)
 for(let u of [-.139,0,.139])for(let v=-4.269;v<1.024;v+=.076){
  const p=f.sub(u,v)
  clear(p.x,p.z)
  if(v<0&&v> -3.23)assert.equal(g.height(p.x,p.z),.139)
 }
 for(const v of [0,-3.26])assert(g.occupied(f.sub(1,v).x,f.sub(1,v).z,.17))
}
// A continuous line from the shade of the two posts to the doors.
for(let v=-28.11;v< -22.473;v+=.062)clear(...toStreet(-23.714,v),.311)
for(let v=31.32;v<36.116;v+=.064)clear(...toStreet(gate,v))
for(let v=-36;v<32;v+=.093)clear(...toStreet(v> -8?-2.21+(v+8)*.0265:-2.21,v))
for(const v of [9.477,24.48])assert(g.occupied(...toStreet(v<10?18.505:18.797,v)))
assert(g.occupied(...toStreet(-24.298,-24.66)))
// Front, trunk and back paws must clear the gates and chairs, even
// on the inside of the tight turns. The shared rig must wrap without
// a one-frame heading jump or an invalid bone on entering the park.
for(const dog of parkDogs()){
 for(let t=0;t<dog.span;t+=.045){
  const {x,z,dx,dz}=path(dog,t)
  for(const u of [-.481,0,.566])clear(x+dx*u,z+dz*u,.257)
 }
 const start=path(dog,0),last=path(dog,-.0001)
 assert(Math.hypot(start.x-last.x,start.z-last.z)<.0002)
 assert(Math.hypot(start.dx-last.dx,start.dz-last.dz)<.0002)
}
for(let i=0;i<=120;i++){
 const time=13+i/60
 const [,,joints,size]=world.life.frame(-220,1961,time)
 assert(joints.subarray(0,size).every(Number.isFinite))
 for(const p of world.life.crowd.freeDogs)assert.equal(p.last,time)
}
console.log('Peers Park',seats.length,'seats,',checks,'clearances,',totals.join(' / '),'triangles')
