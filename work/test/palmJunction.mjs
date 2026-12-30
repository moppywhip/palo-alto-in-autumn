// Reproduce the Theatre / Caltrain trips with a queue already at the
// light. Measure the swept bodies before the renderer can hide overlaps.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
const {World}=await import('../src/world.js')
const {Paths,Trail}=await import('../src/walk.js')
const {places}=await import('../src/places.js')
const {specs}=await import('../src/motors.js')
const {circlePace}=await import('../src/circleTraffic.js')
const {northWalk,platformWalk,bridgeWalk}=await import('../src/palmJunction.js')
const {hypot,max,min,abs}=Math
const {nav,life}=new World(JSON.parse(readFileSync('geo/world.json')))
const plan=new Paths(nav)
const pin=id=>places.find(p=>p.id===id)
const gates=pin('gates')
for(const [start,arrival] of [[pin('theatre'),northWalk],[pin('circle-p'),platformWalk]]){
 const a=plan.build(start,gates).line,b=plan.build(gates,start).line.reverse()
 const path=[...arrival.slice(0,-1),...bridgeWalk]
 for(const line of [a,b]){
  assert.deepEqual(line.slice(-path.length-1,-1),path)
  for(let i=1;i<path.length;i++)assert(plan.clear(path[i-1],path[i],.35),String(path[i]))
 }
 // Resume a guide partway along the sidewalk and striped crossing.
 for(let j=1;j<path.length;j++){
  const [x,z]=path[j-1],[X,Z]=path[j]
  const p={x:(x+X)/2,z:(z+Z)/2,cut:start.id==='theatre'&&j===1}
  const onward=plan.build(p,gates)
  assert.deepEqual(onward.line.slice(1,-1),path.slice(j))
 }
}

// Keep only the two road lanes that actually enter the turning circle.
const lanes=life.traffic=life.traffic.filter(q=>q.name==='University Avenue')
assert.equal(lanes.length,2)
const copy=a=>a.map(v=>({...v}))
const trials=[]
for(let j=0;j<3800;j++){
 life.move(.1,j*.1,1e6,1e6)
 if(j%50===0)trials.push({time:j*.1,buses:copy(life.shuttles),lanes:lanes.map(l=>copy(l.tracks))})
}
const dt=1/30
let clearance=Infinity,wait=0,checks=0
for(const prefix of [northWalk.slice(1),platformWalk.slice(6)]){
 for(const reverse of [false,true])for(const speed of [3.22,8.4,12.2]){
  const line=[...prefix,...bridgeWalk.slice(1,3)]
  if(reverse)line.reverse()
  for(const state of trials){
   const path=new Trail(line,{})
   life.shuttles=copy(state.buses)
   lanes.forEach((l,i)=>l.tracks=copy(state.lanes[i]))
   let [x,z]=line[0],t=0,v=0
   life.px=x;life.pz=z
   while(path.left>0){
    const limit=circlePace(path,{x,z},life.shuttles,speed,lanes)
    v=min(limit,v+(speed-v)*(1-Math.exp(-dt*5.34)))
    path.at=min(path.total,path.at+v*dt)
    ;[x,z]=path.point(path.at)
    t+=dt
    assert(t<path.total/speed+7,'queue failed to clear')
    life.move(dt,state.time+t,x,z,false,path.crossing)
    for(const b of life.shuttles){
     if(b.hold>0||b.s>738||b.s<384)continue
     const a=b.run.line.pose(b.s),dx=x-a.x,dz=z-a.z
     const gap=max(abs(dx*a.U+dz*a.V)-5.852,abs(dz*a.U-dx*a.V)-1.41)
     clearance=min(gap,clearance)
    }
    for(const lane of lanes)for(const c of lane.tracks){
     const h=c.at
     if(abs(lane.circle-h)>52||!lane.valid[Math.round(h)])continue
     const [L,W,,base]=specs[c.model]
     const [u,r]=lane.point(h+base),[q,s]=lane.point(h-base),[X,Z]=lane.point(h)
     const length=hypot(u-q,r-s),U=(u-q)/length,V=(r-s)/length
     const gap=max(abs((x-X)*U+(z-Z)*V)-L/2,abs((z-Z)*U-(x-X)*V)-W/2)
     clearance=min(gap,clearance)
    }
   }
   wait=max(wait,t-path.total/speed)
   checks++
  }
 }
}
assert(clearance>.685)
assert(wait>.1)
console.log({checks,clearance,wait})
