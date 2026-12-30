// Both directions to every entrance on Garden Walk and the side lanes.
// Only the street network runs here. The native survey and moving crowd
// are exercised on longer trips with test/stanfordWalk.mm.
import assert from 'node:assert/strict'
import {readFileSync,existsSync} from 'node:fs'
globalThis.stanfordDistrict=true
globalThis.stanfordGrade=()=>0
globalThis.stanfordBlocked=()=>false
globalThis.stanfordFinish=()=>2
const {World}=await import('../src/world.js')
const {Paths}=await import('../src/walk.js')
const {targets}=await import('../src/directory.js')
const {rooms,roomAt}=await import('../src/rooms.js')
const {mallRooms}=await import('../src/stanfordMall/rooms.js')
const {anchors}=await import('../src/stanfordCenter/anchors.js')
const world=new World(JSON.parse(readFileSync('geo/world.json')))
const g=world.nav,file=(process.env.AUTUMN_READY||'build/ready')+'/doors.json'
const paths=new Paths(g,existsSync(file)?JSON.parse(readFileSync(file)):null)
const pin=id=>targets.find(t=>t.id===id)
const start=pin('shopping-center')
let count=0,total=0,steps=0
function trip(origin,to,interior=-1){
 const from={...origin},name=from.name+' to '+to.name
 g.stream.spawn(from,from.lower)
 const route=paths.build(from,to)
 assert(route,'Cannot plan '+name)
 const p={...from}
 let stall=0,inside=interior
 // Check the actual foot positions after obstacle and ramp resolution.
 while(!route.finished&&stall<12&&route.at<3100){
  const before=route.at
  route.advance(g,p,.196)
  steps++
  stall=route.at<=before+.005?stall+1:0
  const r=roomAt(p.x,p.z)
  if(r===-1)inside=-1
  else if(r!==inside)assert.fail(name+' took a shortcut through '+rooms[r].name)
 }
 assert(route.finished&&inside===-1,'Stuck on '+name)
 assert(Math.hypot(p.x-to.x,p.z-to.z)<.51,name)
 total+=route.total;count++
}
for(const {name,arrival,grid} of [...mallRooms,...anchors]){
 const [x,z]=arrival
 const target=targets.find(o=>o.name===name&&o.x===x&&o.z===z)
 assert(target,name)
 const [X,Z,,,i,j]=grid
 const door={x:X+i/8,z:Z+j/8,name},r=roomAt(door.x,door.z)
 assert.equal(rooms[r]?.name,name)
 trip(start,target)
 trip(target,start)
 trip(door,start,r)
}
const store=name=>targets.find(t=>t.name===name)
const apple=store('Apple Stanford Shopping Center'),nord=store('Nordstrom'),bloom=store('Bloomingdale’s')
const theatre=pin('theatre'),creek=pin('creek')
for(const [a,b] of [[theatre,start],[pin('village'),apple],[nord,start],[nord,bloom]]){
 trip(a,b);trip(b,a)
}
trip(nord,theatre)
trip(theatre,store('RH Palo Alto'))
for(const door of [apple,bloom,nord])trip(creek,door)
console.log({count,total,steps})
