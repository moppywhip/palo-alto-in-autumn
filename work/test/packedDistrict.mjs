// The staged survey is a data-only copy. Check it under the same inputs
// as a fresh scene, including walking paths, geometry, traffic and poses.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import '../mac/host.js'
const data=readFileSync('geo/world.json','utf8')
const author=globalThis.makeScene(data,'{}',true,false,true)
const saved=author.surveyed()
const live=globalThis.makeScene(data,'{}',true)
const staged=globalThis.makeScene(saved,'{}',true,true)
const info=JSON.parse(live.info())
const [survey,paths,clearances]=JSON.parse(saved)
assert.equal(clearances.length,info.trees.length)
assert.equal(author.info()===live.info(),true,'district compiler must use the final order of trees')
assert.equal(staged.info()===live.info(),true,'different scene metadata')
const prior=globalThis.makeScene(JSON.stringify([survey,paths]),'{}',true,true)
assert.equal(prior.info()===live.info(),true,'older archives must recompute tree clearance')
const compare=(u,v,n,label)=>{
 assert.equal(u.subarray(0,n).byteLength,v.subarray(0,n).byteLength)
 if(!Buffer.from(u.buffer,u.byteOffset,n*u.BYTES_PER_ELEMENT).equals(Buffer.from(v.buffer,v.byteOffset,n*v.BYTES_PER_ELEMENT))){
  let j=0
  while(j<n&&Object.is(u[j],v[j]))j++
  assert.fail(label+' differs at '+j+' ('+u[j]+', '+v[j]+')')
 }
}
let actors=0,motion=0,meshes=0,steps=0
const seen=new Set()
for(let [i,p] of info.places.entries()){
 live.go(i);staged.go(i)
 for(let j=0;j<36;j++){
  const args=[1/60,0,1,.00034,.00023,16,1,61]
  const tick=live.tick(...args)
  assert.deepEqual(staged.tick(...args),tick)
  const t=j*.026+i*2.117
  const [na,va,ja,ka]=live.actors(tick[0],tick[2],t),[nb,vb,jb,kb]=staged.actors(tick[0],tick[2],t)
  assert.equal(na,nb)
  assert.equal(ka,kb)
  compare(va,vb,na*16,p.name+' street')
  compare(ja,jb,ka,p.name+' poses')
  steps++;actors+=na;motion+=ka
 }
 let dist=Infinity,index=-1
 for(let [key,[x,z]] of info.cells.entries()){
  const d=Math.hypot(p.x-x,p.z-z)
  if(d<dist){index=key;dist=d}
 }
 if(seen.has(index))continue
 seen.add(index)
 const a=live.make(index,2),b=staged.make(index,2)
 for(let k of [0,1,6])assert.equal(b[k],a[k],p.name+' geometry count')
 for(let [k,n] of [[2,a[0]*5],[3,a[0]*4],[4,a[0]*4],[5,a[1]],[7,a[6]*9]])compare(a[k],b[k],n,p.name+' mesh '+k)
 meshes++
}
assert(actors>10000&&meshes>16)
// Match the native development compiler. A preview may reuse the whole
// survey and unlettered models. Anything using the atlas waits for it.
const early=globalThis.makeScene(data,'null',true,false,true)
assert.equal(early.surveyed()===saved,true,'early survey differs')
assert.equal(early.asset(0,2),null,'license plates need the final atlas')
assert(early.asset(64,2)[0]>0,'walker should be ready before printing')
assert(early.tree(0,0,2)[0]>0,'canopy should be ready before printing')
console.log({steps,actors,meshes,motion})
