import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {ash} from '../src/calAshPlan.js'
import {parkRise} from '../src/calParkTable.js'
import {parkFrame,parkRiders,parkWheelHeight} from '../src/calRiders.js'
import {Stride,pose,riding,transform} from '../src/pose.js'
import {shoulders} from '../src/person.js'
import {Trail} from '../src/walk.js'
import {planPass,walkingPace} from '../src/guidePassing.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,{life}=world,{crowd}=life
const {sin,cos,abs,hypot,atan2,min}=Math
const f=ash(null),pt=(u,v)=>[f.x+u*f.u-v*f.v,f.z+v*f.u+u*f.v]
const survey=!!data.oldPaloAlto
assert.equal(!!crowd.park,survey)
const rack=crowd.static.find(a=>a.form?.rack)
assert.equal(!!rack,survey)
// Also exercise the timetable and all four rigs on a pre-expansion map.
const base={nav:{floor:()=>0,wall(){}},static:[],design:crowd.design}
const copy=parkRiders(base),[l]=crowd.park||copy
const {people,stops,time,pace,count,pos,pitch,total}=l
const signature=a=>[a.k,a.c,a.s,a.start,a.index]
assert.deepEqual(people.map(signature),copy[0].people.map(signature))
assert.deepEqual(people.map(a=>a.index),[54710,54711,54712])
assert.equal(stops.length,4)
assert(total>319&&total<336)
const joints=new Float32Array(Stride)
function render(a,time,cycle,dist,speed){
 pose(joints,0,a.act,time,cycle,0,dist,a.index,a.phase,speed,1.36,shoulders(a.k),a.form)
 assert(joints.every(Number.isFinite))
 for(let j=0;j<2;j++){
  const [x,y,z]=transform(joints,18+j,[0,0,0])
  assert(abs(hypot(x+.039,y-.308)-.165)<.001)
  assert(abs(z-(a.form.rack||0)+(.139-.278*j))<.001)
 }
}
const guest=rack||base.static[0],{rack:side}=guest.form
assert.equal(guest.act,riding)
for(let i=0;i<60;i++){
 render(guest,i*.13,guest.delta,0,0)
 const [x,y,z]=transform(joints,14,[0,.843,.194*shoulders(guest.k)])
 assert(hypot(x-.168,y-1.057,z-side+.193)<.005)
 for(let j=0;j<2;j++){
  const r=j?1:-1
  const [u,v,w]=transform(joints,16+j,[.552*r,.337,0])
  assert(hypot(u-.552*r,v-.337,w-side)<.001)
  assert(abs(transform(joints,5+j*6,[0,.083,r*.089])[1]-.083)<.005)
 }
}
if(survey){
 assert(!g.occupied(guest.x,guest.z,.25))
 for(const d of [-.552,0,.552])assert(g.occupied(guest.x+side,guest.z+d,.09))
}

let samples=0,rests=0
for(let i=0;i<count;i++){
 const k=3*i,j=(k+3)%pos.length,x=pos[k],z=pos[k+2]
 const u=(pos[j]-x)/pitch,v=(pos[j+2]-z)/pitch
 assert(time[i]<time[i+1]&&pace[i]>=0&&pace[i]<4.68)
 const acceleration=(pace[(i+1)%count]**2-pace[i]**2)/(2*pitch)
 assert(acceleration>=-1.571&&acceleration<=1.003)
 if(!pace[i])rests++
 if(survey)for(const r of [-.857,0,.857])for(const s of [-.315,0,.315]){
  const X=x+u*r-v*s,Z=z+v*r+u*s
  assert.equal(g.skin(X,Z),1)
  assert(abs(g.floor({x:X,z:Z})-(parkRise(X,Z)??0))<.039)
  assert(!g.occupied(X,Z,.216))
  samples++
 }
}
assert.equal(rests,4)
// Northbound bicycles follow the road shift and pass through the
// middle of the stencil just beyond the Grant pedestrian crossing.
for(const [u,v]of [[244.14,285.574],[248.2,267],[248.2,216],[248.2,208.36],[247.68,189]]){
 const [x,z]=pt(u,v)
 let gap=Infinity
 for(let j=0;j<count;j++)gap=min(gap,hypot(pos[j*3]-x,pos[j*3+2]-z))
 assert(gap<.158,'Missed Park bike route at '+[u,v,gap])
}
// Check the front and rear separately on the two ramp breaks. Include
// a small passing move in each direction and a variety of wheelbases.
let split=0
for(const d of [-1,1])for(const s of [.926,1,1.073])for(const offset of [0,.361,-.962]){
 const [x0,z0]=pt(d<0?247.7:240.18,190.054)
 const rig={s},yaw=f.a+d*Math.PI*.5+offset*.24
 const u=cos(yaw),v=sin(yaw)
 for(let i=-180;i<=180;i++){
  const x=x0+u*i/40-v*offset,z=z0+v*i/40+u*offset
  const y=parkWheelHeight(rig,x,9,z,yaw)
  for(const r of [-.552*s,.552*s]){
   const road=parkRise(x+r*u,z+r*v)??0
   assert(abs(y+r*rig.slope-.005-road)<.00001,'Park wheel contact at '+[x,z,r])
  }
  if(abs(y-.005-(parkRise(x,z)??0))>.004)split++
 }
}
assert(split>640)
// Each stop must hold the same wheel phase, lower one shoe, then
// leave the line continuously. Keep the other pedal connected.
const a=people[0],action=(t,walkers)=>{
 let p
 parkFrame([l],-304,2493,t,(q,x,y,z,yaw,v,run,d)=>{
  if(q===a)p={x,z,v,d,foot:q.form.foot}
 },walkers)
 assert(p)
 return p
}
const pause=(total-l.period)/4
for(let k=0;k<stops.length;k++){
 const t=stops[k]+k*pause-a.start
 const p=action(t+.26),q=action(t+.81)
 assert(p.v<.001&&p.foot>.999&&abs(q.d-p.d)<.001)
 render(a,t,q.d/a.s/4.93+a.delta,q.d/a.s,0)
 assert(abs(transform(joints,11,[0,.083,.089])[1]-.083)<.005)
 const [w]=l.walks[k],walker={a:{},x:w.x,z:w.z,yaw:0,speed:0}
 for(let j=0;j<40;j++)assert(abs(action(t+.92+j/30,[walker]).d-q.d)<.001)
 assert(action(t+2.32).d-q.d<.025)
 assert(action(t+2.79).d>q.d+.02)
}
console.log(samples,'asphalt and clearance checks,',rests,'stops with a pedestrian waiting')


// Exercise the actual guide against the moving crowd. Include two
// riders reaching a corner together, a guide following someone into
// a turn, and a long approach between the parked cars at Park.
if(survey){
 const seen=[],emit=crowd.emitPose
 let closest=Infinity,frames=0,encounters=0
 crowd.emitPose=function(scene,a,x,y,z,yaw,...rest){
  if(a.campus)seen.push({a,x,y,z,yaw})
  return emit.call(this,scene,a,x,y,z,yaw,...rest)
 }
 function advance(p,t,dt,w,yaw){
  frames++
  seen.length=life.passers.length=life.count=0
  const guide=w&&{active:true,w,speed:w.speed,yaw,glance:{hello:()=>false}}
  crowd.update(life,p.x,p.z,t,dt,guide)
  for(const q of seen)if(q.a.ride){
   const {a,x,z}=q,u=cos(q.yaw)*a.s,v=sin(q.yaw)*a.s
   if(hypot(p.x-x,p.z-z)<5)encounters++
   for(const k of [-.552,0,.552]){
    const X=x+u*k,Z=z+v*k
    const h=parkRise(X,Z)
    assert(abs(g.height(X,Z)-(h??0))<.04&&!g.occupied(X,Z,.204))
    if(k&&h!=null)assert(abs(q.y+a.slope*k*a.s-.005-h)<.0001,'Pedal frame floats over Grant')
    for(const r of seen){
     if(r===q||abs(r.x-X)>2||abs(r.z-Z)>2)continue
     closest=min(closest,hypot(X-r.x,Z-r.z))
    }
    for(const k of w?.bike?[-.552,0,.552]:[0]){
     const d=hypot(X-p.x-k*cos(yaw),Z-p.z-k*sin(yaw))
     closest=min(closest,d)
    }
    assert(closest>.529,'wheel clearance '+closest+' at '+[X,Z,t])
   }
  }
 }
 for(let j=0;j<12*total;j++)advance({x:-303,z:2506.434},81+j/12,1/12,null,0)
 // The station approach now follows the longer return past Grant.
 const bakery=stops[2]+pause*2-people[1].start-3.1
 const trips=[
  [81.2,326.97,-11.29,304.11,-11.29,3,true],
  [88.15,306.21,-11.03,306.21,9.31,1,true],
  [109.36,250.42,9.87,250.42,-10.34,-1,true],
  [114.91,236.81,9.72,250.52,9.72,2,true],
  [bakery,248.79,6.4,248.79,40,1,true],
  [bakery,248.79,6.4,248.79,40,3,true],
  [97.77,247.68,176.24,247.68,204.081,1,true],
  [91.815,248.201,208.18,248.201,230.427,1,false],
  [162.61,240.044,234.46,240.044,211.54,1,true],
  [95.1,306.3,-1.81,238.3,-1.81,1,false],
  [118.5,239.96,11.91,239.96,82.14,3,true]
 ]
 for(const [time,u,v,U,V,delay,bike]of trips){
  const [x,z]=pt(u,v),[X,Z]=pt(U,V),trail=new Trail([[x,z],[X,Z]],{})
  const pace=bike?8.4:2.14,p={x,z},w={guiding:true,trail,g,p,bike,speed:pace}
  const start=time+.728*delay-.42*trail.total/pace,dt=1/60
  let yaw=atan2(Z-z,X-x)
  crowd.frameNo+=3
  const before=encounters
  for(let i=-6;trail.left>.31;i++){
   assert(i*dt<trail.total/pace+12)
   advance(p,start+i*dt,dt,w,yaw)
   if(i<0)continue
   const last=w.speed,next=last+(1-Math.exp(-5.34*dt))*(pace-last)
   planPass(trail,g,p,life.passers,next,bike,dt)
   w.speed=walkingPace(trail,g,p,life.passers,next,dt,last,bike,yaw)
   const {x,z}=p
   trail.advance(g,p,w.speed*dt)
   if(hypot(p.x-x,p.z-z)>.001)yaw=atan2(p.z-z,p.x-x)
  }
  assert(encounters>before)
 }
 console.log(frames,'crowd frames,',trips.length,'guided trips, minimum gap',closest.toFixed(3))
}
