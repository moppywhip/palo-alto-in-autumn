import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {stepInTraffic} from './stepInTraffic.js'
import {places,closest} from '../src/places.js'
import {field,xz,fenceRun} from '../src/sport.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {onCampus} from '../src/schoolFrame.js'
import {stadiumTower,entryTower,hansenGate,ironArch,columns} from '../src/stadiumEntry.js'
import {concourse,border,dropoff} from '../src/stadiumGrounds.js'
import {cycleCurb,driveCenter,churchillCrossings} from '../src/stadiumDrive.js'
import {bankCrossings} from '../src/trackWalk.js'
import {fieldHouse} from '../src/fieldHouse.js'
import {checkCell} from '../src/verify.js'
setPrinter(()=>[0,0,1,1])
const world=new World(JSON.parse(readFileSync('geo/world.json')),null),g=world.nav
const walker=new Walker(world),q=field(null),tower=entryTower(q),gate=hansenGate(q)
let n=0,issues=[],triangles=0
function check(f,u,v,free=true,surface=null){
 const [x,z]=xz(f,u,v),open=!g.occupied(x,z,.286)&&!g.inside(x,z)
 ++n
 if(open!==free||surface!==null&&g.skin(x,z)!==surface)
  issues.push([f===tower?'tower':f===gate?'gate':'grounds',free?'blocked':'passable',u,v,x,z,g.skin(x,z)].map(x=>typeof x==='number'?+x.toFixed(3):x))
}
// The central latch is closed but both leaves on each side have swung
// inward. Keep a little more than a wheelchair's width in either bay.
for(let s of [-1,1])for(let u of [-.82,0,.82]){
 for(let j=0;j<=352;j++)check(gate,s*3.348+u,8.112-j*.05,true,2)
 for(let j=0;j<=213;j++){
  const t=j*.032
  check(tower,u,s*t)
  check(tower,s*t,u)
 }
}
check(gate,0,0,false)
for(let x of columns)check(gate,x,0,false)
for(let a of [-1,1])for(let b of [-1,1])check(tower,a*2.107,b*2.107,false)
for(let x of [-103.33,-104.12,-105.73])for(let i=0;i<=208;i++)
 check(q,x,40.38+.069*i,true,2)
for(let i=0;i<=159;i++)check(q,-92.53+i*.087,33.539)
for(let i=0;i<=131;i++)check(q,-102.73+i*.374,65.273-.013*i*.374)
// The drive changes width towards Churchill. A fixed line across the lot
// would leave the traffic lane and pass through parked cars.
for(let i=0;i<=1555;i++){
 const u=-52.85+i*.1
 for(const v of [driveCenter(u)-1.5,driveCenter(u)+1.5,driveCenter(u)])check(q,u,v,true,5)
 for(const lane of [-1.44,-3.95]){
  const v=cycleCurb(u)+lane
  // Concrete landings cross the bike path at the two ends. Continue
  // through both and check the material either side of each landing.
  if(u< -51||u>94.63){
   check(q,u,v)
   assert([2,5].includes(g.skin(...xz(q,u,v))))
  }else check(q,u,v,true,5)
 }
}
for(const x of churchillCrossings)for(let j=-48;j<47;j++)check(q,x,driveCenter(x)+j*.108,true,5)
for(let i=0;i<=457;i++)check(q,108.809+.026*(.129*i-30),.129*i-30,true,2)
for(let x of [-70,-60])check(q,x,74.477,true,5)
// Ride onto the crossing from the rail trail. Cover the full
// width of a bike at the turn, including the skewed asphalt joint.
const approach=bankCrossings.at(-1)
for(let i=1;i<approach.length;i++){
 const [x,z]=approach[i-1],[X,Z]=approach[i]
 if(X> -315)continue
 const length=Math.hypot(X-x,Z-z),u=(X-x)/length,v=(Z-z)/length
 for(const offset of [-.35,0,.35]){
  const at=t=>g.height(x+u*t-v*offset,z+v*t+u*offset)
  let y=at(0)
  for(let j=0;j<length;j+=.025){
   const h=at(Math.min(length,j+.025))
   assert(Math.abs(h-y)<.023,'Churchill curb at '+[i,j,offset,h,y])
   y=h
  }
 }
}
for(let v of [60.5,64.8,69.8]){
 let y=.127
 for(let i=0;i<=140;i++){
  const u=103.52+i*.05
  check(q,u,v)
  const h=g.height(...xz(q,u,v))
  assert(Math.abs(h-y)<.008,'lip at '+[u,v,h,y])
  y=h
 }
 assert.equal(y,0)
}
// The outside of the bend from the rail path used to be a grass wedge.
for(let i=0;i<=30;i++){
 const x=-318.88+i*.03,z=1394.55-i*.035
 assert.equal(g.skin(x,z),2)
 assert(Math.abs(g.height(x,z)-.139)<.002)
}
if(issues.length)console.log('examples',...issues.filter((_,i)=>i%Math.ceil(issues.length/10)===0))
assert.equal(issues.length,0,'stadium approach obstructions')
const stadium=places.findIndex(v=>v.id==='stadium')
assert.equal(stadium,11)
walker.follow.enabled=true
walker.go(stadium)
walker.stepFrame(1/60,0,0,false)
assert.equal(closest(walker.p,true),places[stadium])
assert.equal(g.here(walker.p),'Viking Stadium')
assert(walker.follow.arm>3.31)
// An uninterrupted W input after fast travel should pass through a gate,
// even though the central latch below the crest is closed.
const opening=xz(gate,3.348,0)
for(let follow of [false,true])for(let run of [false,true])for(let fps of [30,60,120]){
 const test=new Walker(world)
 test.follow.enabled=follow
 test.go(stadium)
 let closestStep=Infinity,through=false
 for(let i=0;i<fps*8;i++){
  test.stepFrame(1/fps,0,1,run)
  closestStep=Math.min(closestStep,Math.hypot(test.p.x-opening[0],test.p.z-opening[1]))
  if(test.p.x>gate.x+5.5){through=true;break}
 }
 assert(closestStep<.398&&through,'stadium entrance from map, '+[follow,run,fps,closestStep])
}
const [x,z]=xz(tower,0,9)
assert.equal(closest({x,z,a:tower.a-Math.PI/2,y:1.782,b:.255,fov:62},true),places[stadium])
let walked=0,routes=[]
for(let [from,to]of [[0,stadium],[8,stadium],[9,stadium],[10,stadium],[stadium,8]]){
 walker.go(from);assert.equal(walker.guide(to),1,'walk from '+places[from].id)
 const d=walker.trail.total
 let near=Infinity
 for(let j=0;j<Math.ceil(d*14)+300&&walker.guiding;j++){
  stepInTraffic(walker,1/40,0,0,true)
  const {x,z}=walker.p
  assert(!g.occupied(x,z,.236,!!walker.p.cut)&&(walker.p.cut||!g.inside(x,z)),'blocked at '+[x,z,onCampus(x,z)])
  near=Math.min(near,Math.hypot(x-tower.x,z-tower.z))
  ++walked
 }
 assert.equal(walker.arrival?.id,places[to].id)
 if(to===stadium)assert(near<.198,'missed tower by '+near)
 routes.push(Math.round(d))
}
for(let l=0;l<=2;l++){
 let b=new Batch(),f=field(b)
 for(let draw of [stadiumTower,ironArch,fieldHouse,concourse,dropoff])draw(f,l)
 border(f,l,null,fenceRun)
 assert(b.i.subarray(0,b.ii).every(id=>id<b.vi))
 assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
 checkCell({k:63585,x:f.x,z:f.z,extra:39},b)
 triangles+=b.ii/3
}
console.log(n,'gate and walkway checks,',walked,'steps on five guides',routes,triangles,'triangles across three detail levels')
