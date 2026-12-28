import assert from 'node:assert/strict'
import {person,shoulders} from '../src/person.js'
import {pose,supper,Stride,transform} from '../src/pose.js'
import {inPalm,forkGrip,knifeGrip} from '../src/silverware.js'

const distance=(a,b)=>Math.hypot(...a.map((x,j)=>x-b[j]))
let samples=0,slip=0,reach=0,near=Infinity,sweep=0
const a=new Float32Array(Stride)
for(let id=102;id<=113;id++){
 const wide=shoulders(id),mesh=person(id,2)
 const palm={8:[0,.779,-.194*wide+.004],14:[0,.779,.194*wide-.004]}
 let tips=0,food=0,mouth=0
 for(let i=0;i<mesh.vi;i++)if(mesh.v[5*i+3]===15)tips++
 assert(tips>90)
 let previous
 for(let i=0;i<720;i++){
  pose(a,0,supper,i/60,0,0,0,id,id*.431,0,1.34,wide)
  const fork=transform(a,15,[0,0,0]),cut=transform(a,8,inPalm(wide))
  const face=transform(a,1,[.122,1.558,0])
  assert(fork[1]>.8379&&cut[1]>.8389,'utensil enters plate')
  if(distance(fork,[.443,.838,.018])<.014)food++
  if(distance(fork,face)<.003)mouth++
  near=Math.min(near,distance(fork,cut))
  if(previous)sweep=Math.max(sweep,distance(previous,fork))
  previous=fork
  for(let k of [8,14]){
   const grip=k===8?transform(a,8,inPalm(wide,knifeGrip)):transform(a,15,[forkGrip,0,0])
   slip=Math.max(slip,distance(grip,transform(a,k,palm[k])))
   const z=(k===8?-1:1)*.194*wide
   reach=Math.max(reach,distance(transform(a,k-1,[0,.843,z]),transform(a,k,[0,.843,z])))
  }
  samples++
 }
 assert(mouth>20&&food>50,'missed a course '+id)
}
console.log({samples,slip,reach,near,sweep})
assert(near>.034&&slip<.009&&reach<.005&&sweep<.036)
