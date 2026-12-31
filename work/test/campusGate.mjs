// A guide started anywhere inside the gate approach must continue toward
// campus. Sending it back to the downtown end forced a sharp U-turn.
import assert from 'node:assert/strict'
globalThis.stanfordDistrict=true
globalThis.stanfordGrade=()=>0
globalThis.stanfordPath=(x,z,X,Z)=>[[x,z],[X,Z]]
const {crossCampus,inbound}=await import('../src/stanfordWalk.js')
const {Trail,distance}=await import('../src/walk.js')
const {atStanford}=await import('../src/grounding.js')
const quad={x:-1887,z:657,a:2.713,b:.121}
let graph=0
const plan={clear:()=>true,build(a,b){graph++;return {line:[[a.x,a.z],[b.x,b.z]]}}}
let count=0
for(let j=0;j<4;j++){
 const [x,z]=inbound[j],[X,Z]=inbound[j+1]
 for(let h=.01;h<1;h+=.091){
  const p={x:x+h*(X-x),z:z+h*(Z-z),a:0,b:.05}
  assert(!atStanford(p.x,p.z))
  const outward=crossCampus(plan,p,quad,false,Trail)
  const back=crossCampus(plan,quad,p,false,Trail)
  assert.deepEqual(outward.line,[...back.line].reverse())
  assert(distance(outward.line[0],[p.x,p.z])<.024)
  for(let i=1;i<outward.line.length;i++)assert(outward.line[i][0]<outward.line[i-1][0])
  // A forecast on either side of a vertex cannot move the actual cursor.
  const [a,b]=outward.gaze(8.4,21)
  assert(Number.isFinite(a+b)&&!outward.index&&!outward.at)
  count++
 }
}
assert.equal(graph,0)
const start={x:-493.28,z:45.96}
const ready=crossCampus(plan,start,quad,false,Trail)
assert(ready.total<1550&&ready.total>1520)
assert.equal(graph,0)
// A barrier between the visitor and the next turn still requires the
// normal downtown route finder. The same applies on the other sidewalk.
crossCampus({...plan,clear:()=>false},start,quad,false,Trail)
crossCampus(plan,{x:-493,z:65},quad,false,Trail)
assert.equal(graph,2)
console.log({count,forwardAndBack:count*2,gateToQuad:ready.total})

// Both turns at Arboretum should use the path on the nearer bank. The
// planned route in the native survey used to backtrack on Palm Drive.
const field={x:-878.365,z:982.257,a:-2.201,b:.08}
const toward=crossCampus(plan,start,field,false,Trail)
const away=crossCampus(plan,field,start,false,Trail)
assert.deepEqual(away.line,[...toward.line].reverse())
assert.deepEqual(toward.line.at(-2),inbound[9])
// When starting for Paly from the stadium, the camera must follow the
// avenue all the way across the school's latitude in both directions.
const {paly}=await import('../src/places.js')
const far=[[-878.365,982.257],[-903.125,948.875],[-922.5,911.375]]
for(let line of [far,[...far].reverse()]){
 const ride=new Trail(line,paly)
 const [a,b]=line,[x,z]=a,[X,Z]=b
 const heading=Math.atan2(Z-z,X-x)
 for(let s=1;s<25;s+=.119){
  const [yaw,pitch]=ride.gaze(8.4,s)
  assert(Math.abs(yaw-heading)<1e-5&&Math.abs(pitch-.086)<1e-5)
 }
}
const local=new Trail([[-507,924],[-502,939],[-479,952],[-473,953.2]],paly)
assert(local.gaze(3.22,14)[1]>.192,'Tower Building should still be framed on the approach')

// A diagonal from the grove crosses both lanes wherever the last car
// in the queue happens to stop. Reach the painted legs in both directions.
const {southWalks}=await import('../src/galvezPlan.js')
const market={x:-472.984,z:698.819,a:-2.028,b:.096}
const there=crossCampus(plan,market,field,false,Trail)
const back=crossCampus(plan,field,market,false,Trail)
assert.deepEqual(there.line.slice(0,-1),southWalks.arboretum)
assert.deepEqual(back.line,[...there.line].reverse())
const onNorthSide={x:-629.358,z:621.451,a:1,b:.094}
assert.deepEqual(crossCampus(plan,market,onNorthSide,false,Trail).line.slice(0,-1),southWalks.market)
