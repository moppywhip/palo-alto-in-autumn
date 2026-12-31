// A lamp must not wink out as the viewer walks through a cell boundary.
// Compare the same energy against an unculled sum over all fixtures.
import assert from 'node:assert/strict'
import {venues,cells,local,fixtureGrid} from '../mac/fixtures.mjs'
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
// Read back the exact binary layout used by the two Metal light passes.
const buf=fixtureGrid()
const u=new Uint32Array(buf.buffer,buf.byteOffset,buf.byteLength/4)
const f=new Float32Array(u.buffer,u.byteOffset,u.length)
assert.equal(u[0],0x50414c31)
assert.equal(u[1],u.length)
assert.equal(u[11],venues.length);assert.equal(u[12],count)
assert.equal(u[10]+count*8,u.length)
const origins=[u[2]|0,u[3]|0]
let tested=0,first=0
for(const [i,room] of venues.entries()){
 const {plan,width,depth,lights}=room
 const {pitch,w,h,rows,refs}=cells(room)
 const b=u[7]+i*12
 const [x,z,c,s,a,d,low,top,inverse]=f.slice(b,b+9)
 const close=(x,y)=>assert(Math.fround(x)===Math.fround(y),JSON.stringify([i,x,y]))
 close(x,plan.x);close(z,plan.z);close(c,Math.cos(plan.a||0));close(s,Math.sin(plan.a||0))
 close(width,a);close(depth,d);close(low,plan.y-.072);close(top,room.top);close(inverse,1/pitch)
 assert.deepEqual(Array.from(u.slice(b+9,b+11)),[w,h])
 for(const [t,[offset,size]]of rows.entries()){
  const k=u[8]+2*(u[b+11]+t)
  assert.equal(u[k+1],size)
  assert.deepEqual(Array.from(u.slice(u[9]+u[k],u[9]+u[k]+size)),refs.slice(offset,offset+size).map(j=>j+first))
  // Check four corners and centre against the coarse outdoor index.
  for(const [sx,sz]of [[0,0],[1,0],[1,1],[0,1],[.5,.5]]){
   const a=Math.min(2*width,(t%w+sx)*pitch)-width
   const d=Math.min(depth,(Math.floor(t/w)+sz)*pitch)
   const ix=Math.floor((x+a*c+d*s)/16)-origins[0]
   const iz=Math.floor((z+a*s-d*c)/16)-origins[1]
   const tile=16+2*(ix+iz*u[4]),start=u[6]+u[tile]
   const list=Array.from(u.slice(start,start+u[tile+1]))
   assert(list.includes(i))
   assert(list.every((j,n)=>!n||list[n-1]<j))
   tested++
  }
 }
 for(const [x,y,z,r,k,color]of lights){
  const a=u[10]+first++*8
  close(x,f[a]);close(y,f[a+1]);close(z,f[a+2]);close(1/(r*r),f[a+3])
  for(const [j,shift]of [16,8,0].entries())close(k*((color>>shift&255)/255)**1.69,f[a+4+j])
 }
}
// An enlarged venue set must not wrap the reference offset at 65,536.
const stress=fixtureGrid(Array.from({length:Math.ceil(65536/u[14])+1},()=>venues).flat())
assert(stress.readUInt32LE(14*4)>65535)
assert.throws(()=>fixtureGrid([]))
console.log({words:u.length,tested,refs:u[14]})
console.log({rooms:venues.length,count,peak,samples,mean:taps/samples})
