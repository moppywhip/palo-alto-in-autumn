import assert from 'node:assert/strict'
import {readFileSync,statSync} from 'node:fs'
import {Batch,Frame} from '../src/mesh.js'
import {rng} from '../src/palette.js'
import {treeBase} from '../src/land.js'
import {strapLeaves} from '../src/straps.js'
const maps=JSON.parse(readFileSync('assets/blades/materials.json')).maps
assert.equal(maps.length,26)
for(let i=0;i<maps.length;i++){
 const m=maps[i]
 assert(m.root[0]>.21&&m.root[0]<.77&&m.root[1]<.18&&m.coverage>.1&&m.coverage<.69)
 for(let k of [2*i,2*i+1])assert(statSync('assets/blades/ac'+String(k).padStart(2,'0')+'.webp').size>1100)
}
for(let i=0;i<64;i++){
 const b=new Batch(),r=rng(i+379),f=new Frame(b,0,0,r()*6)
 strapLeaves(f,0,.196,0,.54,.9,0x79774c,r)
 for(let i=0;i<b.vi;i++){
  const [x,y,z]=b.v.subarray(i*5,i*5+3)
  assert(Math.hypot(x,z)<.73&&y>=.028&&y<1.446,[i,x,y,z])
 }
}
const d=JSON.parse(readFileSync('geo/world.json'))
let count=0
for(let tree of d.t.filter(t=>t[6]===2)){
 const b=new Batch()
 treeBase(b,tree,2,{height:(x,z)=>Math.abs(z)<7.5?0:.14})
 for(let i=0;i<b.vi;i++){
  const mat=b.n[i*4+3]
  if(mat>=99){
   assert(mat<99+maps.length)
   assert(b.v[5*i+1]>0&&b.v[5*i+1]<.41)
   count++
  }
 }
}
assert(count>90000)
console.log(count/9,'folded leaves, 64 flowering clumps and all 26 color and thickness pairs checked.')

