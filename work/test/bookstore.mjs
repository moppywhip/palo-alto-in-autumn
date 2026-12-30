import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
globalThis.stanfordDistrict=true
const {World}=await import('../src/world.js')
const {Walker}=await import('../src/walker.js')
const {point}=await import('../src/stanfordMall/axis.js')
const {tread,station,fraction}=await import('../src/stanfordMall/flight.js')
const {flights,book,door,base,rise,bookExits,bookName}=await import('../src/whitePlaza/bookPlan.js')
const {hypot,abs,atan2,min,max}=Math
// Approximate the measured slope along the lowest riser in the
// unit test. The packaged check uses the full triangulated plaza.
const shop=book()
globalThis.stanfordGrade=(x,z)=>10.393-.0053*((x-shop.x)*shop.u+(z-shop.z)*shop.v)
globalThis.stanfordFinish=()=>3
globalThis.stanfordBlocked=()=>false
globalThis.stanfordPath=(x,z,X,Z)=>[[x,z],[X,Z]]
const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=world.nav,w=new Walker(world),p=w.p,cam=w.follow,q=book()
cam.enabled=true
p.fov=62
let lanes=0,steps=0,frames=0,returns=0,peak=0
const visit=([x,z],k=0,y=base+k*rise,a=0)=>w.go({x,z,a,b:.093,deck:k||y!==base?{layer:k,y}:null})
const [x,z]=bookExits[1].join
function escape(){
 const path=w.planner.build(p,{x,z,a:q.a,b:0})
 assert(path,'No exit from '+[p.x,p.z,g.floor(p)])
 for(let i=0;i<1100&&!path.finished;i++){
  const y=g.floor(p)
  path.advance(g,p,.127)
  assert(path.stalled<.262,'Exit blocked at '+[p.x,p.z,y,path.index,path.line[path.index+1]])
  assert(abs(y-g.floor(p))<.108,'grade '+[p.x,p.z,g.floor(p),y])
 }
 assert(path.finished&&!p.deck&&hypot(x-p.x,z-p.z)<.033)
 returns++
}
for(let s of [-1,1]){
 visit(point(q,s*door,9.4))
 for(let k=0;k<=145;k++){
  const [x,z]=point(q,s*door,9.4-k*.106)
  g.move(p,x-p.x,z-p.z)
  assert(hypot(p.x-x,p.z-z)<.001,'entrance '+[s,k])
 }
 escape()
}
for(let f of flights){
 for(let side of [1,-1])for(let lane of [-.672,-.255,0,.29,.677]){
  const s=side>0?-f.foot:f.run+f.head
  visit(tread(f,s,lane),+(side<0))
  const count=Math.ceil((f.run+f.foot+f.head)/.04)
  for(let i=0;i<count;i++){
   const at=s+i*.04*side,[X,Z]=tread(f,at,lane)
   g.move(p,X-p.x,Z-p.z)
   assert(hypot(p.x-X,p.z-Z)<.002,'blocked '+[f.tee.side,lane,at])
   const y=base+fraction(f,min(f.run,max(0,at)))*rise
   assert(abs(y-g.floor(p))<.003,'height '+[f.tee.side,lane,at,y,g.floor(p)])
   steps++
  }
  assert((p.deck?.layer||0)===+(side>0))
  lanes++
 }
 for(let dir of [1,-1])for(let hz of [30,60]){
  let at=dir>0?-1.31:f.run+1.41,ds=dir*2.156/hz,last
  visit(tread(f,at),+(dir<0))
  for(let i=0;i<(f.run+2.395)/abs(ds);i++){
   const t=station(f,p.x,p.z,.02)
   if(t>0&&t<f.run)at=t
   const [X,Z]=tread(f,at+ds*2.12)
   p.a=atan2(Z-p.z,X-p.x)
   w.stepFrame(1/hz,0,1,false,1,false)
   at+=ds
   const c=cam.camera
   assert(cam.active&&cam.visibility>.91,'framing '+[at,hz,cam.visibility])
   if(last)peak=max(peak,hz*hypot(last[0]-c.x,last[1]-c.y,last[2]-c.z))
   last=[c.x,c.y,c.z]
   frames++
  }
  assert(abs(g.floor(p)-(base+(dir>0?rise:0)))<.003)
 }
 for(let k of [0,.014,.08,.228,.397,.411,.459,.5,.565,.644,.765,.94,1,1.09]){
  const t=fraction(f,min(1,k)*f.run)
  visit(tread(f,k*f.run),+(t>=.5),base+rise*t)
  escape()
 }
}
let seats=0,cafe=0
for(const s of new Set([...world.benches.values()].flat())){
 if(!s.site.startsWith(bookName))continue
 const x=s.x-s.v*s.side*.631,z=s.z+s.u*s.side*.631
 visit([x,z],s.layer||0)
 assert.equal(w.bench,s)
 assert(w.sit())
 assert.equal(w.seat.site,s.site)
 for(let i=0;i<16;i++){
  w.aim(.393,.083*Math.cos(i*.393))
  w.stepFrame(1/60,0,0)
  const c=cam.camera
  assert(cam.active&&Number.isFinite(c.x+c.y+c.z))
 }
 w.stand()
 assert(!w.seat&&hypot(p.x-x,p.z-z)<.001)
 assert(abs(g.floor(p)-s.base)<.01)
 if(s.layer)cafe++
 escape()
 seats++
}
const patrons=world.life.crowd.static.filter(p=>hypot(p.x-q.x,p.z-q.z)<38)
assert(patrons.filter(p=>p.y>base+3).length>=17)
assert(patrons.filter(p=>p.y<base+3).length>=24)
assert(cafe>=2)
console.log({lanes,steps,frames,returns,seats,cafe,peak})
assert(peak<7.5)
assert(seats>=8)
