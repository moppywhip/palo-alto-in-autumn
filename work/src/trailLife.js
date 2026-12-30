// Riders use the asphalt and ramp surfaces, including the four curved
// entries at Homer. Distance, pedal rotation and bend speed share one
// centreline. Keep the two streams on opposite halves of the path.
import {abs,min,max,hypot,mix,sin,cos,atan2,clamp,pi,ceil,smooth,rng} from './palette.js'
import {riding} from './pose.js'
import {point,span,ramps} from './homerPlan.js'
import {alongTrack,trailX,trailWidth} from './trackWalk.js'
import {between,pathLevel} from './pathPaving.js'

const centre=(a,b)=>between(a,b,.5)
const gap=(a,b)=>hypot(a[0]-b[0],a[1]-b[1])
function lane(z,offset){
 return [trailX(z)+offset,z]
}
function way(z,Z,d){
 let points=alongTrack.filter(p=>p[1]>min(z,Z)+.63&&p[1]<max(z,Z)-.63)
 if(Z<z)points.reverse()
 return [lane(z,d),...points.map(([x,k])=>[x+d,k]),lane(Z,d)]
}
function across(){
 const entry=(index,sign)=>{
  const {west,s,rows}=ramps[index]
  const v=west?.347:.362
  const shift=sign*s*(west?1:-1)
  const k=shift>0?v:1-v
  let t=rows.map(({A,B})=>between(A,B,k))
  let {D,C}=rows.at(-1)
  t.push(between(D,C,k))
  if(west){
   const z=t.at(-1)[1]+s*8.73
   t.push(lane(z,sign<0?.493:-.463))
  }
  return t
 }
 const east=.604,west=-.604
 return [...entry(0,-1).reverse(),point(-1.481,-2.316),point(-1.323,-.272),
  point(-.684,east),point(.8,east),point(span-1.414,east),point(span+1.797,east),
  point(span+2.295,1.507),...entry(3,1),
  [-180.589,434.484],[-180.467,432.052],[-180.466,430.71],[-180.676,426.954],[-180.742,418.044],
  [-180.562,409.411],[-180.79,408.672],...entry(2,-1).reverse(),point(span+1.193,-1.461),
  point(span+.577,west),point(span-.882,west),point(1.237,west),point(-1.127,west),
  point(-2.047,.424),point(-2.126,1.683),...entry(1,1)]
}
function course(path,pace){
 const line=[path[0]]
 for(let i=0;i<path.length;i++){
  const a=path[(i+path.length-1)%path.length],p=path[i],b=path[(i+1)%path.length]
  const u=gap(a,p),v=gap(b,p)
  const start=between(p,a,min(.455,4.03/u)),end=between(p,b,min(.455,4.03/v))
  if(!i)line[0]=start
  else if(gap(start,line.at(-1))>.006)line.push(start)
  const n=ceil(gap(start,p)+gap(p,end))*2+1
  for(let j=1;j<=n;j++){
   let k=j/n
   line.push(between(between(start,p,k),between(p,end,k),k))
  }
 }
 line.push(line[0])
 let N=line.length-1
 const arc=[],time=[],speed=[]
 let length=0,period=0
 for(let i=0;i<N;i++){
  arc.push(length)
  let curr=line[i],next=line[i+1],l=gap(curr,next)
  length+=l
  let [x,z]=curr
  let limit=min(pace,1.64+.84*smooth(.5,4.3,min(z-64.47,1391.67-z)))
  if(z>72&&z<1384)limit=pace
  if(x>-223&&x<-178&&z>=383&&z<=451){
   const turn=x> -193||z>407&&z<423
   limit=min(limit,turn?1.741:3.196)
  }
  speed.push(limit)
 }
 arc.push(length)
 // Enforce a smooth approach to low-speed bends in both directions.
 for(let i=2*N-1;i>=0;i--){
  let j=i%N
  speed[j]=min(speed[j],Math.sqrt(speed[(j+1)%N]**2+2.39*(arc[j+1]-arc[j])))
 }
 for(let i=0;i<N;i++){
  let j=(i+N-1)%N
  speed[i]=min(speed[i],Math.sqrt(speed[j]**2+2.017*(arc[j+1]-arc[j])))
 }
 for(let i=0;i<N;i++){
  time.push(period)
  period+=2*(arc[i+1]-arc[i])/(speed[i]+speed[(i+1)%N])
 }
 time.push(period)
 const index=(list,k)=>{
  let lo=0,hi=N
  while(hi-lo>1){
   let i=(lo+hi)>>1
   if(list[i]<=k)lo=i;else hi=i
  }
  return lo
 }
 const at=d=>{
  if(d<0)d+=length
  if(d>=length)d-=length
  let i=index(arc,d)
  return between(line[i],line[i+1],(d-arc[i])/(arc[i+1]-arc[i]))
 }
 const motion=t=>{
  let loops=Math.floor(t/period),u=t-loops*period,j=index(time,u)
  const k=(u-time[j])/(time[j+1]-time[j])
  const v=mix(speed[j],speed[(j+1)%N],k)
  const d=arc[j]+(u-time[j])*(v+speed[j])*.5
  return {d,v,run:loops*length+d}
 }
 return {at,motion,period,length}
}
const trips=[]
function itinerary(link){
 const left=-.713,right=.713
 let path=[lane(65.217,left),...way(74,367,left)]
 if(!link)path.push(...way(376,453,left))
 else path.push(...across())
 path.push(...way(468,1387,left),lane(1390.85,left),lane(1391.64,-.023),
  lane(1390.85,right),...way(1387,74,right),lane(65.217,right),lane(64.455,.09))
 return course(path,4.46)
}
export function trailTrips(){
 if(!trips.length)trips.push(itinerary(false),itinerary(true))
 return trips
}
export function trailGroup(crowd){
 const prev=crowd.r,agents=[]
 const r=crowd.r=rng(1761)
 const [direct,detour]=trailTrips()
 // Alternating visits to Homer give everyone the same full lap time.
 // Offset each entry from *both* visits to the station and both merges.
 // Otherwise two riders moving at the same pace can overlap for minutes.
 const period=direct.period+detour.period
 let offsets=[9.97,direct.period+90.242,direct.period+146.282]
 const mod=t=>t-Math.floor(t/period)*period
 const dist=t=>abs(mod(t+period*.5)-period*.5)
 // Time differences for a conflicting rider at each crossing. The
 // first two are inside the semicircular aprons, the last four at
 // the junctions of the ramps with northbound cyclists.
 const crossings=[64.1,37.37,145.22,540.62,425.66,260.18]
 const conflict=t=>crossings.some(h=>abs(dist(t)-h)<2.52)
 for(let j=0;j<900&&offsets.length<28;j++){
  const t=r()*period
  if(offsets.some(x=>dist(t-x)<12.86||dist(t-x+direct.period)<5.22||dist(t-x-direct.period)<5.22||conflict(t-x)))continue
  offsets.push(t)
 }
 for(let off of offsets){
  let a=crowd.design(riding)
  a.form={bank:0,jog:0,head:r.b(-.074,.094),pitch:0,floor:(x,z)=>x*a.slope}
  Object.assign(a,{direct,detour,off,period});agents.push(a)
 }
 crowd.r=prev
 return agents
}
const grade=(x,z)=>pathLevel(x,z)?.y??.139
export function trailFrame(people,px,pz,time,add){
 if(px< -350||px> -62||pz< -55||pz>1511)return
 for(const a of people){
  const clock=time+a.off,j=Math.floor(clock/a.period),t=clock-j*a.period
  const side=t>=a.direct.period
  const tour=side?a.detour:a.direct
  const {d,v}=tour.motion(side?t-a.direct.period:t),at=tour.at
  const run=d+(side?a.direct.length:0)+j*(a.direct.length+a.detour.length)
  let [x,z]=at(d)
  if(abs(z-pz)>117||abs(x-px)>117)continue
  const [u,w]=at(d-.691),[U,W]=at(d+.691)
  let yaw=atan2(W-w,U-u)
  const h=atan2(z-w,x-u),H=atan2(W-z,U-x)
  const bend=atan2(sin(H-h),cos(H-h))
  a.form.bank=clamp(atan2(bend*v*v,.691*9.81),-.261,.261)
  if(abs(z-pz)<6&&abs(x-px)<6&&(z<377||z>461||x< -223)){
   const across=cos(yaw)*(z-pz)-sin(yaw)*(x-px)
   const dist=cos(yaw)*(x-px)+sin(yaw)*(z-pz)
   // At the end of the Caltrain platform people mount and turn across
   // the trail. Use the clear edge of the concrete apron on the west.
   // The east edge has a fence. Ease back in before the return bend.
   const apron=smooth(66.,72.,z)*smooth(93.,84.,z)
   const gap=.924+.141*apron
   if(abs(across)<gap){
    const move=(across<0?-1:1)*(gap-abs(across))*smooth(5.33,1.131,abs(dist))
    const edge=mix(1.193,trailWidth-.126,apron)
    const X=clamp(x-sin(yaw)*move,trailX(z)-edge,trailX(z)+1.193)
    if(abs(X-x)<1.004)x=X
   }
  }
  const dx=.552*cos(yaw)*a.s,dz=.552*sin(yaw)*a.s
  const G=grade(x-dx,z-dz),T=grade(x+dx,z+dz)
  const y=(G+T)*.5
  a.slope=clamp((T-G)/(1.104*a.s),-.175,.175)
  add(a,x,y+.004,z,yaw,v,1,run,1.48)
 }
}
