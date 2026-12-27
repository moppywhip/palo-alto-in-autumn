// Transfer island continuity, coach wheel centres, reachability of all
// ten stops, third-person crossings and static geometry in each detail tier.
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {World} from '../src/world.js'
import {Frame,Batch,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {Walker} from '../src/walker.js'
import {Paths} from '../src/walk.js'
import {places} from '../src/places.js'
import {checkCell} from '../src/verify.js'
import {busRoof,transferShelter,shellSpan,transitCentre} from '../src/macArthurCanopy.js'
import {transitStops,waitingPassengers} from '../src/macArthurStops.js'
import {terminalSurvey} from '../src/macArthurTransit.js'
import {drawCoach,coachSpecs,vehicles} from '../src/macArthurCoaches.js'
const d=JSON.parse(readFileSync('geo/world.json')), w=new World(d,null),g=w.nav
const {abs,ceil,round,cos,hypot,atan2,PI}=Math
const before=[d.s.length,d.b.length,d.t.length]
terminalSurvey(d)
assert.deepEqual([d.s.length,d.b.length,d.t.length],before)
assert.equal(Object.keys(busRoof).length,3)
for(let [id,[z,n]] of Object.entries(busRoof)){
 assert.equal(d.b.filter(r=>r[0]===Number(id)).length,1)
 const b=new Batch()
 transferShelter(id,b,2)
 checkCell({x:transitCentre,z,extra:0},b)
 for(let t=0;t<=n;t++){
  for(let s of [-1,1]){
   assert(g.inside(transitCentre+s*3.425,z-t*shellSpan))
   assert(!g.occupied(transitCentre+s*.581,z-t*shellSpan,.336))
  }
 }
}
for(let [x,z,k]of d.t){
 if(x> -274&&x< -225.4&&z< -126.821&&z> -265.448)assert.notEqual(g.skin(x,z),6,'tree on bus road '+[x,z])
 if(x> -256&&x< -247&&z< -175&&z> -251)assert.equal(k,7,'wrong canopy on island')
}
const clear=(x,z,r=.337)=>!g.occupied(x,z,r)&&!g.inside(x,z)
let seated=0,standing=0,drivers=0
const people=[]
waitingPassengers((x,z,a,t,k,h)=>{
 if(!t){assert(g.inside(x,z));seated++}
 else{assert(clear(x,z,.321),'obstructed rider '+[x,z]);standing++}
 assert.equal(g.skin(x,z),2,'rider on roadway')
 assert(w.life.crowd.static.some(e=>e.x===x&&e.z===z&&e.k===k&&e.y===h),'rider missing')
 for(let p of people)assert(hypot(x-p[0],z-p[1])>.62)
 people.push([x,z])
})
assert.equal(seated,13)
assert.equal(standing,19)
let samples=0
function walk(line,r=.333){
 let y
 for(let j=1;j<line.length;j++){
  const [a,b]=line[j-1],[X,Z]=line[j],n=ceil(hypot(X-a,Z-b)/.039)
  for(let i=0;i<=n;i++){
   let x=a+(X-a)*i/n,z=b+(Z-b)*i/n
   assert(clear(x,z,r),'obstruction '+[x,z])
   const h=g.floor({x,z})
   if(y!=null)assert(abs(h-y)<.053,'step '+[x,z,y,h])
   y=h;samples++
  }
 }
}
const spine=[[-251.524,-136.206],[-251.524,-245.028]]
const south=[[-236.977,-127.41],[-235.828,-144.181],[-251.487,-144.181]]
const crossing=[[-228.529,-210.081],[-246.313,-210.131],[-248.394,-210.912],[-257.081,-210.978],[-269.196,-212.61]]
const turn=[[-251.549,-241.456],[-248.746,-245.274],[-248.591,-250.801],[-252.212,-255.634],[-264.28,-248.57],[-265.163,-198.27],[-262.705,-134.847]]
const backwalk=[[-239.418,-146],[-239.404,-216.478],[-239.659,-257.137]]
for(const route of [spine,south,crossing,turn,backwalk])walk(route)
const routes=new Paths(g)
const pins=['paly','theatre','whole'].map(id=>places.find(x=>x.id===id))
let guides=0
for(let [i,d,x,z]of transitStops){
 const side=x-.657*d
 assert(g.occupied(x,z,.129))
 assert.equal(g.skin(side,z),2)
 assert.equal(g.here({x:side,z}),'Palo Alto Transit Center')
 const pt=[x,z-.974*d]
 assert(clear(...pt),'no standing near bay '+i)
 for(const destination of pins){
  const guide=routes.build({x:pt[0],z:pt[1]},destination)
  assert(guide&&guide.total>285&&guide.total<1760,'guide for bay '+i)
  guides++
 }
}
const labels=new Set()
setPrinter((id,w,h)=>{assert(w>0&&h>0);labels.add(id);return [0,0,1,1]})
const hasWheel=new Set()
for(let type=0;type<coachSpecs.length;type++){
 const o=coachSpecs[type]
 for(let l of [0,1,2]){
  const b=new Batch()
  drawCoach(b,l,type)
  checkCell({x:0,z:0,extra:0},b)
  hasWheel.clear()
  for(let i=0;i<5*b.vi;i+=5){
   const [x,y,z,u,v]=b.v.subarray(i,i+5)
   assert(x<o.len/2+.199&&x> -o.len/2-.031&&abs(z)<1.625&&y>=0&&y<=3.48,'body outside '+type+' '+[x,y,z])
   if(u>48){
    let a=o.axles.find(k=>abs(64+k-u)<.00001)
    assert(a!==undefined&&abs(.485-v)<.00001&&hypot(x-a,y-.485)<.488)
    hasWheel.add(a)
   }
  }
  assert.equal(hasWheel.size,o.axles.length)
  assert(b.vi<22800&&b.ii<41000)
 }
}
for(let [x,z,a,type]of vehicles){
 const f=new Frame(null,x,z,a),o=coachSpecs[type]
 assert(g.inside(x,z))
 for(let d of [-1,1])for(let j=0;j<168;j++){
  const [X,,Z]=f.p(1.284*d,0,(j/167-.5)*o.len)
  assert.equal(g.skin(X,Z),6,'wheel over curb at '+[X,Z])
 }
 for(const t of o.doors){
  const [X,,Z]=f.p(-2.122,0,t)
  assert(clear(X,Z,.319),'door obstructed '+[X,Z])
 }
 drivers++
}
for(let k of [-6003,-6004,-6005,-6006,-7004,-7005,-7006]){
 let cell=w.blocks.get(k)
 for(let l of [0,1,2]){
  let b=w.emit(cell,l)
  checkCell(cell,b)
  assert.equal(b.ii%3,0)
  assert(b.i.subarray(0,b.ii).every(i=>i<b.vi))
 }
}
for(let j=1;j<=10;j++)for(let tail of [' marker',' guide'])assert(labels.has('PATC '+j+tail))
for(let o of coachSpecs)assert(labels.has('PATC diode '+o.label))
console.log({people:people.length,seated,standing,samples,guides,parkedCoaches:drivers})
const player=new Walker(w),follow=player.follow,dt=1/60,p=player.p
follow.enabled=true
let frames=0,visible=0
function tick(s=0){
 player.stepFrame(dt,0,s,false,1,false)
 const c=follow.camera
 assert(follow.active&&[c.x,c.y,c.z,c.a,c.b].every(Number.isFinite))
 assert(c.y-g.floor({x:c.x,z:c.z})>.6)
 for(let j=1;j<=16;j++){
  const x=p.x+(c.x-p.x)*j/16,z=p.z+(c.z-p.z)*j/16
  assert(!g.occupied(x,z,.112),'camera obstructed '+[x,z])
 }
 frames++
 if(follow.visibility>.95)visible++
}
for(const line of [spine,south,crossing]){
 for(let path of [line,line.slice().reverse()]){
  player.go({x:path[0][0],z:path[0][1],a:0,b:-.048})
  for(let [x,z]of path.slice(1)){
   p.a=atan2(z-p.z,x-p.x)
   const n=round(hypot(x-p.x,z-p.z)/(dt*2.156))
   for(let j=0;j<n+18;j++)tick(j<n?1:0)
   assert(hypot(p.x-x,p.z-z)<.255,'walk misses turn '+[x,z,p.x,p.z])
  }
 }
}
for(let [x,z]of [[-251.652,-157.369],[-251.508,-178.522],[-248.012,-145.844],[-255.227,-234.627]]){
 player.go({x,z,a:0,b:0})
 for(let i=0;i<96;i++){player.aim(PI/48,.007*cos(i*PI/48));tick()}
}
assert(visible>frames*.866&&frames>8699)
console.log({frames,visible})

