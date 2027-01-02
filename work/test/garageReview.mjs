import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {M} from '../src/palette.js'
import {building} from '../src/block.js'
import {World} from '../src/world.js'
import {Frame} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {coverage,closestHead,reviewDoors} from '../mac/garageReview.mjs'

const paved={material:M.BRICKWALK},lawn={material:M.GRASS}
assert.equal(coverage([[paved,paved],[paved,paved],[lawn,lawn]]),'partial')
assert.equal(coverage([[lawn,lawn],[lawn,lawn],[lawn,lawn]]),'bare')
const f=new Frame(null,-203.371,411.81,-1.501)
const heads=[{id:1,f:f.sub(.18,0,Math.PI)},{id:2,f:f.sub(1.12,2.8)}]
assert.deepEqual(closestHead(f,heads),{id:2,offset:1.12,gap:2.8})

const data=JSON.parse(readFileSync('geo/world.json'))
setPrinter(()=>[0,0,1,1])
const w=new World(data)
const filter={near:65454,range:65,ids:new Set([65454,65455,49887,67009,49902])}
for(const level of [1,2]){
 const group=reviewDoors(w,{...filter,level})
 assert.deepEqual(group.map(d=>d.id).sort(),[49887,49902,65454,65455,67009])
 for(const door of group)assert.equal(door.coverage,'paved',JSON.stringify(door))
 assert.deepEqual(group.find(e=>e.id===65454).head,{id:65453,offset:0,gap:0})
 assert.equal(group.find(e=>e.id===65455).street,'Escobita Avenue')
 assert.equal(w.batch.observeGarage,undefined)
 assert.equal(w.batch.growth,undefined)
}

// Reproduce a missed connection. Keep the house's registered drive, the
// garage model and the ramp, but omit the paving from the finished street.
for(const cell of w.blocks.values())
 cell.list=cell.list.filter(([draw,row])=>draw!==building||row[0]!==65453)
const open=reviewDoors(w,{...filter,street:'Escobita Avenue',maxCurb:18})
assert.equal(open.find(row=>row.id===65454).coverage,'bare')
assert.equal(open.find(row=>row.id===67009).coverage,'paved')
assert(!open.some(row=>row.id===65455||row.id===49887))
assert.throws(()=>reviewDoors(w,{near:-1}),/Missing survey/)
console.log('Garage mouths on both sides of Escobita and across district seams')
