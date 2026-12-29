// The idle fitting pose must keep the heel down as the toe lifts.
import assert from 'node:assert/strict'
import {pose,seated,transform,Stride} from '../src/pose.js'
import {shoulders} from '../src/person.js'
import {garageGuests} from '../src/garagePlan.js'
const dist=(a,b)=>Math.hypot(...a.map((v,i)=>v-b[i]))
let used=0,frames=0,wrist=0,heel=0,minX=1,maxX=0
garageGuests((f,k,support)=>{
 used++
 const bones=new Float32Array(Stride),w=shoulders(k)
 for(let t=0;t<=1080;t++){
  pose(bones,0,seated,t/60,0,0,0,k,.483,0,1.35,w,null,support)
  for(let d of [-1,1]){
   const arm=d>0?14:8,p=[0,.843,d*.194*w]
   wrist=Math.max(wrist,dist(transform(bones,arm,p),transform(bones,arm-1,p)))
   const [x,y]=transform(bones,d>0?11:5,[-.069,0,.089*d])
   heel=Math.max(heel,Math.abs(y))
   if(d>0&&support.fitting){
    minX=Math.min(minX,x);maxX=Math.max(maxX,x)
   }
  }
  frames++
 }
},()=>{})
console.log({used,frames,wrist,heel,minX,maxX})
assert(used===2&&maxX-minX>.118&&wrist<.005&&heel<.006)
