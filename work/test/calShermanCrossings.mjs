import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {shermanAt,shermanStops,shermanPaint} from '../src/calShermanCrossings.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const w=new World(data),nav=w.nav,f=ash(null)
const {hypot,ceil,abs}=Math
let steps=0,vertices=0,largest=0
const junctions=data.i.filter(row=>shermanAt(row[2]))
assert.equal(junctions.length,2,'Birch is a single crossing')
for(const plan of shermanStops){
 const controls=junctions.filter(row=>shermanAt(row[2])===plan)
 assert.equal(controls.length,1)
 const [X,Z,arms,lights,stops]=controls[0]
 assert.equal(arms.length,4)
 assert.equal(lights,0)
 assert.deepEqual(stops,[0,1,2,3])
 for(const [u,v]of plan.posts){
  const {x,z}=f.sub(u,v)
  assert(nav.occupied(x,z,.01),'Missing stop sign at '+[u,v])
  assert(nav.height(x,z)>.095&&!nav.acrossLanding(x,z,.207),'Post in landing or roadway '+[u,v])
 }
 for(let level=0;level<=2;level++){
  const b=new Batch()
  shermanPaint(b,plan,level,()=>[0,0,1,1])
  for(let i=0;i<b.vi*5;i+=5){
   const x=b.v[i],z=b.v[i+2]
   assert(hypot(x-X,z-Z)<29.5,'Paint outside streaming radius')
   assert(nav.skin(x,z)===1&&nav.height(x,z)<.036,'Paint on kerb at '+atAsh(x,z))
   vertices++
  }
 }
 const landings=plan.corners.map(([u,v])=>{
  const q=f.sub(u,v)
  const ramp=data.diagonal.find(([x,z])=>hypot(x-q.x,z-q.z)<.002)
  assert(ramp,'Missing corner '+[u,v])
  const [x,z,a,d]=ramp
  return [{x:x-Math.sin(a)*(d+.068),z:z+Math.cos(a)*(d+.068)},q]
 })
 for(let i=0;i<4;i++)for(const s of [-1,1]){
  const [from,a]=landings[i],[to,b]=landings[(i+s+4)%4]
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
console.log({vertices,steps,largest})
