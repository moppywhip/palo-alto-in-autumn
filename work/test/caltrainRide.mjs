// Complete physical rides in both directions. Pass any staged world as an
// optional argument. The previous world plus the extension is also valid.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {setPrinter} from '../src/atlas.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {servicePeriod,gateClosed} from '../src/track.js'
import {service,paloStop,coachPose,calTrip,railTraffic,trainRange,fleet} from '../src/train.js'
import {trainPassengers} from '../src/caltrainPassengers.js'
import {calStop} from '../src/caltrainPlan.js'
import {doorAt,coachFloor,windowSide,windowPlace,windowLean,carBay} from '../src/caltrainLayout.js'
import {caltrainWait,trainPoint} from '../src/caltrainRide.js'
import {switchCoachView} from '../src/shuttleRide.js'
import {railRadius,railAim,railYaw,railPitch} from '../src/caltrainCamera.js'
import {delta} from '../src/walk.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
data.oldPaloAlto=true
const w=new World(data),a=new Walker(w),life=w.life,g=w.nav
const {abs,cos,sin,min,max,hypot,PI}=Math
const near=(x,y,e=.0001)=>assert.ok(abs(x-y)<e,x+' vs '+y)
const stations=[
 {k:3,d:1,z:paloStop,due:6,arrival:'California Avenue'},
 {k:4,d:-1,z:calStop,due:81-calTrip+servicePeriod,arrival:'Palo Alto'}
]
function start({z,d},s){
 const c=coachPose(z,d,false,true)
 const {x,z:Z}=trainPoint(c,s*doorAt,.153,3.054)
 a.go({x,z:Z,a:delta(c.angle-PI/2),b:-.025})
 near(a.p.x,x);near(a.p.z,Z);near(a.p.y,2.091)
 assert(!a.bench)
}
assert.ok(life.crowd.static.filter(p=>p.index>=54370&&p.index<54400).length>=14)
setPrinter(()=>[0,0,1,1])

// Doors across the entire train open on the platform side. Look into
// each vestibule at eye height, through to the far side of the aisle.
// The head and trailer are placed in opposite directions on the track.
for(const k of fleet)for(const l of [1,2]){
 const {doorAt}=carBay(k)
 const b=life.model(k,l),panes=Array.from({length:b.vi},(_,j)=>b.n[4*j+3]).filter(m=>m===78)
 assert(panes.length>=24*4,'Missing double-deck glazing on '+k)
 if(k===18)continue // measured with the complete passenger clearance below
 for(const side of [-1,1]){
  let moving=0
  for(let i=0;i<b.ii;i+=3){
   let left=20,right=-20,bottom=6,top=-1,front=-3,half=null
   for(let j=0;j<3;j++){
    const r=b.i[i+j]*5,x=b.v[r],y=b.v[r+1],z=b.v[r+2]*side
    const slide=z>1.53&&abs(abs(x)-doorAt)<.809&&y>.551&&y<2.681
    const u=slide?Math.sign(x-Math.sign(x)*doorAt):0
    if(j)assert.equal(u,half,'Torn door on '+k)
    half=u
    const v=x+u*.757
    left=min(left,v);right=max(right,v);bottom=min(bottom,y);top=max(top,y);front=max(front,z)
   }
   if(half)moving++
   if(bottom>coachFloor+1.778||top<coachFloor+.151||front<-.911)continue
   for(const x of [-doorAt,doorAt])assert(left>x+.644||right<x-.644,'Blocked vestibule on '+k)
  }
  assert(moving>=24)
 }
}

// Conservative bounds on every triangle at the openings. Reproduce the
// half-leaf translations used in autumn.metal and test both vestibules.
const shell=[]
for(const lod of [1,2]){
 const b=life.model(18,lod)
 assert.ok(b.vi>6000)
 for(let i=0;i<b.ii;i+=3){
  let x=1e6,X=-1e6,y=1e6,Y=-1e6,z=1e6,Z=-1e6,leaf
  for(let k=i;k<i+3;k++){
   const j=b.i[k]*5
   let u=b.v[j],v=b.v[j+1],r=b.v[j+2]
   assert.ok(Number.isFinite(u+v+r))
   const moving=abs(r)>1.53&&abs(abs(u)-doorAt)<.809&&v>.551&&v<2.681
   const slide=moving?Math.sign(u-Math.sign(u)*doorAt):0
   // No face may stretch between two doors or between a door and shell.
   const piece=slide*(r>0?1:2)
   if(k>i)assert.equal(leaf,piece)
   leaf=piece
   if(r>0)u+=slide*.757
   x=min(x,u);X=max(X,u);y=min(y,v);Y=max(Y,v);z=min(z,r);Z=max(Z,r)
  }
  if(Y>1.5&&y<2.53&&Z>-.2&&max(abs(x),abs(X))>3.19)shell.push([x,X,y,Y,z,Z])
 }
}
let clearance=5,maxTurn=0,maxStep=0,frames=0
function lensClear(c){
 const p=a.follow.camera,dx=p.x-c.x,dz=p.z-c.z,U=cos(c.angle),V=sin(c.angle)
 const u=dx*U+dz*V,v=p.y-c.y,r=dz*U-dx*V
 for(const [x,X,y,Y,z,Z] of shell){
  const h=max(0,x-u,u-X),d=max(0,y-v,v-Y),k=max(0,z-r,r-Z)
  if(h<clearance&&d<clearance&&k<clearance)clearance=min(clearance,hypot(h,d,k))
 }
}
// Explicit waiting advances only the rail clock. Let a previous departure
// move out of sight and keep the two complete consists separated.
let gap=1e4
for(const station of stations){
 start(station,1)
 for(let i=0;i<servicePeriod;i+=.5){
  life.railOffset=0;life.time=i;life.railTail=null
  const offset=caltrainWait(a,i)
  assert.equal(life.time,i)
  near(caltrainWait(a,i),offset)
  if(offset)for(const d of [-1,1]){
   const car=service(i+offset,d,station.z)
   // Even the end cab starts beyond the native coverage threshold,
   // including an observer at the far edge of the boarding area.
   assert.ok(abs(car.z-station.z)-76.34-9.21>309)
  }
  for(const t of life.railTail||[])for(let j=0;j<=76;j+=.5){
   const run=service(i+j+offset,t.d,t.z),tail=service(i+j,t.d,t.z)
   if(min(abs(run.z-t.z),abs(tail.z-t.z))<trainRange)gap=min(gap,abs(run.z-tail.z))
  }
 }
}
assert.ok(gap>2*93)
for(const station of stations){
 start(station,1)
 life.time=station.due+6.8;life.railOffset=0;life.railTail=null
 function occupants(){
  const list=[]
  railTraffic(life,a.p.x,a.p.z,life.time)
  trainPassengers(life,(r,x,y,z)=>list.push([r.index,r.k,r.c,x,y,z]),3,[1,2,3,4,5,6,7])
  return list
 }
 const prior=occupants()
 // All seven coaches are within 93 m here. Riders on both levels
 // must survive calling the next train, including the original five.
 const middle=prior.filter(([id])=>id>=55380&&id<55400)
 assert.equal(middle.filter(([,,,x,y])=>y<2).length,5)
 assert.equal(middle.filter(([,,,x,y])=>y>2).length,3)
 assert(prior.length>=37)
 assert.equal(new Set(prior.map(([id])=>id)).size,prior.length)
 assert(caltrainWait(a,life.time)>0)
 assert.deepEqual(occupants(),prior)
}
// Jumping to a gate after calling a train must not bring a residual
// opposing departure along on the previous timebase.
start(stations[0],1)
life.time=81;life.railOffset=0
caltrainWait(a,life.time)
assert(life.railTail?.length)
railTraffic(life,-193,-600,127)
assert(!life.railTail)
const dt=1/30
for(const station of stations)for(const side of [-1,1]){
 const {k,d,arrival}=station
 start(station,side)
 life.time=50;life.railOffset=0;life.railTail=null
 assert.equal(a.platform,k);assert(!a.boarding)
 caltrainWait(a,life.time)
 let i=0
 while(!a.boarding&&i++<1500)life.time+=dt
 assert.ok(a.boarding&&a.sit())
 assert.equal(a.riding,7-k)
 let n=0,prior={...a.follow.camera},underway=false
 while(a.seat&&n++<5900){
  a.stepFrame(dt,0,0,false,1,false)
  const at=life.time+dt
  if(n%350===0||n===1){
   life.frame(a.p.x,a.p.z,at,a.follow)
   const indices=life.railRiders.flat().map(r=>r.a.index)
   assert.ok(indices.some(i=>i>=55380&&i<55420))
   assert.equal(g.gatesDown,gateClosed(at+life.railOffset))
  }else life.time=at
  const q=a.follow.camera
  maxTurn=max(maxTurn,abs(delta(q.a-prior.a)))
  maxStep=max(maxStep,hypot(q.x-prior.x,q.y-prior.y,q.z-prior.z))
  prior={...q}
  if(!a.seat)break
  const train=life.railView.run,c=coachPose(train.z,d,false,true)
  near(service(at+life.railOffset,d,train.z).z,c.z)
  if(train.door>.9999)lensClear(c)
  if(train.v>.01){
   const p=trainPoint(c,side*(windowPlace+windowLean),coachFloor+1.266,side*windowSide)
   near(p.x,q.x);near(p.z,q.z);near(p.y,q.y)
   if(!underway){
    const batch=[]
    railTraffic({push(...args){batch.push(args)},world:w,railView:life.railView,railOffset:life.railOffset},p.x,p.z,life.time)
    assert.ok(batch.some(([key,x,,z])=>key===18&&abs(x-c.x)+abs(z-c.z)<1e-5))
    underway=true
   }
  }
 }
 assert.equal(a.notice,'Arrived at '+arrival)
 assert.ok(underway&&n>4800&&n<5300&&!a.seat&&!a.platform)
 assert.equal(g.floor(a.p),.455)
 assert(!g.occupied(a.p.x,a.p.z,.365))
 assert.equal(life.railView,null)
 frames+=n
 // Exercise exterior view, skipping, and an unrelated map jump.
 start(station,side)
 life.time=station.due+servicePeriod;life.railOffset=0
 assert(a.sit())
 switchCoachView(a)
 a.stepFrame(1/60,0,0,false,1,false)
 assert(a.follow.active&&a.seat.exterior)
 const pivot=coachPose(life.railView.run.z,d,false,true)
 const checkOutside=()=>{
  const p=a.follow.camera
  near(hypot(p.x-pivot.x,p.z-pivot.z,p.y-pivot.y-railAim),railRadius)
  near(delta(p.a-pivot.angle),railYaw(d));near(p.b,railPitch)
 }
 checkOutside()
 // The first outside frame may be clear, then a portal passes through
 // the sight line. This must leave the rail camera unchanged.
 globalThis.cameraLimit=()=>.036
 try{a.stepFrame(dt,0,0,false,1,false);checkOutside()}
 finally{delete globalThis.cameraLimit}
 switchCoachView(a)
 life.time+=14
 a.stepFrame(1/60,0,0,false,1,false)
 assert(a.seat&&!a.seat.exterior&&!a.seat.shuttle.stop)
 // Pan around the carriage from the window. The small head movement
 // should be continuous and return exactly to the default view.
 const c=coachPose(life.railView.run.z,d,false,true),q=a.follow.camera
 const initial={...q}
 let px=q.x,py=q.y,pz=q.z,lean=0
 for(let j=0;j<144;j++){
  a.aim(PI/72,0)
  a.stepFrame(0,0,0,false,1,false)
  assert.ok(hypot(q.x-px,q.y-py,q.z-pz)<.021)
  px=q.x;py=q.y;pz=q.z
  lean=max(lean,py-initial.y)
  lensClear(c)
 }
 near(initial.x,q.x);near(initial.y,q.y);near(initial.z,q.z)
 assert.ok(lean>.05)
 a.stand()
 assert.equal(a.arrivedByBus,arrival)
 near(service(life.time+life.railOffset,d,a.p.z).z,k===3?calStop:paloStop)
 start(station,side)
 life.time=station.due+2*servicePeriod;life.railOffset=0
 assert(a.sit())
 a.go(0)
 assert(!a.seat&&!life.railView&&!a.arrivedByBus)
}
assert.ok(clearance>.14&&maxTurn<.088&&maxStep<.73,JSON.stringify({clearance,maxTurn,maxStep}))
console.log('Caltrain through rides passed',{frames,clearance,gap,maxTurn,maxStep})
