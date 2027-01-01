// Walk through the same doors, stairs and gangways in both directions.
// Use normal Walker input, no teleports or synthetic onboard state.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {servicePeriod} from '../src/track.js'
import {service,paloStop,saloonPose,calTrip} from '../src/train.js'
import {southernOutings} from '../src/outings.js'
import {calStop} from '../src/caltrainPlan.js'
import {carBay,doorAt,coachFloor,upperFloor,platformFloor,carOffset,carModel,cabStation,halfCar,
 coachCar,accessibleCar,bikeCar,cabEnd,landing,upperTable} from '../src/caltrainLayout.js'
import {caltrainWait,trainPoint,walkingPose} from '../src/caltrainRide.js'
import {atFoot,walkingFloor,deckName} from '../src/caltrainWalk.js'
import {boardingPaint} from '../src/caltrainBoarding.js'
import {railRadius,railAim} from '../src/caltrainCamera.js'
import {switchCoachView} from '../src/shuttleRide.js'
import {delta} from '../src/walk.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
data.oldPaloAlto=true
const w=new World(data),a=new Walker(w),life=w.life,g=w.nav
const {abs,cos,sin,min,max,hypot,PI}=Math
const stations=[
 {k:3,d:1,z:paloStop,due:6},{k:4,d:-1,z:calStop,due:81-calTrip+servicePeriod}
]
const near=(x,y,e=.0001)=>assert(abs(x-y)<e,x+' vs '+y)
// Door markings rest entirely on the platform. Lamp bases, the
// yellow safety stripe and unequipped trackside paths stay clear.
const marks=[...w.blocks.values()].flatMap(cell=>cell.list.filter(([fn])=>fn===boardingPaint).map(([,m])=>m))
assert.equal(marks.filter(m=>m.bike).length,16)
assert.equal(marks.filter(m=>!m.bike).length,4)
for(const m of marks){
 const {x,z,a,width,depth}=m
 assert(m.reach-depth*.5>2.86)
 for(let i=-12;i<=12;i++)for(const j of [-.5,0,.5]){
  const t=i*width/24,h=j*depth
  const p={x:x+cos(a)*t-sin(a)*h,z:z+sin(a)*t+cos(a)*h}
  near(g.floor(p),.455)
  assert(!g.occupied(p.x,p.z,.013)&&!g.inside(p.x,p.z),'Blocked boarding marker at '+[p.x,p.z])
 }
}
let frames=0,doors=0,runs=0,outside=0,peak=0,maxBoard=0
let dt=1/60
function start({d,z,due},j,s,at=0,offset=0,third=true){
 const c=saloonPose(z,d,j)
 const p=trainPoint(c,s*carBay(carModel(j,d)).doorAt+offset,platformFloor,3.054)
 life.time=due+at;life.railOffset=0;life.railTail=null
 a.follow.enabled=third
 a.go({x:p.x,z:p.z,a:delta(c.angle-PI/2),b:-.025})
 near(a.p.y,2.091)
 return c
}
function tick(f=0,r=0,jog=false){
 const last={...a.follow.camera}
 a.stepFrame(dt,r,f,jog)
 life.time+=dt;frames++
 const p=a.follow.camera
 const gap=hypot(p.x-last.x,p.y-last.y,p.z-last.z)
 assert(Number.isFinite(gap))
 return gap
}
function forTime(t,f=0,r=0,jog=false){
 for(let i=0;i<Math.round(t/dt);i++)tick(f,r,jog)
}
const foot=()=>a.seat?.walk
function toward(axis,target,timeout=20){
 const first=foot()[axis],s=Math.sign(target-first)
 let best=abs(first-target)
 for(let n=0;n<timeout/dt;n++){
  const p=foot()
  if(!p||best<.008)break
  const k=(axis==='u'?0:PI/2)+(s<0?PI:0)
  const heading=a.seat.center+k
  const m=min(1,best*5.7)
  const gap=tick(cos(heading-a.seat.a)*m,sin(heading-a.seat.a)*m)
  peak=max(peak,gap)
  assert(foot(),'Unexpected exit at '+target)
  best=abs(foot()[axis]-target)
  if(Math.sign(target-foot()[axis])!==s)break
 }
 forTime(.189)
 near(foot()[axis],target,.078)
}
function enter(station,j,s,offset=0,third=true,at=0){
 const c=start(station,j,s,at,offset,third)
 assert.equal(a.platform,station.k)
 assert(a.boarding)
 forTime(.133)
 for(let i=0;i<2.47/dt&&(!foot()||foot().l>.281);i++)maxBoard=max(maxBoard,tick(1))
 assert(foot(),'Entry blocked '+JSON.stringify({station:station.k,j,s,offset}))
 assert.equal(foot().car,station.d>0?7-j:j+1)
 assert.equal(atFoot(foot()).j,j)
 assert(!foot().auto&&!foot().chair&&!foot().upper)
 near(foot().u,carOffset(j,station.d)+s*carBay(carModel(j,station.d)).doorAt+offset,.074)
 near(a.p.y,c.y+coachFloor+1.636,.018)
 assert(!a.follow.active)
 doors++
 return c
}
function exit(){
 const k=a.seat.shuttle.stop.platform
 const d=a.seat.shuttle.d
 const from=a.seat.from
 const h=a.seat.center+PI/2
 a.aim(delta(h-a.seat.a),0)
 for(let i=0;i<2.24/dt&&a.seat;i++)tick(1)
 assert(!a.seat&&!a.riding)
 assert.equal(life.railView,null)
 assert.equal(g.floor(a.p),.455)
 assert(!g.occupied(a.p.x,a.p.z,.321))
 if(k!==from)assert.equal(a.notice,'Arrived at '+(k===3?'Palo Alto':'California Avenue'))
 near(service(life.time+life.railOffset,d,a.p.z).z,k===3?paloStop:calStop)
 forTime(.3,1)
}

for(const station of stations){
 const {d,k}=station
 // The Explore jump should let you hold Forward at the marked door.
 const target=southernOutings.find(v=>v.id===(k===3?'walk:rail-palo':'walk:rail-cal'))
 const forward=trainPoint(saloonPose(station.z,d,3),doorAt,platformFloor,3.054)
 near(target.x,forward.x,.002)
 near(target.z,forward.z,.002)
 life.time=station.due-3;life.railOffset=0
 a.go(target)
 forTime(1.9,1)
 assert(foot()&&atFoot(foot()).j===3&&!foot().upper)
 near(foot().u,doorAt,.012)
 a.go(0)
 const order=[0,1,2,3,4,5,6].map(i=>carModel(i,d))
 assert.deepEqual(order,d>0?[14,bikeCar,coachCar,coachCar,bikeCar,accessibleCar,15]:
  [19,accessibleCar,bikeCar,coachCar,coachCar,bikeCar,15])
 for(let j=0;j<=6;j++)for(const s of [-1,1]){
  const key=carModel(j,d),{lowerEnd,turn}=carBay(key)
  const label=x=>deckName({u:carOffset(j,d)+x*s,l:-s*.51,d,upper:false})
  assert.equal(label(lowerEnd+.081),'Passage')
  assert.equal(label(turn-.011),'Passage')
  assert.equal(label(turn+.011),'Landing')
  if(k===3){
   const c=saloonPose(station.z,d,j)
   const p=trainPoint(c,s*carBay(key).doorAt,platformFloor,3.054)
   // Test both edges of the full moving lane. The closer lane used to
   // push players into the jamb when they began walking from the map.
   for(const {path,tag} of life.crowd.ways){
    if(tag!=='caltrain'||path.f.x> -216)continue
    const {f,start,track,D}=path
    for(const [i,v] of track.entries()){
     if(abs(f.z+start+D*i-p.z)>1.145)continue
     assert(f.x-v.t-v.left<p.x-.917)
     assert(f.x-v.t-v.right<p.x-.917)
    }
   }
   assert(!life.crowd.static.some(q=>hypot(q.x-p.x,q.z-p.z)<.861))
  }
  dt=1/[30,60,120][j%3]
  enter(station,j,s,.294*s)
  // Walking right back out should not require a trip down the line.
  exit()
  // A shut door, adjacent panel and the other side of the tracks
  // must all keep the ordinary platform collision.
  for(const [at,offset] of [[6.29,0],[0,.94],[31,0]]){
   start(station,j,s,at,offset)
   forTime(.812,1)
   assert(!a.seat)
   near(g.floor(a.p),.455)
  }
  start(station,j,s)
  a.bike=true;forTime(.624,1);assert(!a.seat);a.bike=false
  // At all doors on both platforms the call button still works.
  start(station,j,s,47)
  const shift=caltrainWait(a,life.time)
  assert(shift>0)
  assert(abs(service(life.time+shift,d,station.z).z-a.p.z)-cabStation>309)
  enter(station,j,s,0,false)
  toward('l',-1.03)
  forTime(1.1,1);assert(foot()&&foot().l>=-1.119)
  forTime(6.32)
  assert(!a.seat.shuttle.stop)
  forTime(2.02,-1)
  assert(foot()&&foot().l<=1.12)
  // Advance the approaching service clock in short increments.
  while(a.seat.shuttle.at<a.seat.shuttle.until-4.45){
   life.time+=.566
   tick()
  }
  assert.equal(a.seat.shuttle.stop.platform,7-k)
  exit()
 }
}

// Pausing in the threshold should hold the doors, never carry the player
// on a moving footboard or eject them through a closed leaf.
for(const station of stations){
 dt=1/60
 start(station,3,1,3.88)
 forTime(.792,1);forTime(8.073)
 assert(foot()&&foot().l>1.31&&foot().l<2.17)
 near(life.railView.run.v,0)
 assert(life.railView.run.door>.95)
 forTime(.88,1);forTime(4.85)
 assert(foot()&&foot().l<1.1&&life.railView.run.v>0)
 a.go(0);assert(!life.railView&&!a.seat)
}

// Continuous rides. Walk up at either end, sit upstairs, watch from
// outside, get up at speed and descend at the other end. Stay beyond a
// normal dwell at the destination and then step out without touching Q.
for(const station of stations)for(const s of [-1,1]){
 const {d,k}=station
 dt=s===1?1/60:1/30
 const j=s===1?3:2,base=carOffset(j,station.d)
 enter(station,j,s,0,true,-1.25)
 toward('l',-s*.496)
 toward('u',base+9.604*s)
 near(walkingFloor(foot()),landing)
 toward('l',.517*s)
 toward('u',base+upperTable*s)
 const p=foot()
 assert(p.upper&&p.canSit)
 near(walkingFloor(p),upperFloor)
 near(a.follow.camera.y,upperFloor+1.636+.302,.02)
 assert(a.sit())
 forTime(1.34)
 assert(p.chair&&p.settle===1)
 assert(p.chair.l*s>0)
 const r=a.seat,bus=r.shuttle
 const look=delta(r.a-r.center),prior={...a.follow.camera}
 switchCoachView(a)
 let previous
 for(let n=0;n<57/dt;n++){
  tick()
  assert(r.exterior&&a.follow.active)
  const {c,t}=walkingPose(bus.z,d,p.u),axis=trainPoint(c,t,0,0),q=a.follow.camera
  const arm=[q.x-axis.x,q.y-axis.y-railAim,q.z-axis.z]
  near(hypot(...arm),railRadius,.000001)
  if(previous)assert(hypot(...arm.map((x,i)=>x-previous[i]))<dt*1.089)
  previous=arm;outside++
 }
 switchCoachView(a)
 tick()
 near(delta(r.a-r.center),look)
 assert(!r.exterior&&!a.follow.active)
 assert(abs(a.follow.camera.z-prior.z)>600)
 forTime(1.28,1)
 assert(!p.chair&&!p.standing)
 toward('u',base-9.592*s)
 toward('l',.554*s)
 toward('u',base-carBay(carModel(j,d)).doorAt*s)
 assert(!p.upper)
 near(walkingFloor(p),coachFloor)
 // The corridor appears continuous through the model's station changes.
 let ready=false
 while(bus.at<bus.until+.2){
  const last={...a.follow.camera}
  tick()
  const q=a.follow.camera
  if(bus.stop?.platform===7-k)ready=true
  assert(hypot(q.x-last.x,q.y-last.y,q.z-last.z)<dt*20.93)
  assert(life.railView&&a.seat)
  near(service(life.time+life.railOffset,d,bus.z).z,bus.z,.002)
 }
 assert(ready)
 forTime(22)
 assert(a.seat&&bus.stop.platform===7-k&&life.railView.run.door===1)
 near(service(life.time+life.railOffset,d,bus.z).z,bus.z,.002)
 exit()
 runs++
}

// Every car needs an unbroken route to the next. Check the gangways,
// both cab partitions and the restroom bypass while the wheels turn.
for(const station of stations){
 dt=1/30
 enter(station,6,1,0,false)
 toward('l',.025)
 const seen=new Set()
 for(let j=6;j>=0;j--){
  const base=carOffset(j,station.d)
  if(j!==6){
   toward('u',base-9.595)
   toward('l',.47)
   toward('u',base)
   assert(!foot().upper)
  }
  seen.add(foot().car)
  toward('u',base+9.568)
  near(walkingFloor(foot()),landing)
  if(j!==0){
   toward('l',.01)
   toward('u',base+halfCar(carModel(j,station.d))-.06)
   assert.equal(foot().label,'Gangway')
  }
 }
 assert.equal(seen.size,7)
 forTime(2,0,1,true)
 near(foot().u,cabStation+cabEnd-.263)
 a.go(0)
 assert(!a.seat&&!a.riding&&!life.railView&&!a.trainExit)
}

// A clear sideways entrance must be as continuous as walking straight
// through the door. Facing along the train is a common third-person case.
let entrance=0
for(const station of stations)for(const angle of [0,.7,1.5,-PI/2,2.75,PI]){
 dt=1/60
 const c=start(station,3,1)
 const p=trainPoint(c,doorAt,platformFloor,4.19)
 a.go({x:p.x,z:p.z,a:delta(c.angle-PI/2+angle),b:-.018})
 forTime(.38)
 for(let i=0;i<94;i++)entrance=max(entrance,tick(cos(angle),-sin(angle)))
 assert(foot()&&abs(foot().u-doorAt)<.031)
}
assert(entrance<.198,'Abrupt handoff at the sliding door '+entrance)

// A normal walk past the car, even directly alongside the opening,
// never takes the player inside.
for(const station of stations){
 const c=start(station,3,1,0,-1.064)
 a.aim(PI*.5,0)
 forTime(1.118,1)
 assert(!a.seat)
 near(g.floor(a.p),.455)
 assert(a.follow.active)
 // The back of a passenger waiting just outside the train must not
 // obstruct the rider's first steps after alighting.
 enter(station,3,1)
 exit()
 forTime(1.154)
 const q=a.follow.camera
 const space=(q.z-c.z)*cos(c.angle)-(q.x-c.x)*sin(c.angle)
 assert(space>=1.82,'Camera entered the train after alighting '+space)
}

// The platform shortcut hands control to the aisle if the player moves.
for(const station of stations){
 start(station,3,-1)
 assert(a.sit())
 forTime(9.545)
 assert(a.seat&&!foot())
 forTime(1.38,1)
 assert(foot()&&!foot().chair&&!a.seat.shuttle.stop)
 a.go(0)
 assert(!a.seat&&!life.railView)
}


// Keep the sightline swept as a nearby platform fixture clips the
// normal shoulder position, even when the geometry has not streamed yet.
for(const hz of [30,60,120]){
 dt=1/hz
 for(const station of stations){
  for(const j of [1,2,4,5])for(const s of [-1,1]){
   enter(station,j,s)
   forTime(.4)
   exit()
   start(station,j,s)
   assert(a.sit())
   forTime(2.038)
   assert(foot()&&!foot().auto&&atFoot(foot()).j===j)
   exit()
  }
  // Continuing to hold a movement key during a shortcut must not
  // invoke the bus's immediate alight shortcut on the open platform.
  start(station,3,1)
  assert(a.sit())
  forTime(1.32,1)
  assert(a.seat&&!foot())
  forTime(3.645,1)
  assert(foot()&&!foot().chair)
 }
}

assert(maxBoard<.64,'Boarding camera stepped '+maxBoard)
console.log('Walk-up Caltrain rides',{doors,frames,runs,outside,maxBoard,entrance,peak})
