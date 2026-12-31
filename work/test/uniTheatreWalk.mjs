// One routeable venue at 221, including the poster annex at 227. Check
// both directions through the tight ticket court and every mapped exit.
import assert from 'node:assert/strict'
import {w,g,height,walk,report} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {roomAt,rooms,roomStep} from '../src/rooms.js'
import {targets} from '../src/directory.js'
import {theatreLobby,theatreGuests,theatreZones,playhouse,entryAxes,tapRecess} from '../src/uniTheatreWalkPlan.js'
import {venues,cells,local} from '../mac/fixtures.mjs'
import {stepInTraffic} from './stepInTraffic.js'

const {ceil,hypot,abs}=Math
const r=rooms.findIndex(v=>v.name===theatreLobby.name)
const arrival=targets.findIndex(t=>t.room===theatreLobby.name)
const f=playhouse(null),toWorld=([u,d])=>[f.x+u,f.z-d]
const {x,z}=targets[arrival]
assert(r>0&&arrival>0)
assert.equal(roomAt(x,z),-1)
assert.equal(roomAt(...toWorld([0,3.08])),-1)
const v=new Walker(w)
v.p.fov=60;v.follow.enabled=true
v.go(arrival)
for(let i=0;i<21;i++)stepInTraffic(v,1/30,0,0,false,2)
assert(v.follow.active&&v.follow.visibility>.87)
assert(!g.occupied(x,z,.34)&&!g.inside(x,z))
for(let i=0;i<82;i++)stepInTraffic(v,1/30,0,1,false,2)
assert.equal(roomAt(v.p.x,v.p.z),r)
assert(v.p.z<-16.9)
assert.equal(v.place,theatreLobby.name)
const crowd=w.life.crowd,cast=[]
theatreGuests((q,u,o,a,k,i,s,c)=>{
 const {x,z}=q.sub(u,o)
 const actor=crowd.patrons.find(t=>hypot(t.x-x,t.z-z)<.001)
 assert(actor,'missing theatre visitor '+[x,z])
 assert.equal(actor.c,c)
 assert(abs(q.y-actor.y)<.001)
 assert(g.inside(x,z)||g.occupied(x,z,.01))
 for(let p of cast)assert(hypot(p.x-x,p.z-z)>.614)
 cast.push(actor)
})
assert(cast.length>=8)
const queue=crowd.static.filter(a=>a.x>48&&a.x<54&&a.z>-13&&a.z<-10.45)
assert.equal(queue.length,5)
for(let q of queue)assert(!g.occupied(q.x,q.z,.321))
for(let zone of theatreZones){
 const venue=venues.find(t=>t.plan===zone)
 assert(venue&&zone.lights.length>=8)
 const {rows}=cells(venue)
 assert(Math.max(...rows.map(a=>a[1]))<24)
 for(let [x,y,z]of zone.lights){
  const [u,d]=local(zone,x,z)
  assert(abs(u)<zone.half&&d>0&&d<zone.depth&&y>0&&y<zone.ceiling)
 }
}
for(let u of entryAxes)walk([[u,u?-.632:2.735],[u,5.215]].map(toWorld))
walk([[x,z],...[[x-f.x,4.91],[-.595,6.014],[-.595,17.203],[0,18.86],[4.994,18.86],
 [4.994,13.392],[5.377,9.485],[5.377,2.824],[9.653,2.824],[9.653,10.275],[8.52,13.48]].map(toWorld)])
walk([[7.03,19.11],[7.03,22.0],[10.14,22.0],[10.14,25.87]].map(toWorld))
walk([[.88,9.68],[.88,14.76],[-.432,15.816],[-.432,22.494]].map(toWorld))
// Approach both closed street doors. Their inset thresholds are public
// but neither is an outside entrance to the gallery or a walk-through.
for(const [x,z] of [[f.x+7.61,f.z],[tapRecess.x,tapRecess.z]]){
 walk([[x,z+.734],[x,z-.348],[x,z+.734]])
 assert.equal(roomAt(x,z-.348),-1)
 assert(g.occupied(x,z-.796,.287))
}
report()
const [X,Z,W,H]=theatreLobby.grid
let starts=0
for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 const x=X+i*roomStep,z=Z+j*roomStep
 if(roomAt(x,z)!==r||g.inside(x,z)||g.occupied(x,z,.287))continue
 starts++
 assert.equal(height(x,z),f.y)
 const route=v.planner.fromStore([x,z],r)
 assert(route&&roomAt(...route.at(-1))===-1,'no exit from '+[x,z])
 if(!g.occupied(x,z,.317))assert(v.planner.exits[r][i+j*W],'isolated cell '+[x,z])
 const p={x,z}
 for(let [a,b]of route.slice(1)){
  const n=ceil(hypot(a-p.x,b-p.z)/.121),dx=(a-p.x)/n,dz=(b-p.z)/n
  for(let k=0;k<n;k++)g.move(p,dx,dz)
  assert(hypot(a-p.x,b-p.z)<.028,'blocked path '+[x,z,a,b,p.x,p.z])
 }
}
assert(starts>11000)
for(let [u,d]of [[0,21.305],[.823,9.893],[9.304,3.295],[4.947,25.947]]){
 const [x,z]=toWorld([u,d])
 v.go({x,z,a:0,b:.032})
 assert.equal(v.place,theatreLobby.name)
 assert.equal(v.guide(targets.findIndex(t=>t.room==='Local Union 271')),1)
 for(let j=0;v.guiding&&j<6000;j++)stepInTraffic(v,1/30,0,0,false,2)
 assert.equal(v.arrival?.room,'Local Union 271')
}
console.log({starts,cast:cast.length,queue:queue.length})
