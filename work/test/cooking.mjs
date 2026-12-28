import {strict as assert} from 'node:assert'
import {pose,Stride,transform,whisk,rolling} from '../src/pose.js'
import {person,shoulders} from '../src/person.js'
import {villageReaders} from '../src/villageGuests.js'
import {workHeight as top,reach} from '../src/cooking.js'

const c={patrons:[],nav:{disc(){}},design(act,k){return {act,k}}}
villageReaders(c)
const J=new Float32Array(Stride)
const gap=(p,q)=>Math.hypot(...p.map((v,i)=>v-q[i]))
let grasp=0,stretch=0,far=0,low=100,n=0,models=0
for(const {act,k,s} of c.patrons)if(act===whisk){
 const w=shoulders(k),b=person(k,2),wires=[]
 for(let i=0;i<b.vi;i++)if(b.v[i*5+3]===15)wires.push(b.v.slice(i*5,i*5+3))
 assert(wires.length>250)
 assert(s===1)
 models++
 let meets=0,lifts=0
 for(let i=0;i<800;i++){
  pose(J,0,whisk,i/47,0,0,0,k,.9273*k,0,1.3,w)
  const point=(j,x,y,z)=>transform(J,j,[x,y,z])
  if(!i){
   let edge=1,n=0
   for(let t=0;t<b.vi;t++)if(b.v[t*5+3]===8){
    const [x,y,z]=transform(J,8,b.v.slice(t*5,t*5+3))
    const height=y-top-.002
    if(height>.138)continue
    const radius=.137*Math.min(1,.753+height*1.92)
    edge=Math.min(edge,Math.hypot(x-reach,z)-radius)
    n++
   }
   // The hand touches the rim from outside without passing through it.
   assert(n>150&&edge>0&&edge<.004)
  }
  const hand=point(14,0,.774,.194*w),tool=point(15,.206,0,0)
  grasp=Math.max(grasp,gap(hand,tool))
  const tip=point(15,0,0,0)
  if(tip[1]<top+.064)meets++
  if(tip[1]>top+.131)lifts++
  for(let d of [-1,1]){
   let arm=d>0?12:6,z=.194*w*d
   for(let a of [0,1]){
    const p=point(arm+a,0,a?.843:1.113,z)
    const q=point(arm+a+1,0,a?.843:1.113,z)
    stretch=Math.max(stretch,gap(p,q))
   }
  }
  for(let j=0;j<wires.length;j+=7){
   const [x,y,z]=transform(J,15,wires[j])
   low=Math.min(low,y-top)
   if(y<top+.129)far=Math.max(far,Math.hypot(x-reach,z))
  }
  n++
 }
 assert(meets>100&&lifts>38)
}
console.log({models,n,grasp,stretch,far,low})
assert(models===6&&grasp<.003&&stretch<.006)
assert(far<.129&&low>.031)

let cooks=0,maxOffset=0,slip=0
for(const {act,k,s} of c.patrons)if(act===rolling){
 const w=shoulders(k),b=person(k,2)
 let found=false
 for(let j=0;j<b.vi;j++)found||=b.v[j*5+3]===15
 assert(found&&s===1)
 cooks++
 for(let i=0;i<432;i++){
  pose(J,0,rolling,i/60,0,0,0,k,.651*k,0,1.3,w)
  const center=transform(J,15,[0,0,0])
  assert(Math.abs(center[1]-top-.075)<.00001)
  assert(Math.abs(center[0]-.509)<.092)
  for(let d of [-1,1]){
   const joint=d>0?12:6,z=.194*w*d
   const palm=transform(J,joint+2,[0,.774,z]),handle=transform(J,15,[0,0,d*.198])
   maxOffset=Math.max(maxOffset,gap(palm,handle))
   for(let a=0;a<2;a++){
    const p=[0,a?.843:1.113,z]
    slip=Math.max(slip,gap(transform(J,joint+a,p),transform(J,joint+a+1,p)))
   }
  }
 }
}
console.log({cooks,maxOffset,slip})
assert(cooks===4&&maxOffset<.002&&slip<.003)
