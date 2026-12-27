import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {shuttlePath,shuttleStops,shuttleFleet,shuttleLights,driveShuttles} from '../src/marguerite.js'
import {signalPhase} from '../src/traffic.js'
import {setPrinter} from '../src/atlas.js'
import {passageAt} from '../src/under.js'

const data=JSON.parse(readFileSync('geo/world.json')),world=new World(data,null)
const {nav,life}=world
const {at,pose,length}=shuttlePath
const {min,max,abs,hypot}=Math
assert.equal(life.shuttles.length,4)
assert(length>1120&&length<1130)
setPrinter(()=>[0,0,1,1])
for(const key of [86,87])for(let l=0;l<3;l++){
 const mesh=life.model(key,l)
 const glass=new Set(),nodes=new Set()
 for(let i=0;i<mesh.vi;i++){
  const u=mesh.v[5*i+3]
  if(mesh.n[4*i+3]===78)glass.add(i)
  if(u===-82||u===-83)nodes.add(u)
 }
 assert(glass.size>130&&nodes.size===2)
}
// Check both sides of the body at both axles and overhangs. The loop
// has its own asphalt tag on the north leg where it joins Mitchell.
let corners=0
for(let s=8;s<length-8;s+=.11){
 const {x,z,U,V}=pose(s)
 for(let r of [-1.289,1.289])for(let t of [-5.62,-2.89,0,3.24,5.65]){
  const X=x+U*t-r*V,Z=z+V*t+r*U,k=nav.skin(X,Z)
  assert(k===1||k===6,'off road at '+[s,X,Z])
  assert(abs(nav.height(X,Z)-.124)<.005)
  assert(!nav.occupied(X,Z,.121),'obstacle at '+[s,X,Z])
  corners++
 }
}
const flags=[[-235.433,-20.644],[-278.338,44.512]]
for(let i=0;i<2;i++){
 const {x,z,U,V}=pose(shuttleStops[i])
 const [X,Z]=flags[i],dx=X-x,dz=Z-z
 assert(abs(dx*U+dz*V-4.38)<1.37)
 assert(dz*U-dx*V>1.82&&dz*U-dx*V<4.42)
}
// Separating axes for the walls and bumpers. Allow every car position
// alongside the bus, including the two traffic islands around the split.
function gap(a,b){
 const dx=b.x-a.x,dz=b.z-a.z
 const c=abs(a.U*b.U+a.V*b.V),s=abs(a.U*b.V-a.V*b.U)
 return max(abs(a.U*dx+a.V*dz)-a.l-b.l*c-b.w*s,
  abs(b.U*dx+b.V*dz)-b.l-a.l*c-a.w*s,
  abs(a.U*dz-a.V*dx)-a.w-b.l*s-b.w*c,
  abs(b.U*dz-b.V*dx)-b.w-a.l*s-a.w*c)
}
let clearance=1e5
const pairs=life.traffic.filter(q=>q.name==='University Avenue')
assert.equal(pairs.length,2)
for(const lane of pairs){
 for(let s=8;s<length-8;s+=.26){
  const a={...pose(s),l:5.721,w:1.362}
  if(a.x> -319)continue
  const t=lane.street.project(a.x,a.z)[0]
  for(let h=t-10;h<t+10;h+=.302){
   const [x,z]=lane.point(h),[X,Z]=lane.point(h+2.879),[Y,W]=lane.point(h-2.879),d=hypot(Z-W,X-Y)
   clearance=min(clearance,gap(a,{x,z,U:(X-Y)/d,V:(Z-W)/d,l:2.635,w:1.032}))
  }
 }
}
assert(clearance>.12)
const buses=shuttleFleet(),dt=.041
let closest=Infinity,waits=0,visits=[0,0],opens=[0,0]
for(let j=0;j<1800/dt;j++){
 const t=j*dt-8.8,prev=buses.map(c=>c.s)
 driveShuttles(buses,signalPhase,dt,t,0,0,0,0)
 for(let i=0;i<buses.length;i++){
  const b=buses[i]
  if(b.hold>0)continue
  const {s,v,door,odometer,route}=b
  assert(Number.isFinite(s+v+door+odometer))
  if(door){
   assert.equal(v,0)
   assert.equal(s,shuttleStops[route])
   opens[route]+=dt
  }
  for(let [mark,along] of shuttleLights){
   if(prev[i]<=mark+.001&&s>mark+.001)assert.notEqual(signalPhase(t,along),0)
   if(abs(s-mark)<.011&&v===0)waits++
  }
  if(b.atStop&&b.standing<dt)visits[route]++
  for(let c of buses)if(c!==b&&c.hold<=0)closest=min(closest,(c.s-s+length)%length)
 }
}
assert(waits>250&&closest>15.25)
assert(visits.every(v=>v>=12)&&opens.every(v=>v>134))
// Standing on a crossing holds the shuttle. Walking in the subway at
// the very same x,z leaves the bus on University Circle free to pass.
for(let target of [196,364,466,524,556,620,675,849]){
 const b=shuttleFleet()[2],start=target-38
 Object.assign(b,{s:start,v:5,done:true})
 const [x,z]=at(target)
 for(let j=0;j<912;j++)driveShuttles([b],()=>2,1/30,j/30,x,z,0,0)
 assert(b.s>target-14&&b.s<target-6&&b.v===0,'crossing '+[target,b.s,b.v])
 for(let j=0;j<331;j++)driveShuttles([b],()=>2,1/30,j/30,1e6,0,0,0)
 assert(b.s>target+8)
}
const [x,z]=at(556)
assert(passageAt(x,z))
life.shuttles=[Object.assign(shuttleFleet()[2],{s:556,v:0})]
function visible(w){
 const [n,a]=life.frame(x,z,0,{w,emit(){}})
 return Array.from({length:n},(_,j)=>a[j*16]).filter(q=>q===86).length
}
assert.equal(visible({p:{cut:passageAt(x,z)},height:-5.65}),1)
assert.equal(visible({p:{cut:null},height:.124}),0)
console.log({visits,waits,corners,clearance,closest})
