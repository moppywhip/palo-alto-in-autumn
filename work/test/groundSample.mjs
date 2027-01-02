import {GroundSample} from '../src/groundSample.js'
import {Batch,Frame} from '../src/mesh.js'
import {M} from '../src/palette.js'
import assert from 'node:assert/strict'

// Slope between two different negative-coordinate bins, exact edges,
// two storeys at one location and a ceiling with a downward normal.
const ramp=new Batch(),side=new Batch(),cover=new Batch(),yard=new Batch()
const f=new Frame(side)
f.flat(-4,.09,-4,12,12,0x332211,M.SOIL)
ramp.quad([-8,0,0],[0,.48,0],[0,.48,-8],[-8,0,-8],0xffffff,M.CONCRETE)
cover.quad([-8,.58,0],[-8,.58,-8],[0,.58,-8],[0,.58,0],0xffffff,M.METAL)
new Frame(yard).flat(-4,2.11,-4,8,8,0x212223,M.BRICKWALK)
for(const order of [[side,cover,ramp,yard],[yard,ramp,cover,side]]){
 const index=new GroundSample()
 assert.throws(()=>index.add(0,NaN))
 const slope=index.add(-4,-4),lower=index.add(-8,-4)
 const brick=index.add(-4,-4,2.5),corner=index.add(0,0),outside=index.add(3,-4)
 assert(index.near(-4,-3,1))
 assert(!index.near(18,-22,2))
 for(let b of order)index.include(b)
 assert.equal(slope.material,M.CONCRETE)
 assert.equal(lower.material,M.SOIL)
 assert.equal(brick.material,M.BRICKWALK)
 assert(Math.abs(slope.height-.24)<.0001)
 assert(Math.abs(corner.height-.48)<.0001)
 assert.equal(outside.material,null)
 assert.equal(outside.height,-Infinity)
}
console.log('Sloped ground, overlaps, bins, winding and per-probe headroom')
