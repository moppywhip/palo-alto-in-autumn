// A lamp must not wink out as the viewer walks through a cell boundary.
// Compare the same energy against an unculled sum over all fixtures.
import assert from 'node:assert/strict'
import {venues,cells,local,source} from '../mac/fixtures.mjs'
import {rng} from '../src/palette.js'
const r=rng(8204)
let peak=0,count=0,samples=0,taps=0
for(const venue of venues){
 const {lights,plan,width,depth}=venue
 const {pitch,w,h,refs,rows}=cells(venue)
 assert.equal(rows.length,w*h)
 count+=lights.length
 const c=Math.cos(plan.a||0),s=Math.sin(plan.a||0)
 for(const [x,y,z,radius,energy,color] of lights){
  const [a,d]=local(plan,x,z)
  assert(Math.abs(a)<width&&d>0&&d<depth&&y>.26&&radius>0&&energy>0&&color>0)
 }
 for(let j=0;j<13000;j++){
  const x=r.b(-width,width),d=r.b(0,depth)
  const X=plan.x+x*c+d*s,Z=plan.z+x*s-d*c,Y=r.b(.135,3.49)
  const [a,b]=local(plan,X,Z)
  assert(Math.hypot(x-a,d-b)<1e-6)
  const k=Math.floor((a+width)/pitch)+Math.floor(b/pitch)*w
  const [offset,n]=rows[k]
  const power=([x,y,z,r,k])=>{
   const d2=(x-X)**2+(y-Y)**2+(z-Z)**2
   return k*Math.max(0,1-d2/(r*r))**2/(1+.924*d2)
  }
  let sum=0,full=0
  for(let i=0;i<n;i++)sum+=power(lights[refs[i+offset]])
  for(const lamp of lights)full+=power(lamp)
  assert(Math.abs(sum-full)<1e-6)
  peak=Math.max(peak,n);taps+=n;samples++
 }
}
assert(count>=50&&peak<24)
assert(!source().match(/NaN|undefined|Infinity/))
console.log({rooms:venues.length,count,peak,samples,mean:taps/samples})
