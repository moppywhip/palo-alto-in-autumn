// Both outer aisles, both pairs of doors and every open sample on the
// raked floor. Confirm that the audience watches the correct short.
import assert from 'node:assert/strict'
import {d,w,g,walk,report,height} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {aq,screenings,moviegoers,cinemaHeight} from '../src/aquariusPlan.js'

const {hypot,abs,min,max,ceil,cos,sin}=Math
const names=new Set(),doors=[],triangles=[],b=new Batch()
setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})
const rec=d.b.find(r=>r[0]===59627)
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 building(b,rec,l)
 triangles.push(b.ii/3)
 const hinges=new Set(),movie=[[],[]]
 for(let i=0;i<b.vi;i++){
  let [x,y,z,u,v]=b.v.subarray(i*5,i*5+5),m=b.n[i*4+3]
  assert(Number.isFinite(x+y+z+u+v))
  assert(m<50||m>57,'stock shop image')
  if(m===M.HILLS||m===M.ORCHARD)movie[m===M.HILLS?0:1].push([x,y,z])
  if(abs(u)>2048&&v>2048){
   const X=abs(u)-4096,Z=v-4096
   hinges.add(Z)
   if(l===2)doors.push([X,Z,x-X,z-Z,Math.sign(u)])
  }else{
   const h=y-height(x,z)
   if(h>.19&&h<1.948)assert(g.inside(x,z)||g.occupied(x,z,.221),'fixture at '+[x,y,z])
  }
 }
 assert.equal(hinges.size,4)
 for(let [i,q]of movie.entries()){
  assert.equal(q.length,4)
  for(let [x,y,z]of q){
   assert(abs(x-aq.x+aq.screen)<.001)
   assert(abs(abs(y-2.621)-1.521)<.001)
   assert(abs(abs(z-aq.z+(i?1:-1)*aq.centre)-2.999)<.001)
  }
 }
}
for(let name of ['autumnFilm0','autumnFilm1','AQUARIUS','430 kiosk tickets','430 wave seal','430 changeable','430 foods 0','430 foods 2','430 candy 0','430 theatre 2','430 theatre 1'])assert(names.has(name),name)
const room=rooms.findIndex(r=>r.name==='Landmark Aquarius Theatre')
assert(room>0)
const audience=[],seats=[0,0],watching=[0,0]
moviegoers((f,x,z,a,k)=>{
 const q=f.sub(x,z,a)
 const r=w.life.crowd.patrons.find(v=>hypot(v.x-q.x,v.z-q.z)<.001&&abs(v.a-q.a)<.001)
 assert(r&&roomAt(r.x,r.z)===room)
 for(let other of audience)assert(hypot(other.x-r.x,other.z-r.z)>.58)
 assert(g.inside(r.x,r.z)||g.occupied(r.x,r.z,.073))
 assert(abs(height(r.x,r.z)+(k===4?.329:0)-r.y)<.002,'floating guest')
 if(!k)assert(abs(cos(r.a)+1)<.0001,'viewer not facing screen')
 audience.push(r)
})
screenings(null,null,(q,s,i,j,k)=>{
 const side=s<0?0:1
 seats[side]++
 assert(g.inside(q.x,q.z))
 assert(abs(q.y-height(q.x,q.z))<.001)
 if(k==='m'){
  watching[side]++
  assert(audience.some(a=>hypot(a.x-q.x,a.z-q.z)<.027))
 }
})
assert.deepEqual(seats,[79,108])
assert(watching[0]>=12&&watching[1]>=12)
assert.equal(audience.length,watching[0]+watching[1]+9)
let clear=9
for(let x=-13;x<-9.846;x+=.067)for(let z=-82.229;z<-77.08;z+=.038){
 if(g.inside(x,z)||g.occupied(x,z,.287))continue
 for(let [u,w,a,b,d]of doors){
  let v=min(1,max(0,(hypot(x-u,z-w)-2.775)/2.249)),r=d*(1-v*v*(3-2*v))*1.559
  clear=min(clear,hypot(x-u-a*cos(r)-b*sin(r),z-w-b*cos(r)+a*sin(r)))
 }
}
assert(clear>.255&&clear<.49,'glass clearance '+clear)
walk([[-7.792,-87.323],[-7.792,-71.488]])
for(let s of [-1,1]){
 const z=aq.z-s*aq.door,aisle=aq.z-s*6.417
 walk([[-7.792,z],[-12.941,z],[-12.941,aq.z-s*4.274],[-13.91,aq.z-s*4.736],
       [-13.94,aq.z-s*6.048],[-14.406,aq.z-s*6.048],[-17.759,aq.z-s*6.048],[-18.54,aisle],[-37.69,aisle],[-38.821,aq.z-s*5.482],[-38.821,aq.z-s*.733]])
}
report()
let count=0
const auto=new Walker(w),planner=auto.planner
const [X,Z,W,H]=aq.grid
for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 let x=X+roomStep*i,z=Z+roomStep*j
 if(roomAt(x,z)!==room||g.inside(x,z)||g.occupied(x,z,.287))continue
 count++
 assert.equal(height(x,z),cinemaHeight(x,z))
 const p=planner.fromStore([x,z],room)
 assert(p&&roomAt(...p.at(-1))===-1,'trapped in cinema '+[x,z])
 if(!g.occupied(x,z,.317))assert(planner.exits[room][i+j*W],'disconnected '+[x,z])
 let a={x,z}
 for(let [u,v]of p.slice(1)){
  let n=ceil(hypot(u-a.x,v-a.z)/.071),dx=(u-a.x)/n,dz=(v-a.z)/n
  for(let k=0;k<n;k++){
   const h=g.floor(a)
   g.move(a,dx,dz)
   assert(abs(h-g.floor(a))<.045)
  }
  assert(hypot(a.x-u,a.z-v)<.046,'blocked path '+[x,z,u,v,a.x,a.z])
 }
}
assert(count>7400)
for(let [x,z]of [[-39.417,-83.35],[-27.695,-86.078],[-36.241,-73.173],[-38.56,-77.055]]){
 auto.go({x,z,a:0,b:0})
 assert.equal(auto.place,'Landmark Aquarius Theatre')
 assert(auto.guide(8))
 let n=0
 while(!auto.trail.finished&&n++<23607){
  auto.trail.advance(g,auto.p,.153)
  assert(auto.trail.stalled<1.1,'route to Paly blocked')
 }
 assert(auto.trail.finished)
}
console.log({triangles,seats,watching,count,clear})

// Test both perspectives and all candidate seats, from the back row to
// the apron. A route or a jump must never leave the lens inside a chair.
const visitor=new Walker(w)
const openSeats=new Set()
screenings(null,null,(q,s,i,j,c)=>{
 if(c!=='m')openSeats.add([s,i,j].join('/'))
})
for(let side of [-1,1])for(let enabled of [false,true]){
 visitor.follow.enabled=enabled
 for(let depth=8;depth<=30;depth+=.5){
  visitor.go({x:aq.x-depth,z:aq.z-side*6.26,a:Math.PI,b:0})
  const {x,z}=visitor.p
  assert.equal(visitor.auditorium,side)
  assert(visitor.sit())
  visitor.stepFrame(1/60,0,0,false)
  const {camera:v}=visitor.follow
  assert(!visitor.follow.active)
  assert(openSeats.has([side,v.row,v.col].join('/')))
  assert(v.fov>=28&&v.fov<=61)
  assert(abs(v.y-cinemaHeight(v.x,v.z)-1.218)<.002)
  const projection=v.z+sin(v.a)*(aq.x-aq.screen-v.x)/cos(v.a)
  assert(abs(projection-aq.z+side*aq.centre)<.01)
  visitor.aim(3.3,-1.4)
  assert.equal(visitor.p.a,Math.PI)
  visitor.stepFrame(1/60,0,0,false)
  visitor.sit()
  visitor.stepFrame(1/60,0,0,false)
  assert.equal(visitor.follow.active,enabled)
  assert.equal(visitor.p.x,x)
  assert.equal(visitor.p.z,z)
  visitor.sit()
  visitor.stepFrame(.02,0,1,false)
  assert(!visitor.seat)
 }
 visitor.sit()
 visitor.go(0)
 assert(!visitor.seat&&!visitor.sit())
}
