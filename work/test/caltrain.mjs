// Isolated geometry/schedule test, runnable without a compiled city.
import assert from 'node:assert/strict'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {pane} from '../src/shuttleCabin.js'
import {setPrinter} from '../src/atlas.js'
import {service,railTraffic,calTrip,paloStop,coachPose,trainRange} from '../src/train.js'
import {trackX,trackLine,railWalls,servicePeriod,platformGrade,gateClosed,railRise,clearRail,railClearance} from '../src/track.js'
import {calStart,calEnd,calStop,calEdge,calLip,calPosts,calPost} from '../src/caltrainPlan.js'
import {westRamp,eastRamp,westCourt} from '../src/calUnderCuts.js'
import {bikeCar,shoeAt} from '../src/caltrainLayout.js'
import {wireStart,southToe,lineRise} from '../src/caltrainCorridor.js'

const data={oldPaloAlto:true},near=(a,b,epsilon=.0001)=>assert.ok(Math.abs(a-b)<epsilon,a+' != '+b)
const nav={
 city:data,barriers:[],
 wall(x,z,X,Z,r,level){const e={x,z,X,Z,r,level};this.barriers.push(e);return e},
 disc(x,z,r,level){this.wall(x,z,x,z,r,level)},
 rect(){},post(){}
}
const world={nav,data,light:{add(){}}}
const prints=new Map()
setPrinter((name,w,h)=>{prints.set(name,w*h);return [0,0,1,1]})
const jobs=[]
trackLine((x,z,make,args)=>{if(z>1405)jobs.push([make,args])},data,world)
railWalls(nav)
let vertices=0,panels=0,panes=0
const checked=new Set(),numbers=[]
const seats=nav.seatRows.filter(s=>s.site==='Caltrain'&&s.z>calStart&&s.z<calEnd)
assert(seats.length>30)
for(const l of [0,1,2]){
 const b=new Batch(8192)
 for(const [make,args] of jobs){
  b.vi=0;b.ii=0;make(b,args,l)
  for(let i=0;i<b.vi*5;i++)assert.ok(Number.isFinite(b.v[i]),make.name)
  for(let i=0;i<b.ii;i++)assert.ok(b.i[i]<b.vi,make.name)
  if(make.name==='lockers'){
   // The two banks must fit the tapered hatching at every detail level.
   for(let i=0;i<b.vi;i++){
    const x=b.v[i*5],z=b.v[i*5+2]
    assert(x> -221.19&&x< -214.42&&z>2527.89+(-214.47-x)*.91&&z<2543.15)
   }
   if(l===2)numbers.push(...args[1].flat())
  }
  if(make.name==='depotMesh')for(let i=0;i<b.vi;i++){
   // Glossy floors mirror the ceiling fixtures into broken white lines.
   const m=b.n[i*4+3]
   if(m===pane)panes++
   assert.notEqual(m,M.TERRAZZO)
   if(m!==M.AGGREGATE)continue
   near(b.v[i*5+1],.455+.006)
   panels++
  }
  // The middle of a 3-seat row must not coincide with an armrest.
  if(l===2&&make.name==='draw'&&['seat','shelter'].includes(args[3].name)){
   const [x,z]=args
   for(const s of seats)if(Math.hypot(s.x-x,s.z-z)<1.72)for(let i=0;i<b.vi;i++){
    const h=b.v[5*i+1]-s.base
    if(h<.491||h>.752)continue
    checked.add(s)
    const dx=b.v[5*i]-s.x,dz=b.v[5*i+2]-s.z,along=dx*s.u+dz*s.v
    assert(Math.abs(dz*s.u-dx*s.v)>.217||along<-.146||along>.246)
   }
  }
  if(make.name==='signal'){
   const [,z,d]=args,t=d>0?138.916207:145.520365
   near(service(t,d,z).z+(76.34+9.39)*d,z)
   const codes=new Set()
   for(let i=0;i<b.vi;i++)if(b.v[5*i+4]===-4224){
    assert.equal(b.n[4*i+3],M.GLOW)
    codes.add(b.v[5*i+3])
   }
   assert.deepEqual([...codes],[d,2*d,3*d])
  }
  vertices+=b.vi
 }
 // Replay the native planting stream and reserve the entire crown,
 // in any rotation, between the outer feeder and the street.
 const plants=new Batch()
 plants.growth=[]
 plants.expandGarden=true
 for(const [make,args] of jobs)if(make.name==='planting')make(plants,args,l)
 const growth=plants.growth
 assert(growth.length>=36*9&&growth.length%9===0)
 for(let i=0;i<growth.length;i+=9){
  const [x,,z,r,h]=growth.slice(i,i+5)
  const j=calPosts.findIndex(p=>p[1]>=z)
  // The outermost feed is .533 m outboard. test/shrubs.mjs limits
  // all models to 1.814 times their instance radius in plan view.
  const rail=Math.max(calPost(trackX,calPosts[j-1][1],-1),calPost(trackX,calPosts[j][1],-1))
  assert(x-r*1.814>rail+.533+.667&&x+r*1.814< -178.09)
  assert(h>0&&h<=5.1)
 }
}
assert.ok(vertices>20000)
assert.equal(panels,2*12*4)
assert.equal(panes,3*4*4)
assert.equal(checked.size,seats.length)
assert.equal(numbers.filter(i=>!i).length,4)
assert.deepEqual(numbers.filter(Boolean),Array.from({length:24},(_,i)=>i+1))
for(const key of ['caltrain-vta-64958','caltrain-89-route','cal-locker-numbers'])assert(prints.has(key))
assert.ok(nav.barriers.every(e=>e.level===1||e.z<2484||e.z>2498&&e.z<2626||e.z>2638))
assert.equal(platformGrade(-200,calStop),0)
// No elevated section, station equipment or new crossing in a prior map.
trackLine((x,z,make,position)=>assert(z<1660&&position===z),{},null)
const palms=[[-200.75,1946.75,3,34.55,9.47,1.17],[-200.74,2066.05,0,14.17,7.1,.61]]
const planted={oldPaloAlto:true,t:[...palms,[-196.4,1946.75,3,9.2,4.3,.69]]}
clearRail(planted)
assert.deepEqual(planted.t,palms)
// A near canopy follows a unit normal toward the track, whichever
// side it is planted on. Keep the closer of two building constraints.
for(const z of [472,1135,1697,2219,2544])for(const d of [-1,1]){
 const x=trackX(z,d,true)-5.9*d
 const t=[x,z,2,13.85,5.84,.53]
 const walls=[1,0,6.84,7,0,1,.83,8]
 const [u,v,r,h,...house]=railClearance(t,walls)
 near(Math.hypot(u,v),1)
 assert(u*d>.98)
 near(5.9*Math.abs(u)-r,2.338)
 near(h-railRise(z,true),8.146)
 assert.deepEqual(house,walls.slice(4))
 const close=[1,0,.74,6,0,1,.96,7]
 assert.equal(railClearance(t,close),close)
 assert.equal(railClearance([x-d*35,...t.slice(1)],walls),walls)
}
let wireGap=0,wireSide=0,wireSouth=0,steepest=0
for(const d of [-1,1]){
 let last=wireStart
 for(const pair of calPosts){
  const z=pair[d===1?0:1],span=z-last
  assert(span>40&&span<70)
  last=z
 }
 near(railRise(1765,true),.817,.001)
 // Both shoes on the two strips must track the wire through the rail
 // overpass and the gentler slope south of Churchill, on either track.
 for(let z=paloStop-125;z<calStop+125;z+=.29){
  if(z>=wireStart&&z<southToe+12)assert.equal(railRise(z),0)
  const c=coachPose(z,d,false,true,bikeCar)
  for(const sign of [-1,1])for(const strip of [-.137,.137]){
   const x=sign*shoeAt+strip
   const height=c.y+6.008+x*c.pitch,t=x-6.008*c.pitch
   const at=c.z+t*Math.sin(c.angle),center=c.x+t*Math.cos(c.angle)
   wireSide=Math.max(wireSide,Math.abs(center-trackX(at,d,true)))
   wireGap=Math.max(wireGap,Math.abs(height-6.31-railRise(at,true)))
   if(at>=wireStart)wireSouth=Math.max(wireSouth,Math.abs(height-6.31-lineRise(at)))
  }
  if(z>=wireStart){
   steepest=Math.max(steepest,Math.abs(c.pitch))
   assert(Math.abs(c.y-railRise(z,true)-.302)<.004)
  }
 }
}
assert(wireGap<.002&&wireSide<.011)
assert(wireSouth<.0015&&steepest<.005)
assert.equal(railRise(2482,true),0)
for(const pair of calPosts)for(const d of [-1,1]){
 const z=pair[d>0?0:1]
 if(z<calStart||z>calEnd)continue
 const x=calPost(trackX,z,d)
 for(const side of [-.245,0,.245]){
  assert.ok(d*(x-calLip(z+side,d))>.269,'mast overhangs ramp at '+[x,z])
  near(platformGrade(x-.243*d,z+side,data),.455)
 }
}
for(const path of [westRamp,eastRamp]){
 const d=path===westRamp?1:-1
 const [[z,x,X],[end,edge,last]]=path
 near(calLip(z+.001,d),d===1?X:x,.001)
 near(calLip(end-.001,d),d===1?last:edge,.001)
 assert.equal(platformGrade((x+X)/2,z+.2,data),0)
 assert.equal(platformGrade((edge+last)/2,end+.2,data),.455)
}
for(const [x,z] of westCourt.slice(2,10))near(calLip(z-.00001,1),x,.001)
for(const d of [-1,1]){
 const elapsed=d>0?6:81,arrive=elapsed+calTrip*d
 const table=calEdge(d)
 for(let i=1;i<table.length;i++)assert.ok(table[i][0]>=table[i-1][0])
 for(let z=calStart+.02;z<calEnd;z+=.093){
  const x=trackX(z,d,true)
  assert.equal(platformGrade(x-2.209*d,z,data),.455)
  assert.equal(platformGrade(x-1.65*d,z,data),0)
  assert.ok(d*(x-calLip(z,d))>4.67)
 }
 for(let i=0;i<3;i++){
  const t=arrive+servicePeriod*i
  const stop=service(t,d,calStop)
  near(stop.z,calStop);near(stop.door,1);near(stop.v,0)
  for(const sign of [-1,1]){
   near(service(t+7.499*sign,d,calStop).v,0)
   assert.ok(service(t+7.51*sign,d,calStop).v>0)
  }
  let cars=0
  railTraffic({world,push(key,x,y,z,angle,color,scale,kind,pitch,door,speed){
   if(Math.abs(x-trackX(z,d,true))>.3)return
   assert.ok(z>=calStart+12.9&&z<=calEnd-12.9)
   near(x,trackX(z,d,true),.016);near(y,.302);near(door,1);near(speed,0);near(pitch,0)
   cars++
  }},-201,calStop,t)
  assert.equal(cars,7)
 }
 // Follow a moving run through both dwells, past the previous south-end
 // reset point and across the next service interval, in both directions.
 let prev=d>0?paloStop:calStop
 for(let i=0;i<=Math.ceil((calTrip+12)*30);i++){
  const t=(d>0?elapsed:arrive)-6+i/30
  const run=service(t,d,prev)
  const delta=(run.z-prev)*d
  assert.ok(delta>=-.00001&&delta<=.69)
  if(run.door>.001)assert.equal(run.v,0)
  prev=run.z
 }
 near(prev,d>0?calStop:paloStop)
 for(const z of [-600,1404,1644,2046,2400,2600,2699]){
  let last=null
  for(let i=0;i<servicePeriod*20+2;i++){
   const t=i/20,run=service(t,d,z)
   if(Math.abs(run.z-z)<101&&z===-600)assert.ok(gateClosed(t))
   if(last&&(Math.abs(run.z-z)<trainRange||Math.abs(last.z-z)<trainRange))assert.ok(Math.abs(run.z-last.z)<1.04)
   last=run
  }
 }
}
console.log('Caltrain schedule and platform checks passed',{jobs:jobs.length,vertices,prints:prints.size,calTrip,wireGap,wireSide,steepest})
