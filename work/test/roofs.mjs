import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {roof} from '../src/roof.js'
import {finishes,entry} from '../src/houseform.js'
import {portico} from '../src/veranda.js'
const d=JSON.parse(readFileSync('geo/world.json')),b=new Batch()
let wall=0,vertices=0,count=0,prof=0,pitches=0,steps=0
for(let r of d.b){
 if(r[11]?.[0])prof++
 if(!r[10])continue
 const [x,z,v,panels,tops,perimeter]=r[10]
 assert.equal(tops.length,r[4].length/2)
 for(let i of perimeter)assert(v[i*3+2]>2010&&v[i*3+2]<21000)
 for(let k of tops){
  let prev=0
  for(let j=1;j<k.length;j+=2){
   assert(k[j]>=prev&&k[j]<100001);prev=k[j]
  }
 }
 if(panels.some(([x,z])=>Math.hypot(x,z)>5000))steps++
 const o=finishes(r),a=entry(b,r,o)
 for(let l=0;l<3;l++){
  b.vi=b.ii=0
  roof(b,r,l,o);if(a.door)portico(a,o,l)
  assert(b.ii>0)
  for(let i=0;i<b.vi*5;i++)assert(Number.isFinite(b.v[i]),r[0]+' bad vertex')
  for(let i=0;i<b.ii;i++)assert(b.i[i]<b.vi)
  vertices+=b.vi
 }
 pitches+=panels.length
 count++
}
assert(count>2400);assert(prof>=180)
console.log({count,pitches,prof,steps,vertices})
