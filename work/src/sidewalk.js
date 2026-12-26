import {Frame,segment} from './mesh.js'
import {pi,cos,sin,hypot,abs,floor,round,min,max,clamp,mix,smooth,atan2} from './palette.js'
const mod=(x,m)=>x-m*floor(x/m)
const dx=.395,dz=.154
// Take a cross section of the walking corridor at every ~40 cm. Find a
// continuous line through the free space between trees, bicycles, planters,
// theatre furniture and building fronts. Retain width for oncoming walkers.
export function paths(nav,a,b,width=.91,y=null,alongRoad=false){
 const f=segment(null,...a,...b),out=[]
 let track=[],n=Math.ceil(f.len/dx),D=f.len/n,N=floor(width/dz)
 let tx=-f.len*.5
 const stop=()=>{
  if(track.length>18){
   const M=track.length
   for(let pass=0;pass<2;pass++){
    for(let j=M-2;j>=0;j--){
     let c=track[j],d=track[j+1]
     c.t=clamp(d.t*.84,c.lo,c.hi)
    }
    let v=track[0].t
    for(let j=1;j<M;j++){
     let c=track[j]
     v=c.t=clamp(v*.827+c.t*.173,c.lo,c.hi)
    }
   }
   for(let j=0;j<M;j++){
    let c=track[j],lo=c.lo,hi=c.hi
    for(let k=max(0,j-4);k<=min(M-1,j+4);k++){
     let v=track[k]
     lo=max(lo,v.lo-.099*abs(j-k));hi=min(hi,v.hi+.099*abs(j-k))
    }
    c.left=min(0,lo-c.t);c.right=max(0,hi-c.t)
   }
   const len=(M-1)*D
   out.push({f,len,start:tx,track,D})
  }
  track=[]
 }
 for(let i=0;i<=n;i++){
  let t=D*i-f.len*.5,x=f.x+f.u*t,z=f.z+f.v*t
  let prev=track[track.length-1],best=1e9,slot=null,first=0
  const cut=i=>{
   if(i<=first)return
   let l=(first-N)*dz,r=(i-N-1)*dz
   let aim=prev?.t||0,s=clamp(aim*.814,l,r)
   let score=abs(s-aim)+abs(s)*.535-min(1,r-l)*.062
   if(score<best){
    slot={t:s,lo:l,hi:r}
    best=score
   }
  }
  for(let j=-N;j<=N;j++){
   const X=x-f.v*j*dz,Z=z+f.u*j*dz
   if(nav.occupied(X,Z,.354)){
    cut(j+N);first=j+N+1
   }
  }
  cut(N*2+1)
  if(!slot){stop();continue}
  if(prev&&abs(slot.t-prev.t)>.371)stop()
  if(!track.length)tx=t
  let X=x-f.v*slot.t,Z=z+f.u*slot.t
  let h=nav.floor({x:X,z:Z})
  if(alongRoad&&h<.077){stop();continue}
  slot.y=y??h
  track.push(slot)
 }
 stop()
 return out
}
export function location(path,t,v=0){
 let {len,D,start,track,f}=path
 let q=clamp(t,0,len)/D,j=min(floor(q),track.length-2),d=q-j
 const p=track[j],r=track[j+1]
 const lateral=c=>c.t+clamp(v,c.left,c.right)
 let off=mix(lateral(p),lateral(r),d)
 let slope=(lateral(track[min(track.length-1,j+2)])-lateral(track[max(0,j-1)]))/(3*D)
 return [f.x+f.u*(t+start)-f.v*off,mix(p.y,r.y,d),f.z+f.v*(t+start)+f.u*off,f.a+atan2(slope,1)]
}
// Pause to look into a window on reaching the end of a block. Footfall
// phase is based on distance, so slowing down doesn't make feet slide.
export function excursion(route,time){
 const {length,speed,hold,delay,turn}=route
 let span=length/speed,brake=.573
 let half=span+brake+hold
 let u=mod(time+delay,half*2),d=u>=half?-1:1
 if(d<0)u-=half
 let value=clamp(u/brake)*clamp((span+brake-u)/brake)
 let s=u<brake?.5*u*u/brake:u<span?u-.5*brake:span-.5*max(0,span+brake-u)**2/brake
 let step=s*speed
 let yaw=turn*(smooth(span+.128,span+brake+min(.768,hold*.39),u)*.49+smooth(span+hold+.139,half,u)*.51)
 return [d===1?step:length-step,d,value,d===1?yaw:1-yaw,step]
}
// Cross during the walk interval on the same 36-second cycle as the
// intersection. Enter from the sidewalk, then leave the landing clear.
export function crossing(time,r){
 const {along,start,span,tail,side}=r
 const p=mod(time+(along?0:18),72)
 let d=p>=36?-1:1,u=mod(p-start,36)
 if(p%36<start)d=-d
 const {leave,shift}=r
 const wait=leave/1.206,k=clamp(u/span)
 let before=clamp((u-span-.344)/wait),after=clamp((36-u-.429)/wait)
 let retreat=before*after
 const facing=pi*.5*(smooth(span-.28,span+.612,u)+smooth(35.242,36,u))
 let off=(2*k-1)*tail*d
 let lateral=side*(leave*retreat)+d*shift*cos(facing)
 let fast=u<span,v=fast?1:(before>0&&before<1)||(after>0&&after<1)?.807:0
 let x=r.x+(along?off:lateral),z=r.z+(along?lateral:off)
 let a=(along?0:pi/2)+(d<0?pi:0)+facing*side*d*(along?1:-1)
 let distance=2*k*tail+leave*(before+1-after)
 return [x,z,a,v,distance]
}
