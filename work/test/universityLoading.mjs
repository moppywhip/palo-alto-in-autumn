// Walk from Bryant into the service lane, up to each back door and
// clear through the parked vehicles at the end of the 300 block.
import assert from 'node:assert/strict'
import {d,w,g,walk,report,checkParking,height} from './eastWalks.js'
import {Batch,Frame} from '../src/mesh.js'
import {building} from '../src/block.js'
import {specs} from '../src/motors.js'
const {abs,max}=Math
const parked=w.lotCars.filter(([x,z])=>x>=210&&x<249.36&&z>42&&z<49.55)
assert.equal(parked.length,4)
checkParking(parked)
const vertices=[],triangles=[]
for(let id of [59383,59385,64451]){
 const r=d.b.find(a=>a[0]===id)
 if(id!==64451)assert(abs(r[4].at(-1)-41.9)<.031)
 for(let l=0;l<3;l++){
  const b=new Batch()
  building(b,r,l)
  let h=-999,len=0,windows=0
  triangles.push(b.ii/3)
  for(let i=0;i<b.vi;i++){
   const [x,y,z,u,v]=b.v.subarray(5*i,5*i+5)
   assert(Number.isFinite(x+y+z+u+v))
   if(z<26||x<193.75)continue
   h=max(h,y)
   if(id===64451&&x>=193.77&&x<249&&y>=6.42&&z<52.5&&b.n[i*4+3]===23)windows++
   if(x<210.43||z<41.892||z>49.57)continue
   let a=y-height(x,z)
   if(a<.213||a>1.895)continue
   const covered=g.inside(x,z)||g.occupied(x,z,.217)
   assert(covered,'missing obstacle '+[id,l,x,y,z])
   assert(x>249.02||z<45.042||z>46.74,'lane blocked '+[x,z])
   if(l===2)vertices.push([x,y,z])
   len++
  }
  assert(len>18)
  if(id===64451){
   assert(h>17.91&&h<18.53)
   if(l)assert(windows>=48)
  }else if(id===59385)assert(h>8.31&&h<9.89)
  else assert(h>7.34&&h<8.743)
 }
}
for(let [x,z,a,k]of parked){
 const [L,W,H]=specs[k],q=new Frame(null,x,z,a)
 for(let [u,y,v]of vertices){
  if(y>H+.14)continue
  const X=q.u*(u-x)+q.v*(v-z),Z=q.u*(v-z)-q.v*(u-x)
  assert(abs(X)>L*.51||abs(Z)>W*.51,'car intrusion '+[x,z,u,v])
 }
}
walk([[177.53,45.823],[187.268,45.823],[214.471,45.823],[248.558,45.823]])
for(let x of [213.352,217.73,222.891,227.786,234.951,239.439,247.367])walk([[x,45.864],[x,42.738]])
walk([[241.342,45.87],[241.342,48.695],[232.086,48.695],[232.086,45.87]])
walk([[224.183,45.842],[224.183,48.68],[220.579,48.68],[220.579,45.842]])
assert.equal(g.occupied(214.547,48.7,.241),false)
assert.equal(g.occupied(187.681,46.969,.241),true)
console.log({triangles,registered:vertices.length,parked:parked.length})
report()
