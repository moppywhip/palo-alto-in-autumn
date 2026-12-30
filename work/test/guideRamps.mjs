// The guide should cross between both detectable warnings, without
// riding over the exposed side of a curb or cutting across a chair.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
globalThis.stanfordGrade=()=>0
globalThis.stanfordBlocked=()=>false
globalThis.stanfordFinish=()=>2
const {World}=await import('../src/world.js')
const {Paths,Trail,distance}=await import('../src/walk.js')
const {rampPair}=await import('../src/sidewalk.js')
const {viaRamps}=await import('../src/guideRamps.js')
const {targets}=await import('../src/directory.js')
const world=new World(JSON.parse(readFileSync('geo/world.json')))
const g=world.nav,paths=new Paths(g)
paths.prepare()

let count=0,step=0,cafe=0
function test(line,a,b,first,last){
 assert(line?.length>=2)
 assert.equal(line[0],a)
 assert.equal(line.at(-1),b)
 const trail=new Trail(line,{})
 let firstGap=8,lastGap=8,pre=g.height(...a)
 for(let s=0;s<=trail.total;s+=.042){
  const p=trail.point(s),h=g.height(...p)
  const start=distance(p,first),end=distance(p,last)
  firstGap=Math.min(firstGap,start)
  lastGap=Math.min(lastGap,end)
  if(Math.min(start,end)<3)step=Math.max(step,Math.abs(h-pre))
  assert(!g.occupied(...p,.286))
  pre=h
 }
 assert(firstGap<.568&&lastGap<.568)
}
for(const [X,Z,arms] of g.city.i)for(const arm of arms){
 if(arm[5]!==3)continue
 const {A,B}=rampPair(g,X,Z,arm)
 for(const [P,Q] of [[A,B],[B,A]]){
  const a=P[2],b=Q[2]
  test(paths.search(a,b),a,b,P[0],Q[0])
  const short=new Trail([a,P[1],Q[1],b],{})
  test(viaRamps(paths,short,paths.ramps),a,b,P[0],Q[0])
  count++
 }
}
assert(count>=56)

// Approaching Phở Hà Nội from the theatre or the deli, the outside
// chairs and the parked bike used to send the guide into traffic.
for(const [from,to] of [[0,49],[49,0],[49,57],[57,49]]){
 const pair=[targets[from],targets[to]].map(({x,z})=>[x,z])
 const line=paths.search(...pair)
 const trail=new Trail(line,{})
 let pre=g.height(...line[0]),covered=0
 for(let s=0;s<trail.total;s+=.053){
  const [x,z]=trail.point(s),h=g.height(x,z)
  if(x>=-102&&x<=15)step=Math.max(step,Math.abs(h-pre))
  if(x>=-21&&x<=-12){
   assert(h>.103&&z< -8&&z> -11.55&&!g.occupied(x,z,.286))
   covered++
  }
  pre=h
 }
 assert(covered>158)
 cafe+=covered
}
assert(step<.05)
console.log({count,cafe,step})
