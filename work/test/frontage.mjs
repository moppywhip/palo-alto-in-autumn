import assert from 'node:assert/strict'
import {surveyGrid,compare,drawHeights} from '../mac/frontageHeights.mjs'
import {Batch,Frame} from '../src/mesh.js'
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

// A rotated first-return grid, two overlapping roof tiers and one spurious
// tree return. Compare the triangles the game renders at the pixel centres.
{
 const raw={cols:21,rows:21,centre:[5,-7],across:[.15,.2],cm:Array(441).fill(515)}
 const grid=surveyGrid(raw)
 const [x,z]=grid.world(10,10)
 assert.deepEqual([x,z],[4.5,-3.5])
 assert(grid.pixel(x,z).every(n=>Math.abs(n-10)<1e-10))
 const mesh=new Batch(),q=new Frame(mesh,x,z,Math.atan2(.2,.15))
 q.flat(0,3.105,0,6,6,0xffeedd)
 q.flat(0,4.105,0,2.2,2.2,0xffeedd)
 const f=axes([1,0,4,1,[x-3,z+3,x+3,z+3,x+3,z-3,x-3,z-3],0])
 const item={mesh,f,report:{id:1,outline:[[-3,0],[3,0],[3,-6],[-3,-6]]}}
 const {cells,window:[col,row0],summary}=compare(grid,item)
 assert.equal(summary.medianMetres,2.15)
 assert.equal(summary.medianAbsoluteMetres,2.15)
 assert(summary.compared>300)
 const centre=cells.find(c=>c[3]+col===10&&c[4]+row0===10)
 assert(Math.abs(centre[1]-4)<1e-5)
 assert(Math.abs(centre[2]-1.15)<1e-5)
 raw.cm[10+21*10]=1800
 assert.equal(compare(grid,item).summary.compared,summary.compared-9)
 raw.cm[10+21*10]=-99999
 assert.equal(drawHeights(grid,item).summary.measured,summary.measured-1)
 assert.throws(()=>surveyGrid({...raw,across:[0,0]}),/no scale/)
 assert.throws(()=>surveyGrid({...raw,rows:22}),/countygrid/)
 assert.throws(()=>compare(surveyGrid({...raw,centre:[32,20]}),item),/does not cover/)
}
