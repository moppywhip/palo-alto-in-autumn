// Exercise the new northern band on the complete game survey, after
// entrance overrides and the rail and bank crossing plans have run.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {gardenwalk} from '../geo/gardenwalk.mjs'
import {northernWalks} from '../src/creekLife.js'
import {overCreek,railroad} from '../src/creekPlan.js'
import {projectToSegment} from '../src/mesh.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const g=new World(data,null).nav,path=gardenwalk(data.b.filter(row=>row[4].some((v,i)=>i%2&&v< -290)))
const walks=[]
northernWalks(g,(x,z,X,Z)=>walks.push([x,z,X,Z]))
const seen=new Set(),districts=[0,0,0,0,0],q=data.shrub
let nearest=30,closestWalk=30,nearestBank=30,deck=0
for(let j=0;j<q.length;j+=3){
 const x=q[j]/8,z=q[j+1]/8
 if(z>= -344)continue
 const r=Math.floor(q[j+2]/1000)*.01
 const key=q[j]*100000+q[j+1]
 assert(!seen.has(key),'two garden beds at '+x+','+z)
 seen.add(key)
 districts[z> -450?0:z> -564?1:z> -674?2:z> -764?3:4]++
 const nearPath=path(x,z)-r,nearBank=g.stream.distance(x,z)-r
 nearest=Math.min(nearest,nearPath)
 nearestBank=Math.min(nearestBank,nearBank)
 assert(g.stream.depth(x,z)<.006)
 assert(!overCreek(x,z,r+.44)&&!railroad.contains(x,z,r+.44))
 for(let i=0;i<8;i++){
  const a=i*Math.PI*.25
  const u=x+Math.cos(a)*r*.8,v=z+Math.sin(a)*r*.8
  if(g.stream.depth(u,v)>.02)deck++
 }
 for(let line of walks){
  const [u,v,U,V]=line
  if(x<Math.min(u,U)-5||x>Math.max(u,U)+5||z<Math.min(v,V)-5||z>Math.max(v,V)+5)continue
  const [a,b]=projectToSegment(x,z,...line)
  const d=Math.hypot(x-a,z-b)-r
  closestWalk=Math.min(closestWalk,d)
 }
}
console.log({plants:seen.size,districts,walks:walks.length,nearest,nearestBank,closestWalk,deck})
assert(districts.every(n=>n>1800))
assert(nearest>.04&&nearestBank>1.79&&closestWalk>.56)
assert.equal(deck,0)
