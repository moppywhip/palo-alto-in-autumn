// Exercise the timetable signs, the real doorway and the moving bodies.
// Supply a city path to include parked fixtures and other commuters.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {plates,sheetSize} from '../mac/letterpress.mjs'
import {setPrinter} from '../src/atlas.js'
import {World} from '../src/world.js'
import {boardInk} from '../src/caltrainBoards.js'
import {platformExchange} from '../src/caltrainExchange.js'
import {pose,transform,Stride} from '../src/pose.js'
import {shoulders} from '../src/person.js'
import {calStop} from '../src/caltrainPlan.js'
import {calTrip,saloonPose,fleet,service,trainModel} from '../src/train.js'
import {carBay,carModel,coachFloor,platformFloor,slidingStep} from '../src/caltrainLayout.js'
import {servicePeriod} from '../src/track.js'
import {trainPoint} from '../src/caltrainRide.js'

const {abs,sin,cos,min,max,hypot}=Math
const world=process.argv[2]?new World(JSON.parse(readFileSync(process.argv[2]))):null
const nav=world?.data.oldPaloAlto&&world.nav
const stop=d=>d>0?6+calTrip:81-calTrip+servicePeriod
// A sheet-size or print-scale change must preserve all eight pairs of
// rows sampled in trainBoard, including on sheets after the first.
let plate
setPrinter((id,w,h,draw)=>{
 const q={id,w,h,draw}
 const [first]=plates([q])
 plate=first.blocks[0]
 return plate.uv
})
assert.equal(sheetSize,4096)
assert.equal(servicePeriod,207)
for(const d of [-1,1]){
 const [u,v,U,V]=boardInk(d)
 assert.equal(plate.H,8*110)
 assert(plate.uv[0]===u&&plate.uv[2]===U&&V< -1)
 assert((v> -2.5)===(d>0))
 for(let i=0;i<8;i++){
  const offset=(d>0?2:4)-i*110/sheetSize
  const dz=plate.uv[3]-i*110/sheetSize
  assert((dz-(V+offset))*sheetSize>8&&((v+offset)-dz)*sheetSize> -102)
 }
 assert(abs(stop(d)-(d===1?170.47652:123.52348))<.00001)
 assert(service(stop(d)-5.47,d,calStop).door>.92)
 assert(service(stop(d)+4.36,d,calStop).door===1)
}

setPrinter(()=>[0,0,1,1])
// Moving lower treads consist entirely of closed pieces. No side may
// stretch across a fixed shell face. A closed car in an old district
// has no boarding steps and receives no deformation.
let treads=0
for(const extended of [false,true])for(const k of fleet)for(const l of [0,1,2]){
 const b=trainModel(k,l,{oldPaloAlto:extended})
 let count=0
 for(let i=0;i<b.ii;i+=3){
  let piece
  for(let j=0;j<3;j++){
   const v=b.i[i+j]*5,x=abs(b.v[v]),y=b.v[v+1],z=b.v[v+2]
   const step=z>1.39&&abs(x-carBay(k).doorAt)<.809&&y>.294&&y<.388
   if(j)assert.equal(step,piece)
   piece=step
   if(step)assert(z+.14<1.771)
  }
  if(piece)count++
 }
 assert.equal(count>0,extended&&l>0)
 treads+=count
}

const rig=new Float32Array(Stride)
let samples=0,toes=0,air=0,deep=0,nearest=9
for(const d of [-1,1]){
 // Keep time continuous through the change of service. Both builds
 // of each traveller must descend and climb, without an identity cut.
 const scene={},chord=saloonPose(calStop,d,2)
 const waiting=new Set()
 for(let n=0;n<2;n++){
  const due=stop(d)+n*servicePeriod
  const old=new Map()
  for(let j=-1800;j<=1800;j++){
   const time=due+j/240,run=service(time,d,calStop)
   const both=[]
   platformExchange(scene,time,(a,x,y,z,yaw,speed,amplitude,dist,stride)=>{
    if((a.index<55532)!==(d<0))return
    const l=a.form.lateral
    if(j===-1800&&l>3)waiting.add(a.index)
    if(l>.95&&l<2.538)assert.equal(run.door,1)
    const prev=old.get(a)
    if(prev){
     assert(hypot(x-prev.x,z-prev.z)<.00781)
     assert(abs(y-prev.y)<.00548)
    }
    if(nav&&l>2.375){
     assert(!nav.occupied(x,z,.413))
     assert(abs(nav.floor({x,z})-y)<.007)
    }
    old.set(a,{x,y,z})
    if(both.length)nearest=min(nearest,hypot(both[0]-x,both[1]-z))
    both.push(x,z)
    const cycle=dist/stride+a.delta
    pose(rig,0,a.act,time,cycle,amplitude,dist/a.s,a.index,a.phase,speed,
     stride/a.s,shoulders(a.k),a.form,null,null,null,a.k)
    assert(rig.every(Number.isFinite))
    let low=3
    for(let foot=0;foot<2;foot++)for(const toe of [-.064,.016,.063,.124,.187]){
     const [u,h,v]=transform(rig,5+6*foot,[toe,.002,(2*foot-1)*.089])
     const side=l+a.s*(u*sin(yaw-chord.angle)+v*cos(yaw-chord.angle))
     const rise=side<1.58?coachFloor:side<1.759?slidingStep:platformFloor
     low=min(low,h*a.s+y-chord.y-rise)
     toes++
    }
    deep=min(deep,low);air=max(air,low);samples++
   })
   assert.equal(both.length,4)
  }
  // Sample the midway point so the release of the old consist remains
  // visible even to a player who waits on the same platform all day.
  platformExchange(scene,due+73,()=>{})
 }
 assert.equal(waiting.size,2)
 // A player blocking this vestibule keeps both people in place. The
 // other platform continues to board on its own departure clock.
 const p=trainPoint(chord,-carBay(carModel(2,d)).doorAt,1.81,2.882),crowded={}
 for(let i=-8;i<9;i+=.125)platformExchange(crowded,stop(d)+i,(a,x,y,z,yaw,speed)=>{
  if((a.index<55532)===(d<0))assert(!speed&&hypot(x-p.x,z-p.z)>.72)
 },{p})
}
assert(deep>-.011&&air<.034&&nearest>2.2)
console.log('Platform changes', {samples,toes,treads,deep,air,nearest})
