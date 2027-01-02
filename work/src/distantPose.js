// Sample down the street on a staggered timeline. Interpolate in model
// space every frame so endpoints shared by two bones stay coincident.
// For the California Avenue promenade sample by fraction of a stride
// instead. Foot placement then follows the walk even through a bend.
import {reserveFloats} from './actorBuffers.js'
import {pose,Stride} from './pose.js'
import {shoulders} from './person.js'
function sample(a,out,t,time,dist,speed){
 if(speed>0){
  const d=t*a.step
  pose(out,0,a.act,time+(d-dist)/speed,t+a.delta,1,d/a.s,a.index,a.phase,speed,
   a.step/a.s,shoulders(a.k),null,null,a.pair,null,a.k)
  return
 }
 pose(out,0,a.act,t,a.delta,0,0,a.index,a.phase,0,1.34/a.s,shoulders(a.k),
  null,a.support,a.pair,null,a.k)
}
export function distantPose(out,row,a,time,distance,batch,dist=0,speed=0){
 const rate=speed>0?(distance>53?15:24):distance>39?10:18
 const offset=a.index*.61803398875
 const clock=(speed>0?dist/a.step:time)*rate+offset,frame=Math.floor(clock)
 let cache=a.interval
 if(!cache)cache=a.interval={next:new Float32Array(Stride),now:new Float32Array(Stride)}
 const same=cache.rate===rate&&cache.action===a.act&&cache.model===a.k&&cache.rest===a.support&&cache.pair===a.pair
 if(!same||cache.frame!==frame){
  if(same&&cache.frame+1===frame){
   const old=cache.now
   cache.now=cache.next;cache.next=old
  }else sample(a,cache.now,(frame-offset)/rate,time,dist,speed)
  sample(a,cache.next,(frame+1-offset)/rate,time,dist,speed)
  cache.rate=rate;cache.frame=frame;cache.action=a.act;cache.model=a.k
  cache.pair=a.pair;cache.rest=a.support
 }
 const t=clock-frame,b=cache.now,c=cache.next
 if(batch){
  // Typed copies are cheap in JavaScriptCore. Blend the matrices in
  // one native pass, before these poses become next frame's history.
  const i=batch.count
  if(i+Stride+2>batch.data.length)batch.data=reserveFloats(batch.data,i+Stride+2)
  batch.data[i]=row;batch.data[i+1]=t;batch.data.set(c,i+2)
  batch.count+=Stride+2
  out.set(b,row)
 }else for(let i=0;i<Stride;i++)out[row+i]=b[i]+t*(c[i]-b[i])
}
