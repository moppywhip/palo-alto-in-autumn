// Isolated crossing, routes and car queues. Pass a staged survey to test
// the additional platform and street data without a native renderer.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {setPrinter} from '../src/atlas.js'
import {Batch} from '../src/mesh.js'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {stepInTraffic} from './stepInTraffic.js'
import {Paths} from '../src/walk.js'
import {service} from '../src/train.js'
import {specs} from '../src/motors.js'
import {trackX,servicePeriod} from '../src/track.js'
import {churchillCrossing} from '../src/caltrainCrossing.js'
import {churchillX,churchillZ,churchillPhase,churchillClosed,churchillWalk,churchillHeight,churchillStop,churchillHold} from '../src/caltrainChurchill.js'

const {abs,min,max}=Math
setPrinter(()=>[0,0,1,1])
for(const lod of [0,1,2]){
 const b=new Batch(4096),pivots=new Set()
 churchillCrossing(b,trackX,lod)
 for(let i=0;i<b.vi;i++){
  const j=i*5,u=b.v[j+3],v=b.v[j+4]
  assert(Number.isFinite(b.v[j]+b.v[j+1]+b.v[j+2]+u+v))
  if(v< -4090&&v> -4152)pivots.add(u)
 }
 assert.equal(pivots.size,6)
}
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
data.oldPaloAlto=true
const world=new World(data),g=world.nav,plan=new Paths(g),life=world.life
const lanes=life.traffic.filter(l=>l.churchill!==undefined)
assert.equal(lanes.length,2)
for(const l of lanes){
 for(let i=0;i<l.valid.length;i++){
  const [x,z]=l.point(i)
  if(x>=-584&&x<=884)assert(l.valid[i],l.name+' leaves pavement at '+[x,z])
 }
}
let routes=0,step=0
for(const d of [-1,1])for(const s of [-1,1]){
 const x=churchillX-11*d,X=churchillX+11*d,p={x,z:churchillWalk(x,s)}
 const goal={x:X,z:churchillWalk(X,s)},trail=plan.build(p,goal)
 assert(trail&&trail.total<24)
 g.churchillDown=true
 const short={x:churchillX-7.542*d,z:p.z}
 assert(churchillHold(short,short.x+.16*d,p.z))
 assert(!churchillHold(short,short.x-.16*d,p.z))
 for(let j=0;j<180;j++)trail.advance(g,p,.161)
 assert((churchillX-p.x)*d>7.72&&trail.stalled===0)
 g.churchillDown=false
 let y=g.floor(p)
 for(let j=0;j<210&&!trail.finished;j++){
  trail.advance(g,p,.161)
  const Y=g.floor(p),surface=churchillHeight(p.x,p.z)
  if(surface!=null)assert(abs(Y-surface)<.002)
  step=max(step,abs(y-Y))
  y=Y
 }
 assert(trail.finished&&abs(p.x-X)<.04)
 routes++
}
assert(step<.018)

// Offset the rail clock from the traffic lights, then let both sides
// cycle through five complete services. No queue may form on the tracks.
const alma=life.traffic.filter(l=>l.name==='Alma Street')
assert.equal(alma.length,2)
life.traffic=lanes.concat(alma)
const crossing=new Map(life.traffic.map(l=>[l,l.street.project(-173,1404)[0]]))
life.railOffset=13.358
life.frame(churchillX,churchillZ,94.02319-life.railOffset)
assert(g.churchillDown)
life.frame(churchillX,churchillZ,106.54-life.railOffset)
assert(!g.churchillDown)
const dt=1/30,records=lanes.map(()=>({open:0,held:0,gap:1e4})),cycles=5
let passages=0,separation=Infinity
for(let i=0;i<servicePeriod*cycles/dt;i++){
 const t=120+i*dt,at=t+life.railOffset,phase=churchillPhase(at),down=churchillClosed(at)
 life.move(dt,t,8888,8888)
 for(const d of [-1,1]){
  const {z}=service(at,d,churchillZ)
  if(abs(z-churchillZ)<106)assert(down)
  if((z-churchillZ)*d>=0&&(z-churchillZ)*d<1){
   const old=service(at-dt,d,churchillZ)
   if((old.z-churchillZ)*d<0){
    assert(abs(phase)<.034)
    passages++
   }
  }
 }
 for(let j=0;j<2;j++){
  const l=lanes[j],count=records[j]
  for(const car of l.tracks){
   const gap=(l.churchill-car.at)*l.side
   if(abs(gap-churchillStop(l.side))<.17&&car.v<.107&&down)count.held++
   if(abs(gap)<.19&&!down)count.open++
   if(down&&phase> -12.1)count.gap=min(count.gap,abs(gap))
   if(abs(gap)<6.9)assert(car.v>.01)
   // Cars from Churchill cannot still be crossing the adjacent
   // intersection when the next pair of Alma traffic lanes enters it.
   if(abs(car.at-crossing.get(l))>19)continue
   const [x,z]=l.point(car.at)
   for(const other of alma)for(const next of other.tracks){
    if(abs(next.at-crossing.get(other))>19)continue
    const [X,Z]=other.point(next.at)
    separation=min(separation,max(abs(X-x),abs(Z-z)))
   }
  }
 }
}
assert.equal(passages,cycles*2)
assert(separation>4.5&&Number.isFinite(separation))
for(const r of records)assert(r.held>100&&r.open>10&&r.gap>12)
// A pedestrian on the far side can hold the drivers for an entire
// service. Drivers must yield before entering the crossing in that case.
let delayed=0,bumper=Infinity
for(const [x,z,d] of [[-184.2,1402.9,1],[-202.747,1399.946,-1]]){
 const l=lanes.find(l=>l.side===d)
 for(let i=0;i<servicePeriod*2/dt;i++){
  const t=120+servicePeriod*(cycles+(d<0?2:0))+i*dt
  life.move(dt,t,x,z)
  if(i*dt<27)continue
  for(const car of l.tracks){
   const gap=(l.churchill-car.at)*d
   bumper=min(bumper,abs(gap)-specs[car.model][0]/2)
   if(abs(gap-churchillStop(d))<.18)delayed++
  }
 }
}
assert(delayed>200&&bumper>3.72)
// A guided cyclist reaches the arm sooner than a walker. Test both
// before and during activation using the gameplay traffic tick.
const rider=new Walker(world)
rider.targets=rider.targets.slice()
let guided=0,waits=0
for(const d of [-1,1])for(const s of [-1,1])for(const bike of [false,true])for(const phase of [-26,-17,1]){
 const x=churchillX-12*d,X=churchillX+12*d,a=d>0?0:Math.PI
 rider.go({x,z:churchillWalk(x,s),a,b:0})
 const idx=rider.targets.push({x:X,z:churchillWalk(X,s),a,b:0})-1
 rider.t=94.02319+phase-81+servicePeriod*(guided+13)-life.railOffset
 g.churchillDown=churchillClosed(81+rider.t+life.railOffset)
 rider.bike=bike
 assert(rider.guide(idx))
 for(let i=0;i<60/dt&&rider.guiding;i++){
  const old=rider.p.x
  stepInTraffic(rider,dt,0,0,false,0)
  const at=life.time+life.railOffset
  if(g.churchillDown&&abs(old-rider.p.x)<.0001)waits++
  if(abs(rider.p.x-churchillX)<5)assert(abs(churchillPhase(at))>5)
 }
 assert(!rider.guiding&&abs(rider.p.x-X)<.36)
 guided++
}
assert(waits>100)
console.log('Churchill crossings passed',{passages,routes,guided,step,separation,delayed,bumper,records})
