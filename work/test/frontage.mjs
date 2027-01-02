import assert from 'node:assert/strict'
import {axes,roofHeights} from '../mac/frontage.mjs'

// Oblique front, a return on the closing edge, and a roof fitted in a
// different basis. Never assume that the roof origin is the wall midpoint.
const row=[12,0,3,1,[4,9,1,5,5,2,8,6],3,null,null,null,[Math.PI/2],
 [6,7.5,[0,0,3000,0,1000,4000,1000,0,3000],[[1000,0,[0,1,2]]]]]
const f=axes(row)
assert.deepEqual(f.origin,[6,7.5])
assert.equal(f.width,5)
for(const [x,z] of [[0,0],[-7.25,10],[2.5,0],[-2.5,0]]){
 const [a,b]=f.local(...f.world(x,z))
 assert(Math.hypot(a-x,b-z)<1e-10)
}
const p=roofHeights(row,f)[0][0]
for(const [i,[u,v,h]] of [[6,7.5,3],[5,7.5,4],[6,8.5,3]].entries()){
 const [x,z,y]=p[i],[a,b]=f.world(x,z)
 assert(Math.hypot(u-a,v-b,h-y)<1e-10)
}
assert.throws(()=>axes([12,0,3,1,[1,2,1,2,8,6],0]),/Invalid frontage/)
assert.deepEqual(roofHeights(row.slice(0,10),f),[])
