// Optionally pass a staged city. The mapped surfaces can also be
// exercised without the street survey on an older working copy.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {setPrinter} from '../src/atlas.js'
import {seatApproach} from '../src/benches.js'
import {bowdenVisitors} from '../src/bowdenVisitors.js'
import {bowdenPark} from '../src/bowden.js'
import {bowden,bowdenPaths,borders,pad} from '../src/bowdenPlan.js'
import {prepareCalUnder,street,calUnderPaths} from '../src/calUnderPlan.js'
import {point,almaHead,almaMouth} from '../src/calUnderCuts.js'
import {Batch} from '../src/mesh.js'
import {paving,surf,pathLevel} from '../src/pathPaving.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const survey=!!data.oldPaloAlto
prepareCalUnder({oldPaloAlto:true})
const slabs=paving.filter(p=>p.tag===bowden)
assert(slabs.length>80)
assert.equal(pathLevel(pad[0],pad[1]).q.tag,bowden)
assert(!pathLevel(pad[0],pad[1],true))
// The gravel and concrete share two edges of the circular rim. Probe
// just inside and outside each edge and check the surface changes once.
const rim=borders.find(b=>b.points.length===32&&b.y===.15)
for(const i of [11,12]){
 const [x,z]=rim.points[i],[X,Z]=rim.points[i+1]
 for(const t of [.19,.5,.82]){
  const sample=s=>pathLevel(x+(X-x)*t+(z-Z)*s,z+(Z-z)*t+(X-x)*s)
  const inner=sample(.017),outer=sample(-.017)
  assert.equal(inner.y,outer.y)
  assert.equal(inner.q.color,rim.c)
  assert.notEqual(outer.q.color,rim.c)
 }
}
prepareCalUnder({})
assert(!pathLevel(pad[0],pad[1])&&!paving.some(p=>p.tag===bowden))
const count=borders.length
data.oldPaloAlto=true
const world=new World(data),g=world.nav,a=new Walker(world)
assert.equal(count,borders.length)
assert.deepEqual(paving.filter(p=>p.tag===bowden),slabs)
const jobs=slabs.map(q=>[surf,q]),prints=new Set()
setPrinter(id=>{prints.add(id);return [0,0,1,1]})
// Collect just this site without duplicating any barriers or seat rows.
const floor=p=>g.floor(p)
const noop=()=>{}
bowdenPark({nav:{floor,wall:noop,post:noop,rect:noop,disc:noop}},(x,z,paint,arg)=>jobs.push([paint,arg]))
const sizes=[]
for(let l=0;l<3;l++){
 const b=new Batch(8192)
 b.growth=[]
 let size=0
 for(const [make,arg] of jobs){
  b.ii=b.vi=b.growth.length=0
  make(b,arg,l)
  size+=b.vi
  for(let i=0;i<5*b.vi;i++)assert(Number.isFinite(b.v[i]),make.name)
  for(let i=0;i<b.ii;i++)assert(b.i[i]<b.vi,make.name)
  assert(b.growth.every(Number.isFinite))
 }
 sizes.push(size)
}
assert(sizes[2]>sizes[1]&&sizes[1]>sizes[0]&&sizes[2]>30000)
for(const id of ['bowden-park','bowden-road-BIKE','bowden-road-XING','bowden-road-ONLY'])assert(prints.has(id))

// Every bench entrance including the four end approaches at each table
// must let the player sit down and stand back up on the public path.
const guests=world.life.crowd.static.filter(a=>a.index>=54410&&a.index<54418)
assert.equal(guests.length,8)
assert.equal(new Set(guests.map(a=>a.index)).size,8)
assert.equal(guests.filter(a=>a.pair).length,4)
// No shared cast generator or RNG is provided on this replay. A
// visitor can only come from the fixed seats or the hand-picked groups.
const replay={static:[],nav:g}
bowdenVisitors(replay)
for(const [i,item]of replay.static.entries())for(const key in item)assert.deepEqual(item[key],guests[i][key],key)
assert.equal(replay.static.length,guests.length)
for(const guest of guests)if(guest.pair)assert(guests.some(a=>a.index===guest.pair.other))
for(const t of [97.21,97.24,136.87])for(const z of [2498.6,2540.1]){
 const [,,joints,size]=world.life.frame(-130,z,t)
 assert(joints.subarray(0,size).every(Number.isFinite))
}
for(const guest of guests){
 assert.equal(guest.priorTime,136.87)
 assert(Math.hypot(guest.lastX-guest.x,guest.lastZ-guest.z)<.008)
}
const reserved=g.seatRows.filter(s=>s.site===bowden&&s.visitor)
assert.equal(reserved.length,4)
for(const s of reserved){
 const [u,v,d]=seatApproach(s)
 a.go({x:s.x+u*d,z:s.z+v*d,a:s.center,b:0})
 assert.notEqual(a.bench,s,'occupied seat offered to player')
}
const seats=g.seatRows.filter(s=>s.site===bowden&&!s.visitor)
assert(seats.length>=60)
const shaded=seats.filter(s=>s.x> -135&&s.x< -126.3&&s.z>2520&&s.z<2527)
assert.equal(shaded.length,8)
for(const s of shaded){
 assert(s.aisle&&Math.abs(s.base+s.raise+.465-.607)<.001)
 assert.equal(floor(s),s.base)
}
for(let z=2520;z<2528;z+=.083)assert(!g.occupied(-130.602,z,.512),'shelter aisle at '+z)
for(const s of seats){
 const [u,v,d]=seatApproach(s),x=s.x+u*d,z=s.z+v*d
 a.go({x,z,a:s.center,b:0})
 assert.equal(a.bench,s,'blocked seat at '+[s.x,s.z])
 assert(a.sit()&&a.seat.site===bowden)
 a.stand()
 assert(Math.hypot(a.p.x-x,a.p.z-z)<.005)
}
const entry=[-134.05,2487.18]
a.go({x:entry[0],z:entry[1],a:.76,b:.014})
assert(!g.occupied(...entry,.4)&&g.here(a.p)===bowden)
for(let x=almaMouth;x<almaHead-.005;x+=.121){
 const [X,Z]=point(x)
 assert.equal(pathLevel(X,Z).q.tag,street)
}
const main=calUnderPaths.filter(p=>p.name===street)
for(const p of [...bowdenPaths,main.at(-1)]){
 let last
 for(let i=1;i<p.points.length;i++){
  const [x,z]=p.points[i-1],[X,Z]=p.points[i]
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.085)
  for(let j=0;j<=n;j++){
   const t=j/n,P={x:x+t*(X-x),z:z+t*(Z-z)},y=floor(P)
   assert(!g.occupied(P.x,P.z,.292),'blocked link at '+[P.x,P.z])
   if(survey&&last!==undefined)assert(Math.abs(y-last)<.024,'step at '+[P.x,P.z])
   last=y
  }
 }
}

let routes=0
if(survey){
 const cut=g.aprons.find(k=>k[7]===-13008)
 assert(cut&&cut[4]-cut[6]>1.2)
 a.targets=a.targets.slice()
 const id=a.targets.length
 for(const [start,end,under] of [
  [main[0].points[0],main.at(-1).points.at(-1),true],
  [[-205,2505],entry,true],[entry,[-112.67,2593.04]],
  [[-153.99,2580.42],[-98.81,2528.07]],
  [entry,[-133.379,2522.704]],[[-130.708,2519.31],[-130.23,2533.54]]
 ])for(const [P,Q] of [[start,end],[end,start]])for(const bike of [false,true]){
  a.go({x:P[0],z:P[1],a:0,b:0})
  a.bike=bike
  a.targets[id]={x:Q[0],z:Q[1],a:0,b:0}
  assert(a.guide(id),'missing guide '+[P,Q])
  let low=.153
  for(let i=0;i<3800&&a.guiding;i++){
   a.stepFrame(1/30,0,0,false)
   low=Math.min(low,floor(a.p))
  }
  assert(!a.guiding&&Math.hypot(a.p.x-Q[0],a.p.z-Q[1])<.1)
  assert.equal(low< -2.7,!!under)
  routes++
 }
}
console.log('Bowden Park',{sizes,prints:prints.size,seats:seats.length,routes})
