// The cup belongs to the palm. Test the wrist chain, lid angle,
// points of contact and clearance under the chin during the full lift.
import assert from 'node:assert/strict'
import {pose,Stride,transform,coffee,looking,talk,seated} from '../src/pose.js'
import {person,shoulders} from '../src/person.js'
import {sipAt,cupCenter,cupSide,lips,rim} from '../src/takeaway.js'
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
let rest=9,frames=0,first=0,held=0,lifted=0,deviation=0,step=0,error=0
const out=new Float32Array(Stride)
for(const id of [38,39]){
 const w=shoulders(id),z=.194*w
 const cup=[0,cupCenter,z+cupSide],mouth=lips(id)
 const spout=[rim[0],.843+rim[1],z+rim[2]]
 const b=person(id,2)
 let closest=1,disk=1
 for(let i=0;i<b.vi;i++){
  const k=5*i,p=b.v.subarray(k,k+3)
  if((b.n[i*4+3]&255)===76)closest=Math.min(closest,distance(p,mouth))
  if(b.v[k+3]===14)disk=Math.min(disk,distance(p,spout))
 }
 assert(closest<.001&&disk<.0013)
 const wrist=[0,.843,z],elbow=[0,1.113,z]
 for(const act of [coffee,looking,talk,seated]){
  let last
  const support=act===seated?{foot:0,raise:0,rail:0}:null
  const end=act===coffee?35:4.2
  for(let i=0;i<120*end;i++){
   const t=i/120,phase=id===38?0:3.631
   pose(out,0,act,t,0,0,0,1315,phase,0,1.35,w,null,support,null,null,id)
   const a=transform(out,14,cup),top=transform(out,14,spout)
   const face=transform(out,1,mouth)
   const {near,tip}=sipAt(t,phase,act===coffee)
   const gap=distance(face,top)
   error=Math.max(error,distance(transform(out,12,elbow),transform(out,13,elbow)),
    distance(transform(out,13,wrist),transform(out,14,wrist)))
   if(near===1){
    held++
    if(tip>.9)lifted++
    deviation=Math.max(deviation,gap)
   }else if(!near){
    const heel=transform(out,14,[-.06,cupCenter,z+cupSide])
    assert(Math.hypot(heel[0]-a[0],heel[2]-a[2])<.0001)
    rest=Math.min(rest,gap)
    first++
   }
   if(last)step=Math.max(step,distance(a,last))
   last=a
   frames++
  }
 }
}
console.log({rest,frames,first,held,lifted,deviation,step,error})
assert(rest>.184)
assert(deviation<.0001&&held>300&&lifted>78)
assert(error<.0001&&step<.009)
