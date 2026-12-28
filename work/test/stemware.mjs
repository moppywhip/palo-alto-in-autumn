// The clear parts go to the tile-local glass buffer. Only the thin rim
// and the drink itself should occlude the scene and appear in mirrors.
import assert from 'node:assert/strict'
import {Batch,Frame} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {glass} from '../src/display.js'
import {goblet,rocks} from '../src/stemware.js'
import {swingPair} from '../src/doors.js'
let triangles=0,turned=0
function check(fn,level,liquid,pane=false){
 const b=new Batch(),q=new Frame(b)
 fn(q,level,liquid)
 let n=0,wall=0,contents=0,lip=0
 for(let i=0;i<b.ii;i+=3){
  triangles++
  const index=b.i.subarray(i,i+3)
  const j=index[0],m=b.n[j*4+3]
  for(let id of index){
   assert(id<b.vi&&m===b.n[id*4+3])
   assert(b.v.subarray(id*5,id*5+5).every(Number.isFinite))
  }
  if(m===M.GLAZE)contents++
  if(m===M.CHROME)lip++
  if(m!==78)continue
  n++
  for(let id of index){
   const [r,g,c]=b.c.subarray(id*4,id*4+3)
   if(pane){assert.notEqual(g,77);continue}
   assert.equal(g,77)
   assert.equal(c,0)
   assert(r>=10&&r<120)
  }
  if(pane)continue
  turned++
  // No disk or cap should span the open top of the cup.
  if(index.some(id=>b.v[id*5+1]>.058)){
   assert(index.every(id=>Math.hypot(b.v[id*5],b.v[id*5+2])>.002))
   assert(index.some(id=>Math.abs(b.v[id*5+1]-b.v[j*5+1])>.0005))
   wall++
  }
 }
 assert(n)
 if(!pane){
  assert(wall>10&&lip>6)
  assert.equal(!!contents,!!liquid)
 }
}
for(let l of [1,2]){
 for(let liquid of [0,0x8f1631]){
  check(goblet,l,liquid)
  check((q,l,c)=>rocks(q,l,.106,.036,.041,c),l,liquid)
 }
 check((q,l)=>swingPair(q,l,null,2,2.15,0x724c24),l,0,true)
 check(q=>glass(q,0,1,.6,2.42),l,0,true)
}
console.log({triangles,turned})
