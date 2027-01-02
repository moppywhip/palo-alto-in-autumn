import assert from 'node:assert/strict'
import {Frame,Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {depotBin,platformLight} from '../src/depotFixtures.js'
import {fixture} from '../src/fixture.js'
import bin from '../geo/fixtures/depotBin.json' with {type:'json'}
import single from '../geo/fixtures/depotLamp.json' with {type:'json'}
import twin from '../geo/fixtures/depotTwin.json' with {type:'json'}

const close=(x,y)=>assert.ok(Math.abs(x-y)<.0003,`${x} differs from ${y}`)
const validMaterials=new Set(Object.values(M))
function inspect(model,draw){
 let previous=0
 for(const [level,mesh] of model.levels.entries()){
  // A small buffer that already holds unrelated triangles exercises both
  // the growth path and the base vertex offset for the imported indices.
  const a=new Batch(8),b=new Batch(8),f=new Frame(b,211,-92,1.37,3.992)
  f.box(0,.5,0,1,1,1,0xff0000)
  const start=b.vi,offset=b.ii
  fixture(new Frame(a),level,model)
  draw(f,level)
  assert.equal(a.vi,mesh.vertices.length/7)
  assert.equal(b.vi,a.vi+start)
  assert.equal(b.ii,a.ii+offset)
  assert(a.ii>previous)
  assert(a.ii<5500)
  previous=a.ii
  const lo=[Infinity,Infinity,Infinity],hi=lo.map(x=>-x)
  for(let j=0;j<a.vi;j++){
   const v=j*5,w=j*4,k=v+start*5,q=w+start*4
   let [x,y,z]=a.v.subarray(v,v+3),[nx,ny,nz,m]=a.n.subarray(w,w+4)
   assert(validMaterials.has(m))
   if(m===M.CONCRETE)assert(a.v[v+3]>3000,'sidewalk joints on a fixture')
   assert(Math.abs(Math.hypot(nx,ny,nz)-126)<1)
   assert.equal(m,b.n[q+3])
   let t=f.p(x,y,z)
   for(let i=0;i<3;i++){
    close(t[i],b.v[k+i])
    lo[i]=Math.min(lo[i],a.v[v+i])
    hi[i]=Math.max(hi[i],a.v[v+i])
   }
   assert(Math.abs(f.u*nx-f.v*nz-b.n[q])<=.51)
   assert.equal(ny,b.n[q+1])
   assert(Math.abs(f.v*nx+f.u*nz-b.n[q+2])<=.51)
   assert(Number.isFinite(a.v[v+3]+a.v[v+4]))
  }
  for(let j=0;j<a.ii;j++){
   assert(a.i[j]<a.vi)
   assert.equal(b.i[j+offset],start+a.i[j])
  }
  close(lo[1],0)
  if(model===bin){
   close(hi[1],1.1176)
   close(hi[0]-lo[0],.6604)
   for(const side of [1,-1])for(const axis of [0,2]){
    // Project each triangle onto the face. All four slots remain open
    // even in the coarsest mesh, with a solid rim above and below.
    const solid=y=>{
     for(let i=0;i<a.ii;i+=3){
      const tri=[0,1,2].map(j=>a.i[i+j]*5)
      if(tri.some(v=>side*a.v[v+axis]<.195))continue
      const signs=tri.map((v,j)=>{
       const w=tri[(j+1)%3]
       return (a.v[v+1]-y)*a.v[w+2-axis]-(a.v[w+1]-y)*a.v[v+2-axis]
      })
      if(signs.every(t=>t>=0)||signs.every(t=>t<=0))return true
     }
     return false
    }
    assert(solid(.866))
    assert(!solid(1.014))
    assert(solid(1.083))
   }
  }else{
   close(hi[0],1.109)
   assert(hi[1]>5.12&&hi[1]<5.14)
   if(model===twin)close(lo[0],-1.109)
   else assert(lo[0]>-.15)
  }
 }
}
inspect(bin,depotBin)
// The platform renderer rotates the local lamp across the platform.
for(const model of [single,twin]){
 inspect(model,(f,l)=>platformLight(f.sub(0,0,-Math.PI/2),l,model===twin,false))
}
console.log('Three distance levels, four hopper openings and both platform lamp profiles verified')
