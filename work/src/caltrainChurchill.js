// Both rails, the two lightly skewed footways and the three road lanes
// meet the existing Churchill Avenue alignment at its signal with Alma.
// These coordinates are shared by the pavement, gates, cars and guide.
import {abs,min,max,mix,smooth} from './palette.js'
export const churchillX=-194.089,churchillZ=1404,northLimit=1393.578,southLimit=1413.873
export const westApron=-205.793,eastApron=-183.356
export const churchillAxis=x=>churchillZ+.00491*(x-churchillX)
export const churchillWalk=(x,s)=>s<0?1395.426-.0183*(x-churchillX):1412.166-.0221*(x-churchillX)
export const roadHalf=5.613
export const highEdge=4.186
export function churchillGrade(x,kerb=false){
 const k=x<churchillX?churchillX-westApron:eastApron-churchillX
 return mix(.307,kerb?.142:.006,smooth(highEdge,k,abs(x-churchillX)))
}
export function churchillHeight(x,z){
 if(x<westApron||x>eastApron||z<northLimit||z>southLimit)return null
 return churchillGrade(x,abs(z-churchillAxis(x))>roadHalf)
}
export const approaches=[
 // x, z, direction along +z/-z and arm length
 [-200.804,1410.211,-1,8.52],
 [-187.682,1397.706,1,3.953]
]
export const footways=[]
for(const d of [-1,1])for(const s of [-1,1]){
 const x=d<0?-201.326:-186.944,z=churchillWalk(x,s)
 footways.push({x,z,s,d})
}
export function churchillWalls(g){
 for(const [x,z] of approaches)g.disc(x,z,.307,1)
 g.disc(-201.712,1410.274,.289,1)
 for(const {x,z,s,d} of footways){
  g.disc(x,z+1.247*s,.224,1)
  g.wall(x,z-1.61*s,x,z-1.067*s,.07,1)
  const X=churchillX+4.267*d,Z=churchillWalk(X,s)
  g.wall(x,z+1.473*s,X,Z+1.473*s,.058,1)
  g.wall(x,z-1.553*s,X,Z-1.553*s,.058,1)
 }
}
// The gate command and flashing lights use the centre of the passing train.
// z=1404 lies in the cruising section, 88.02319 seconds from Palo Alto.
// Keep the two offsets in Audio.hh and crossingArm() in sync.
export function churchillPhase(time){
 const next=t=>t-207*Math.floor((t+24)/207)
 return min(next(time-94.02319),next(time-199.97681))
}
export function churchillClosed(time){
 const t=churchillPhase(time)
 return t>=-18.01&&t<=10.61
}
export function churchillHold(p,x,z){
 if(z<northLimit-.14||z>southLimit+.14||p.below)return false
 const gap=abs(p.x-churchillX)
 // Anyone behind a lowering arm must wait, even when their previous
 // step landed just short of the pivot. The way out always stays clear.
 return gap>=6.824&&abs(x-churchillX)<min(gap,7.922)
}
// Eastbound drivers use the through/left lane. Immediately south of
// them are the marked bicycle lane and the separate right turn pocket.
export function churchillLane(x,d,base){
 const t=smooth(-246,-211,x)*smooth(-164,-183,x)
 return mix(base,(d>0?-.851:-3.964)+churchillAxis(x)-churchillZ,t)
}
export const churchillStop=d=>d>0?12.929:35.859
// A person lingering on the far zebra crossing must not create a
// queue over the rails. Project the lane as far as the far-side kerb
// before releasing each driver from the pre-signal.
export function churchillBlocked(direction,offset,lateral,walkAcross){
 const at=offset*direction
 if(at< -churchillStop(direction)||at>(direction>0?35:17))return false
 return abs(lateral)<1.835||lateral*walkAcross<0&&abs(lateral/walkAcross)<2.643
}
export function churchillSpace(time,remaining,gap,v,nextV,d,blocked=false){
 const t=churchillPhase(time),dist=remaining-churchillStop(d)
 if(dist<-.001||dist>78)return Infinity
 // The Alma storage pocket is too short for a queue. Stop west of the
 // gates, or east of the entire junction, until the far lane has room.
 const held=t>=-23.91&&t<=10.81,queue=blocked||gap<remaining+(d>0?35:16)&&nextV<2.08
 if((held||queue)&&(queue||t> -20.11||dist>v*1.105||v<.24))return max(0,dist)
 return Infinity
}
