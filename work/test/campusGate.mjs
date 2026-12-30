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
