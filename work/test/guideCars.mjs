// Exercise the actual trip from the theatre. At the shopping centre
// crossing a driver in the curb lane used to disappear under the bike.
// The restored car then cut 4.2 metres off the camera arm in a frame.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
const {World}=await import('../src/world.js')
const {Walker}=await import('../src/walker.js')
const {Trail}=await import('../src/walk.js')
const {targets}=await import('../src/directory.js')
const {crossSide,crossX}=await import('../src/track.js')
const {crossingPace,guideLanes,atCrossing}=await import('../src/guideCars.js')
const {specs}=await import('../src/motors.js')

const world=new World(JSON.parse(readFileSync('geo/world.json')))
const {life}=world,walker=new Walker(world),p=walker.p
function plan(from,to){
 const {x,z}=targets.find(q=>q.id===from)
 walker.go({x:Math.fround(x),z:Math.fround(z),a:2.768,b:.075})
 walker.follow.enabled=true
 walker.bike=true
 const dt=Math.fround(1/30)
 function tick(){
  p.fov=62
  walker.aim(0,0)
  walker.stepFrame(dt,0,0,false,1,false)
 }
 for(let i=0;i<12;i++)tick()
 assert.equal(walker.guide(targets.findIndex(q=>q.id===to)),1)
 return {tick,dt,path:walker.trail}
}

const {tick,dt,path}=plan('theatre','entry:Outerknown')
const cuts=guideLanes(path,life.traffic)
const approaches=cuts.flatMap(g=>g.lanes)
assert(!approaches.some(q=>q.lane.name==='Alma Street'),'The University Avenue underpass should not reserve Alma')
assert(approaches.some(q=>q.lane.name==='Stanford Shopping Center'))
const lanes=new Set(approaches.map(q=>q.lane))
let gap=20,frames=0,yielded=0
while(walker.guiding){
 assert(++frames<4450,'Bike stopped')
 tick()
 life.frame(p.x,p.z,Math.fround(81+frames*dt),walker.follow)
 for(const lane of lanes)for(const car of lane.tracks){
  assert(!car.overlap,'Car hidden under a moving rider on '+lane.name)
  if(Math.abs(p.x+356)>6||Math.abs(p.z+272)>9)continue
  if(lane.name==='Stanford Shopping Center'&&atCrossing(path,car,lane)?.through===false)yielded++
  const [x,z]=lane.point(car.at),dx=x-p.x,dz=z-p.z
  // Measure the full 15 m check radius, including the length of the
  // yielding car. A queue can stop farther than 7 m up the curb lane.
  if(Math.abs(dx)>20||Math.abs(dz)>20)continue
  const [length,width,,axle]=specs[car.model],offset=axle*lane.side
  const [l,k]=lane.point(car.at-offset),[h,j]=lane.point(car.at+offset)
  const a=Math.atan2(j-k,h-l),c=Math.cos(a),s=Math.sin(a)
  const d=Math.max(Math.abs(c*dx+s*dz)-length*.5,Math.abs(s*dx-c*dz)-width*.5)
  gap=Math.min(gap,d)
 }
}
assert(gap>.88&&gap<15&&yielded>0,'Curb lane clearance '+gap)
assert(path.finished)

for(const pair of [['creek','shopping-center'],['shopping-center','creek']]){
 const {path}=plan(...pair)
 let points=0
 for(let s=0;s<path.total;s+=.13){
  const [x,z]=path.point(s)
  if(z> -575||z< -629||Math.abs(x-crossX)>8.38)continue
  const side=Math.abs(crossSide(x,z))
  assert(side>5.41&&side<7.81,'Left the angled sidewalk at '+[x,z])
  points++
 }
 assert(points>100)
}
const bridge=plan('theatre','gates').path
const beneath=guideLanes(bridge,life.traffic).flatMap(q=>q.lanes).filter(q=>q.lane.name==='El Camino Real')
assert.equal(beneath.length,0,'Traffic underneath the University Avenue bridge must keep moving')

// A car already over the line clears first. Following drivers leave
// space. Cancelling a trip releases the crossing on the next tick.
for(const side of [-1,1])for(const bike of [false,true]){
 const path=new Trail([[660,134],[660,164]],{})
 const car={at:30-side,v:6.6},next={at:30-side*18,v:7.2}
 const lane={side,point:t=>[630+t,149],len:60,tracks:[car,next]}
 const pace=bike?8.4:3.22,lanes=[lane]
 path.at=12.32
 assert(crossingPace(path,lanes,pace,bike)<pace)
 assert(atCrossing(path,car,lane).through)
 assert(!atCrossing(path,next,lane).through)
 assert.equal(atCrossing(null,next,lane),null)
 car.at=30+side*6
 assert.equal(crossingPace(path,lanes,pace,bike),pace)
 path.at=26
 assert.equal(crossingPace(path,lanes,pace,bike),pace)
 assert.equal(atCrossing(path,next,lane),null)
}
console.log({frames,gap,yielded})
