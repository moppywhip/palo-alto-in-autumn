// Take the actual guided trip in both directions. Vary the start to
// meet people at the crossing and in the narrower sections past T4
// and Phở Hà Nội. Include the wheel centres when the rider turns.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
const {World}=await import('../src/world.js')
const {Walker}=await import('../src/walker.js')
const world=new World(JSON.parse(readFileSync('geo/world.json')))
const w=new Walker(world),{life}=world,p=w.p,{targets}=w
const theatre=0,deli=targets.findIndex(t=>t.room==='New York New York'),pho=targets.findIndex(t=>t.room==='Phở Hà Nội')
assert(deli>0&&pho>0)
let tyre=0,yaw=0,frames=0,distance=0,closest=9,wheel=9
const actors=[],push=life.push
life.push=function(...args){
 const [id,x,y,z,a,,scale,type]=args
 if(type===5&&id===65){yaw=a;tyre=.552*scale}
 else if(type===5&&id!==64&&Math.abs(x-p.x)<4&&Math.abs(z-p.z)<4&&p.y-y>.91&&p.y-y<2.47)actors.push([id,x,z])
 push.apply(this,args)
}
const offsets=process.env.AUTUMN_EXTENDED?[0,1.172,3.31,5.25,8.14,12.45,21.33,26.117,29.114,33.51,40,46.8,49.121,58,67.4]:[0,26.117,29.114]
function trip(from,to,bike,delay,hz=delay===0?60:30,until=null){
 const dt=Math.fround(1/hz)
 const {x,z}=targets[from]
 w.go({x:Math.fround(x),z:Math.fround(z),a:2.768,b:.075})
 w.follow.enabled=true;w.bike=bike
 const step=()=>{p.fov=62;w.aim(0,0);w.stepFrame(dt,0,0,false,1,false)}
 for(let i=0;i<12;i++)step()
 assert(w.guide(to))
 life.passers.length=0
 for(let n=1;w.guiding;n++){
  assert(n<hz*90,'Guide stalled')
  const a=p.x,b=p.z
  step()
  distance+=Math.hypot(p.x-a,p.z-b)
  actors.length=0
  const time=Math.fround(81+delay+n*dt)
  life.frame(p.x,p.z,time,w.follow)
  frames++
  for(const [id,X,Z] of actors){
   const dx=p.x-X,dz=p.z-Z
   closest=Math.min(closest,Math.hypot(dx,dz))
   if(bike)for(const sign of [-1,1])
    wheel=Math.min(wheel,Math.hypot(dx+sign*tyre*Math.cos(yaw),dz+sign*tyre*Math.sin(yaw)))
   if(closest<.54||wheel<.36)assert.fail(JSON.stringify({from,bike,delay,n,id,closest,wheel,x:p.x,z:p.z}))
  }
  if(until&&p.z>=until)return
 }
 assert(!until,'Guide stopped before the corner')
 const goal=targets[to]
 assert(Math.hypot(p.x-goal.x,p.z-goal.z)<.16)
}
for(const delay of offsets)for(const from of [deli,theatre])for(const bike of [true,false])
 trip(from,from===deli?theatre:deli,bike,delay)
// The trip to California Avenue Station takes the southeast turn at
// Emerson. Ride just past the corner as the walk signal changes. At
// higher frame rates the bike used to meet the walker in the doorway.
const station=targets.findIndex(t=>t.id==='walk:cal-station')
if(world.data.oldPaloAlto){
 assert(station>0)
 for(const hz of process.env.AUTUMN_EXTENDED?[30,60,90,120]:[60,120])
  for(const start of process.env.AUTUMN_EXTENDED?[-.6,-.3,-.15,0,.15,.3,.6]:[0])
   trip(theatre,station,true,start,hz,17)
}
// A pedestrian crosses the last half metre as the rider stops at the door.
for(const delay of process.env.AUTUMN_EXTENDED?[-.57,-.43,-.23,0,.23,.47,.675]:[0])trip(deli,pho,true,delay)
// Approaching from the theatre puts the front wheel beside the signal queue.
trip(theatre,pho,true,0)
if(process.env.AUTUMN_EXTENDED){
 for(const delay of [-1.243,-2.26,-1.356])
  for(const hz of [30,60])trip(theatre,pho,true,delay,hz)
 // Include mid-turn crossings where the handlebars are still catching up
 // with the guide path. The same start time can meet a different stride at 60 Hz.
 for(const delay of [39.377,48.684,54.698,55.008,60.044,62])
  for(const hz of [30,60])trip(theatre,deli,true,delay,hz)
 for(const delay of [26.681,43.028])trip(deli,theatre,true,delay,60)
}
console.log({frames,distance,closest,wheel})
