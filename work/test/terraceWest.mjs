// Walk the two broken sections of Dartmouth, the through cycle links,
// and the junctions at the edge of the previous survey.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {targetsFor} from '../src/directory.js'
import {Paths} from '../src/walk.js'
import {ix,iz} from '../src/streetGrid.js'
import {Walker} from '../src/walker.js'
import {Frame,Batch,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {entry,finishes} from '../src/houseform.js'
import {box,overlaps} from './parkedCars.mjs'
import {terraceParking} from '../src/terraceParking.js'
import {path} from '../src/peersDogs.js'
import {seatApproach} from '../src/benches.js'
import {withinMap,district} from '../src/grounding.js'
import {terraceFittings} from '../src/dartmouth.js'
import {courts,filters,parkBounds} from '../src/collegeTerracePlan.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert(data.collegeTerrace)
const world=new World(data),g=world.nav,actor=new Walker(world)
let contacts=0
function trip(name,points,surfaces){
 for(const path of [points,[...points].reverse()]){
  const p={x:path[0][0],z:path[0][1],cut:null}
  let y=g.height(p.x,p.z)
  for(let j=1;j<path.length;j++){
   const [u,v]=path[j-1],[U,V]=path[j],n=Math.ceil(Math.hypot(U-u,V-v)/.06)
   for(let k=1;k<=n;k++){
    const x=u+(U-u)*k/n,z=v+(V-v)*k/n
    const h=g.height(x,z),kind=g.skin(x,z)
    assert(withinMap(x,z,data),name+' left map '+[x,z])
    assert(Math.abs(y-h)<.218,name+' step '+[x,z,h,y])
    if(surfaces)assert(surfaces.includes(kind),name+' surface '+[x,z,kind])
    g.shift(p,x-p.x,z-p.z,.305)
    assert(Math.hypot(p.x-x,p.z-z)<.0001,name+' blocked at '+[x,z])
    y=h
    contacts++
   }
  }
 }
}
for(const {name,ring} of parkBounds){
 const [x,z]=name==='Werry Park'?[-1698,2297]:[-1688,2504]
 assert(inside(x,z,ring))
 assert.equal(g.here({x,z}),name)
 assert.equal(district(x,z,data),'College Terrace')
}
trip('Werry Park',[[-1683,2260],[-1685.34,2265.45],[-1682.24,2303.67],[-1676.08,2303.11],
 [-1675.12,2314.18],[-1676.46,2318.13],[-1676.12,2326]])
trip('Weisshaar Park',[[-1663.45,2469],[-1662.51,2478.58],[-1658.27,2478.19],[-1657.47,2482.34],
 [-1654.85,2513.7],[-1655.86,2518.59],[-1651.85,2518.32],[-1651.44,2525.04],[-1658.12,2525.75],[-1657,2534]])
const f=new Frame(null,courts.x,courts.z,courts.angle)
function pos(f,x,z){
 const p=f.sub(x,z)
 return [p.x,p.z]
}
for(const x of [-7.511,7.511])assert(g.occupied(...pos(f,x,0),.29))
trip('Tennis gate',[[-19.118,-.48],[-16.5,-.48],[-15.14,-1.087],[-14,-3.4],[14,-4.51],[14.694,.4],[8,3.891]]
 .map(p=>pos(f,...p)),[2,15])
for(const {x,z,street,opening} of filters){
 const q=new Frame(null,x,z,-.0833)
 for(const u of [-opening*.5,0,opening*.5])assert(g.occupied(...pos(q,u,0),.141),street)
 for(const side of [-1,1])trip(street,[pos(q,side*1.07,-3.71),pos(q,side*1.07,3.71)])
}
for(const z of [2143.18,2358.14,2557.43]){
 trip('Wellesley at '+z,[[-1118,z-2.96],[-1153,z],[-1193,z+3.364]],[1])
}
// The old graph began east of both parks. Require sidewalks, barriers
// and live guide stops on the negative side of the old origin.
const plan=new Paths(g)
plan.prepare()
const weight=(x,z)=>plan.map[plan.layout.index(Math.round(ix(x)),Math.round(iz(z)))]
assert(ix(courts.x)<0)
for(const dx of [-7.511,7.511]){
 for(const u of [-3,0,3])assert.equal(weight(...pos(f,dx+u,0)),0,'Walk through net')
}
assert.equal(weight(...pos(f,courts.width*.5,6)),0,'Walk through fence')
assert.equal(weight(-1656.84,2495),10,'Tennis path')
for(const {name} of parkBounds){
 const stop=targetsFor(data).find(t=>t.name===name)
 assert(stop,name)
 actor.go(stop)
 const {x,z}=stop
 assert(!g.occupied(x,z,.43)&&g.skin(x,z)===2,name+' stop '+[x,z,g.skin(x,z)])
 assert.equal(g.here(actor.p),name)
 assert(plan.anchor([x,z])!==null)
}
const seats=g.seatRows.filter(s=>parkBounds.some(p=>p.name===s.site))
assert.equal(seats.length,18)
for(const s of seats){
 const [u,v,d]=seatApproach(s),x=s.x+u*d,z=s.z+v*d
 actor.go({x,z,a:s.center,b:0})
 assert(actor.bench===s,'blocked seat '+[x,z])
 assert(actor.sit()&&actor.seat.site===s.site)
 actor.stand()
 assert(Math.hypot(actor.p.x-x,actor.p.z-z)<.005)
}
// Two dwellings share one parcel north of California. A duplicate lot
// record used to put a fence across one walk and send the other south.
for(const id of [44368,44369]){
 const home=data.b.find(r=>r[0]===id)
 const {f,d,dx}=entry(null,home,finishes(home)),[,walk]=home[11][3]
 const route=[pos(f,dx,d+.5)]
 for(let j=2;j<walk.length;j+=2)route.push(pos(f,walk[j],walk[j+1]))
 const [x,z]=route.at(-1)
 assert(x< -1177&&z>2517&&z<2527&&g.skin(x,z)===2,'Cornell sidewalk '+id)
 trip('Cornell walk '+id,route)
}
const visitors=world.life.crowd.static.filter(p=>p.index>=56610&&p.index<56617)
assert.equal(visitors.length,7)
const dogs=world.life.crowd.werryDogs
assert.equal(dogs.length,2)
for(const dog of dogs)for(let t=0;t<dog.span;t+=.045){
 const {x,z,dx,dz}=path(dog,t)
 for(const u of [-.481,0,.566]){
  const X=x+dx*u,Z=z+dz*u
  assert.equal(g.skin(X,Z),0,'Off Werry lawn')
  assert(!g.occupied(X,Z,.297)&&!g.inside(X,Z))
  assert(visitors.every(p=>Math.hypot(p.x-X,p.z-Z)>=.78),'Werry dog through a visitor')
 }
}
// Check the full parked footprint, including the ends at driveway cuts.
const positions=terraceParking(data.k),cars=world.life.list
const curb=cars.filter(([x,z])=>positions.some(([u,v])=>x===u&&z===v))
assert(curb.length>85&&curb.length<=positions.length)
const nearby=cars.filter(([x,z])=>x< -1093&&z>2100).map(box)
for(const [i,a] of nearby.entries())if(a.x< -1172&&a.z>2148){
 for(const b of nearby.slice(0,i))assert(!overlaps(a,b,.01),'Parked cars at '+[a.x,a.z,b.x,b.z])
}
for(const row of curb){
 const a=box(row),{x,z,l,f,w}=a
 assert(!nearby.some(b=>(b.x!==x||b.z!==z)&&overlaps(a,b,.01)),'Street parking at '+[x,z])
 for(const [X,Z,u,v,r] of g.aprons){
  if(Math.abs((x-X)*v-(z-Z)*u)>2.56)continue
  const [center,reach]=a.limits(u,v)
  assert(Math.abs(center-X*u-Z*v)>=reach+r+.22,'Driveway at '+[X,Z])
 }
 for(const i of [-.5,.5])for(const j of [-.5,.5]){
  assert.equal(g.skin(...pos(f,l*i,w*j)),1,'Car hangs over curb at '+[x,z])
 }
}
const batch=new Batch(4096),totals=[0,0,0]
setPrinter(()=>[0,0,1,1])
terraceFittings(null,(x,z,job,p,r)=>{
 assert([x,z,r].every(Number.isFinite))
 for(const l of [0,1,2]){
  batch.ii=batch.vi=0
  job(batch,p,l)
  assert(batch.v.subarray(0,5*batch.vi).every(Number.isFinite))
  assert(batch.i.subarray(0,batch.ii).every(i=>i<batch.vi))
  totals[l]+=batch.ii/3
 }
})
assert(totals[2]>totals[1]&&totals[1]>totals[0])
console.log('College Terrace',contacts,'contacts,',seats.length,'usable seats,',curb.length,'parked at curb, triangles',totals)
