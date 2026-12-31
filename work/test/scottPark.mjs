import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {seatApproach} from '../src/benches.js'
import {scottPark} from '../src/scottPark.js'

setPrinter(()=>[0,0,1,1])
const w=new World(JSON.parse(readFileSync('geo/world.json'))),g=w.nav
const name='Scott Park',walker=new Walker(w)
const path=[
 [[249.661,569.387],[249.678,578.981],[249.645,598.315],[249.723,615.11],[252.491,615.207]],
 [[261.948,569.199],[262.014,578.899],[261.979,589.332],[262.015,597.484],[266.342,597.534]],
 [[249.636,590.411],[261.956,590.565],[266.462,590.558],[266.423,614.542],[266.418,617.201]],
 [[266.436,604.977],[263.762,605.121],[263.821,609.345],[253.536,608.891],[253.548,613.271],[266.386,613.441]],
 [[266.351,610.174],[273.946,610.188],[290.284,610.559]],
 [[261.978,587.349],[264.727,587.42],[265.017,586.874]],
 [[257.877,590.42],[255.38,593.325],[255.445,597.272],[250.008,597.081]]
]
let steps=0
for(const route of path){
 for(const line of [route,route.slice().reverse()]){
  for(let j=1;j<line.length;j++){
   const [x,z]=line[j-1],[X,Z]=line[j],n=Math.ceil(Math.hypot(x-X,z-Z)/.028)
   let last=g.height(x,z)
   for(let k=0;k<=n;k++){
    const u=x+(X-x)*k/n,v=z+(Z-z)*k/n
    assert(!g.inside(u,v)&&!g.occupied(u,v,.326),'blocked '+[u,v])
    const y=g.height(u,v)
    assert(Math.abs(y-last)<.17,'step '+[u,v,last,y])
    last=y
    steps++
   }
  }
 }
}
for(let [x,z]of [[249.095,570.1],[260.135,605.146],[255.64,572.44],[257.006,595.368],
 [265.404,586.213],[252.641,593.99],[263.75,584.023],[254.06,599.242]])
 assert(g.occupied(x,z,.17),'missing park fixture at '+[x,z])
for(let [x,z]of [[255.421,578.661],[259.04,611.237],[286.412,609.981]])
 assert.equal(g.here({x,z,y:1.803}),name)
assert.notEqual(g.here({x:286.611,z:587.21,y:1.803}),name)
const seats=new Set([...w.benches.values()].flat().filter(s=>s.site===name))
assert.equal(seats.size,20)
for(let s of seats){
 const [u,v,d]=seatApproach(s)
 const x=s.x+u*d,z=s.z+v*d
 assert(!g.occupied(x,z,.319)&&!g.inside(x,z),'seat access '+[x,z])
 assert(Math.abs(g.height(x,z)-s.base)<.028,'seat grade '+[x,z])
 Object.assign(walker.p,{x,z,y:s.base+1.649,a:s.center,b:0})
 assert.equal(walker.bench,s)
 assert(walker.sit())
 assert.equal(walker.seat.site,name)
 walker.sit()
 assert(!walker.seat)
 assert.equal(walker.p.x,x)
 assert.equal(walker.p.z,z)
}
const counts=[]
scottPark({nav:{wall(){},rect(){},disc(){},post(){}}},(x,z,draw,arg)=>{
 const faces=[]
 for(let level of [0,1,2]){
  const b=new Batch()
  b.growth=[]
  draw(b,arg,level)
  assert(b.ii>0)
  for(let i=0;i<b.vi;i++){
   for(let j=0;j<3;j++)assert(Number.isFinite(b.v[i*5+j]))
   assert(Math.hypot(b.n[4*i],b.n[4*i+1],b.n[4*i+2])>119)
  }
  faces.push(b.ii/3)
 }
 counts.push(faces)
})
assert.equal(counts.length,2)
console.log({walks:path.length*2,steps,seats:seats.size,counts})
