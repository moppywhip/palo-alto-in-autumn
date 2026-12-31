import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {bryantOutings,bryantWheel} from '../src/bryantOutings.js'
import {signalPhase} from '../src/traffic.js'
import {location,excursion} from '../src/sidewalk.js'
import {position,followLead} from '../src/dogWalks.js'
import {rigs,handlers,leadKey} from '../src/canineRig.js'
import {Trail} from '../src/walk.js'
import {planPass,walkingPace} from '../src/guidePassing.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,{life}=world,{crowd}=life
const {abs,min,max,sin,cos,hypot,atan2}=Math
const survey=!!data.oldPaloAlto
assert.equal(!!crowd.bryant,survey)
// Exercise the clock and identities even on a pre-expansion asset set.
const nav={city:{r:[['Bryant Street',0,0,0,0,0,[170,2689]]]},skin:()=>2,
 floor:()=>.139,occupied:()=>false,inside:()=>false}
const copy=bryantOutings({nav,bikes:crowd.bikes,design:crowd.design,ways:[]})
const lane=crowd.bryant||copy
assert.equal(lane.riders.size,crowd.bikes.length)
assert.equal(lane.ways.length,7)
const signatures=b=>b.ways.map(({walkers:[a]})=>[a.k,a.s,a.c,a.speed,a.index,a.dog?.index])
assert.deepEqual(signatures(lane),signatures(copy))
assert.equal(crowd.outings.length,24)
let wheels=0,reds=0,dogs=0,pauses=0
const when=(a,phase)=>a.green+a.d*36*(phase-a.j-3)
for(const [a,b]of lane.riders){
 assert(a.index===b.index&&a.k===b.k&&a.s===b.s&&!a.ride)
 let previous,held=false,stops=0,first=true
 for(let i=0;i<384*25;i++){
  const phase=13+i/(25*36),time=when(a,phase)
  const camera=min(2660,1404.44+i*139.9/(36*25))
  bryantWheel(lane,a,phase%15,camera,(r,x,y,z,yaw,speed,_,distance)=>{
   assert.equal(r,b)
   if(first){
    first=false
    assert(abs(x-170.814+a.d*a.offset)<1e-6&&abs(z-1404.44)<1e-6&&y===.017)
   }
   assert(speed>=0&&speed<5.01&&distance===a.d*z)
   assert(r.fade>=0&&r.fade<=1&&y>=.004&&y<.018)
   if(z>2656.782)assert.equal(signalPhase(time,false),2)
   if(previous){
    assert(abs(speed+previous.speed-(z-previous.z)*50)<.049)
    assert(previous.fade>=r.fade)
   }
   if(!speed){
    assert(r.form.foot===1&&[1674.332,2435.042,2453.691,2655.936].includes(z))
    if(!held){
     stops++
     if(z>2655)reds++
    }
   }
   held=!speed
   previous={z,speed,fade:r.fade}
   if(survey)for(const k of [-.825,0,.825]){
    const X=x+k*a.s*cos(yaw),Z=z+k*a.s*sin(yaw)
    assert(g.skin(X,Z)===1&&g.height(X,Z)<.039&&!g.occupied(X,Z,.33))
    wheels++
   }
  })
 }
 assert(previous.z>2674.7&&previous.fade<.01)
 assert(a.d>0?stops===2||stops===3:stops===1)
}
assert(reds>0)
for(const {path,walkers:[a]}of lane.ways){
 assert(path.len>32)
 if(survey)for(let t=0;t<path.len;t+=.121)for(const s of [-.49,0,.49]){
  const [x,,z]=location(path,t,s)
  assert(!g.occupied(x,z,.242)&&!g.inside(x,z))
 }
 if(!a.dog)continue
 dogs++
 assert(handlers.includes(a.k)&&a.leash.k===leadKey&&a.support.lead)
 if(!survey)continue
 const size=rigs[a.dog.index].size*a.dog.s
 let prev
 for(let t=0;t<2*(a.length/a.speed+a.hold+.573);t+=1/24){
  const [u,d,v,h]=excursion(a,t)
  const [x,y,z,r]=location(path,a.start+u,d*a.lane*v)
  const goal=position(g,x,y,z,r+Math.PI*h,t,a)
  assert(goal)
  const p=followLead(g,a,x,y,z,goal,t,v,0)
  const gap=hypot(p.x-x,p.z-z)
  assert(gap>.367&&gap<1.17)
  if(prev)assert(hypot(p.x-prev.x,p.z-prev.z)<2.57/24)
  if(v===0&&p.motion<.1)pauses++
  prev=p
  for(const k of [-.306,0,.354]){
   const X=p.x+cos(p.yaw)*k*size,Z=p.z+sin(p.yaw)*k*size
   assert(!g.inside(X,Z)&&!g.occupied(X,Z,.137*size))
   assert(abs(p.y-g.floor({x:X,z:Z}))<.05)
  }
 }
}
assert(dogs===3&&(!survey||pauses>110))
console.log(wheels,'wheel samples,',reds,'red-light stops,',dogs,'leashed dogs,',pauses,'rest frames')

// Park, pass in both directions and take the opening at an angle.
// Check the axle positions after steering and guide avoidance.
if(survey){
 const emit=crowd.emitPose
 let actor,rider,frames=0,closest=Infinity,post=Infinity
 crowd.emitPose=function(scene,a,x,y,z,yaw,...args){
  if(a===actor)rider={x,z,yaw}
  return emit.call(this,scene,a,x,y,z,yaw,...args)
 }
 function trip(at,x,z,X=x,Z=z,bike=false){
  const trail=x===X&&z===Z?null:new Trail([[x,z],[X,Z]],{})
  const p={x,z},pace=bike?10.67:2.14,dt=1/30
  const w=trail&&{guiding:true,trail,g,p,bike,speed:pace}
  const start=at-(trail?trail.total/(pace*2):2.33)
  let yaw=atan2(Z-z,X-x),prev,near=Infinity
  crowd.frameNo+=3
  for(let i=-5;trail?trail.left>.32:i<139;i++){
   assert(i<415)
   const guide=w&&{active:true,w,speed:w.speed,yaw,glance:{hello:()=>false}}
   life.passers.length=life.count=0
   rider=null
   crowd.update(life,p.x,p.z,start+i*dt,dt,guide)
   assert(rider)
   if(prev)assert(hypot(rider.x-prev.x,rider.z-prev.z)<.276)
   prev=rider
   frames++
   for(const k of [-.556,0,.556]){
    const u=rider.x+cos(rider.yaw)*k*actor.s,v=rider.z+sin(rider.yaw)*k*actor.s
    assert(g.height(u,v)<.04&&!g.occupied(u,v,.205))
    post=min(post,hypot(u-170.68,v-1695.72))
    for(const j of bike?[-.552,0,.552]:[0]){
     near=min(near,hypot(u-p.x-j*cos(yaw),v-p.z-j*sin(yaw)))
    }
   }
   if(i<0||!trail)continue
   const last=w.speed,next=last+(1-Math.exp(-5.34*dt))*(pace-last)
   planPass(trail,g,p,life.passers,next,bike,dt)
   w.speed=walkingPace(trail,g,p,life.passers,next,dt,last,bike,yaw)
   const {x,z}=p
   trail.advance(g,p,w.speed*dt)
   if(hypot(p.x-x,p.z-z)>.001)yaw=atan2(p.z-z,p.x-x)
  }
  assert(near<4.4)
  closest=min(closest,near)
 }
 for(const d of [-1,1]){
  const a=crowd.bikes.find(q=>q.d===d)
  actor=lane.riders.get(a)
  const clock=z=>when(a,14+(z-1544.9+(d>0?12.35:0))/139.9)
  const x=170.69-1.029*d,z=1695.72,lowell=clock(1698.5)
  for(const offset of [-.27,0,.27])trip(lowell,x+offset,z)
  for(const s of [-1,0,1]){
   trip(lowell,x-.367*s,z+16*d,x+.367*s,z-16*d,true)
   trip(lowell,x-.508*s,z+6*d,x+.508*s,z-6*d)
  }
  trip(lowell,x,z-17*d,x,z+17*d,true)
  const cal=clock(2444+5.44+(d>0?14.1:0)),line=170.44-1.658*d
  trip(cal,line-11,2444,line+11,2444,true)
  trip(cal,line,2444+16*d,line,2444-16*d,true)
 }
 assert(post>.419&&closest>.552)
 console.log(frames,'passing frames, nearest post',post.toFixed(3),'m, nearest player',closest.toFixed(3),'m')
}
