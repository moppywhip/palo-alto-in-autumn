import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import assert from 'node:assert/strict'
const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data,null)
const g=w.nav
// Independent of the route planner. Walk the usable range on the two sidewalks
// between Lytton, University and Hamilton. Any steps into the travel lanes fail.
export function checkWalk(direction,side,z0,z1){
 const xs=Array.from({length:32},(_,i)=>side*(6.27+.098*i))
 let open=new Map()
 for(let x of xs)open.set(x,null)
 const bad=[]
 for(let j=0;j<=Math.abs(z1-z0)*10;j++){
  let z=z0+j*.1*direction
  const next=new Map()
  for(const x of xs){
   if(g.occupied(x,z,.307)||g.skin(x,z)===1)continue
   let best=null,score=1e9
   for(let [v,source] of open)if(Math.abs(v-x)<.112){
    const step=(source?.score??0)+Math.abs(x-v)+Math.abs(Math.abs(x)-8.21)*.016
    if(step<score){score=step;best=source}
   }
   if(score<1e9)next.set(x,{x,z,prev:best,score})
  }
  if(!next.size){
   bad.push(z.toFixed(1))
   for(let x of xs)next.set(x,1)
  }
  open=next
 }
 if(!bad.length){
  const steps=[]
  let step=[...open.values()].sort((a,b)=>a.score-b.score)[0]
  while(step){steps.unshift(step);step=step.prev}
  let p={x:steps[0].x,z:steps[0].z}
  for(let {x,z} of steps){
   g.move(p,x-p.x,z-p.z)
   assert(Math.hypot(p.x-x,p.z-z)<1e-5)
   assert.notEqual(g.skin(p.x,p.z),1)
  }
 }
 console.log(z0,z1,side,bad.length,bad.slice(0,12))
 return bad.length
}
let errors=0
for(let side of [-1,1])for(let [z0,z1] of [[-129,-12],[-12,-129],[12,131],[131,12]])errors+=checkWalk(Math.sign(z1-z0),side,z0,z1)
assert.equal(errors,0)
