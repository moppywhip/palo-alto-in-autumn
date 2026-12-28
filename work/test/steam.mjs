import assert from 'node:assert/strict'
import {d,w,g,walk,report,height} from './eastWalks.js'
import {Walker} from '../src/walker.js'
import {Batch} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {building} from '../src/block.js'
import {rooms,roomAt,roomStep} from '../src/rooms.js'
import {steam,tables209,guests209} from '../src/steamPlan.js'
import {dining} from '../src/pose.js'
const {abs,hypot,min,max,sin,cos,ceil}=Math
const triangles=[],doors=[],b=new Batch(),names=new Set()
setPrinter(id=>{names.add(id.split('/')[0]);return [0,0,1,1]})
const rec=d.b.find(r=>r[0]===1002)
for(let l=0;l<3;l++){
 b.vi=b.ii=0
 building(b,rec,l)
 triangles.push(b.ii/3)
 const hinges=new Set()
 for(let i=0;i<b.vi;i++){
  const [x,y,z,u,v]=b.v.subarray(i*5,i*5+5),m=b.n[i*4+3]
  assert(Number.isFinite(x+y+z+u+v))
  assert(m<50||m>57,'stock shop image')
  if(x>30.745||z< -31)continue
  if(abs(u)>2048&&v>2048){
   const X=abs(u)-4096,Z=v-4096
   hinges.add(X)
   if(l===2)doors.push([X,Z,x-X,z-Z,Math.sign(u)])
  }else if(y>.352&&y<2.11){
   assert(g.inside(x,z)||g.occupied(x,z,.201),'unprotected fixture at '+[x,y,z])
  }
 }
 assert.equal(hinges.size,1,'west entrance hinge')
}
assert(names.has('steam209.menu'))
// Approach the central pair of locked doors at 219. The flanking panes
// and both glass returns should stop the walker on each side.
for(let z of [-11.42,-11.79,-12.12]){
 assert(!g.occupied(39.01,z,.25)&&!g.inside(39.01,z))
 for(let s of [-1,1])assert(g.occupied(39.01+s*1.48,z,.24)||g.inside(39.01+s*1.48,z))
}
assert(g.occupied(39.01,-12.667,.205)||g.inside(39.01,-12.667))
const patrons=[]
guests209((q,x,z,a,p,k)=>{
 const v=q.sub(x,z,a)
 const actor=w.life.crowd.patrons.find(t=>hypot(v.x-t.x,v.z-t.z)<.001&&abs(v.a-t.a)<.001)
 assert(actor&&actor.k===k&&actor.act===p&&actor.y===v.y)
 assert(g.inside(v.x,v.z)||g.occupied(v.x,v.z,.132))
 for(let t of patrons)assert(hypot(t.x-v.x,t.z-v.z)>.594,'overlap '+[v.x,v.z,t.x,t.z])
 patrons.push(v)
})
let seats=0,plates=0
tables209(null,null,(q,k,i)=>{
 seats++
 if(k>0){
  const a=w.life.crowd.patrons.find(t=>hypot(t.x-q.x,t.z-q.z)<.001)
  assert(a.k>=52&&a.k<=63&&a.act===dining)
  const [x,,z]=q.p(0,.912,.424)
  assert(hypot(x-a.x-.424*cos(a.a),z-a.z-.424*sin(a.a))<.001)
  plates++
 }
})
assert.equal(seats,55)
const auto=new Walker(w),planner=auto.planner
const x0=steam.x+steam.door,z0=steam.z-steam.recess
const room=rooms.findIndex(r=>r.name==='Steam')
let clear=9,count=0

for(let x=x0-1.937;x<x0+1.944;x+=.021)for(let z=z0-1.964;z<z0+.825;z+=.026){
 if(g.inside(x,z)||g.occupied(x,z,.287))continue
 for(let [u,w,a,b,d]of doors){
  let v=min(1,max(0,(hypot(x-u,z-w)-2.775)/2.249)),r=d*(1-v*v*(3-2*v))*1.559
  clear=min(clear,hypot(x-u-a*cos(r)-b*sin(r),z-w-b*cos(r)+a*sin(r)))
 }
}
assert(clear>.257&&clear<.485,'moving glass clearance '+clear)
const [X,Z,W,H]=steam.grid
for(let i=0;i<W;i++)for(let j=0;j<H;j++){
 let x=X+roomStep*i,z=Z+roomStep*j
 if(roomAt(x,z)!==room||g.inside(x,z)||g.occupied(x,z,.287))continue
 count++
 assert.equal(height(x,z),steam.y)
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
console.log({triangles,count,clear,seats,guests:patrons.length,plates})
assert(count>985)
walk([[x0,-10.3],[x0,-14.33],[27.155,-14.33],[27.155,-24.733],[26.852,-25.166]])
walk([[x0,-10.23],[x0,-14.441],[27.405,-14.516],[27.405,-19.618]])
// Also approach from Oklava and traverse the full 219 showroom.
walk([[21.25,-10.039],[x0,-10.039],[x0,-14.618],[27.122,-14.618],[27.122,-24.613]])
walk([[25.557,-10.11],[46.893,-10.124]])
report()
