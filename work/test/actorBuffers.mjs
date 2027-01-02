import assert from 'node:assert/strict'
import {StreetLife} from '../src/traffic.js'
import {Stride} from '../src/pose.js'
import {reservePoses,reserveFloats} from '../src/actorBuffers.js'

// A frame may include more vehicles and leaves than people. Exercise
// both buffers independently and check that the row offsets don't move.
const scene={stream:new Float32Array(16),count:0,push:StreetLife.prototype.push}
const crowd={joints:new Float32Array(Stride),used:0}
for(let i=0;i<2703;i++){
 scene.push(21+i%12,i,.12,7,0,0x3f9e3f,1,5,2,1,0,crowd.used/4)
 reservePoses(crowd)
 crowd.joints[crowd.used]=i
 crowd.joints[crowd.used+2*Stride-1]=-i
 crowd.used+=2*Stride
}
for(let i=0;i<scene.count;i++){
 assert.equal(scene.stream[i*16+1],i)
 const start=scene.stream[i*16+11]*4
 assert.equal(crowd.joints[start],i)
 assert.equal(crowd.joints[start+2*Stride-1],-i)
}
assert.equal(reserveFloats(crowd.joints,crowd.used),crowd.joints)
assert.equal(reserveFloats(scene.stream,16),scene.stream)
assert(reserveFloats(new Float32Array(3),17).length>=17)
