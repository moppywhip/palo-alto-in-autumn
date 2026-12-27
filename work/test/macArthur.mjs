// Check the actual streamed cells, character collision, indoor routing and
// third-person camera. The positions use the same survey datum as the game.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {checkCell} from '../src/verify.js'
import {specs} from '../src/motors.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {Paths} from '../src/walk.js'
import {Walker} from '../src/walker.js'
import {places} from '../src/places.js'
import {macGuests,macSurvey} from '../src/macArthur.js'
import {macCars,macBays} from '../src/macArthurLot.js'
import {macGrid,ox,oz,macFloor,gardenFloor} from '../src/macArthurPlan.js'
const {abs,sin,cos,atan2,hypot,min,max,ceil,round,PI}=Math
const d=JSON.parse(readFileSync('geo/world.json'))
const w=new World(d,null),g=w.nav
const clear=(x,z,r=.317)=>!g.occupied(x,z,r)&&!g.inside(x,z)
const floor=(x,z)=>g.floor({x,z})
const room=rooms.findIndex(r=>r.name==='MacArthur Park')
assert(room>=0)
const counts=[d.s.length,d.t.length,d.lots.length]
macSurvey(d)
assert.deepEqual([d.s.length,d.t.length,d.lots.length],counts)
const cars=macCars
assert.equal(cars.length,27)
assert.equal(macBays.length,44)
assert.equal(macBays.filter(p=>p[5]).length,2)
for(let [x,z,a,k,c,h]of cars){
 const q=new Frame(null,x,z,a),[width,depth]=specs[k]
 const near=g.footprints.filter(p=>abs(p[0]-x)<9&&abs(p[1]-z)<9)
 assert.equal(w.life.list.filter(v=>v[0]===x&&v[1]===z).length,1,'duplicate '+[x,z])
 assert(abs(g.height(x,z)+.003-h)<.002)
 assert.equal(near.filter(p=>inside(x,z,p)).length,1)
 for(let i=-5;i<=5;i++)for(let j=-2;j<=2;j++){
  const [X,,Z]=q.p((width/2+.028)*i/5,0,(depth/2+.065)*j/2)
  assert.equal(g.skin(X,Z),6,'wheel outside lot '+[X,Z])
  assert(!near.some(p=>!inside(x,z,p)&&inside(X,Z,p)),'vehicle overlap '+[X,Z])
 }
}
for(let [x,z]of d.t)if(x> -327&&x< -235&&z> -137&&z< -28)assert(g.skin(x,z)!==6,'tree on asphalt '+[x,z])
let samples=0
function walk(points,r=.316,change=.161){
 let last=null
 for(let j=1;j<points.length;j++){
  const [a,b]=points[j-1],u=points[j][0]-a,v=points[j][1]-b,n=ceil(hypot(u,v)/.043)
  for(let i=0;i<=n;i++){
   let x=a+u*i/n,z=b+v*i/n,y=floor(x,z)
   assert(clear(x,z,r),'blocked at '+[x,z,r])
   if(last!==null)assert(abs(last-y)<change,'step at '+[x,z,last,y])
   last=y
   samples++
  }
 }
}
const insideLine=(...pts)=>pts.map(([x,z])=>[ox+x,oz+z])
const centre=insideLine([.967,23.221],[.964,11.406],[.027,11.019],[.057,8.347],[0,-1.824])
const ramp=insideLine([15.055,15.355],[11.071,15.284],[11.019,13.175],[4.757,13.157],[4.757,11.236],[.119,11.302],[.077,8.626])
const west=insideLine([0,-1.822],[0,-2.517],[-5.147,-2.462],[-7.13,-3.768],[-7.142,-8.771],[-6.887,-12.419],[-6.798,-19.928])
const east=insideLine([0,-1.822],[.045,-2.511],[5.981,-2.441],[7.423,-3.375],[7.11,-8.794],[5.696,-11.762],[5.698,-17.139])
const deck=insideLine([-7.053,-8.861],[6.772,-8.881])
for(let line of [centre,ramp,west,east,deck])walk(line,.333)
for(let [x,z,y]of [[0,5,macFloor],[5,11.02,macFloor],[.94,13.46,.154],[-7,-17,gardenFloor],[-7,-10,macFloor],[2.1,-15.667,gardenFloor]]){
 assert(abs(floor(ox+x,oz+z)-y)<.004,'wrong floor '+[x,z])
}
walk([[-292.045,-40.19],[-291.973,-46.796],[-292.794,-50.728],centre[0]])
walk([[-295.244,-42.031],[-295.109,-47.038],[-293.925,-49.84],[-293.004,-54.891]])
walk([[-243.824,-40.573],[-248.656,-41.109],[-267.983,-42.195],[-270.291,-45.22],[-269.667,-54.098],[-306.894,-54.118]])
walk([[-246.951,-44.719],[-247.959,-54.578],[-248.01,-114.218],[-245.172,-124.165],[-246.917,-125.162]])
// The high room extends to z=-93.608. Take the public arcade next to it.
walk([[-241.669,-96.367],[-247.845,-96.367],[-248.021,-98.989],[-261.232,-99.521],[-261.76,-110.064],[-299.627,-110.065]])
walk([[-263.668,-124.965],[-307.827,-126.672],[-308.515,-110.129],[-276.997,-110.039]])
for(let [x,y]of [[-327.6,.139],[-321,.124],[-315.138,.139],[-249.764,.124],[-241.138,.124],[-237.149,.139]]){
 assert(abs(floor(x,-28.016)-y)<.002,'circle connection '+[x,y])
}
for(let x of [-236.382,-242.691,-245.969,-248.511])for(let [z,s]of [[-53.068,1],[-122.187,-1]]){
 assert(abs(floor(x,z-s*.011)-.455)<.004)
}
const routes=new Paths(g),[X,Z,W,H]=macGrid
assert(routes.fromStore([ox,oz],room))
let routed=0,free=0,lawn=0
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 let x=X+roomStep*i,z=Z+roomStep*j
 if(roomAt(x,z)!==room||!clear(x,z,.331))continue
 free++
 if(z< -87.492)lawn++
 assert(routes.exits[room][j*W+i],'stranded room cell '+[x,z])
 if((i+2*j)%71)continue
 const r=routes.fromStore([x,z],room)
 assert(r&&roomAt(...r.at(-1))===-1,'no door route from '+[x,z])
 for(let n=1;n<r.length;n++)assert(routes.clear(r[n-1],r[n],.274),'unsafe indoor walk from '+[x,z])
 routed++
}
assert(free>24500&&lawn>9200&&routed>311)
for(let [x,z]of [[ox,oz],[-300.49,-99.312],[-288.7,-94.69],[ox+1.05,-68.395]]){
 for(let id of ['paly','theatre','whole']){
  const dest=places.find(p=>p.id===id)
  assert(dest)
  const trail=routes.build({x,z},dest)
  assert(trail&&trail.total>310&&trail.total<1580,'no city guide from '+[x,z,id])
 }
}
let guests=[]
macGuests((q,x,z,a,m,k,h)=>{
 let f=q.sub(x,z,a)
 assert(roomAt(f.x,f.z)===room,'patron outside '+[f.x,f.z])
 assert(k>=20&&k<64)
 for(let p of guests)assert(hypot(f.x-p.x,f.z-p.z)>.565,'patrons touch '+[f.x,f.z])
 guests.push(f)
})
assert(guests.length>=39)
const labels=new Set()
setPrinter((id,w,h)=>{assert(w>0&&h>0);labels.add(id);return [0,0,1,1]})
for(let k of [-7001,-7002,-7003,-6001,-6002,-6003]){
 const cell=w.blocks.get(k)
 for(let l of [0,1,2]){
  const b=w.emit(cell,l)
  checkCell(cell,b)
  assert.equal(b.ii%3,0)
  assert(b.i.subarray(0,b.ii).every(j=>j<b.vi))
 }
}
for(let id of ['MacArthur raised serif','Hostess House landmark','Veterans medallion 1','Mitchell wheel','Hostess House flag 0']){
 assert(labels.has(id),'missing '+id)
}
console.log({macCars:cars.length,bays:macBays.length,samples,roomCells:free,garden:lawn,routes:routed,guests:guests.length})

// Turn at each obstacle in both directions, with a moving third-person
// rig. Check its line of sight even when a door jamb retracts the arm.
const player=new Walker(w),follow=player.follow,dt=1/60
follow.enabled=true
const p=player.p
let frames=0,visible=0,interior=0
function tick(forward=0){
 player.stepFrame(dt,0,forward,false,1,false)
 const q=follow.camera
 assert(follow.active)
 assert([q.x,q.y,q.z,q.a,q.b,q.fov].every(Number.isFinite))
 const h=floor(q.x,q.z)
 assert(q.y-h>.639,'low camera '+[q.x,q.y,q.z,h])
 assert(hypot(q.x-p.x,q.z-p.z)<5.16)
 for(let j=1;j<=18;j++){
  const x=p.x+(q.x-p.x)*j/18,z=p.z+(q.z-p.z)*j/18
  assert(!g.occupied(x,z,.131),'camera obstruction '+[x,z,p.x,p.z,p.a])
 }
 if(follow.visibility>.95)visible++
 if(roomAt(p.x,p.z)===room)interior++
 frames++
}
for(let line of [centre,ramp,west,east,deck]){
 for(let path of [line,line.slice().reverse()]){
  const [x,z]=path[0]
  player.go({x,z,a:0,b:-.034})
  for(let [X,Z]of path.slice(1)){
   p.a=atan2(Z-p.z,X-p.x)
   const n=round(hypot(X-p.x,Z-p.z)/(2.156*dt))
   for(let j=0;j<n+18;j++)tick(j<n?1:0)
   assert(hypot(p.x-X,p.z-Z)<.219,'blocked camera walk '+[p.x,p.z,X,Z])
  }
 }
}
for(let [x,z]of insideLine([.047,8.118],[0,-2.364],[7.04,-6.659],[-7.061,-11.919],[-6.871,-18.391])){
 player.go({x,z,a:0,b:-.063})
 for(let i=0;i<96;i++){
  player.aim(PI/48,.014*cos(i*PI/48));tick()
 }
}
assert(frames>6500&&interior>5300&&visible>frames*.92)
console.log({frames,visible,interior})
