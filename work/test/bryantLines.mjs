import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import {bryantRun,northCalifornia,washingtonRun,contact,bryantLines,brace} from '../src/bryantLines.js'
import {servicePost,serviceTip} from '../src/bryantCaliforniaPole.js'
import {oregonCorner,cabinets,oregonMasts} from '../src/oregonCorner.js'
import {follow} from './siteSurvey.js'

setPrinter(()=>[0,0,1,1])
const d=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(d),g=world.nav,b=world.batch
assert.equal(bryantRun.length,30)
assert(g.occupied(176.76,2111.18,.03),'Rinconada bike marker')
assert(!g.occupied(177.87,2111.18,.32),'walk on the block side of the bike marker')
assert(g.occupied(159.74,2112.08,.02),'hydrant missing from Rinconada')
assert(!g.occupied(159.74,2113.37,.33),'cannot pass the hydrant')
assert.deepEqual(bryantRun[16],[176.399,2110.099,12.8,0,11.06])
assert.equal(bryantRun[25],servicePost)
assert(g.occupied(176.44,2063.99,.05))
assert(!g.occupied(177.131,2063.23,.32),'old pole still blocks the walk')
for(const [k,y]of [13.14,11.4,7.75].entries()){
 const tip=contact(bryantRun[15],Math.PI/2,k,1)
 assert(Math.abs(tip[1]-y)<.001&&tip[2]>2063.55&&tip[2]<2063.75)
}
const {abs,hypot,PI}=Math
let pieces=0,conductors=0,risers=0,triangles=0
const checked=new Set()
function insert(x,z,make,row,r){
 for(let l=0;l<=2;l++){
  b.vi=b.ii=0
  make(b,row,l)
  assert(b.vi>0&&b.i.subarray(0,b.ii).every(i=>i>=0&&i<b.vi),[x,z,l])
  checkCell({x,z,extra:r,k:'Bryant'},b)
  triangles+=b.ii/3
 }
 pieces++
}
const nav={disc(x,z){
 if(z<2644){
  const key=x+'/'+z
  assert(!checked.has(key),'double post '+key)
  assert(g.skin(x,z)!==1&&g.height(x,z)>.079,'foot in roadway '+key)
  checked.add(key)
 }
 assert(g.occupied(x,z,.04),'missing pole '+[x,z])
},wall(){},height:(x,z)=>g.height(x,z),rect(){}}
const lamps=[],light={add(...p){lamps.push(p)}}
bryantLines(nav,insert,light)
for(const [x,z]of [[176.806,1596.411],[176.62,1630.1],[176.50,1711.783]])
 assert(lamps.some(([u,v,h])=>hypot(u-x+3.419,v-z,h-8.286)<.002),'Lamp off the end of its arm at '+z)
assert.equal(checked.size,bryantRun.length-1+northCalifornia.length-1+washingtonRun.length-1+1+2)
assert(checked.has('176.5/1711.783')&&checked.has('176.7/1789.027'))
assert(!g.occupied(176.59,1787.693,.285),'old pole blocks apron at 1749')
assert(!checked.has(servicePost[0]+'/'+servicePost[1]))
assert(g.occupied(...brace,.03)&&g.occupied(servicePost[0],servicePost[1],.04))
for(const side of [-1,1]){
 for(const k of [0,1,2])assert.deepEqual(contact(servicePost,PI/2,k,side),serviceTip(k,side))
 assert(Math.abs(serviceTip(0,side)[2]-2469.972)<.005)
}
const [w,W]=washingtonRun
for(const [posts,a] of [[bryantRun,PI/2],[northCalifornia,-.08432],[washingtonRun,Math.atan2(w[1]-W[1],w[0]-W[0])]]){
 for(let i=1;i<posts.length;i++){
  const p=posts[i-1],q=posts[i]
  const len=hypot(p[0]-q[0],p[1]-q[1])
  assert(len>18&&len<61,len)
  for(const s of [-1,1])for(const k of posts===bryantRun?[0,1,2]:[0,2]){
   const u=contact(p,a,k,s),v=contact(q,a,k,s)
   const sag=len*(k===2?.022:.0156)
   for(let j=0;j<=48;j++){
    let t=j/48
    const h=u[1]*(1-t)+v[1]*t-4*t*(1-t)*sag
    assert(h>5.3&&h<15.5,'wire height '+[p,q,k,t,h])
   }
   conductors++
  }
 }
}
oregonCorner({nav,light},insert)
assert.equal(oregonMasts.length,4)
for(const [x,z,w] of cabinets){
 assert(g.inside(x,z)&&g.occupied(x,z+w*.49,.134))
 assert(!g.occupied(162.785,z,.305),'clear sidewalk beside controller '+[x,z,w])
}
for(const [x,z,a,h] of d.diagonal.filter(([x,z])=>z>2659&&z<2660&&x>161&&x<179)){
 const X=x-Math.sin(a)*h,Z=z+Math.cos(a)*h
 const y=follow(g,[[X,Z],[x,z]],.323,.033)
 assert(y[0]>.135&&y.at(-1)<.027&&abs(X-x)>1)
 risers++
}
assert.equal(risers,2)
const crossing=[[162.8,2658.283],[164.028,2659.74],[165.639,2659.74],
 [175.474,2659.74],[176.979,2659.74],[178.311,2658.335]]
const heights=follow(g,crossing,.347,.039)
assert.deepEqual(follow(g,crossing.slice().reverse(),.347,.039).map(y=>y.toFixed(4)),
 heights.slice().reverse().map(y=>y.toFixed(4)))
assert(Math.min(...heights)<.003)
console.log('Bryant to Oregon',{pieces,conductors,triangles,ramps:risers,steps:heights.length})
