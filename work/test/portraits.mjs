import assert from 'node:assert/strict'
import {people,person,shoulders} from '../src/person.js'
import {player} from '../src/player.js'
import {pose,Stride,transform,walk,talk,dining,eyelid} from '../src/pose.js'
const frames=new Float32Array(Stride)
const distance=(a,b)=>Math.hypot(...a.map((x,i)=>x-b[i]))
let faces=0,locks=0,largest=0,travel=0,hairShift=0
for(let id of [...people,64,65]){
 const bike=id===65||id>=40&&id<=43
 const mesh=id===64||id===65?player(id,2):person(id,2)
 const points=[[],[],[],[]]
 let nx=0
 for(let i=0;i<mesh.vi;i++){
  let k=i*5
  if(mesh.v[k+3]===1&&mesh.v[k+1]>1.65)nx++
  const bone=Math.floor(mesh.v[k+4])
  if(bone<16)continue
  const j=bone-16
  if(!j&&(mesh.n[4*i+3]&255)!==146)continue
  const p=mesh.v.slice(k,k+3)
  const w=mesh.v[k+3]===bone?1:mesh.v[k+4]-bone
  if(bone===19||bone===18)points[j].push([p,w])
  else points[j].push(p)
 }
 assert(nx>500,'incomplete head '+id)
 // The iris coordinates should still describe a complete, paired
 // aperture after the actor has been packed into the vertex format.
 const apertures=[[],[]]
 const hero=id===64||id===65
 for(let i=0;i<mesh.vi;i++){
  const j=4*i+3
  if((mesh.n[j]&255)!==146)continue
  const k=i*5,z=mesh.v[k+2],span=mesh.c[j]
  assert.equal(span>=128,hero,'unexpected lid pivot '+id)
  assert.equal(mesh.v[k+3],bike?1:16,'wrong cornea bone '+id)
  const offset=30+.05*(span&127)
  assert(offset>=30.4&&offset<=36.15,'iris separation '+id)
  if(hero)assert(Math.abs(offset-35.36)<.026)
  const x=Math.abs(z)*1000-offset,y=mesh.v[k+1]*1000-(hero?1590:1611)
  apertures[+(z>0)].push([x,y])
 }
 assert.equal(apertures[0].length,apertures[1].length)
 for(const points of apertures){
  assert(points.length>200,'missing iris '+id)
  const x=points.map(p=>p[0]),y=points.map(p=>p[1])
  assert(Math.abs(Math.min(...x)+Math.max(...x))<.0501,'iris off centre '+id)
  assert(Math.max(...x)>15.55&&Math.max(...x)<18.4,'eye width '+id)
  assert(Math.min(...y)<-4.36&&Math.max(...y)>5.95,'lid pivot outside eye '+id)
 }
 if(bike)continue
 const lead=id===64,eyeY=lead?1.590:1.611,wide=lead?1:shoulders(id)
 const [eyes,jaw,ties,lash]=points
 assert(eyes.length>=420&&lash.length>150,'eyelids '+id)
 assert(jaw.length>65)
 if(ties.length)locks++
 const eyeHeight=()=> {
  let low=2,high=-2
  for(const p of eyes){
   const diff=distance(transform(frames,16,p),transform(frames,1,[p[0],eyeY,p[2]]))
   low=Math.min(low,diff);high=Math.max(high,diff)
  }
  return high-low
 }
 const sample=(t,mode)=>pose(frames,0,mode,t,0,0,0,lead?5302:id,0,0,1.39,wide)
 sample(0,talk)
 const wideOpen=eyeHeight()
 sample(.091,talk)
 assert(eyeHeight()<wideOpen*.085,id+' closed')
 assert(distance(transform(frames,16,[.089,eyeY,.03]),transform(frames,1,[.089,eyeY,.03]))<.0026)
 // Cross the top line at every sample. Each point should arrive at
 // the closed lid while the brush stroke retains its original thickness.
 const rest=[],closed=[]
 for(const [p,w] of lash){
  const a=transform(frames,1,p),q=transform(frames,19,p)
  const delta=q.map((x,i)=>(x-a[i])*w)
  const d=Math.hypot(...delta)
  travel=Math.max(travel,d)
  assert(d<.0145,'lid travel '+id)
  const height=p[1]-eyeY+delta.reduce((s,x,i)=>s+x*frames[13+i*4],0)
  assert(height>-.003&&height<.00196,'lid outside closed eye '+id)
  rest.push(p[1]-eyeY);closed.push(height)
 }
 assert.equal(lash.length,2*30*4)
 for(let j=0;j<lash.length;j+=120)for(let i=j+4;i<j+26;i++){
  const a=rest[i+90]-rest[i],z=closed[i+90]-closed[i]
  assert(a>.0009&&Math.abs(a-z)<.000006,'flattened ink '+id)
  assert(z>0&&closed[i]<-.00125&&closed[i+90]>-.00195,'lash detached '+id)
 }
 for(let p of jaw)assert(distance(transform(frames,17,p),transform(frames,1,p))<.0053)
 sample(.251,walk);assert(Math.abs(eyeHeight()-wideOpen)<.00001)
 sample(.582,dining)
 for(const [p,w] of ties){
  const d=w*distance(transform(frames,18,p),transform(frames,1,p))
  if(lead)hairShift=Math.max(hairShift,d)
  assert(d<(lead?.012:.135))
 }
 faces++;largest=Math.max(largest,mesh.ii/3)
}
// Sample at 120 Hz. The closure should last about a quarter of a second
// from the start of the blink to a fully open eye.
let blinks=0
for(let i=0;i<36;i++){
 let phase=i*.265,left=-1,prior=-1
 for(let f=0;f<120*23;f++){
  const shut=eyelid(f/120,phase)
  if(shut>.01&&left===-1)left=f
  if(shut<=.01&&left>=0){
   if(left>0){
    assert(f-left>19&&f-left<38)
    if(prior>0)assert(left-prior>270)
    blinks++
   }
   prior=left;left=-1
  }
 }
}
assert(blinks>162&&locks>=7)
assert(hairShift>.0001)
console.log({faces,locks,blinks,largest,travel,hairShift})
