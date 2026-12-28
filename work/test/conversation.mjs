import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {roomAt} from '../src/rooms.js'
import {pose,transform,Stride,exchange,talk,seated,stool,dining,supper} from '../src/pose.js'
import {people,person,shoulders,whenSeated} from '../src/person.js'
import {conversations} from '../src/conversation.js'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const c=world.life.crowd,cast=[...c.static,...c.patrons,...c.shoppers]
const all=new Map(cast.map(a=>[a.index,a]))
const unladen=[20,23,24,28,33,34].map(whenSeated)
const seats=cast.filter(a=>a.act===seated||a.act===stool)
const bagless=seats.filter(a=>unladen.includes(whenSeated(a.k)))
assert(bagless.length>=280)
// Exercise the actual near and distant draw calls. When someone stands
// up again their original street model returns, with fresh history.
for(let a of bagless){
 let actor={...a},calls=[]
 let scene={push(...args){calls.push(args)}}
 for(let near of [false,true,true,true]){
  c.used=0
  c.frameNo++
  if(calls.length===3)actor.act=talk
  c.emitPose(scene,actor,a.x,a.y,a.z,a.a,0,1,near)
 }
 assert.equal(actor.k,a.k)
 assert.deepEqual(calls.map(q=>q[0]),[whenSeated(a.k),whenSeated(a.k),whenSeated(a.k),a.k])
 assert.equal(actor.priorModel,a.k)
}
for(let k=20;k<=35;k++){
 const id=whenSeated(k)
 if(id===k)continue
 assert(people.includes(id))
 assert.equal(shoulders(k),shoulders(id))
 for(let l=0;l<3;l++){
  const mesh=person(id,l)
  for(let i=0;i<mesh.vi;i++){
   const j=i*5,y=mesh.v[j+1]
   if(y<1||y>1.465||mesh.v[j+3]>=2)continue
   assert(mesh.v[j]>-.203&&Math.abs(mesh.v[j+2])<.247,'bag on back or arm '+id)
  }
 }
}
// Do not let two facing rows speak through a shop window or choose a
// second partner. Filtering and pairing happen once, before streaming.
const sample=(x,z,a=0)=>({x,z,y:.17,a,act:talk,index:0,phase:1,s:1})
assert.equal(conversations([sample(0,0),sample(0,1.1)]),0)
assert.equal(conversations([sample(0,0),sample(1.3,0,Math.PI),sample(1.4,.3,Math.PI)]),1)
let pairs=0,turns=0,samples=0,slip=0,jump=0,drops=0,peak=0,fold=0,minElbow=Infinity
const joints=new Float32Array(Stride)
const distance=(a,b)=>Math.hypot(...a.map((v,j)=>v-b[j]))
for(let a of all.values()){
 const p=a.pair
 if(!p)continue
 const b=all.get(p.other)
 assert.equal(b.pair.other,a.index)
 assert.equal(roomAt(a.x,a.z),roomAt(b.x,b.z))
 const meal=a.act===dining||a.act===supper
 assert((a.act===b.act||meal||b.act===dining||b.act===supper)&&a!==b)
 if(!p.reply)pairs++
 let voice=0,last=null
 const wide=shoulders(a.k)
 for(let i=0;i<=128;i++){
  const t=(i/128-p.offset)/p.rate
  const e=exchange(t,p,a.phase),r=exchange(t,b.pair,b.phase)
  assert(e.speaking*r.speaking===0&&Number.isFinite(e.nod))
  voice+=e.speaking
  pose(joints,0,a.act,t,0,0,0,a.index,a.phase,0,1.31,wide,null,a.support,p)
  const moving=distance(transform(joints,1,[.111,1.558,0]),transform(joints,17,[.111,1.558,0]))
  if(meal){
   const fork=transform(joints,15,[0,0,0])
   const bite=distance(fork,transform(joints,1,[.122,1.558,0]))<.01
   if(bite)assert.equal(e.speaking,0)
  }else if(e.speaking===0)assert(moving<.000001)
  else if(moving>.002)turns++
  if(a.act===talk||meal)continue
  let wrists=[]
  for(let k of [8,14]){
   const d=k===8?-1:1,z=.194*wide*d
   const wrist=transform(joints,k,[0,.843,z])
   const elbow=transform(joints,k-1,[0,1.113,z])
   minElbow=Math.min(minElbow,elbow[1])
   fold=Math.max(fold,-elbow[0])
   const gap=distance(wrist,transform(joints,k-1,[0,.843,z]))
   slip=Math.max(slip,gap)
   if(gap>.002)drops++
   if(last)jump=Math.max(jump,distance(last[wrists.length],wrist))
   wrists.push(wrist)
   peak=Math.max(peak,wrist[1]-(a.support?.raise||0))
   samples++
  }
  last=wrists
 }
 assert(voice>12&&voice<80)
}
console.log({bagless:bagless.length,pairs,turns,samples,slip,drops,jump,peak,fold,minElbow})
assert.equal(pairs,c.pairs)
assert(pairs>=420&&turns>6000)
assert(slip<.002&&jump<.129&&peak>1)
