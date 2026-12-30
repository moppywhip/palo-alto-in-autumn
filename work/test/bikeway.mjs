import {trailX,bankCrossings,trailWidth} from '../src/trackWalk.js'
import {flights,ramps,point,polar,span} from '../src/homerPlan.js'
import {pathLevel,between} from '../src/pathPaving.js'
import {trailTrips,trailGroup,trailFrame} from '../src/trailLife.js'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data,null),g=w.nav

let samples=0,peak=0
// Sample both sides of each ramp. These turn in opposite directions,
// so checking only the centre can miss a post or a lip on the inside.
function walk(points,pad=.364,maxStep=.058){
 const [x,z]=points[0],p={x,z}
 for(let j=1;j<points.length;j++){
  const a=points[j-1],b=points[j]
  const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.123)
  for(let i=0;i<=n;i++){
   const [X,Z]=between(a,b,i/n),h=g.floor(p)
   g.move(p,X-p.x,Z-p.z)
   const rise=Math.abs(g.floor(p)-h)
   const err=Math.hypot(p.x-X,p.z-Z)
   if(rise>maxStep||err>.017||g.occupied(X,Z,pad,!!p.cut)){
    assert.fail(JSON.stringify({X,Z,err,rise,pad}))
   }
   samples++
   peak=Math.max(peak,rise)
  }
 }
}
for(const x of [0,-.883,.883])walk(Array.from({length:1339},(_,i)=>[trailX(i+56)+x,i+56]),.37)
for(const {p,rows} of ramps)for(const t of [.24,.5,.76]){
 const {C,D}=rows.at(-1)
 walk([point(p.u,0),...rows.map(r=>between(r.A,r.B,t)),between(D,C,t)])
}
for(const {p,top} of flights)walk([point(p.u,0),polar(p,p.r,.234),polar(p,top,.234)],.46,.181)
walk([point(0,0),point(span,0)])
for(const path of bankCrossings)walk(path,.374)

let ridden=0
for(const t of trailTrips()){
 let h=0
 for(let i=0;i<t.length;i+=.1){
  const [x,z]=t.at(i),v=pathLevel(x,z),y=v?.y??g.floor({x,z})
  if(g.occupied(x,z,.344,!!v?.q.lower)||i&&Math.abs(y-h)>.04||!v&&(x< -182.3||x> -180.1))
   assert.fail(JSON.stringify({i,x,z,y,h,surface:v?.q.tag}))
  h=y
  ridden++
 }
}
// Check the whole repeat including travel into the west side of the tunnel.
const crew=trailGroup({design:()=>({s:1})}),period=crew[0].period
let closest=100,fail=0,tw=null,ff=100
for(let t=0;t<period;t+=.055){
 const pts=crew.map(a=>{
  const T=t+a.off,j=Math.floor(T/a.period),u=T-j*a.period
  const s=u>=a.direct.period,q=s?a.detour:a.direct,d=q.motion(s?u-a.direct.period:u).d
  const [x,z]=q.at(d),[X,Z]=q.at(d+.316)
  return {x,z,y:Math.atan2(Z-z,X-x),d}
 })
 for(let j=0;j<pts.length;j++){
  const p=pts[j]
  for(let i=0;i<j;i++){
   const q=pts[i]
   if(Math.abs(q.z-p.z)>3)continue
   const dx=q.x-p.x,dz=q.z-p.z
   if(Math.hypot(dx,dz)>2.36)continue
   const dist=Math.hypot(dx,dz)
   const across=(Math.sin(p.y)*dx-Math.cos(p.y)*dz)
   const along= Math.cos(p.y)*dx+Math.sin(p.y)*dz
   const clearance=Math.hypot(across,Math.max(0,Math.abs(along)-1.29))
   if(dist<closest)closest=dist
   if(clearance<.796)fail++
   if(clearance<ff){ff=clearance;tw={i,j,t,p,q}}
  }
 }
}
assert.equal(crew.length,28)
assert.equal(fail,0,JSON.stringify(tw))
// Turn a bicycle across the path at the platform exit while another
// cyclist goes past. Use the tire contacts and the actual trail boundary.
const px=-230.652,pz=78.78
let wheel=4,passes=0
for(const hz of [30,60,120]){
 const prev=new Map()
 for(let i=-hz;i<hz;i++){
  trailFrame(crew,px,pz,407.96667+i/hz,(a,x,y,z,heading,speed)=>{
   if(Math.abs(z-pz)>5)return
   const old=prev.get(a)
   if(old)assert(Math.hypot(x-old[0],z-old[1])<(speed+.62)/hz)
   prev.set(a,[x,z])
   assert(Math.abs(x-trailX(z))<trailWidth&& !g.occupied(x,z,.329))
   for(const d of [-.552,0,.552]){
    const X=x+d*Math.cos(heading),Z=z+d*Math.sin(heading)
    wheel=Math.min(wheel,Math.hypot(X-px,Z-pz)-.552)
   }
   passes++
  })
 }
}
assert(passes>300&&wheel>.39,JSON.stringify({passes,wheel}))
console.log({samples,peak,ridden,period,closest,clearance:ff,passes,wheel})
