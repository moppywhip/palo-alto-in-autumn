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
 if(r.route)return stepCrossing(time,r)
 const {along,start,span,tail,side}=r
 const p=mod(time+(along?0:18),72)
 let d=p>=36?-1:1,u=mod(p-start,36)
 if(p%36<start)d=-d
 const {leave,shift}=r
 // Both directions share one waiting point. The two crossing lanes
 // put the near and far foot on different sides of the curb ramp.
 const away=leave-side*d*shift,back=leave+side*d*shift
 const wait=away/1.206,k=clamp(u/span)
 const before=clamp((u-span-.344)/wait),after=clamp((36-u-.429)*1.206/back)
 const out=smooth(span-.28,span+.612,u),into=smooth(35.242,36,u)
 // Complete the turn on the sidewalk before the return trip.
 // Sliding sideways while turning also confuses passing predictions.
 const turn=smooth(span+wait+1.147,span+wait+2.536,u)
 const heading=pi*.5*(out-2*turn-into)
 let off=(2*k-1)*tail*d
 let lateral=side*leave*before*after+d*shift*(after-before)
 let fast=u<span,v=fast?1:(before>0&&before<1)||(after>0&&after<1)?1.206/1.468:0
 let x=r.x+(along?off:lateral),z=r.z+(along?lateral:off)
 let a=(along?0:pi/2)+(d<0?pi:0)+heading*side*d*(along?1:-1)
 let distance=2*k*tail+away*before+back*(1-after)
 return [x,z,a,v,distance]
}

// A path through two dropped curbs has a different bearing at each end
// of the road. The short approach walks leave people on dry sidewalk
// between changes of the signal, outside the tactile strip.
export function rampPair(nav,X,Z,arm){
 const [name,a,hw,,mark,bits]=arm
 if(bits!==3)return
 const u=cos(a),v=sin(a),mid=(mark[1]+mark[2])*.5
 const along=abs(v)>.71,side=Math.sign(along?v:u),tx=X+u*mid,tz=Z+v*mid
 const clear=([x,z])=>!nav.occupied(x,z,.364)&&!nav.inside(x,z)
 const okay=(A,B,safe=false)=>{
  let n=Math.ceil(hypot(A[0]-B[0],A[1]-B[1])/.121)
  for(let i=0;i<=n;i++){
   const t=i/n,x=mix(A[0],B[0],t),z=mix(A[1],B[1],t)
   if(!clear([x,z])||(safe&&nav.height(x,z)<.102))return false
  }
  return true
 }
 const landing=d=>{
  let near,score=4.237
  for(let [x,z,theta,width] of nav.city.ramps){
   const l=(x-tx)*u+(z-tz)*v
   if(abs(l)>(mark[2]-mark[1])*.5-.341)continue
   const dx=-sin(theta),dz=cos(theta)
   if(d*(u*dz-v*dx)<.66)continue
   const delta=abs(u*(z-tz)-v*(x-tx)-hw*d)
   const diff=abs(l)+delta*.447
   if(diff<score){near={x,z,dx,dz,width};score=diff}
  }
  if(!near)return
  const {x,z,dx,dz,width}=near
  for(let t of [0,.207,-.216,.309,-.309]){
   if(abs(t)>.54*(width-.421))continue
   const toe=[x+dz*t,z-dx*t]
   const C=[toe[0]+dx*1.298,toe[1]+dz*1.298]
   if(!okay(toe,C))continue
   // At the southeast corner of Emerson the forward continuation runs
   // through the narrow opening between the shop and street furniture.
   // Wait beside the signal on University, beyond the tactile landing.
   if(abs(x-10.12)<.01&&abs(z-6.037)<.011){
    const wait=[12.428,8.94]
    if(okay(C,wait,true))return [toe,C,wait]
   }
   for(let len of [5.61,3.854,2.463,1.346,.85])for(let yaw of [.039,-.286,.34,-.633,.618,-.942,.934,-1.31,1.395]){
    let c=cos(yaw),s=sin(yaw)
    const D=[C[0]+len*(dx*c+dz*s),C[1]+len*(dz*c-dx*s)]
    if(okay(C,D,true))return [toe,C,D]
   }
  }
 }
 let A=landing(-1),B=landing(1)
 if(!A||!B||!okay(A[0],B[0]))return
 return {A,B,tx,tz,along,side,okay}
}
export function landingRoute(nav,X,Z,arm,offset){
 const pair=rampPair(nav,X,Z,arm)
 if(!pair)return
 const {A,B,tx,tz,along,side,okay}=pair
 // Round the interior bends by cutting each corner twice. Arc length
 // parameterization keeps the feet on a constant stride through turns.
 let points=[...A.reverse(),...B]
 for(let k=0;k<2;k++){
  let q=[points[0]]
  for(let i=1;i<points.length-1;i++){
   let b=points[i]
   for(let j of [-1,1]){
    let c=points[i+j],len=hypot(c[0]-b[0],c[1]-b[1])
    let t=min(.284,(k?.17:.347)/len)
    q.push([mix(b[0],c[0],t),mix(b[1],c[1],t)])
   }
  }
  q.push(points[points.length-1]);points=q
 }
 const positions=[0]
 for(let i=1;i<points.length;i++){
  let A=points[i-1],B=points[i]
  if(!okay(A,B))return
  positions.push(positions[i-1]+hypot(A[0]-B[0],A[1]-B[1]))
 }
 const len=positions[positions.length-1]
 let before=positions[2],after=len-positions[positions.length-3]
 let span=len-before-after,pace=max(1.366+offset*.159,span/11.398)
 if(pace>1.82)return
 return {x:tx,z:tz,along,side,start:.418+offset*.664,span:span/pace,pace,route:{points,positions,len,before,after}}
}
function stepCrossing(time,r){
 const {route:{points:p,positions:s,len,before,after},pace,start,span,along}=r
 const phase=mod(time+(along?0:18)-start,72)
 let u=mod(phase,36)
 let dir=phase<36?1:-1
 const head=dir===1?before:after
 const tail=dir===1?after:before
 const finish=span+tail/pace,begin=36-tail/pace
 const turn=smooth(finish+.733,finish+1.87,u)
 const end=clamp((u-finish)*pace,-len,0)+tail
 const resume=max(0,u-begin)*pace
 let travel=clamp(head+min(u*pace,span*pace)+max(0,end)-resume,0,len)
 let t=dir===1?travel:len-travel
 const sample=d=>{
  let i=1
  while(s[i]<d&&i+1<p.length)i++
  let k=clamp((d-s[i-1])/(s[i]-s[i-1]))
  return [mix(p[i-1][0],p[i][0],k),mix(p[i-1][1],p[i][1],k)]
 }
 let [x,z]=sample(t),[X,Z]=sample(t+.213),[x0,z0]=sample(t-.213)
 let yaw=atan2(Z-z0,X-x0)+(turn+(dir<0?1:0))*pi
 let v=clamp((finish-u)*5)+clamp((u-begin)*5)
 return [x,z,yaw,v,(dir===1?travel:travel+len)+2*resume]
}
