// Recreate a narrow pass on University and two campus cyclists meeting
// at the turn onto the Oval. The visitor follows the actual guide, and
// every rendered wheel gets a clearance check as well as the rider.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Trail} from '../src/walk.js'
import {planPass,walkingPace} from '../src/guidePassing.js'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const {life}=world,crowd=life.crowd,district=crowd.nav
const downtown=[[-37.891,-9.686],[-78.5,-10.25]]
const oval=[[-1749.548,582.88],[-1749.6,582.9],[-1754.5,599.8],[-1804,620]]
const asset=(process.env.AUTUMN_READY||'build/ready')+'/circulation.json'
const ways=crowd.ways,stills=crowd.static

// Keep the normal crowd placements. The full terrain and occupancy
// checks for this part of the trip also run in stanfordWalk.mm.
const slope=(x,z)=>5.372+(z-592)*.019
const campus=Object.assign(Object.create(district),{
 height:slope,occupied:()=>false,inside:()=>false,
 floor:p=>slope(p.x,p.z),
 move(p,dx,dz){p.x+=dx;p.z+=dz}
})

let frames=0,bodies=0,tires=0,minGap=8
function check(line,hz,delay,ride){
 const school=line===oval,nav=school?campus:district
 crowd.nav=nav;crowd.ways=school?[]:ways;crowd.static=school?[]:stills
 // Treat a new approach as a fresh visit, with no previous skinning data.
 crowd.frameNo+=3
 const dt=1/hz,time=(school?678+16/30:90+38/60)+delay
 const path=new Trail(line,{}),p={x:line[0][0],z:line[0][1]}
 const pace=ride?8.4:3.22
 const w={bike:ride,p,guiding:true,trail:path,speed:pace,g:nav}
 let closest=8,slow=pace
 for(let n=0;path.at<(school?16:12);n++){
  assert(n<hz*9,'Stopped on the footway')
  life.passers.length=0;life.count=0
  crowd.update(life,p.x,p.z,time+n*dt,dt,{active:true,w,speed:w.speed})
  for(const q of life.passers){
   if(Math.abs(q.y-nav.floor(p))>.7)continue
   const d=Math.hypot(p.x-q.x,p.z-q.z)
   if(d>3)continue
   if(q.r<.25)tires++
   else bodies++
   closest=Math.min(closest,d)
  }
  const last=w.speed,next=last+(1-Math.exp(-5.34*dt))*(pace-last)
  planPass(path,nav,p,life.passers,next,ride,dt)
  w.speed=walkingPace(path,nav,p,life.passers,next,dt,last)
  assert(w.speed>0&&w.speed<=pace&&w.speed>=last-9.61*dt)
  slow=Math.min(slow,w.speed)
  path.advance(nav,p,dt*w.speed)
  frames++
 }
 assert(closest>.54,JSON.stringify({school,hz,delay,ride,closest}))
 minGap=Math.min(minGap,closest)
 return slow
}
for(const hz of [30,60,120]){
 assert(check(downtown,hz,-1.376,true)<7.9)
 check(downtown,hz,0,true)
 check(downtown,hz,-2.666,false)
 check(downtown,hz,-3.096,false)
}
assert(bodies>220)
if(existsSync(asset)){
 crowd.campus(JSON.parse(readFileSync(asset)))
 for(const hz of [30,60,120]){
  for(const delay of [0,-.774,-4.73,-10.234])check(oval,hz,delay,false)
  check(oval,hz,-.688,true)
 }
 assert(tires>120)
}
console.log({frames,bodies,tires,minGap})
