// The roof reuses map coordinates above ordinary hotel rooms. Test
// the two sets of obstacles independently and walk between them.
import assert from 'node:assert/strict'
import {d,g,w} from './eastWalks.js'
import {Batch} from '../src/mesh.js'
import {building} from '../src/block.js'
import {Walker} from '../src/walker.js'
import {Paths} from '../src/walk.js'
import {roomStep} from '../src/rooms.js'
import {targets} from '../src/directory.js'
import {liftKeys,liftActors,liftX,liftZ,upperY,lowerY,carName,terraceName} from '../src/graduateLift.js'
import {openRoof,terraceGrid,terraceGuests,terrace} from '../src/presidentRoofPlan.js'
const {abs,hypot,ceil,PI:pi}=Math
const close=(a,b,e=.0001)=>assert(abs(a-b)<e,[a,b].join(' ≠ '))
const [L,N,R,S]=openRoof
const hotel=targets.findIndex(r=>r.name==='Graduate Palo Alto')
assert(hotel>=0)
const roof=g.terrace
const upper=(x,z,a=0)=>({x,z,a,b:0,terrace:true})
const front={x:476.769,z:liftZ,a:pi,b:-.142}
const guests=[]
terraceGuests((q,x,z,a,p,k,s)=>{
 const t=q.sub(x,z,a),v=w.life.crowd.patrons.find(c=>hypot(t.x-c.x,t.z-c.z)<.005&&abs(t.y-c.y)<.005)
 assert(v&&v.k===k&&v.s===s)
 close(v.y,p===5?upperY+.279:upperY)
 close(v.a,t.a)
 assert(roof.inside(t.x,t.z)||roof.occupied(t.x,t.z,.071))
 for(let o of guests){
  const gap=hypot(o.x-v.x,o.z-v.z)
  assert(gap>.592,'seating clearance '+[o.x,o.z,v.x,v.z])
  if(gap<2.17)assert.notEqual(v.k,o.k)
 }
 guests.push(v)
})
assert(guests.length>=18)
for(let [x,y,z,r,p]of terrace.lights){
 assert(y>upperY&&y<terrace.ceiling&&r>1.29&&p>.149)
 assert(abs(x-terrace.x)<terrace.half&&z<terrace.z&&z>terrace.z-terrace.depth)
}
function sweep(b,x,X,y,Y,z,Z){
 // Conservative triangle bounds through the shaft and the two
 // thresholds. The shaft must be open for the entire vertical trip.
 const V=b.v,I=b.i
 for(let i=0;i<b.ii;i+=3){
  const a=5*I[i],c=5*I[i+1],e=5*I[i+2]
  if(V[a]>X&&V[c]>X&&V[e]>X||V[a]<x&&V[c]<x&&V[e]<x)continue
  if(V[a+1]>Y&&V[c+1]>Y&&V[e+1]>Y||V[a+1]<y&&V[c+1]<y&&V[e+1]<y)continue
  if(V[a+2]>Z&&V[c+2]>Z&&V[e+2]>Z||V[a+2]<z&&V[c+2]<z&&V[e+2]<z)continue
  assert.fail('mesh in the express elevator route at '+[V[a],V[a+1],V[a+2]])
 }
}
for(let l=0;l<=2;l++){
 const b=new Batch()
 building(b,d.b.find(r=>r[0]===1018),l)
 sweep(b,473.937,474.589,.419,24.577,22.22,22.998)
 for(let y of [upperY,lowerY])sweep(b,474.48,477.703,y+.144,y+2.036,22.399,22.874)
 sweep(b,476.588,477.021,22.719,24.615,22.921,27.862)
 for(let key of liftKeys){
  assert.equal(w.life.catalog.filter(i=>i===key).length,1)
  const c=w.life.model(key,l)
  assert(c.vi&&c.ii)
  for(let j=0;j<c.vi;j++){
   const [x,y,z,u,v]=c.v.subarray(5*j,5*j+5)
   assert(Number.isFinite(x+y+z+u+v))
   assert(abs(x)<.961&&abs(z)<.934&&y>-.104&&y<2.616)
  }
  if(key===144)sweep(c,-.39,.74,.074,2.031,-.313,.313)
 }
}
// The full roof grid including narrow spaces at the rail and between
// stools. Every legal start must have a path to the upper threshold.
const [X,Z,W,H]=terraceGrid
let clear=0,walked=0
const routes=new Paths(roof)
routes.fromStore([liftX,liftZ],0,terraceGrid)
for(let j=0;j<H;j++)for(let i=0;i<W;i++){
 const x=X+i*roomStep,z=Z+j*roomStep
 if(x<L||z<N||x>R||z>S||roof.inside(x,z)||roof.occupied(x,z,.287))continue
 close(g.floor(upper(x,z)),upperY)
 const link=routes.exits[0][i+j*W]
 if(!roof.occupied(x,z,.317))assert(link,'isolated roof point '+[x,z])
 clear++
 if(link&&clear%11!==0)continue
 const q=routes.fromStore([x,z],0,terraceGrid)
 assert(q,'trapped at '+[x,z])
 const v=upper(x,z)
 for(let [u,w]of q.slice(1)){
  const n=ceil(hypot(u-v.x,w-v.z)/.088)||1,dx=(u-v.x)/n,dz=(w-v.z)/n
  for(let k=0;k<n;k++)g.move(v,dx,dz)
  assert(hypot(v.x-u,v.z-w)<.044,'blocked roof route '+[x,z,u,w,v.x,v.z])
 }
 assert(hypot(v.x-liftX,v.z-liftZ)<.04)
 walked++
}
assert(clear>5100&&walked>601)
console.log({clear,walked,guests:guests.length})

const a=new Walker(w),p=a.p
let samples=0
function step(dt,x=0,z=0,run=false,photo=false){
 a.stepFrame(dt,x,z,run,1,photo)
 const c=a.follow.camera
 for(let v of [p,c])assert(Number.isFinite(v.x+v.y+v.z+v.a+v.b+v.fov))
 if(p.lift){
  assert(!a.follow.active&&!a.footfall)
  close(g.floor(p),p.lift.y)
  assert.equal(a.place,carName)
  close(p.y-p.lift.y,a.bike?1.759:1.636,.026)
  assert(!a.velocity)
 }else if(p.terrace){
  close(g.floor(p),upperY)
  assert.equal(a.place,terraceName)
  assert(p.x>L&&p.x<R&&p.z>N&&p.z<S)
  assert(!roof.inside(p.x,p.z),'camera motor slipped inside furniture')
  if(a.follow.active){
   assert(!roof.occupied(c.x,c.z,.186))
   assert(c.y>upperY+.236&&c.y<upperY+2.526)
  }
 }
 samples++
}
const scene={count:0,draws:[],push(...args){this.draws.push(args);this.count++}}
let time=0,last=null
function models(dt=1/60,fresh=false){
 scene.count=0;scene.draws.length=0
 liftActors(scene,a,p.x,p.z,time+=dt)
 const m=scene.draws
 assert.deepEqual(m.map(v=>v[0]),[144,145,146,145,146,145,146,147])
 for(let [i,k]of m.entries()){
  assert.equal(k[7],7)
  assert(k.every(Number.isFinite))
  assert.deepEqual(k.slice(12,15),fresh||!last?k.slice(1,4):last[i].slice(1,4))
 }
 const y=p.lift?p.lift.y:p.terrace?upperY:lowerY
 close(m[0][2],y)
 close(m[7][2],y)
 for(let i=1;i<=5;i+=2){
  const gap=m[i+1][3]-m[i][3]-.63
  if(y!==m[i][2]||p.lift&&y>lowerY+.0001&&y<upperY-.0001)close(gap,0)
  else if(!p.lift)close(gap,1.248)
 }
 last=m.slice()
}
function enter(roof=false,dt=1/60){
 assert(!p.lift)
 for(let n=0;n<376&&!p.lift;n++)step(dt,0,1,true)
 assert(p.lift&&p.lift.up===!roof)
}
function finish(dt=1/60,photo=false){
 const up=p.lift.up
 let old=p.lift.y,n=0
 while(p.lift&&n++<1800){
  const before=p.lift
  step(dt,0,0,false,photo)
  const y=g.floor(p)
  if(abs(y-old)>1e-7)close(before.gap,0)
  assert((y-old)*(up?1:-1)>=-1e-9)
  old=y
 }
 assert(!p.lift&&p.terrace===up)
 close(p.x,liftX);close(p.z,liftZ)
 for(let i=0;i<29;i++)step(dt)
 assert(!p.lift&&a.liftLock)
}
for(let hz of [24,60,120]){
 const dt=1/hz
 for(let bike of [true,false]){
  a.go(front);a.follow.enabled=true;a.bike=bike
  enter(false,dt);finish(dt)
  for(let n=0;n<ceil(hz*1.33);n++)step(dt,0,1)
  assert(p.x>476.184&&!a.liftLock)
  for(let n=0;n<hz;n++)step(dt)
  a.aim(pi,0)
  enter(true,dt);finish(dt)
  assert(!p.terrace)
 }
}
// Pausing or the main menu does not tick the motor. Rendering the
// frozen state, changing view and stopping guidance must leave the
// express car where it was until resumed.
a.go(front)
models()
enter()
for(let n=0;n<218;n++){
 if(n===23||n===84)a.bike=!a.bike
 step(1/60)
 models()
}
assert(p.lift&&p.y>6&&p.y<19)
const frozen={...p.lift}
a.stop();models(0);models(91,true)
assert.deepEqual(p.lift,frozen)
a.aim(.267,.044)
const {a:yaw,b:pitch}=p
finish(1/60,true)
close(p.a,yaw);close(p.b,pitch)
assert.equal(a.guide(hotel),1)
step(1/60)
assert(p.lift&&!p.lift.up)
assert.equal(a.guide(hotel),2)
finish()
assert(!a.guiding)
assert.equal(a.guide(hotel),1)
for(let j=0;j<690&&a.guiding;j++)step(1/60)
assert.equal(a.arrival,targets[hotel])

// Discontinuous warps reset door motion vectors. Exercise both a short
// jump to the lobby and a distant one with no visible elevator.
a.go(front);models(1/60,true);enter()
for(let n=0;n<198;n++){step(1/60);models()}
a.go(front);models(1/60,true)
assert(!p.terrace&&!p.lift)
enter()
for(let n=0;n<235;n++){step(1/60);models()}
a.go(0)
assert(!p.terrace&&!p.lift&&!a.liftLock)
scene.count=0;liftActors(scene,a,p.x,p.z,time+=.01)
assert(!scene.count&&!scene.previousLift)
a.go(front);models(1/60,true);enter()
finish(1/30)
const [count,stream]=w.life.frame(p.x,p.z,22,a.follow)
let actors=0
for(let i=0;i<count;i++){
 const off=16*i
 if(!liftKeys.includes(stream[off]))continue
 actors++;assert.equal(stream[off+7],7)
 if(stream[off]===144)close(stream[off+2],upperY)
}
assert.equal(actors,8)
a.go(0);a.go(front);enter()
assert.equal(a.guide(hotel),1)
for(let j=0;j<1810&&a.guiding;j++)step(1/60)
assert.equal(a.arrival,targets[hotel])
let guided=0
for(let [x,z]of [[469.616,22.369],[487.893,22.167],[478.376,27.699],[483.14,16.584],[471.556,27.647],[469.442,18.722],[476.199,22.577],[476.691,27.3],[485.667,27.394]]){
 a.go(upper(x,z))
 a.follow.enabled=true;a.bike=!!(guided%2)
 for(let n=0;n<58;n++){
  a.aim(.147,.049*Math.cos(n/6))
  step(1/60,0,0,false,n%8===1)
 }
 assert.equal(a.guide(hotel),1)
 assert(Number.isFinite(a.trail.transfer))
 let rides=0
 for(let i=0;i<2100&&a.guiding;i++){
  const before=!!p.lift
  step(1/60,0,0,false,i>68&&i<81)
  if(p.lift&&!before)rides++
 }
 assert.equal(rides,1)
 assert.equal(a.arrival,targets[hotel])
 guided++
}
console.log({guided,samples,actors})
