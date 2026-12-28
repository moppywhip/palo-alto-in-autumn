import assert from 'node:assert/strict'
import {Frame,Batch,unit,sub} from '../src/mesh.js'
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

// The pole rows are texture seams. Keep the vertex normals for each
// meridian, but emit just one triangle per meridian on each end cap.
for(let n of [4,5,9,13,26]){
 const b=new Batch(), f=new Frame(b,39,174,.721,1.66)
 f.ball(0,0,0,.13,0x311414,0,.32,.24,n)
 assert.equal(b.ii,6*n*(Math.max(4,Math.round(n*.58))-1))
 const point=i=>Array.from(b.v.subarray(b.i[i]*5,b.i[i]*5+3))
 let flags=0
 for(let i=0;i<b.ii;i+=3){
  const [p,q,r]=[point(i),point(i+1),point(i+2)]
  const [a,c,d]=sub(q,p),[e,g,h]=sub(r,p)
  const A=c*h-d*g,B=d*e-a*h,C=a*g-c*e
  assert(Math.hypot(A,B,C)>.000001)
  let dot=A*(p[0]-39)+B*(p[1]-1.66)+C*(p[2]-174)
  flags|=dot>0?1:2
 }
 assert.equal(flags,1)
}

