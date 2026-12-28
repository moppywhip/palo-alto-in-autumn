// Through the paired doors at Rudy's to the wood bar, the beer garden
// under the pleated awning and the narrow yard beyond the table service.
import assert from 'node:assert/strict'
import {d,w,g,height,walk,report} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {Walker} from '../src/walker.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {patioFrame,patio,patioSeating,patioGuests,patioLights,patioZones} from '../src/patioPlan.js'
import {screenCount} from '../src/patioTelevision.js'

const {hypot,abs,min,max,ceil,sin,cos}=Math
const b=new Batch(),doors=[],names=new Set(),triangles=[]
const room=rooms.findIndex(r=>r.name==='The Patio')
assert(room>=0)
assert.equal(screenCount,21)
assert.equal(patioLights.length,31)
assert.deepEqual(patioZones.map(q=>q.lights.length),[17,3,4,7])
for(let a of patioZones)for(let [x,y,z,r,p]of a.lights){
 const X=(x-a.x)*cos(a.a)+(z-a.z)*sin(a.a)
 const D=(x-a.x)*sin(a.a)-(z-a.z)*cos(a.a)
 assert(roomAt(x,z)===room&&y>1&&y<a.ceiling&&r>1.5&&p>.21)
 assert(abs(X)<a.half&&D>0&&D<a.depth)
}
setPrinter(name=>{names.add(name.split('/')[0]);return [0,0,1,1]})
const f=patioFrame(null),p=(x,d)=>{
 const [u,,v]=f.p(x,0,-d)
 return [u,v]
}
for(let id of [59628,64442])for(let l=0;l<3;l++){
 b.vi=b.ii=0
 building(b,d.b.find(r=>r[0]===id),l)
 triangles.push(b.ii/3)
 const hinges=new Set()
 for(let j=0;j<b.vi;j++){
  const [x,y,z,u,v]=b.v.subarray(j*5,j*5+5),m=b.n[4*j+3]
  if(id===59628&&z> -102.869)continue
  assert(Number.isFinite(x+y+z+u+v))
  assert(m<50||m>57)
  if(abs(u)>2048&&v>2048){
   const X=abs(u)-4096,Z=v-4096
   hinges.add(Z)
   if(l===2)doors.push([X,Z,x-X,z-Z,Math.sign(u)])
  }else if(!(m>=25&&m<=35)){
   const h=y-height(x,z)
   if(h>.191&&h<1.942)assert(g.inside(x,z)||g.occupied(x,z,.223),'fixture at '+[id,x,y,z])
  }
 }
 assert.equal(hinges.size,id===59628?2:0)
}
for(let name of ['412','412 event 2','412 chalk','412 flag 0 0','412 menu','BEER GARDEN'])assert(names.has(name),name)
for(let i=0;i<6;i++)assert(names.has('412 game '+i))
const people=[]
let meals=0
patioGuests((t,x,z,a,action,k)=>{
 const q=t.sub(x,z,a)
 const person=w.life.crowd.patrons.find(v=>hypot(v.x-q.x,v.z-q.z)<.001&&abs(v.a-q.a)<.001)
 assert(person&&roomAt(q.x,q.z)===room,'missing patron '+[q.x,q.z])
 assert(g.occupied(q.x,q.z,.092)||g.inside(q.x,q.z))
 assert(abs(person.y-height(q.x,q.z)-(action===5?.302:0))<.016)
 for(let v of people)assert(hypot(v.x-q.x,v.z-q.z)>.553,'touching '+[v.x,v.z,q.x,q.z])
 if(action===15)meals++
 people.push(person)
})
let covers=0,used=0,bar=0
patioSeating(null,null,(q,k,h,type)=>{
 covers++
 if(type==='bar')bar++
 if(k){
  used++
  assert(people.some(v=>hypot(v.x-q.x,v.z-q.z)<.001))
 }
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.064))
})
assert.equal(bar,18)
assert.equal(meals,15)
assert.equal(covers,104)
assert.equal(used,64)
assert.equal(people.length,70)
let clear=9
for(let x=-11.68;x< -7.862;x+=.042)for(let z=-110.507;z< -107.031;z+=.039){
 if(g.occupied(x,z,.287)||g.inside(x,z))continue
 for(let [u,w,a,b,d]of doors){
  const v=min(1,max(0,(hypot(x-u,z-w)-2.775)/2.249)),r=d*(1-v*v*(3-2*v))*1.559
  clear=min(clear,hypot(x-u-a*cos(r)-b*sin(r),z-w-b*cos(r)+a*sin(r)))
 }
}
assert(clear>.303&&clear<.618,'door clearance '+clear)
const routes=[
 [[-0.043,-1.311],[-0.043,8.134],[-1.349,9.262],[-1.446,11.842],[-1.675,15.388],[-2.424,16.64],[-3.462,17.437],[-3.497,24.924]],
 [[-3.497,24.924],[-7.597,25.412],[-7.669,26.321],[-9.141,26.644],[-11.59,26.691],[-13.357,27.372],[-17.722,27.641]],
 [[-3.497,24.924],[-2.071,27.679],[-1.982,29.393],[0.74,29.339],[0.747,33.145],[1.146,34.374],[1.162,36.379],[0.364,36.934]],
 [[-0.043,1.51],[0.741,2.688],[2.175,3.126],[2.194,8.322],[2.113,11.466],[2.231,15.201]]
]
for(let route of routes)walk(route.map(a=>p(...a)))
const auto=new Walker(w),planner=auto.planner
let count=0,walked=0
const [X,Z,W,H]=patio.grid
for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 const x=X+roomStep*i,z=Z+roomStep*j
 if(roomAt(x,z)!==room||g.inside(x,z)||g.occupied(x,z,.287))continue
 count++
 assert.equal(height(x,z),patio.y)
 // Check every navigable grid link. Probe the tightest clearances and
 // sample longer walks with the same collision solver as the character.
 const link=planner.exits?.[room]?.[i+j*W]
 if(link&&count%43!==1)continue
 const q=planner.fromStore([x,z],room)
 assert(q&&roomAt(...q.at(-1))===-1,'trapped in restaurant '+[x,z])
 if(!g.occupied(x,z,.317))assert(planner.exits[room][i+j*W],'disconnected '+[x,z])
 if(walked&&count%19!==1&&count%43!==1)continue
 walked++
 let a={x,z}
 for(let [u,v]of q.slice(1)){
  const n=max(1,ceil(hypot(u-a.x,v-a.z)/.071)),dx=(u-a.x)/n,dz=(v-a.z)/n
  for(let k=0;k<n;k++){
   const h=g.floor(a)
   g.move(a,dx,dz)
   assert(abs(h-g.floor(a))<.045)
  }
  assert(hypot(a.x-u,a.z-v)<.046,'blocked path '+[x,z,u,v,a.x,a.z])
 }
}
assert(count>10900&&walked>264)
for(let [x,z]of [p(-17.722,27.641),p(-10.311,28.416),p(-2.08,29.293),p(.364,36.934),p(2.231,15.201)]){
 auto.go({x,z,a:0,b:0})
 assert.equal(auto.place,'The Patio')
 assert(auto.guide(8))
 let n=0
 while(!auto.trail.finished&&n++<24363){
  auto.trail.advance(g,auto.p,.153)
  assert(auto.trail.stalled<1.1,'blocked route from '+[x,z])
 }
 assert(auto.trail.finished)
}
report()
console.log({triangles,covers,meals,people:people.length,count,walked,clear})
