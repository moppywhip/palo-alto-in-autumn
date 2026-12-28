// Pair people by where they are actually standing or sitting. A
// participant must be able to look at the other without twisting around.
// No reference to a mutable frame number, so rewinding the clock works.
import {atan2,cos,sin,hypot,abs} from './palette.js'
import {talk,seated,stool,dining,supper,foodClock} from './pose.js'
import {roomAt} from './rooms.js'

const eating=a=>a.act===dining||a.act===supper
const eyeHeight=a=>a.y+(a.act===talk?1.611:1.239)*a.s
function bearing(a,b){
 const dx=b.x-a.x,dz=b.z-a.z
 return atan2(dz*cos(a.a)-dx*sin(a.a),dx*cos(a.a)+dz*sin(a.a))
}
export function conversations(cast){
 const rack=new Map(),matches=[]
 for(let b of cast){
  if(b.act!==seated&&b.act!==stool&&b.act!==talk&&!eating(b))continue
  const x=Math.floor(b.x/2),z=Math.floor(b.z/2)
  for(let i=x-1;i<=x+1;i++)for(let j=z-1;j<=z+1;j++){
   const near=rack.get(i+','+j)
   if(near)for(let a of near){
    if(abs(a.y-b.y)>.081)continue
    if(a.act!==b.act&&!(a.act===seated&&eating(b)||b.act===seated&&eating(a)))continue
    if(eating(a)&&eating(b))continue
    const d=hypot(b.x-a.x,b.z-a.z)
    if(d<.698||d>1.725)continue
    const A=bearing(a,b),B=bearing(b,a)
    // At a long counter the nearest partner sits alongside, facing the
    // same way. Only match consecutive occupied stools turning inward.
    const neighbors=a.support?.counterSeat!=null&&b.support?.counterSeat===a.support.counterSeat+1
    if(neighbors?(A>=0||B<=0||abs(A)>1.52||abs(B)>1.52):(abs(A)>.792||abs(B)>.792))continue
    if(roomAt(a.x,a.z)!==roomAt(b.x,b.z))continue
    const rank=.36*d+abs(A)+abs(B)
    const pitch=atan2(eyeHeight(b)-eyeHeight(a),d)
    matches.push({a,b,A,B,pitch,rank})
   }
  }
  const key=x+','+z
  if(!rack.has(key))rack.set(key,[])
  rack.get(key).push(b)
 }
 matches.sort((a,b)=>a.rank-b.rank)
 let count=0
 for(let {a,b,A,B,pitch}of matches){
  if(a.pair||b.pair)continue
  // At tables with a place setting, give the diner time to finish a
  // bite before answering. Both guests use the utensil's own clock.
  const diner=eating(a)?a:eating(b)?b:null
  const offset=diner?foodClock(0,diner.phase)-.716:a.phase*.63+b.phase*.517
  const rate=diner?foodClock(1,diner.phase)-foodClock(0,diner.phase):1/(8.34+1.751*cos(offset))
  const split=diner?.418:.506+.104*sin(a.phase)
  a.pair={other:b.index,angle:A,pitch,offset,rate,split,reply:diner===b}
  b.pair={other:a.index,angle:B,pitch:-pitch,offset,rate,split,reply:diner!==b}
  count++
 }
 return count
}
