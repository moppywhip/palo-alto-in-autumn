import assert from 'node:assert/strict'
import {Crowd} from '../src/crowd.js'
import {WalkBatch,walkFields,solveWalks} from '../src/walkBatch.js'
import {Stride,Capacity,pose,walk} from '../src/pose.js'
import {shoulders} from '../src/person.js'

// Uneven splits and odd start offsets are common. The coffee machine
// occupies several rows before the first pedestrian, and people with
// velocity history occupy two strides in the destination palette.
const queue=new WalkBatch(),start=7*12
let poses=0
for(const count of [1,2,23,24,25,47,48,49,122,315,Capacity]){
 queue.count=0
 assert.equal(queue.resetHistory(0),false)
 const out=new Float32Array(count*Stride).fill(-32)
 const expected=out.slice()
 for(let i=0;i<count;i++){
  const args=[12+i*.3124753,i*.1284,(i%15)/14,i*12.7582,101+i,.17347*i,1.384,1.253,shoulders(20+i%16)]
  queue.record(start+i*Stride,...args,20+i%16)
  pose(expected,i*Stride,walk,...args,null,null,null,null,20+i%16)
  if(i%3===0)assert(queue.resetHistory(start+i*Stride))
  assert.equal(queue.resetHistory(start+i*Stride+12),false)
  poses++
 }
 assert.equal(queue.count,count)
 for(let k=0;k<3;k++){
  const from=Math.floor(k*count/3),to=Math.floor((k+1)*count/3)
  solveWalks(queue.data.subarray(from*walkFields),out.subarray(from*Stride),to-from)
 }
 assert.deepEqual(out,expected)
 for(let i=0;i<count;i++){
  const row=start+i*Stride
  assert.equal(queue.data[i*walkFields],i%3===0?-row-1:row)
 }
}
// Emit the same person on consecutive frames, after a jump, and next
// to a deferred interpolation. Neither operation may steal the other.
const crowd={used:start,walkers:queue,joints:new Float32Array(Stride*8),lastJoints:new Float32Array(Stride*8),frameNo:0}
const actor={k:22,act:walk,c:0xffffff,s:1}
const frame=(time,x=5)=>{
 queue.count=0;crowd.used=start;crowd.frameNo++
 queue.record(start,time,0,0,0,1,.4,0,1.1,1,2)
 Crowd.prototype.emitPose.call(crowd,{push(){}},actor,x,0,0,0,0,time,true)
 return queue.data[0]
}
assert.equal(frame(15),-start-1)
crowd.lastJoints[start]=673
assert.equal(frame(15.016),start)
assert.equal(crowd.joints[start+Stride],673)
assert.equal(frame(16),-start-1)
assert.equal(frame(16.03,10),-start-1)
assert.equal(frame(3),-start-1)
const b=crowd.blends={data:new Float32Array(Stride+2),count:Stride+2}
const row=b.data[0]=crowd.used
Crowd.prototype.emitPose.call(crowd,{push(){}},{...actor,k:24},10,0,0,0,0,3,true)
assert.equal(b.data[0],-row-1)
assert.equal(queue.data[0],-start-1)
console.log(poses,'partitioned walks matched, including history resets')
