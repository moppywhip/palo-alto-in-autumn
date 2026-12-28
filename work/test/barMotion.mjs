// Scan the actual skinned server through delivery and withdrawal. The
// drainboard projects above the polished stone next to the bartender.
import assert from 'node:assert/strict'
import {person} from '../src/person.js'
import {diningSeats} from '../src/dining.js'
import {serverPose,handoff,awayAt} from '../src/tableService.js'
import {Stride,transform} from '../src/pose.js'
import {counter} from '../src/unionTables.js'

const q=diningSeats.find(q=>q.table.id==='271-bar')
const J=new Float32Array(Stride),bar=counter(null)
const body=person(45,2),mesh=body.v
let min=1,over=0,frames=0,maxStep=0
const prev=new Float32Array(body.vi*3)
for(let item of [0,1]){
 for(let i=0;i<awayAt*90;i++){
  let t=i/90,d=handoff(q,{t,item}),{root,yaw}=d
  serverPose(J,0,d,t)
  const u=Math.cos(yaw),v=Math.sin(yaw)
  let gap=Infinity
  for(let k=0;k<body.vi*5;k+=5){
   const p=[mesh[k],mesh[k+1],mesh[k+2]],j=mesh[k+3],w=mesh[k+4],next=Math.floor(w)
   const a=transform(J,j,p)
   if(w!==next){
    const b=transform(J,next,p)
    for(let g=0;g<3;g++)a[g]+=(b[g]-a[g])*(w-next)
   }
   if(j>=12&&j<15){
    const p=k/5*3
    if(i)maxStep=Math.max(maxStep,Math.hypot(prev[p]-a[0],prev[p+1]-a[1],prev[p+2]-a[2]))
    prev[p]=a[0];prev[p+1]=a[1];prev[p+2]=a[2]
   }
   const z=bar.x-(root[0]+d.scale*(u*a[0]-v*a[2]))
   if(z<-.146||z>.768)continue
   const y=q.base+d.scale*a[1]-bar.y
   const dy=y-(z>=-.129&&z<.006?1.1032:1.097)
   if(y<.987&&z<-.025)continue
   gap=Math.min(gap,dy)
   over++
  }
  assert(gap>.005,`Bar contact at ${t} s for ${item}`)
  min=Math.min(min,gap)
  frames++
 }
}
assert(over>100000)
assert(maxStep<.029,'Arm jumped during service')
console.log({min,frames,over,maxStep})
