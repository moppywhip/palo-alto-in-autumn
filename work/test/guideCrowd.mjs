// Recreate a narrow pass on University and two campus cyclists meeting
// at the turn onto the Oval. The visitor follows the actual guide, and
// every rendered wheel gets a clearance check as well as the rider.
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {riding} from '../src/pose.js'
import {Trail} from '../src/walk.js'
import {planPass,walkingPace} from '../src/guidePassing.js'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const {life}=world,crowd=life.crowd,district=crowd.nav
const downtown=[[-37.891,-9.686],[-78.5,-10.25]]
// Last approach to the Stanford Theatre returning from the Rodin
// garden. Two waiting pedestrians constrict the landing on opposite sides.
const curb=[[-104.8,-9.52-29.2*.73/53.25],[-80.75,-10.25],[-78.5,-11],[-77,-10.25]]
const returnCurb=[[-86.4,-9.52-47.6*.73/53.25],[-130,-9.575]]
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
 const ramp=line===curb||line===returnCurb
 const dt=1/hz,time=(school?678+16/30:ramp?554.8:90+38/60)+delay
 const path=new Trail(line,{}),p={x:line[0][0],z:line[0][1]}
 const pace=ride?8.4:3.22
 const w={bike:ride,p,guiding:true,trail:path,speed:pace,g:nav}
 let closest=8,slow=pace
 for(let n=0;path.at<(school||ramp?16:12);n++){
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
  w.speed=walkingPace(path,nav,p,life.passers,next,dt,last,ride)
  assert(w.speed>0&&w.speed<=pace&&w.speed>=last-9.61*dt)
  slow=Math.min(slow,w.speed)
  path.advance(nav,p,dt*w.speed)
  frames++
 }
 assert(closest>.54,JSON.stringify({school,hz,delay,ride,closest}))
 minGap=Math.min(minGap,closest)
 return slow
}
// A faster rider joins Palm Drive as the lane curves left past a post.
// Include the trailing wheel, and check for one-frame jumps on re-entry.
function merge(hz,delay){
 const dt=1/hz,pace=8.4
 const line=[[-1533.281,483.545],[-1534.8,483.54],[-1540.4,488.8],[-1546.6,496.1],[-1652.8,542.1]]
 const path=new Trail(line,{}),p={x:line[0][0],z:line[0][1]}
 const grade=(x,z)=>2.27+.016*(x+1549)
 const nav=Object.assign(Object.create(campus),{
  height:grade,floor:p=>grade(p.x,p.z),
  occupied:(x,z,r)=>Math.hypot(x+1549.89,z-496.43)<r+.29
 })
 const w={bike:true,p,guiding:true,trail:path,speed:pace,g:nav}
 crowd.nav=nav;crowd.frameNo+=3
 const emit=crowd.emitPose
 let closest=8,slow=pace,steps=0,yaw=-Math.PI
 crowd.emitPose=function(scene,a,x,y,z,angle,speed,...args){
  if(a.campus&&a.act===riding&&Math.hypot(x-p.x,z-p.z)<8){
   if(a.priorFrame===this.frameNo-1){
    const jump=Math.hypot(x-a.lastX,z-a.lastZ)
    assert(jump<(speed+2.2)*dt,JSON.stringify({jump,hz,delay,x,z}))
    steps++
   }
   for(const i of [-.552,0,.552])for(const j of [-.552,0,.552]){
    const dx=p.x+i*Math.cos(yaw)-x-j*a.s*Math.cos(angle)
    const dz=p.z+i*Math.sin(yaw)-z-j*a.s*Math.sin(angle)
    closest=Math.min(closest,Math.hypot(dx,dz))
   }
  }
  emit.call(this,scene,a,x,y,z,angle,speed,...args)
 }
 try{
  for(let n=0;path.at<31;n++){
   assert(n<hz*7)
   life.passers.length=0;life.count=0
   crowd.update(life,p.x,p.z,283+delay+n*dt,dt,{active:true,w,speed:w.speed})
   const last=w.speed,next=last+(1-Math.exp(-5.34*dt))*(pace-last)
   planPass(path,nav,p,life.passers,next,true,dt)
   w.speed=walkingPace(path,nav,p,life.passers,next,dt,last,true)
   assert(w.speed>=last-9.61*dt&&w.speed<=last+3.73*dt)
   slow=Math.min(slow,w.speed)
   const x=p.x,z=p.z
   path.advance(nav,p,dt*w.speed)
   yaw=Math.atan2(p.z-z,p.x-x)
   frames++
  }
 }finally{
  crowd.emitPose=emit
 }
 assert(steps>hz&&slow<7.35&&closest>.45,JSON.stringify({hz,delay,steps,slow,closest}))
 minGap=Math.min(minGap,closest)
}
for(const hz of [30,60,120]){
 assert(check(downtown,hz,-1.376,true)<7.9)
 check(downtown,hz,0,true)
 check(downtown,hz,-2.666,false)
 check(downtown,hz,-3.096,false)
 // A few frames later, the long second turn would clip the edge of
 // a raised curb. Include both sides of that point in the signal cycle.
 for(const delay of [-.726,0,.0196,.036,.834,69.25])check(curb,hz,delay,false)
 check(curb,hz,0,true)
 check(returnCurb,hz,1.25,false)
 check(returnCurb,hz,3.5,true)
}
assert(bodies>220)
if(existsSync(asset)){
 crowd.campus(JSON.parse(readFileSync(asset)))
 for(const hz of [30,60,120]){
  for(const delay of [0,-.774,-4.73,-10.234])check(oval,hz,delay,false)
  check(oval,hz,-.688,true)
  for(const delay of [0,.145,-.087])merge(hz,delay)
 }
 assert(tires>120)
}
console.log({frames,bodies,tires,minGap})
