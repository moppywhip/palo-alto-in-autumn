// Exercise the walkable shops from behind the glass as well as outside.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {Walker} from '../src/walker.js'
import {roomAt,rooms} from '../src/rooms.js'
import {villageWindows} from '../src/villageWindows.js'
import {units} from '../src/villageDirectory.js'
import {suites,showFloor,suiteFront,withinSuite} from '../src/villageSuitePlan.js'
import {tour} from './sidewalkTour.mjs'

const w=new World(JSON.parse(readFileSync('geo/world.json')),null),g=w.nav
const walker=new Walker(w),labels=new Set(),doors=new Map()
setPrinter(id=>{labels.add(id);return [0,0,1,1]})
villageWindows({light:{add(){}}},(x,z,draw,v)=>doors.set(v.text,{v,draw}))
const clear=(x,z,r)=>!g.inside(x,z)&&!g.occupied(x,z,r)
const walks={
 'Antoine’s':[[[1.24,1.882],[1.24,-2.211],[-.973,-2.268],[-.812,-2.639]],[[1.24,-1.612],[.106,-1.629],[-.194,-.736]]],
 'POKÉ HOUSE':[[[-1.452,1.924],[-1.452,-3.638],[1.981,-3.569]],[[1.912,-3.592],[.562,-2.375],[.655,-1.697]]],
 FRAMEBRIDGE:[[[1.056,1.776],[1.056,-2.014],[1.131,-7.82],[-1.118,-7.778],[-1.119,-10.637]],[[1.058,-1.737],[-1.416,-1.76],[-1.421,-7.938]]],
 GreenRow:[[[0,2.346],[0,-5.364],[.863,-6.528],[.896,-9.704],[.731,-12.306]],[[0,-5.354],[-2.438,-5.339],[-4.791,-5.312]],[[-1.87,-6.312],[-1.87,-9.33],[-4.828,-9.236]],[[1.051,-8.342],[4.799,-8.482],[4.966,-6.234],[4.996,-2.555]]]
}
let roomsChecked=0,exits=0,minimum=1,frames=0
for(const s of suites){
 const {v,draw}=doors.get(s.name),id=rooms.findIndex(r=>r.name===s.name)
 assert(units.includes(v)&&id>=0)
 assert(Math.abs(v.w-(s.hi-s.lo))<.001)
 assert(Math.abs(v.entry*v.w-s.offset)<.001)
 const f=suiteFront(null,s)
 assert(Math.hypot(v.q.x-f.x,v.q.z-f.z)<.001)
 const point=([u,t])=>{let [x,,z]=f.p(u,0,t);return [x,z]}
 const hinges=[]
 for(let l=0;l<=2;l++){
  const b=new Batch()
  draw(b,v,l)
  for(let i=0;i<b.vi;i++){
   const [x,y,z,u,h]=b.v.subarray(5*i,5*i+5)
   const m=b.n[i*4+3]
   assert(Number.isFinite(x+y+z+u+h))
   assert(m<87||m>91,'Gallery material in '+s.name)
   if(y<.418||y>2.338||l!==2)continue
   if(Math.abs(u)>2048&&h>2048){
    const X=Math.abs(u)-4096,Z=h-4096
    hinges.push([X,Z,x-X,z-Z,Math.sign(u)])
   }else if(withinSuite(s,x,z))assert(!clear(x,z,.148),'Unprotected fixture '+[s.name,x,y,z])
  }
 }
 assert(hinges.length>0)
 for(let a=s.offset-s.opening;a<s.offset+s.opening;a+=.057)for(let t=-2.1;t<.751;t+=.042){
  const [x,z]=point([a,t])
  if(!clear(x,z,.287))continue
  for(const [X,Z,u,h,sign]of hinges){
   const m=Math.max(0,Math.min(1,(Math.hypot(x-X,z-Z)-2.775)/2.249))
   const q=sign*(1-m*m*(3-2*m))*1.559
   const distance=Math.hypot(x-X-u*Math.cos(q)-h*Math.sin(q),z-Z-h*Math.cos(q)+u*Math.sin(q))
   minimum=Math.min(minimum,distance)
  }
 }
 assert(minimum>.247,'Door clearance '+minimum)
 const paths=walks[s.name].map(line=>line.map(point))
 const check=tour(w,paths,{threshold:.496})
 frames+=check.frames
 const [X,Z,W,H]=rooms[id].grid
 let clearArea=0
 for(let i=0;i<W;i++)for(let j=0;j<H;j++){
  const x=X+i*.125,z=Z+j*.125
  if(!withinSuite(s,x,z)||!clear(x,z,.285))continue
  assert.equal(roomAt(x,z),id)
  assert.equal(g.floor({x,z}),showFloor)
  const route=walker.planner.fromStore([x,z],id)
  assert(route&&roomAt(...route.at(-1))<0,'No exit '+[x,z])
  const p={x,z}
  for(let [u,v] of route.slice(1)){
   g.move(p,u-p.x,v-p.z)
   assert(Math.hypot(p.x-u,p.z-v)<.028,'Route cuts through a fixture '+[x,z])
  }
  clearArea++
 }
 assert(clearArea>100)
 for(const [i,line] of paths.entries()){
  let [x,z]=line.at(-1)
  walker.go({x,z,a:f.a+Math.PI/2,b:0})
  assert.equal(walker.place,s.name)
  const goal=[8,0,9,10][i%4]
  assert.equal(walker.guide(goal),1)
  let n=0
  while(!walker.trail.finished&&n++<21500){
   walker.trail.advance(g,walker.p,.148)
   assert(walker.trail.stalled<1.1,'Blocked route from '+s.name)
  }
  assert(walker.trail.finished)
 }
 roomsChecked++
 exits+=clearArea
}
for(const design of ['upholstery-0','woven-fret','poke-house-red','poke-menu-1','cookie-house-front','fresh-cookie-sheet','gallery-no30','frame-contact'])
 assert(labels.has(design),'Missing shop detail '+design)
console.log({roomsChecked,exits,frames,minimum})
