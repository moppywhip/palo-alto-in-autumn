// Both zebra crossings meet the same curved landing across Park Boulevard.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {parkMarkings} from '../src/parkCirclePaint.js'
setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync('geo/world.json'))
const g=new World(data,null).nav
assert(data.parkCircle)
const ramps=data.diagonal.filter(([x,z])=>Math.hypot(x+518,z-1858)<19)
assert.equal(ramps.length,3)
const trips=[
 [[-511.99,1838.404],[-512.96,1840.749],[-518.71,1855.47],[-518.135,1857.265],[-518.665,1858.934],[-520.28,1859.69],[-522.37,1859.65]],
 [[-522.37,1859.65],[-520.28,1859.69],[-518.814,1860.137],[-518.703,1861.206],[-521.088,1864.719],[-519.162,1875.64],[-518.959,1877.849]]
]
let steps=0,peak=0
for(const path of trips){
 let [x,z]=path[0],last=g.height(x,z)
 assert(Math.abs(last-.14)<.012)
 for(const [a,b] of path.slice(1)){
  const n=Math.ceil(Math.hypot(a-x,b-z)*80)
  for(let i=1;i<=n;i++){
   const u=x+(a-x)*i/n,v=z+(b-z)*i/n,h=g.height(u,v)
   assert(!g.occupied(u,v,.428),'Blocked crossing at '+[u,v])
   assert(Math.abs(h-last)<.027,'Curb at '+[u,v,h,last])
   peak=Math.max(peak,Math.abs(h-last))
   last=h
   steps++
  }
  x=a
  z=b
 }
 assert(Math.abs(last-.14)<.012)
}
const mesh=new Batch()
let triangles=0
for(const level of [0,1,2]){
 mesh.vi=mesh.ii=0
 parkMarkings(mesh,null,level)
 assert(mesh.ii>90)
 const {v,i,n}=mesh
 for(let j=0;j<mesh.ii;j+=3){
  let X=0,Z=0
  for(const k of [i[j],i[j+1],i[j+2]]){
   const x=v[5*k],z=v[5*k+2]
   assert.equal(g.skin(x,z),1,'Paint off road at '+[x,z])
   assert(n[4*k+1]>120,'Inverted paint at '+[x,z])
   X+=x
   Z+=z
  }
  assert.equal(g.skin(X/3,Z/3),1,'Paint across island at '+[X/3,Z/3])
  triangles++
 }
}
console.log('Park Boulevard crossings',{steps,peak,triangles})
