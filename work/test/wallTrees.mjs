import assert from 'node:assert/strict'
import {perimeter,clearancePlanes} from '../src/wallTrees.js'
const box=(x,z,X,Z)=>[x,z,x,Z,X,Z,X,z]
const data={
 b:[[10,0,5,2,box(3,-8,12,7)],[20,2,4,1,box(-6,4,0,34)],[30,1,2,0,box(-6,36,-3,39)]],
 t:[[0,0,3,13,6,.28],[0,2,5,6,4,.28],[0,46,7,6,2,.19],[5,0,3,6,2,.19]]
}
const copy=structuredClone(data),near=perimeter(data)
let [a,b]=near(data.t[0])
assert.equal(a.id,10)
assert.equal(a.d,3)
assert.deepEqual(a.dir.slice(0,2),[1,0])
assert(a.dir[2]>2&&a.dir[2]<3&&a.dir[3]>5)
assert.equal(b.id,20)
assert.deepEqual(b.dir.slice(0,2),[0,1])
const saved=clearancePlanes(data)
assert.equal(saved[0].length,8)
assert.equal(saved[1].length,8)
assert.deepEqual(saved.slice(2),[null,null])
assert.deepEqual(data,copy)
assert.deepEqual(saved,clearancePlanes(data))
