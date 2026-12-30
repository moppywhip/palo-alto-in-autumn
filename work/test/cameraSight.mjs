// Test the time and geometry of third-person crossings separately from
// sidewalk route choice. Every camera test uses the live animation rig.
import assert from 'node:assert/strict'
import {clearWalker} from '../src/cameraSight.js'
import {pose,Stride,walk,riding,seated} from '../src/pose.js'
const {abs,max,sin,cos}=Math
let frames=0,peak=0

for(const hz of [24,30,60,93,120])for(const theta of [0,1.098,2.711]){
 const u=cos(theta),v=sin(theta)
 const p={x:-1310,z:577.9},feet=1.34
 const eye={x:p.x-3.64*u,y:feet+1.552,z:p.z-3.64*v}
 const follow={camera:eye,yaw:theta,ground:feet,blockers:new WeakMap()}
 const data=new Float32Array(48),joints=new Float32Array(Stride*4)
 const crowd={frameNo:0,closeActors:new Map(),joints}
 const scene={crowd,stream:data,count:3},a={},b={}
 let time=0,who=a
 function row(at,d,side,y=0,scale=1,act=walk,player=walk){
  const x=p.x-d*u-side*v,z=p.z-d*v+side*u
  pose(joints,0,player,time,time,0,0,15,.5,0,1.5)
  pose(joints,Stride,act,time,time,act===walk?.8:0,0,28,.3,1.32,1.4)
  data.set([27,x,feet+y,z,theta+Math.PI/2,0,scale,5,2,1,1.32,Stride/4,0,0,0,0],at)
  crowd.closeActors.clear()
  crowd.closeActors.set(who,at)
  frames++;crowd.frameNo++
  clearWalker(scene,follow,p,0,time)
  time+=1/hz
  return data[at+9]
 }
 // A normal crossing at Bing should stay solid even on the frame
 // when the two heads line up. A new row every tick simulates culling.
 for(let i=0;i<2*hz;i++){
  const side=1.321*(i/hz-1)
  assert.equal(row(i%3*16,2.03,side),1,'Walking past the concert hall at '+hz)
 }
 // Keep a clear subject through a prolonged obstruction without
 // hiding anyone standing beside the line or returning on another floor.
 let last=1
 for(let i=0;i<hz;i++){
  const alpha=row(i%3*16,1.8,0)
  peak=max(peak,abs(alpha-last));last=alpha
  if(i/hz<.45)assert.equal(alpha,1)
  if(i/hz>.724)assert.equal(alpha,0)
 }
 assert.equal(last,0)
 who=b
 assert.equal(row(0,1.8,0),1,'Visibility leaked from a previous actor')
 who=a
 assert.equal(row(0,1.8,0),1,'Occlusion survived a missing frame')
 for(let i=0;i<hz;i++){
  assert.equal(row(16,1.8,.372),1)
  assert.equal(row(32,1.8,0,-.85),1)
  assert.equal(row(0,1.8,0,0,1,seated),1)
 }
 // The near plane is independent of the wait for a clear subject.
 for(const h of [.223,.432,.682,.961,1.227,1.407,1.628]){
  eye.y=feet+h
  who={}
  assert.equal(row(0,3.64,0),0,'Lens entered the body at '+h)
  who={}
  assert.equal(row(0,3.64,.899),1,'Clear side view at '+h)
 }
 // At the tower a foot goes right past the lens. The same person
 // then continues up the path in front of the player. Don't flash
 // the upper body in between footsteps, or lose the shadow rig.
 eye.y=feet+.512
 who={}
 for(let i=0;i<hz*.49;i++){
  assert.equal(row(0,3.64-i/hz*1.31,0),0,'A second glimpse between footsteps')
  assert.equal(data[8],2)
 }
 for(let i=0;i<hz*.33;i++)last=row(0,2.89,1)
 assert.equal(last,1)
 // A short rider beneath a high orbit must be visible even directly
 // between the head and the camera in plan.
 eye.y=feet+3.41
 for(let i=0;i<hz;i++)assert.equal(row(0,2.5,0,0,.935,riding,riding),1)
}
assert(peak<=.361,'Slow camera transition has a discontinuity '+peak)
console.log({frames,peak})
