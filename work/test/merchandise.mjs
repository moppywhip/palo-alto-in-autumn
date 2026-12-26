import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {miniso} from '../src/university281.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav
const w=new Walker(world)
const b=new Batch(10000),r=data.b.find(k=>k[0]===51643)
setPrinter(()=>[0,0,1,1])
miniso(b,r,2)
let samples=0,closest=Infinity,failed=[],blocked=[]
const tested=new Set(),hinges=[]
for(let j=0;j<b.vi;j++){
 let i=j*5,x=b.v[i],y=b.v[i+1],z=b.v[i+2]
 // The row of prints inside the west wall must never poke through
 // the University window or face the neighboring building.
 if(x<139.391&&x>139&&y>2.6&&y<3.251&&b.n[j*4+3]===22){
  assert(z<-11.6&&b.n[j*4]>100)
 }
 if(y<.298||y>1.984||z>-11.43||z< -36.381)continue
 let u=b.v[i+3],v=b.v[i+4]
 if(Math.abs(u)>2048&&v>2048){
  const X=Math.abs(u)-4096,Z=v-4096
  hinges.push({X,Z,dx:x-X,dz:z-Z,d:Math.sign(u)})
  continue
 }
 // If a solid is tall enough to obstruct the walk, no part of its
 // waist-high section should fall outside a modeled collision volume.
 let k=Math.round(50*x)*10000+Math.round(50*z)
 if(!tested.has(k)&&!g.occupied(x,z,.225)&&!g.inside(x,z))blocked.push([x,y,z])
 tested.add(k)
}
if(blocked.length)console.log('Vertices outside colliders',blocked.length,blocked.slice(0,3),blocked.slice(-2))
assert.equal(new Set(hinges.map(h=>h.X)).size,2)
for(let [id,X,W,D]of [[3,138.74,22.86,24.85]]){
 for(let i=0;i<W*5;i++)for(let j=0;j<D*5;j++){
  let x=X+i/5,z=-11.43-j/5
  if(g.inside(x,z)||g.occupied(x,z,.287))continue
  assert(Math.abs(g.floor({x,z})-.162)<.003)
  samples++
  let exit=w.planner.fromStore([x,z],id)
  if(!exit){failed.push([x,z,'no route']);continue}
  let p={x,z}
  for(let [X,Z]of exit.slice(1)){
   g.move(p,X-p.x,Z-p.z)
   if(Math.hypot(p.x-X,p.z-Z)>.018){failed.push([x,z,X,Z]);break}
  }
  if(Math.abs(x-150.17)>3||z<-16.5)continue
  for(let h of hinges){
   let d=Math.hypot(x-h.X,z-h.Z)
   let s=Math.max(0,Math.min(1,(d-2.775)/2.249))
   let a=h.d*(1-s*s*(3-2*s))*1.559
   let u=h.X+h.dx*Math.cos(a)-h.dz*Math.sin(a)
   let v=h.Z+h.dx*Math.sin(a)+h.dz*Math.cos(a)
   closest=Math.min(closest,Math.hypot(x-u,z-v))
  }
 }
}
console.log(samples,'aisle starts,',failed.length,'failed exits, nearest door',closest.toFixed(3))
if(failed.length)console.log(failed.slice(0,4))
assert.equal(failed.length,0)
assert(closest>.244)
assert.equal(blocked.length,0)
for(let [x,z,place]of [[150.17,-14.813],[143.315,-18.134],[155.02,-23.735],[147.743,-30.103],[151.4,-31.419],[158.662,-25.719]].map(p=>[...p,'MINISO'])){
 w.go({x,z,a:1.31,b:.011})
 assert.equal(w.place,place)
 assert(w.guide(8),'route from '+[x,z])
 let n=0
 while(!w.trail.finished&&n++<23000){
  w.trail.advance(g,w.p,.154)
  assert(w.trail.stalled<1.1,'stuck on way to Paly '+[w.p.x,w.p.z])
 }
 assert(w.trail.finished)
 console.log('to Paly from',place,x,z,Math.round(w.trail.total),'m')
}

