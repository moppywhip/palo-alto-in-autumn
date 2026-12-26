import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {union271} from '../src/union271.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav
const w=new Walker(world)
const b=new Batch(10000),r=data.b.find(k=>k[0]===59643)
setPrinter(()=>[0,0,1,1])
union271(b,r,2)
let samples=0,failed=[],blocked=[]
const tested=new Set()
for(let j=0;j<b.vi;j++){
 let i=j*5,x=b.v[i],y=b.v[i+1],z=b.v[i+2]
 if(y<.298||y>1.984||z>-11.43||z< -29.4)continue
 // If a solid is tall enough to obstruct the walk, no part of its
 // waist-high section should fall outside a modeled collision volume.
 let k=Math.round(50*x)*10000+Math.round(50*z)
 if(!tested.has(k)&&!g.occupied(x,z,.225)&&!g.inside(x,z))blocked.push([x,y,z])
 tested.add(k)
}
if(blocked.length)console.log('Vertices outside colliders',blocked.length,blocked.slice(0,3),blocked.slice(-2))
for(let [id,X,W,D] of [[4,131.12,7.62,17.97]]){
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
 }
}
console.log(samples,'dining room starts,',failed.length,'failed exits')
if(failed.length)console.log(failed.slice(0,5))
assert.equal(failed.length,0)
assert.equal(blocked.length,0)
for(let [x,z,place] of [[134.93,-14.813],[133.734,-18.514],[135.132,-25.98],[135.623,-27.305],[136.6,-14.103],[133.16,-12.383]].map(p=>[...p,'Local Union 271'])){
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

