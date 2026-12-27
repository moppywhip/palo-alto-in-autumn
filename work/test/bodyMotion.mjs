import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Stride} from '../src/pose.js'
import {Walker} from '../src/walker.js'
import {setPrinter} from '../src/atlas.js'
setPrinter(()=>[0,0,1,1])
const w=new World(JSON.parse(readFileSync('geo/world.json')),null)
const run=new Walker(w),walk=w.life
let peak=0,checks=0,visits=0,back=0,reset=0,scale=0,animate=0
function identity(s,i,old=false){
 const j=i+(old?12:1)
 return [s[i],s[i+5],s[j],s[j+1],s[j+2],s[j+3]].join('/')
}
// Move through an arcade, turn around a corner, jump across town and
// rewind the clock. Verify the actual palette that will reach Metal.
for(const [x,z,a] of [[4,13,-1.52],[-9,69,-1.56],[26,-10,.04],
  [351,10,3.18],[92.08,822.8,1.572],[12.4,835.62,.009],[-473,952.9,.033]]){
 run.go({x,z,a,b:.06})
 run.follow.enabled=true
 let prev=new Map()
 for(let i=0;i<38;i++){
  const t=i/30+(i<32?5:-.22)
  run.stepFrame(1/30,0,.492,false,1,false)
  const [count,s,v,u]=walk.frame(run.p.x,run.p.z,t,run.follow)
  peak=Math.max(peak,u/Stride)
  assert(u<v.length-Stride)
  assert(count<2048)
  let cur=new Map()
  for(let n=0;n<count;n++){
   let offset=n*16,k=s[offset]
   if(s[offset+7]!==5||k===64||k===65)continue
   visits++
   const j=s[offset+11]*4
   assert(j>=0&&j+Stride<=u)
   assert(v.subarray(j,j+Stride).every(Number.isFinite))
   if(s[offset+8]<1.5)continue
   assert(j+Stride*2<=u&&s[offset+9]>=0&&s[offset+9]<=1)
   const current=identity(s,offset),old=identity(s,offset,true)
   const past=v.subarray(j+Stride,j+Stride*2),now=v.subarray(j,j+Stride)
   const hasPrior=prev.has(old)
   if(hasPrior&&i!==32){
    for(let p=0;p<15*12;p++){
     assert.equal(past[p],prev.get(old)[p])
     animate+=Math.abs(past[p]-now[p])>1e-4
     checks++
    }
    scale+=Math.abs(s[offset+6]-1)>.004
    back++
   }else{
    assert.equal(old,current)
    assert.deepEqual(past,now)
    reset++
   }
   cur.set(current,now.slice())
  }
  prev=cur
 }
}
assert(back>500&&reset>80&&scale>300&&animate>3000)
console.log({visits,peak,back,checks,reset,scale,animate})

