// Stress the Metal sign coordinates with small interleaved runs, flipped UVs,
// reused tags and enough sheets to cross the first few powers of two.
import assert from 'node:assert/strict'
import {plates,sheetSize,inkScale} from '../mac/letterpress.mjs'

const signs=Array.from({length:503},(_,id)=>({id,w:16+id*67%182,h:25+id*179%109}))
const run=plates(signs,512)
assert(run.length>32)
assert.throws(()=>plates([{id:'bad',w:sheetSize,h:20}]))
assert.deepEqual(plates([]),[])
assert.equal(inkScale(109,44),2)
assert(inkScale(400,200)>1.25)

function verify(list,d){
 const ids=new Set()
 for(const {index,bottom,blocks} of list){
  assert(bottom<=d)
  for(const r of blocks){
   const {id,x,y,W,H,w,h,uv}=r
   assert(!ids.has(id));ids.add(id)
   assert(W>=inkScale(w,h)*w&&H>=inkScale(w,h)*h)
   for(const other of blocks){
    if(r===other)break
    assert(x+W+15<=other.x||x>=other.x+other.W+15||y+H+15<=other.y||y>=other.y+other.H+15)
   }
   for(const t of [0,.031,.516,.89,1]){
    const u=Math.fround(uv[0]*(1-t)+uv[2]*t),v=Math.fround(uv[3]*(1-t)+uv[1]*t)
    const slice=Math.floor(u*.5+.25)
    assert.equal(slice,index)
    assert(Math.abs((u-2*slice)*d-(x+.5+t*(W-1)))<.025)
    assert(Math.abs((1-v)*d-(y+.5+t*(H-1)))<.025)
   }
  }
 }
 return ids
}
assert.equal(verify(run,512).size,signs.length)
const more=plates(signs.concat([{id:'new',w:428,h:512}]))
assert.equal(verify(more,sheetSize).size,signs.length+1)
console.log(signs.length,'designs checked across',run.length,'test sheets')
