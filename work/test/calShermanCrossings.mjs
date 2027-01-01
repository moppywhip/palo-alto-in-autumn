import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {sideStreetAt,shermanStops,stauntonStops,sideStreetPaint} from '../src/calSideStreets.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const w=new World(data),nav=w.nav,f=ash(null)
const {hypot,ceil,abs}=Math
let steps=0,vertices=0,largest=0
const junctions=data.i.filter(row=>sideStreetAt(row[2]))
assert.equal(junctions.length,4,'Birch is a single crossing, Staunton ends at two junctions')
for(const plan of [...shermanStops,...stauntonStops]){
 const controls=junctions.filter(row=>sideStreetAt(row[2])===plan)
 assert.equal(controls.length,1)
 const [X,Z,arms,lights,stops]=controls[0]
 assert.equal(arms.length,plan.all?4:3)
 assert.equal(lights,0)
 assert.deepEqual(stops,plan.all?[0,1,2,3]:[2])
 for(const [u,v]of plan.posts){
  const {x,z}=f.sub(u,v)
  assert(nav.occupied(x,z,.01),'Missing stop sign at '+[u,v])
  assert(nav.height(x,z)>.095&&!nav.acrossLanding(x,z,.207),'Post in landing or roadway '+[u,v])
 }
 for(let level=0;level<=2;level++){
  const b=new Batch()
  sideStreetPaint(b,plan,level,()=>[0,0,1,1])
  for(let i=0;i<b.vi*5;i+=5){
   const x=b.v[i],z=b.v[i+2]
   assert(hypot(x-X,z-Z)<29.5,'Paint outside streaming radius')
   assert(nav.skin(x,z)===1&&nav.height(x,z)<.036,'Paint on kerb at '+atAsh(x,z))
   vertices++
  }
 }
 const landings=plan.corners.map(([u,v])=>{
  const q=f.sub(u,v)
  const ramp=[...data.diagonal,...data.ramps].find(([x,z])=>hypot(x-q.x,z-q.z)<.002)
  assert(ramp,'Missing corner '+[u,v])
  const [x,z,a,value]=ramp,d=ramp.length>5?value:1.496
  return [{x:x-Math.sin(a)*(d+.068),z:z+Math.cos(a)*(d+.068)},q]
 })
 const legs=plan.all?4:landings.length-1
 for(let i=0;i<legs;i++)for(const reverse of [false,true]){
  const pair=[landings[i],landings[(i+1)%landings.length]]
  const [[from,a],[to,b]]=reverse?pair.reverse():pair
  const p={...from}
  nav.stream.spawn(p,false)
  for(const q of [a,b,to]){
   const {x,z}=p,n=ceil(hypot(q.x-x,q.z-z)/.042)
   const dx=(q.x-x)/n,dz=(q.z-z)/n
   for(let j=1;j<=n;j++){
    const y=nav.floor(p)
    nav.move(p,dx,dz)
    const dzStep=abs(nav.floor(p)-y)
    largest=Math.max(largest,dzStep)
    assert(dzStep<.036,'Step at '+atAsh(p.x,p.z))
    assert(hypot(p.x-x-j*dx,p.z-z-j*dz)<.014,'Blocked at '+atAsh(p.x,p.z))
    steps++
   }
  }
 }
}
// These poles stand in the line of the distant sidewalk. A player
// should have room for a wide turn on the landward side of each one.
for(const {road,posts} of shermanStops){
 const [u,v]=posts[2],pole=f.sub(u,v)
 assert(nav.occupied(pole.x,pole.z,.035),'Missing Sherman stop at '+road)
 for(let j=-10;j<=10;j++){
  const q=f.sub(u+.824,v+j*.066)
  assert(!nav.occupied(q.x,q.z,.551)&&!nav.inside(q.x,q.z),'Narrow path at '+road)
  assert(nav.height(q.x,q.z)>.117,'Fell off sidewalk at '+road)
 }
}
console.log({vertices,steps,largest})
