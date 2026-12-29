import assert from 'node:assert/strict'
import {pose,Stride,seated,talk,coffee,phone,looking,dining,stool,supper} from '../src/pose.js'
import {shoulders} from '../src/person.js'
import {distantPose} from '../src/distantPose.js'
import {Crowd} from '../src/crowd.js'

// Compare with two independent rig solves at each sample. Include
// rate boundaries, repeated frames, disappearing people and clock jumps.
const start=11*12
const actor={index:833,k:26,x:18,y:.14,z:31,s:1.036,c:0x5e8f18,phase:1.461,delta:.4}
const solve=(a,t)=>{
 const v=new Float32Array(Stride)
 pose(v,0,a.act,t,a.delta,0,0,a.index,a.phase,0,1.34/a.s,shoulders(a.k),null,a.support,a.pair,null,a.k)
 return v
}
function check(out,x,y,t){
 for(let i=0;i<Stride;i++){
  const err=Math.abs(out[i]-x[i]-t*(y[i]-x[i]))
  assert.ok(err<2e-6,`joint component ${i} differed by ${err}`)
 }
}
const row=new Float32Array(Stride+start)
const crowd={used:start,joints:new Float32Array(start+Stride*6),lastJoints:new Float32Array(start+Stride*6),
 frameNo:0,blends:{data:new Float32Array(Stride+2),count:0}}
const nop={push(){}}
let count=0
for(const [act,k] of [[seated,26],[stool,27],[talk,21],[coffee,37],[phone,31],[looking,24],[dining,55],[supper,109]]){
 Object.assign(actor,{act,k})
 for(const [time,d] of [[0,14],[.018,13],[.024,13],[.092,18],[.141,38],[.141,39.1],[.142,42],[.19,40],[.201,13],[343.183,22],[.165,19],[.165,52]]){
  const a=actor,rate=d>39?10:18,offset=a.index*.61803398875
  const tick=time*rate+offset,f=Math.floor(tick)
  const x=solve(a,(f-offset)/rate),y=solve(a,(f+1-offset)/rate)
  distantPose(row,start,a,time,d)
  check(row.subarray(start),x,y,tick-f)
  const {joints,lastJoints,blends}=crowd
  crowd.used=start;crowd.frameNo++
  blends.count=0
  distantPose(joints,start,a,time,d,blends)
  assert.equal(blends.count,Stride+2)
  const near=d<41,entered=near&&!(a.priorFrame===crowd.frameNo-1&&a.priorTime<=time&&time-a.priorTime<.212&&a.priorModel===k)
  Crowd.prototype.emitPose.call(crowd,nop,a,a.x,a.y,a.z,.383,0,time,near)
  const [key,t]=blends.data
  assert.equal(key,entered?-start-1:start)
  const part=joints.subarray(start,start+Stride)
  for(let i=0;i<Stride;i++)part[i]+=t*(blends.data[i+2]-part[i])
  if(key<0)joints.set(part,start+Stride)
  check(part,x,y,tick-f)
  if(near)assert.deepEqual(joints.subarray(start+Stride,start+2*Stride),entered?part:lastJoints.subarray(start,start+Stride))
  crowd.joints=lastJoints;crowd.lastJoints=joints
  count++
 }
}
console.log(count,'staggered pose samples matched full rig pairs and motion history')
