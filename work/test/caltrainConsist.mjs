// The seven-car layout, including the staggered facing groups, the
// wheelchair bays and the different upper saloons over the bike racks.
// Measure installed furnishings so an error in one end of a mesh cannot
// hide behind a correct count in a separate seating chart.
import assert from 'node:assert/strict'
import {plates,sheetSize} from '../mac/letterpress.mjs'
import {Batch,Frame,dist} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {M} from '../src/palette.js'
import {passengerCabin} from '../src/caltrainCoach.js'
import {restroomDirection} from '../src/caltrainDecals.js'
import {screenUV,screenRow,numberInk,carNumbers,numberRow} from '../src/caltrainDisplay.js'
import {railTraffic,service,calTrip,paloStop,trainModel,saloonPose} from '../src/train.js'
import {walkingPose,trainPoint} from '../src/caltrainRide.js'
import {calStop} from '../src/caltrainPlan.js'
import {windowAt} from '../src/caltrainWalk.js'
import {occupants} from '../src/caltrainPassengers.js'
import {shoeAt,halfCar,carIndex,consistLength,carBay,carOffset,carModel,hasCab,bikeCar,accessibleCar,coachFloor,upperFloor,landing,
 windowSide,priorityTable,lowerTable,upperBankAt,bikeStorage,roofForward,coachWindows} from '../src/caltrainLayout.js'

const {abs,hypot}=Math
const near=(a,b,e=.0001)=>assert(abs(a-b)<e,a+' vs '+b)
let panel
setPrinter((id,w,h,draw)=>{
 const [sheet]=plates([{id,w,h,draw}])
 panel=sheet.blocks[0]
 return panel.uv
})
const [u,v,U,V]=screenUV()
assert.equal(sheetSize,4096)
assert.equal(panel.H,8*242)
assert(u===panel.uv[0]&&U===panel.uv[2]&&V< -4.5)
for(let i=0;i<8;i++){
 const high=panel.uv[3]-i*242/sheetSize,lo=high-242/sheetSize
 const shift=6-i*242/sheetSize
 near((high-V-shift)*sheetSize,11,1)
 near((v+shift-lo)*sheetSize,11,1)
}
const [,bottom,,top]=numberInk()
assert.equal(panel.H,14*84)
assert.equal(new Set(carNumbers).size,14)
for(let i=0;i<14;i++){
 const start=panel.uv[3]-i*84/sheetSize
 const shift=8-i*84/sheetSize
 near((start-top-shift)*sheetSize,6,1)
 near((bottom+shift-start)*sheetSize,-78,1)
}

// Test the actual arrow sampling under reversal. Positive direction on
// the last cab mesh points back down the consist. The sign at either
// upper stair on the accessible car points down to its own lower deck.
for(const d of [-1,1])for(let j=0;j<7;j++)for(const end of [-1,1]){
 const key=carModel(j,d),wc=d>0?5:1
 const [,v,,V]=restroomDirection(key,end)
 assert.equal(panel.H,960)
 const shift=V< -8.5?10-(numberRow(j,d)<7?240:0)/sheetSize:0
 const row=Math.floor((panel.uv[3]-(V+v)/2-shift)*sheetSize/240)
 // Car indices increase toward the rear, opposite the lead car's +x.
 const ahead=(j-wc)*end*(j===6?-1:1)>0
 assert.equal(['ahead','turn','ahead','down'][row],j===wc?'down':ahead?'ahead':'turn')
}

// The actual leading and trailing couplers should be 182.56 m apart
// on straight track at every detail level. Sample the rendered models.
near(consistLength,182.56)
for(const l of [0,1,2])for(const key of [14,15,19]){
 const b=trainModel(key,l,{oldPaloAlto:true})
 let tip=0
 for(let i=0;i<b.vi;i++)tip=Math.max(tip,b.v[5*i])
 near(tip+carOffset(0,1),91.28)
}

// A single shared car mesh must place the collectors toward opposite
// cabs without reversing the seating. The number sits inboard of the
// outboard equipment well, with the middle car marked at its north end.
for(const l of [0,1,2]){
 const meshes=new Map()
 for(const d of [1,-1])for(let j=0;j<7;j++){
  const key=carModel(j,d)
  if(!meshes.has(key)){
   const b=trainModel(key,l,{oldPaloAlto:true})
   const tag=i=>b.v[5*i+3]< -96
   for(let i=0;i<b.ii;i+=3){
    if(!tag(b.i[i])&&!tag(b.i[i+1])&&!tag(b.i[i+2]))continue
    assert(tag(b.i[i])&&tag(b.i[i+1])&&tag(b.i[i+2]),'split equipment triangle')
   }
   let crown=0,peak=0,handles=0
   const letters=[],strips=[]
   for(let i=0;i<b.vi;i++){
    const k=i*5,x=b.v[k],y=b.v[k+1],z=b.v[k+2],v=b.v[k+4]
    assert(Number.isFinite(x+y+z+b.v[k+3]+v))
    if(tag(i))assert(!hasCab(key)&&y>4.36)
    if(y>4.83&&v< -6.5&&v> -8.5)letters.push(x)
    if(y>6.007){assert(tag(i));strips.push(x)}
    if(abs(x)<4&&y>4.855)handles++
    if(abs(z)<.16&&y<=4.841&&abs(x)<9.2)crown=Math.max(crown,y)
    peak=Math.max(peak,y)
   }
   near(crown,4.84)
   assert(handles>=8&&letters.length===4)
   if(key===bikeCar){
    near(peak,6.008)
    near(Math.max(...strips)+Math.min(...strips),-2*shoeAt)
   }else assert(peak<4.9&&strips.length===0)
   meshes.set(key,letters[0])
  }
  const north=d>0?6-j:j,rotation=roofForward(j,d)?-1:1
  const sign=rotation*(j===6?-1:1)*d
  assert.equal(Math.sign(meshes.get(key)*sign),north<4?-1:1)
  if(key===bikeCar)assert.equal(Math.sign(-shoeAt*sign),north===2?-1:1)
 }
}

let maxSeparation=0
for(const d of [-1,1]){
 for(let j=0;j<6;j++){
  const a=carOffset(j,d)-halfCar(carModel(j,d))
  const b=carOffset(j+1,d)+halfCar(carModel(j+1,d))
  near(a,b)
  assert.equal(carIndex(a+.001,d),j)
  assert.equal(carIndex(a-.001,d),j+1)
  for(let z=paloStop;z<=calStop;z+=2.446){
   // Both gangway sleeves have 132 mm of overlap. Check the car
   // envelopes and the rider's continuous position at the hinge.
   const end=k=>trainPoint(saloonPose(z,d,k),a-carOffset(k,d),1.283,0)
   const eye=u=>{const {c,t}=walkingPose(z,d,u);return trainPoint(c,t,2.92,.23)}
   const gap=(p,q)=>hypot(p.x-q.x,p.y-q.y,p.z-q.z)
   maxSeparation=Math.max(maxSeparation,gap(end(j),end(j+1)))
   assert(gap(eye(a-.001),eye(a+.001))<.0023)
  }
 }
 const offset=d>0?0:4,from=d>0?paloStop:calStop,to=d>0?calStop:paloStop
 const clock=d>0?6:81-calTrip+207,rows=new Set()
 for(let frame=0;frame<=Math.ceil(calTrip*30);frame++){
  const time=clock+frame/30,run=service(time,d,frame/30>calTrip/2?to:from)
  const current=screenRow(run.z,d,paloStop,calStop,run.door)
  rows.add(current)
  if(frame%7)continue
  let n=0
  const scene={world:{data:{oldPaloAlto:true}},railCabins:[],railView:{run,d,at:time},
   push(...values){
    const z=values[3]
    if(abs(z-run.z)>78||values[7]!==4)return
    // Two services can occupy adjacent tracks. Only count our seven.
    if(Math.sin(values[4])*values[11]*d<=0)return
    assert(n<7)
    near(z,run.z+carOffset(n,d)*d)
    assert.equal(values[15],carModel(n,d)===bikeCar?6.07:5.25)
    assert.equal(values[12],current)
    assert.equal(values[13],roofForward(n,d)?-1:0)
    assert.equal(values[14],d>0?6-n:7+n)
    assert.equal(carNumbers[values[14]],(d>0?['308','3076','3075','3073','3072','3071','307']:['301','3011','3012','3013','3015','3016','302'])[n])
    n++
   }}
  railTraffic(scene,-210,run.z,time)
  assert.equal(n,7)
 }
 assert.deepEqual([...rows],[offset,offset+1,offset+2,offset+3])
}

setPrinter(()=>[0,0,1,1])
class Cabin extends Batch{
 places=[]
 quad(a,b,c,d,col,m,n,uv,shade){
  // The face of the outlet just below a cushion locates its centre and
  // facing. Count a stowed pan by its brushed horizontal pull instead.
  if(m===M.MATTE&&abs(dist(a,b)-.098)<1e-5&&abs(dist(b,c)-.075)<1e-5){
   this.places.push({x:(a[0]+c[0])/2-n[0]*.049,z:(a[2]+c[2])/2-n[2]*.049,
    y:(a[1]+c[1])/2-.302,dir:n[0],stowed:false})
  }
  if(m===M.METAL&&abs(dist(a,b)-.16)<1e-5&&abs(dist(b,c)-.036)<1e-5&&n[2]>.5)
   this.places.push({x:(a[0]+c[0])/2,z:(a[2]+c[2])/2,y:(a[1]+c[1])/2-.702,dir:0,stowed:true})
  super.quad(a,b,c,d,col,m,n,uv,shade)
 }
}

assert(maxSeparation<.132,'Gap '+maxSeparation)
console.log('Largest separation at articulation',maxSeparation)
const cars=new Map()
for(const d of [1,-1]){
 const seats=[],installed=[],bikes=[]
 for(let j=0;j<7;j++){
  const key=carModel(j,d),north=d===1?6-j:j
  if(!cars.has(key)){
   const b=new Cabin()
   passengerCabin(new Frame(b),2,key)
   cars.set(key,b.places)
  }
  const places=cars.get(key),on=y=>places.filter(q=>abs(q.y-y)<.001)
  // The trailing cab model faces the other way.
  const sign=j===6?-1:1
  const fixed=(x,z,y,v)=>places.some(q=>!q.stowed&&hypot(q.x-x*sign,q.z-z*sign,q.y-y)<.001&&abs(q.dir-v*sign)<.01)
  const cycle=key===bikeCar
  seats[north]=places.length
  installed[north]=[on(coachFloor).length,on(landing).length,on(upperFloor).length]
  assert.equal(places.filter(p=>p.stowed).length,cycle?7:6)
  if(cycle)bikes.push(bikeStorage.reduce((sum,b)=>sum+b.stack*b.racks.length,0))
  for(const s of [-1,1]){
   assert.equal(coachWindows(key,s,true).length,cycle?8:7)
   assert.equal(coachWindows(key,s,false).length,cycle?6:key===accessibleCar&&s<0?3:5)
  }
  const riders=occupants(key,j)
  const {doorAt}=carBay(key)
  for(const p of on(coachFloor))assert(abs(p.x)<doorAt-.986,'Seat overlaps the vestibule')
  for(const [t,l,face,y] of riders)assert(fixed(t,l,y,face),'No seat under rider '+[key,j,t,l,y])
  for(const table of cycle?[]:key===accessibleCar?[priorityTable]:[-lowerTable,lowerTable]){
   for(const delta of [-.217,.217]){
    const u=carOffset(j,d)+table+delta
    const q=windowAt({u,d,l:.09,upper:false})
    assert(q&&!q.upper)
    const t=q.u-carOffset(j,d)
    assert(fixed(t,q.l,coachFloor,q.facing))
    assert(!riders.some(([x,z,,y])=>abs(x-t)<.12&&abs(z-q.l)<.57&&y===coachFloor))
    const s=Math.sign(q.l),eye=(t+q.lean*q.facing)*s
    assert(coachWindows(key,s,false).some(([x,w])=>abs(x-eye)<w/2-.177),'Window pillar covers lower view')
   }
  }
  for(const end of [-1,1])for(const side of [-1,1]){
   const bank=upperBankAt(key,side)
   for(const delta of [-.225,.225]){
    const u=carOffset(j,d)+end*(bank.table+delta)
    const q=windowAt({u,d,l:side*end*.178,upper:true})
    assert(q&&q.upper)
    near(q.l,side*end*windowSide)
    const t=q.u-carOffset(j,d)
    assert(fixed(t,q.l,upperFloor,q.facing))
    const eye=t+q.lean*q.facing
    assert(coachWindows(key,side,true).some(([x,w])=>abs(x-eye)<w/2-.177),'Window pillar covers upper view')
    assert(!riders.some(([x,z,,y])=>abs(x-t)<.12&&abs(z-q.l)<.57&&y===upperFloor))
   }
  }
 }
 assert.deepEqual(installed,[[38,12,52],[23,10,52],[7,26,60],[38,10,52],[38,10,52],[7,26,60],[38,12,52]])
 assert.deepEqual(seats,[102,85,93,100,100,93,102])
 assert.equal(seats.reduce((n,k)=>n+k),675)
 assert.deepEqual(bikes,[36,36])
 console.log('Physical seat locations from north',seats.join(' '),'racks',bikes.join(' + '),'direction',d)
}
