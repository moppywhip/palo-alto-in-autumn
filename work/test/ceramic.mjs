// Profile topology and material packing. Includes the 128 boundary in
// the signed normal and unsigned material bytes of the Metal vertex.
import assert from 'node:assert/strict'
import {vessel,bath} from '../src/ceramic.js'
import {M} from '../src/palette.js'
import {Batch,Frame} from '../src/mesh.js'
let pieces=0,faces=0
for(const shape of [1,.563,.617])for(const segments of [14,24,44])for(const profile of [bath,undefined]){
 const b=new Batch(24),f=new Frame(b,-273,698,2.081,.193)
 vessel(f,0,0,0,1.814,.633,.872,0xf5f4ec,M.GLAZE,profile,segments,shape)
 const edges=new Map(),p=[]
 for(let i=0;i<b.vi;i++){
  const [x,y,z]=b.v.slice(5*i,5*i+3),[nx,ny,nz,id]=b.n.slice(4*i,4*i+4)
  p.push([x,y,z])
  assert(Number.isFinite(x+y+z))
  assert(Math.abs(Math.hypot(nx,ny,nz)-126)<1)
  assert.equal(id&255,128)
 }
 for(let j=0;j<b.ii;j+=3){
  const [a,c,d]=b.i.slice(j,j+3)
  const [x,y,z]=p[a],[u,v,w]=p[c].map((s,i)=>s-p[a][i]),[X,Y,Z]=p[d].map((s,i)=>s-p[a][i])
  const normal=[v*Z-w*Y,w*X-u*Z,u*Y-v*X]
  assert(Math.hypot(...normal)>1e-8)
  for(const [s,t]of [[a,c],[c,d],[d,a]]){
   assert(!edges.has(s+','+t))
   edges.set(s+','+t,1)
   const dot=normal.reduce((sum,o,k)=>sum+o*b.n[s*4+k],0)
   assert(dot>=-Math.hypot(...normal)*.12,'Inverted shading normal')
  }
  faces++
 }
 for(const id of edges.keys())assert(edges.has(id.split(',').reverse().join(',')))
 pieces++
}
console.log({pieces,faces})
