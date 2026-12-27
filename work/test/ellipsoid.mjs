import assert from 'node:assert/strict'
import {Frame,Batch,unit} from '../src/mesh.js'
let checked=0
for(let [rx,ry,rz] of [[.192,.105,.018],[.034,.014,.19],[.34,.52,.38],[1,1,1]]){
 for(let t of [0,.615,Math.PI/2,Math.PI,3.562,5.685]){
  const b=new Batch()
  const f=new Frame(b,102.556,823.125,-.817).sub(.43,1.629,t+.817)
  f.ball(-.982,2.435,.019,rx,0xc9bbaa,17,ry,rz,24)
  const center=f.p(-.982,2.435,.019)
  assert.equal(b.vi,375)
  for(let i=0;i<b.vi;i++){
   const dx=b.v[i*5]-center[0],dy=b.v[i*5+1]-center[1],dz=b.v[i*5+2]-center[2]
   const x=(f.u*dx+f.v*dz)/rx,y=dy/ry,z=(f.u*dz-f.v*dx)/rz
   assert(Math.abs(Math.hypot(x,y,z)-1)<.0022)
   const angle=b.v[i*5+3]*Math.PI*2,lat=(b.v[i*5+4]-.5)*Math.PI
   const a=Math.cos(lat)*Math.cos(angle)/rx,h=Math.sin(lat)/ry,c=Math.cos(lat)*Math.sin(angle)/rz
   const n=unit(a*f.u-c*f.v,h,a*f.v+c*f.u)
   for(let j=0;j<3;j++)assert(Math.abs(n[j]-b.n[i*4+j]/126)<.0041)
   checked++
  }
 }
}
console.log(checked,'ellipsoid positions and gradient normals')

