// Pass a staged city as the first argument for curb, obstacle and
// moving-crowd checks. Older maps still exercise the route compiler.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {campusFrame} from '../src/campusLife.js'
import {stationWalks} from '../src/caltrainStrolls.js'
import {entryLip,entryPoint} from '../src/caltrainPlan.js'
import {railZone,trackX,platformGrade} from '../src/track.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),{life}=world,{crowd}=life,g=world.nav
const {hypot,abs,min,max}=Math,survey=!!data.oldPaloAlto
assert.equal(!!crowd.commuters,survey)
const stage={oldPaloAlto:true,r:[['California Avenue']]}
const flat={city:stage,floor:()=>0}
const sequence=crowd.sequence,r=crowd.r
const route=crowd.commuters||stationWalks({nav:flat,design:crowd.design})
const {lanes}=route
const replay=stationWalks({nav:survey?g:flat,design:crowd.design})
assert.deepEqual(lanes,replay.lanes)
assert.equal(crowd.sequence,sequence)
assert.equal(crowd.r,r)
assert(!route.near(0,0))
assert.equal(lanes.length,2)
const group=new Set(lanes.flatMap(l=>l.people)),ids=new Set(Array.from(group,a=>a.index))
assert.equal(ids.size,23)
const district=p=>p.x< -190&&p.x> -425&&p.z>2440&&p.z<2545
const fixed=[...crowd.static,...crowd.shoppers,...crowd.patrons]
assert(!fixed.some(p=>ids.has(p.index)))
const people=fixed.filter(district),seats=g.seatRows.filter(district)

// Every transverse panel starts at 12 mm and ends flush with the
// passenger lot. Probe between the seam vertices, including both bends.
for(let i=1;i<entryLip.length;i++)for(let j=1;j<9;j++){
 const a=entryLip[i-1],b=entryLip[i],s=a.map((v,k)=>v+(b[k]-v)*j/9)
 for(let k=1;k<21;k++){
  const [x,y,z]=entryPoint(s,k/21)
  assert(abs(platformGrade(x,z,stage)-y)<1e-6)
  assert.equal(platformGrade(x,z,{}),0)
  if(survey)assert(abs(g.floor({x,z})-y)<.001)
 }
}

let samples=0,frames=0,visits=0,edge=Infinity
for(const lane of lanes){
 const {pos,count,time,pace,pitch,period}=lane
 assert(period>230&&period<400)
 assert(pitch<=.196)
 for(let i=0;i<count;i++){
  const k=i*3,h=(k+3)%pos.length,x=pos[k],y=pos[k+1],z=pos[k+2]
  const d=hypot(pos[h]-x,pos[h+2]-z)
  assert(d>.131&&d<=pitch+.0004)
  assert(time[i]<time[i+1]&&pace[i]>.47&&pace[i]<1.5)
  assert(route.near(x,z))
  assert(!railZone(x,z,.9,stage))
  samples++
  if(!survey)continue
  const [u,v]=atAsh(x,z)
  const garden=u>=324&&u<369&&v>=2&&v<=20.5
  assert(!g.inside(x,z)&&!g.occupied(x,z,garden?.465:.343),[x,z])
  assert(!seats.some(p=>hypot(x-p.x,z-p.z)<.826),[x,z])
  assert(!people.some(p=>hypot(x-p.x,z-p.z)<.762),[x,z])
  assert(abs(y-g.floor({x,z}))<.001&&abs(y-route.height(x,z))<.001)
  assert(abs(y-pos[h+1])<.047,[x,z,y,pos[h+1]])
 }
}
// Every traveller stays on their own circuit while out of view, with
// a continuous stride, including the lap through the depot's arch.
for(const l of lanes){
 const a=l.people[0],get=t=>{
  let result
  campusFrame([l],-304,2498,t-a.off,(p,x,y,z,yaw,v,run,dist)=>{
   if(p===a)result={x,y,z,yaw,v,dist}
  })
  return result
 }
 const start=get(-.012),end=get(.012)
 assert(hypot(start.x-end.x,start.z-end.z)<.037)
 assert(end.dist>start.dist)
 const again=get(l.period+.012)
 assert(hypot(end.x-again.x,end.z-again.z)<.0001)
 assert(abs(again.dist-end.dist-l.length)<.0001)
}


// Both locker fronts on the striped island must be accessible, with
// enough room for a bike past the first two parked cars. The VTA flag
// sits between the pavement and the curb on the outbound side of the loop.
if(survey){
 for(let z=2531.35;z<2542.99;z+=.067){
  assert(g.inside(-216.949,z)||g.occupied(-216.949,z,.111))
  for(const x of [-219.16,-218.65,-215.28,-214.72]){
   assert.equal(g.height(x,z),.124)
   assert(!g.inside(x,z)&&!g.occupied(x,z,.461),[x,z])
  }
 }
 assert(g.occupied(-221.18,2510.31,.031))
 for(let x=-228;x< -219.8;x+=.063){
  const z=2511.83+(x+221.18)*4.15/15.512
  assert(g.height(x,z)>.13&&!g.inside(x,z)&&!g.occupied(x,z,.454),[x,z])
 }
}

// Exercise the actual passing solver with a player waiting at tight
// points. Then watch both crossings at once for a complete depot lap.
if(survey){
 const f=ash(null),emit=crowd.emitPose
 let seen,previous
 crowd.emitPose=function(scene,a,x,y,z,...rest){
  if(group.has(a))seen.set(a,{x,y,z})
  return emit.call(this,scene,a,x,y,z,...rest)
 }
 function observe(px,pz,t,dt,stop){
  life.count=0
  life.passers.length=0
  seen=new Map()
  crowd.update(life,px,pz,t,dt)
  for(const [a,{x,y,z}]of seen){
   const d=hypot(px-x,pz-z)
   if(stop&&d>18)continue
   assert(d>.49,[px,pz,x,z])
   assert(!g.inside(x,z)&&!g.occupied(x,z,.302),[x,z])
   if(d<18)assert(abs(g.floor({x,z})-y)<.001,[x,z,y])
   if(x> -210&&z>2500)edge=min(edge,trackX(z,1,true)-1.81-x)
   if(previous?.has(a)){
    const p=previous.get(a)
    const speed=hypot(x-p.x,z-p.z)/dt
    assert(speed<3.1,[speed,x,z])
   }
   for(const [b,p]of seen)if(a.index<b.index){
    const gap=hypot(x-p.x,z-p.z)
    assert(gap>.37,[t,x,z,gap])
   }
   visits++
  }
  frames++
  previous=seen
 }
 for(const [u,v,side=0]of [[178.3,.1],[236.5,9.7],[250.5,8.4],[284.6,-12.5],
  [306.81,9.6],[329.2,-11.52],[328.2,9.72],[343.51,7.42],[366.9,19.28],
  [330.84,3.39],[353.94,19.50],[346.97,16.19],[356.91,18.46,-.78],
  [370.81,36.41],[378.14,44.67],[381.33,37.5]]){
  const [a,,b]=f.p(u,0,v)
  let best=Infinity,x,z,t
  for(const l of lanes)for(let i=0;i<l.count;i++){
   const X=l.pos[i*3],Z=l.pos[i*3+2],gap=hypot(X-a,Z-b)
   if(gap>=best)continue
   best=gap;x=X;z=Z
   if(side){
    const k=3*((i+1)%l.count)
    const yaw=Math.atan2(l.pos[k+2]-Z,l.pos[k]-X)
    x-=Math.sin(yaw)*side;z+=Math.cos(yaw)*side
   }
   t=l.time[i]-l.people[0].off+2*l.period
  }
  assert(best<1&&!g.occupied(x,z,.333),[u,v,x,z])
  previous=null
  for(let j=-53;j<=53;j++)observe(x,z,t+j*.067,.067,true)
 }
 previous=null
 const duration=max(...lanes.map(l=>l.period))
 for(let j=0;j<=duration*10;j++){
  observe(-304,2498,j/10,.1,false)
  assert.equal(seen.size,group.size)
 }
 assert(edge>.677)
 crowd.emitPose=emit
}
console.log('California Avenue walks passed',{survey,samples,frames,visits,edge:survey?edge:null})
