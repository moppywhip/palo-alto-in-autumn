// The wrist solve and the articulated shears must agree, even on the
// return stroke. Check the actual bind axes at both occupied chairs.
import assert from 'node:assert/strict'
import {pose,transform,Stride,looking,seated} from '../src/pose.js'
import {shoulders,whenSeated} from '../src/person.js'
import {ramonaGuests} from '../src/cardinalRamonaPlan.js'
import {behindChair} from '../src/barberRig.js'
const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
let client,chairs=0,frames=0,stretch=0,minTip=3,maxTip=0
ramonaGuests(()=>{},()=>{},(f,k,staff)=>{
 const joint=new Float32Array(Stride),wide=shoulders(k)
 if(!staff){
  assert.equal(whenSeated(k),k)
  client={f,wide,joint}
  return
 }
 assert.equal(f.a,client.f.a)
 assert(Math.abs(Math.hypot(f.x-client.f.x,f.z-client.f.z)-behindChair)<.0001)
 chairs++
 for(let i=0;i<=900;i++){
  const t=i/60
  pose(joint,0,looking,t,0,0,0,k,.67,0,1.34,wide,null,{raise:0,foot:0,cutting:k})
  pose(client.joint,0,seated,t,0,0,0,k,.846,0,1.34,client.wide,null,{raise:0,foot:.066,haircut:true})
  for(let d of [-1,1]){
   const j=d===1?14:8,p=[0,.843,d*.194*wide]
   stretch=Math.max(stretch,dist(transform(joint,j,p),transform(joint,j-1,p)))
  }
  const h=transform(client.joint,1,[.032,1.625,0])
  h[0]+=behindChair;h[1]+=client.f.y-f.y
  const tip=dist(h,transform(joint,15,[.071,.004,0]))
  minTip=Math.min(minTip,tip);maxTip=Math.max(maxTip,tip)
  assert(dist(transform(joint,15,[0,0,0]),transform(joint,14,[0,.698,.194*wide-.026]))<.0001)
  frames++
 }
})
console.log({frames,chairs,stretch,minTip,maxTip})
assert.equal(chairs,2)
assert(stretch<.004)
assert(minTip>.084&&minTip<.142&&maxTip>.162)
