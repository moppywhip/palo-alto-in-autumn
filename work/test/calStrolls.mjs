// Pass an expanded city JSON for the real sidewalks and guided ride.
// Older maps still cover the closed routes and interpolated walk cycle.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Trail} from '../src/walk.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {campusFrame} from '../src/campusLife.js'
import {avenueWalks} from '../src/calStrolls.js'
import {pose,Stride,transform} from '../src/pose.js'
import {shoulders} from '../src/person.js'
import {distantPose} from '../src/distantPose.js'
import {planPass,walkingPace} from '../src/guidePassing.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),{life}=world,{crowd}=life,g=world.nav
const {abs,hypot,min,max,sin,cos}=Math,stage=!!data.oldPaloAlto
assert.equal(!!crowd.strolls,stage)
const flat={nav:{floor:()=>0},design:crowd.design,ways:[],crossings:[]}
const source=stage?crowd:flat,route=crowd.strolls||avenueWalks(flat)
const {lanes}=route,{sequence,r}=crowd
assert.deepEqual(avenueWalks(source).lanes,lanes)
assert.equal(crowd.sequence,sequence)
assert.equal(crowd.r,r)
assert(!route.near(0,0))
const people=lanes.flatMap(l=>l.people),ids=new Set(people.map(a=>a.index))
assert.equal(ids.size,45)
assert.equal(people.filter(a=>a.pair).length,20)
for(const a of people)if(a.pair){
 const b=people.find(p=>p.index===a.pair.other)
 assert.equal(b.pair.other,a.index)
 assert.equal(a.pair.rate,b.pair.rate)
 assert(a.pair.angle*b.pair.angle<0)
}
const regular=[...crowd.static,...crowd.shoppers,...crowd.patrons,...(crowd.commuters?.lanes.flatMap(l=>l.people)||[])]
assert(!regular.some(a=>ids.has(a.index)))
const local=({x,z})=>x< -385&&x> -777&&z>2440&&z<2580
const seats=g.seatRows.filter(local),fixed=regular.filter(local)
let samples=0,peak=0,frames=0,shoe=0
for(const [id,l]of lanes.entries()){
 const {count,pace,pitch,time,period}=l
 assert(pitch<=.196&&period>145&&period<390)
 const lines=new Set(l.people.map(a=>a.walkline||l))
 assert.equal(lines.size,id===2?1:3)
 for(const {pos,meter} of lines)for(let i=0;i<count;i++){
  const k=3*i,j=(k+3)%pos.length,x=pos[k],z=pos[k+2],y=pos[k+1]
  const d=hypot(pos[j]-x,pos[j+2]-z),[u,v]=atAsh(x,z)
  assert(time[i]<time[i+1]&&pace[i]>.6&&pace[i]<1.4)
  assert(d>.114&&d<.282)
  if(meter)assert(abs(meter[i+1]-meter[i]-d)<1e-6)
  assert(route.near(x,z))
  // The bicycle route stays clear through both gates. At Birch
  // and Ash only the unpaired sidewalk group crosses the street.
  if(u< -170||abs(u)<10||abs(u-113)<10)assert(id===2&&abs(v)>9,[u,v])
  // The turn stays east of the planting island and west of the tables.
  if(id===0){
   assert(u> -143.4,[u,v])
   // Keep 2.9 m of through space beside Kali and the breakfast patios.
   const kali=min(1,max(0,(u+118)/9),max(0,(-u-88)/10.18))
   const axis=-1.399*kali-1.435*min(1,max(0,(u+46)/13))
   if(u> -139&&u< -19)assert(abs(v-axis)>1.45,[u,v])
  }
  if(id===1&&(u>18&&u<35||u>43&&u<56||u>64&&u<97))assert(abs(v)>.79,[u,v])
  samples++
  if(!stage)continue
  assert(!seats.some(s=>hypot(s.x-x,s.z-z)<.84),[u,v])
  assert(!fixed.some(s=>hypot(s.x-x,s.z-z)<.8),[u,v])
  let previous=y
  for(let n=0;n<5;n++){
   const X=x+(pos[j]-x)*n/4,Z=z+(pos[j+2]-z)*n/4
   const h=g.floor({x:X,z:Z})
   assert(!g.inside(X,Z)&&!g.occupied(X,Z,.398),[u,v])
   assert(abs(h-crowd.commuters.height(X,Z))<.001)
   assert(abs(h-(y+(pos[j+1]-y)*n/4))<.032,[u,v])
   peak=max(peak,abs(h-previous))
   previous=h
  }
 }
}
assert(peak<.03)

// Compare the toe against the live pose at the two sampling changes.
// Include the outside of a turn and both halves of the lap boundary.
const rig=new Float32Array(Stride),ref=new Float32Array(Stride)
const batch={data:new Float32Array(Stride+2),count:0}
for(const l of lanes)for(const a of l.people.slice(0,3)){
 const line={...l,people:[a]}
 for(let i=-107;i<174;i++){
  const t=l.period-a.off+i/60
  campusFrame([line],l.pos[0],l.pos[2],t,(p,x,y,z,angle,speed,run,dist,step)=>{
   const range=i<0?53.01:23.01
   batch.count=0
   distantPose(rig,0,p,t,range,batch,dist,speed)
   assert.equal(batch.count,Stride+2)
   for(let k=0;k<Stride;k++)rig[k]+=batch.data[1]*(batch.data[2+k]-rig[k])
   pose(ref,0,a.act,t,dist/step+a.delta,run,dist/a.s,a.index,a.phase,speed,step/a.s,shoulders(a.k),null,null,a.pair,null,a.k)
   for(const j of [0,1]){
    const tip=[.17,.025,(2*j-1)*.089],key=5+j*6
    const A=transform(rig,key,tip),B=transform(ref,key,tip)
    const error=hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])
    assert(error<(range>53?.028:.012),[a.index,error])
    shoe=max(shoe,error)
   }
  })
 }
}

if(stage){
 const f=ash(null),point=(u,v=0)=>[f.x+u*f.u-v*f.v,f.z+u*f.v+v*f.u]
 const emit=crowd.emitPose,seen=new Map()
 crowd.emitPose=function(scene,a,x,y,z,...args){
  if(a.stroll)seen.set(a.index,{x,y,z})
  return emit.call(this,scene,a,x,y,z,...args)
 }
 function step(p,t,dt,follow){
  seen.clear()
  life.count=life.passers.length=0
  crowd.update(life,p.x,p.z,t,dt,follow)
  frames++
  for(const [index,q] of seen){
   const d=hypot(q.x-p.x,q.z-p.z)
   if(d>6)continue
   assert(d>.55,[t,index,d])
   assert(!g.occupied(q.x,q.z,.298)&&!g.inside(q.x,q.z))
   assert(abs(q.y-g.floor(q))<.001)
   for(const [id,b] of seen)if(id>index)
    assert(hypot(q.x-b.x,q.z-b.z)>.43,[t,index,id])
  }
 }
 // Stand in front of either companion on a bend and between the tent
 // and the planted island. The pair must open enough room to pass.
 const lane=lanes[1],a=lane.people[1],b=lane.people[2]
 const {pos}=a.walkline
 for(const [u,v,pad] of [[16.22,1.32,0],[55.39,-2.5,.798],[44.46,-1.61,-.798]]){
  let gap=10,i
  for(let k=0;k<pos.length;k+=3){
   const [U,V]=atAsh(pos[k],pos[k+2]),d=hypot(u-U,v-V)
   if(d<gap){gap=d;i=k/3}
  }
  const k=i*3,dir=Math.atan2(pos[k+5]-pos[k-1],pos[k+3]-pos[k-3])
  const p={x:pos[k]-pad*sin(dir),z:pos[k+2]+pad*cos(dir)}
  assert(gap<.2&&!g.occupied(p.x,p.z,.34))
  const t=lane.time[i]-a.off+lane.period*2
  crowd.frameNo+=3
  for(let j=-49;j<=49;j++){
   step(p,t+j/20,.05)
   assert(seen.has(b.index)&&seen.has(a.index))
  }
 }
 // Ride the full length in both directions with the actual promenade
 // visitors active and inspect the tyre centres throughout each pass.
 for(const reverse of [false,true]){
  const line=[point(-180.46,reverse?-6.243:-4.516),point(-170.2,reverse?-6.243:-4.516),
    point(-150.39,-2.38),point(-142.19,-1.91),point(-130),point(30),point(61),point(97),
    ...(reverse?[point(101.807,-.027),point(103.97,-3.849)]:[point(101.59,.818)]),point(109.23,reverse?-3.849:.818)]
  if(reverse)line.reverse()
  const path=new Trail(line,{}),p={x:line[0][0],z:line[0][1]}
  const pace=8.4,dt=1/30,w={guiding:true,trail:path,g,p,bike:true,speed:pace}
  let yaw=f.a+(reverse?Math.PI:0)
  crowd.frameNo+=3
  for(let j=0;path.left>.31;j++){
   assert(j<1170,'Delayed cycling across the promenade')
   step(p,(reverse?0:34.44)+j*dt,dt,{active:true,w,speed:w.speed,yaw})
   for(const q of life.passers)for(const sign of [-1,1]){
    const d=hypot(q.x-p.x+sign*.552*cos(yaw),q.z-p.z+sign*.552*sin(yaw))
    assert(d>.43,[j,d])
   }
   const last=w.speed,next=last+(1-Math.exp(-5.34*dt))*(pace-last)
   planPass(path,g,p,life.passers,next,true,dt)
   w.speed=walkingPace(path,g,p,life.passers,next,dt,last,true,yaw)
   const x=p.x,z=p.z
   path.advance(g,p,w.speed*dt)
   if(hypot(p.x-x,p.z-z)>.001)yaw=Math.atan2(p.z-z,p.x-x)
  }
 }
 crowd.emitPose=emit
}
console.log('California Avenue promenade',{stage,samples,peak,shoe,frames})
