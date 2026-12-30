import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {crossing,location} from '../src/sidewalk.js'
import {leadKey} from '../src/canineRig.js'
import {people,person} from '../src/person.js'
import {pose,transform,Stride,Bones,walk,riding,seated} from '../src/pose.js'
import {signalPhase} from '../src/traffic.js'
const w=new World(JSON.parse(readFileSync('geo/world.json')),null),g=w.nav,c=w.life.crowd
let tests=0
function clear(x,z,layer){
 const floor=g.above(layer)
 if(floor.occupied(x,z,.242)||floor.inside(x,z))assert.fail('Placement in obstacle at '+x+','+z)
 tests++
}
// Models 40–43 carry a bike. Its front and rear hubs have no frame
// transform in a non-riding pose, leaving loose wheels inside the shop.
for(const a of [...c.static,...c.patrons,...c.shoppers,...c.crossings,...c.ways.flatMap(v=>v.walkers),...c.bikes]){
 assert.equal(a.k>=40&&a.k<=43,a.act===riding,'bicycle rig at '+[a.x,a.z,a.k,a.act])
}
// Test every indoor character even if their stream cell isn't on a sample walk.
for(let a of [...c.static,...c.patrons]){
 assert(people.includes(a.k),'Invalid person '+a.k+' at '+a.x+', '+a.z)
 assert([a.x,a.y,a.z,a.a,a.s].every(Number.isFinite),'Non-finite transform for '+a.k)
}
for(let a of c.static)if(a.act!==seated){
  clear(a.x,a.z,a.layer)
  if(a.layer)assert(Math.abs(g.above(a.layer).floor(a)-a.y)<.081,'missing storey beneath '+a.k)
}
for(let {path} of c.ways)for(let t=0;t<=path.len;t+=.121)for(let s of [-.49,0,.49]){
 let [x,y,z]=location(path,t,s)
 clear(x,z)
}
for(let r of c.crossings)for(let i=0;i<720;i++){
 let [x,z,a]=crossing(i*.1,r)
 // The pedestrian must face the direction they walk on the way back
 // to the light, too. Keep the turn within the stationary interval.
 const [X,Z]=crossing(i*.1+.025,r)
 assert((X-x)*Math.cos(a)+(Z-z)*Math.sin(a)>-.004,'Backing up at '+[x,z])
 clear(x,z)
 if(g.height(x,z)<.099)assert.equal(signalPhase(i*.1,!r.along),0)
}
assert(c.crossings.length>=7&&c.sequence>400)
console.log(tests,'checks of pedestrian corridors and landings for',c.sequence,'people')
for(let k of people)for(let level=0;level<=2;level++){
 const b=person(k,level)
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
 for(let j=0;j<b.vi;j++){
  let a=b.v[j*5+3],h=b.v[j*5+4]
  assert(a>=0&&a<Bones&&h>=0&&h<Bones)
 }
}
// Check the stationary part of each shoe's stride and both pedal radii.
const array=new Float32Array(Stride)
for(let f=0;f<100;f++){
 const t=f/100
 pose(array,0,walk,t,t,1,0,0,0,1.39,1.36)
 const [x,y]=transform(array,5,[0,.083,-.089])
 if(t>.1&&t<.4){
  assert(Math.abs(x+t*1.36-.254*1.36)<.0001)
  assert(Math.abs(y-.085)<.001)
 }
 pose(array,0,riding,t,t,0,0,0,0,4,1.36)
 for(let j=0;j<2;j++){
  const [x,y]=transform(array,18+j,[0,0,0])
  assert(Math.abs(Math.hypot(x+.039,y-.308)-.165)<.0001)
 }
}
// Sample passing distances near the player, where avoidance is active.
let n=0,count=0
for(let [px,pz] of [[49,-10],[14,20],[0,142],[171,722],[-456,964]]){
 for(let i=0;i<375;i++){
  const list=[]
  c.update({push(k,x,y,z,angle,color,scale,kind,a,b,speed,row){
   if(Math.hypot(x-px,z-pz)>42)return
   assert.equal(kind,5)
   assert(Number.isFinite(x+y+z+angle+scale+speed+row))
   if(k===leadKey)return // This mesh shares the handler’s origin. Include the dogs themselves.
   for(let [u,v] of list)if(Math.hypot(x-u,z-v)<.337)count++
   list.push([x,z]);n++
  }},px,pz,i*.32,.032)
 }
}
console.log(n,'close observations in 120 simulated seconds at 5 stops,',count,'spacings below 34 cm')
assert(count<n*.001)
