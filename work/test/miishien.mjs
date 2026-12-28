// 326's dining tables, double doors and outdoor apron, the sealed shops at
// 328 and 338, and all collision-free routes from the noodle room to Paly.
import assert from 'node:assert/strict'
import {d,w,g,walk,report,height} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {miishien,diningPlan,noodleGuests} from '../src/miishienPlan.js'

const {hypot,abs,min,max,ceil,cos,sin}=Math
const names=new Set(),doors=[],triangles=[],b=new Batch()
setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})
const rec=d.b.find(r=>r[0]===59385)
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 building(b,rec,l)
 triangles.push(b.ii/3)
 const hinges=new Set(),bands=[0,0,0,0]
 for(let i=0;i<b.vi;i++){
  let [x,y,z,u,v]=b.v.subarray(i*5,i*5+5),m=b.n[i*4+3]
  assert(Number.isFinite(x+y+z+u+v))
  assert(m<50||m>57,'stock shop image')
  if(z>29||x<228||x>251)continue
  if(m===78){
   assert.equal(b.n[4*i+1],0,'structural glass normal')
   if(x<234.089&&y>3.11&&z>12.39)bands[0]++
   if(x>234.115&&x<238.152&&y>3.11&&z<11.625)bands[1]++
   if(x>239&&x<241.917&&y>3.102&&z>12.384)bands[2]++
   if(x>242.942&&x<248.747&&y>4.547&&z>12.592)bands[3]++
  }
  if(abs(u)>2048&&v>2048){
   const X=abs(u)-4096,Z=v-4096
   hinges.add(X)
   if(l===2)doors.push([X,Z,x-X,z-Z,Math.sign(u)])
  }else{
   const h=y-height(x,z)
   if(h>.191&&h<1.965)assert(g.inside(x,z)||g.occupied(x,z,.228),'fixture at '+[x,y,z])
  }
 }
 assert.equal(hinges.size,2,'door hinge count')
 assert(bands.every(b=>b>1),'missing upper light in '+bands)
}
for(let k of ['326','AUNTEA JENNY','328 tea wrap','328 tea figure','338 tenant','575 ultramarine mosaic','575 walnut curl relief','575 ceiling birds','575 waiting','rice-tiger','正宗云南过桥米线'])assert(names.has(k),k)
assert(!names.has('lease338'))
const patrons=[],room=rooms.findIndex(r=>r.name==='575 Miishien')
assert(room>0)
noodleGuests((f,x,z,a)=>{
 const q=f.sub(x,z,a)
 const p=w.life.crowd.patrons.find(v=>hypot(v.x-q.x,v.z-q.z)<.001&&abs(v.a-q.a)<.001)
 assert(p&&roomAt(p.x,p.z)===room,'mismatched visitor '+[q.x,q.z])
 assert(g.occupied(p.x,p.z,.096)||g.inside(p.x,p.z))
 assert.equal(p.y,f.y)
 for(let v of patrons)assert(hypot(v.x-p.x,v.z-p.z)>.548,'person clipping '+[p.x,p.z,v.x,v.z])
 patrons.push(p)
})
let seats=0,heads=0,soups=0
diningPlan(null,null,(q,c)=>{
 seats++
 if(!c)return
 heads++
 const p=patrons.find(a=>hypot(a.x-q.x,a.z-q.z)<.001)
 assert(p)
 if(c>0){
  assert(p.k>=52&&p.k<=63,'diner is missing chopsticks')
  const [x,,z]=q.p(0,.912,.424)
  assert(hypot(x-p.x-.424*cos(p.a),z-p.z-.424*sin(p.a))<.001)
  soups++
 }
})
assert.equal(patrons.length-heads,5)
assert.equal(seats,46)
assert(heads>=31&&soups>=26)
const auto=new Walker(w),planner=auto.planner
const x0=miishien.x-miishien.door,z0=miishien.z
let clear=9,count=0
for(let x=x0-1.937;x<x0+1.944;x+=.021)for(let z=z0-1.964;z<z0+.825;z+=.026){
 if(g.inside(x,z)||g.occupied(x,z,.287))continue
 for(let [u,w,a,b,d]of doors){
  let v=min(1,max(0,(hypot(x-u,z-w)-2.775)/2.249)),r=d*(1-v*v*(3-2*v))*1.559
  clear=min(clear,hypot(x-u-a*cos(r)-b*sin(r),z-w-b*cos(r)+a*sin(r)))
 }
}
assert(clear>.257&&clear<.485,'moving glass clearance '+clear)
const [X,Z,W,H]=miishien.grid
for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 let x=X+roomStep*i,z=Z+roomStep*j
 if(roomAt(x,z)!==room||g.inside(x,z)||g.occupied(x,z,.287))continue
 count++
 assert.equal(height(x,z),miishien.y)
 const p=planner.fromStore([x,z],room)
 assert(p&&roomAt(...p.at(-1))===-1,'trapped in restaurant '+[x,z])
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
console.log({triangles,count,clear,seats,heads,soups})
assert(count>1144)
walk([[210.128,10.095],[245.948,10.095],[245.948,12.146]])
walk([[240.44,10.17],[240.44,11.951]])
walk([[x0,10.28],[x0,13.676],[235.119,14.382],[235.119,24.979],[232.957,24.979],[232.957,15.041]])
walk([[x0,10.28],[x0,13.017],[231.679,13.027],[231.658,13.672]])
for(let [x,z]of [[235.097,14.617],[233.043,17.591],[235.114,24.922],[232.882,23.972]]){
 auto.go({x,z,a:0,b:0})
 assert.equal(auto.place,'575 Miishien')
 assert(auto.guide(8))
 let n=0
 while(!auto.trail.finished&&n++<23607){
  auto.trail.advance(g,auto.p,.153)
  assert(auto.trail.stalled<1.1,'route to Paly blocked')
 }
 assert(auto.trail.finished)
}
report()
