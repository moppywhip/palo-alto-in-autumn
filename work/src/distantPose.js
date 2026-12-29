// For sedentary people down the street, sample the same animation on a
// staggered timeline. Interpolate in model space on every displayed frame.
// Endpoints shared by two bones stay coincident under this interpolation.
// Keep moving bodies and everyone within conversation range on the live rig.
import {pose,Stride} from './pose.js'
import {shoulders} from './person.js'
function sample(a,out,t){
 pose(out,0,a.act,t,a.delta,0,0,a.index,a.phase,0,1.34/a.s,shoulders(a.k),
  null,a.support,a.pair,null,a.k)
}
export function distantPose(out,row,a,time,distance,batch){
 const rate=distance>39?10:18
 const offset=a.index*.61803398875
 const clock=time*rate+offset,frame=Math.floor(clock)
 let cache=a.interval
 if(!cache)cache=a.interval={next:new Float32Array(Stride),now:new Float32Array(Stride)}
 const same=cache.rate===rate&&cache.action===a.act&&cache.model===a.k&&cache.rest===a.support&&cache.pair===a.pair
 if(!same||cache.frame!==frame){
  if(same&&cache.frame+1===frame){
   const old=cache.now
   cache.now=cache.next;cache.next=old
  }else sample(a,cache.now,(frame-offset)/rate)
  sample(a,cache.next,(frame+1-offset)/rate)
  cache.rate=rate;cache.frame=frame;cache.action=a.act;cache.model=a.k
  cache.pair=a.pair;cache.rest=a.support
 }
 const t=clock-frame,b=cache.now,c=cache.next
 if(batch){
  // Typed copies are cheap in JavaScriptCore. Blend the matrices in
  // one native pass, before these poses become next frame's history.
  const i=batch.count
  batch.data[i]=row;batch.data[i+1]=t;batch.data.set(c,i+2)
  batch.count+=Stride+2
  out.set(b,row)
 }else for(let i=0;i<Stride;i++)out[row+i]=b[i]+t*(c[i]-b[i])
}
