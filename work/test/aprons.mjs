import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {apron,aprons,connection,grade} from '../src/aprons.js'
import {Batch,Frame,inside,projectToSegment,bounds} from '../src/mesh.js'
import {box} from './parkedCars.mjs'
import {World} from '../src/world.js'
import {onRamp} from '../src/crosswalk.js'
// Moving an otherwise identical curb's tile boundary across a driveway
// must not narrow it, shift the ramp or move a piece to the other tile.
function splitGutter(offset,reverse,tilt=0,walk=()=>1.74){
 const paths=[[-13,0,offset,0],[offset,0,12,tilt]]
 if(reverse)paths.reverse()
 const ground={
  city:{k:paths,s:[[0,[-14,0,13,0,13,8,-14,8]]]},
  drives:[-6,0,7].map((x,i)=>({id:i+1,f:new Frame(null,x,5,Math.PI),drive:[0,0,i===1?5.4:3],ds:5})),
  occupied:()=>false,acrossLanding:()=>false,skin:(x,z)=>z<0?1:z>walk(x)?2:0
 }
 aprons(ground,()=>{})
 return ground
}
for(const offset of [-2.1,-.36,0,.49,2.5]){
 for(const reverse of [true,false]){
  const {aprons:ramps,curbCuts:cuts}=splitGutter(offset,reverse)
  const mid=ramps.find(a=>a[7]===2)
  assert.equal(ramps.length,3)
  assert(mid&&Math.abs(mid[0])<.001&&mid[4]>2.91)
  if(reverse)cuts.reverse()
  assert.equal(cuts[0].length,2)
  assert.equal(cuts[1].length,2)
  assert(Math.abs(cuts[0][1].at(-2)+mid[4])<.001)
  assert(Math.abs(cuts[1][0][0]-mid[4])<.001)
 }
}
assert(!splitGutter(0,false,.3).aprons.some(k=>k[7]===2),'opening bent around a corner')

// The lawn narrows where the path curves by the gabled garage on
// Castilleja. The grade must end just before the nearest sidewalk edge.
const bend=walk=>splitGutter(1.715,true,0,walk).aprons.find(k=>k[7]===2)
const angled=bend(x=>1.72+.037*x)
assert(angled&&angled[10]&&angled[4]>2.91)
assert(angled[10]<1.62&&angled[5]>1.82)
for(const a of [-2.5,0,2.5])
 assert.equal(grade(angled,a,angled[10]),grade(angled,a,angled[5]))
assert(!bend(x=>1.72+.13*x),'missed sharp sidewalk turn')
assert(!bend(x=>x>.23&&x<.84?4:1.72+.037*x),'gap in walk')

const d=JSON.parse(readFileSync('geo/world.json')),world=new World(d,null),nav=world.nav
const {abs,hypot}=Math
const served=nav.drives.filter(a=>connection(a.drive)),shared=nav.aprons.filter(k=>k[9])
assert(served.length>.85*nav.drives.length)
assert(shared.length>40)
// The ramp tables index the original ground tiles. Deleting a lot from
// the array can silently relocate hundreds of sidewalk and grass patches,
// even where the floor used for walking still seems correct.
for(const [i,sections]of Object.entries(d.cutwalk)){
 const [a,b,A,B]=bounds(d.s[i][1])
 for(const [,ring]of sections){
  const [x,z,X,Z]=bounds(ring)
  assert(x<A+.04&&X>a-.04&&z<B+.04&&Z>b-.04,
   'surface '+i+' has a ramp on a different tile at '+[x,z])
 }
}
let stepped=0
const curb=nav.curbCuts.flat().map(p=>[p,...bounds(p)])
const grass=nav.groundCuts.flat().filter(p=>p[0]===0).map(p=>[p,...bounds(p[1])])
const near=(x,z,r)=>([,a,b,c,d])=>x>a-r&&x<c+r&&z>b-r&&z<d+r
const b=new Batch()
// The three short cuts at Willow Place end on the surveyed sidewalk,
// about half a metre inside the curb. The residential ramps run deeper.
const narrow=new Map([[57438,.542],[57487,.541],[2200677,.54]])
for(let k of nav.aprons){
 let [x,z,u,v,w,len,taper,id]=k
 let point=(a,t)=>[x+a*u-t*v,z+a*v+t*u]
 assert(abs(u*u+v*v-1)<1e-9)
 if(len<=1.08){
  assert(d.surveyedAprons.includes(k),'short unsurveyed ramp at '+id)
  assert.equal(len,narrow.get(id),'depth at '+id)
  assert.equal(nav.skin(...point(0,len+.09)),2,'missing walk at '+id)
  narrow.delete(id)
 }else assert(len<2.4)
 assert(grade(k,w+.01,len/2)===null)
 const earth=grass.filter(near(x,z,w+len)),rim=curb.filter(near(x,z,w+.01))
 for(let a of [-w+.012,-w+.164,-w+taper,-.976,0,.976,w-taper,w-.164,w-.012]){
  let [i,j]=point(a,0)
  for(let [p] of rim)for(let t=2;t<p.length;t+=2){
   const [I,J]=projectToSegment(i,j,p[t-2],p[t-1],p[t],p[t+1])
   assert(hypot(i-I,j-J)>.009,'high curb at '+id)
  }
  let last=0
  for(let t=-.08;t<len;t+=.11){
   const [X,Z]=point(a,t),y=grade(k,a,t)
   assert(abs(onRamp(k,X,Z)-y)<1e-6)
   assert(y>=last-.00001&&y<=.141)
   assert(abs(nav.height(X,Z)-y)<1e-6,`apron ${id} at (${X}, ${Z}) expected ${y}, measured ${nav.height(X,Z)}`)
   assert(abs(nav.floor({x:X,z:Z})-y)<1e-6,'floor discrepancy at '+id)
   assert(nav.acrossLanding(X,Z,0))
   if(t>.11&&y<.106)for(let [p]of earth)assert(!inside(X,Z,p[1])||p.slice(2).some(h=>inside(X,Z,h)),'grass over apron at '+id)
   stepped++
   last=y
  }
 }
 for(let level=0;level<3;level++){
  b.vi=b.ii=0;apron(b,k,level)
  assert(b.vi>=30&&b.ii%3===0)
  assert(b.v.subarray(0,b.vi*5).every(Number.isFinite))
  for(let i=0;i<b.vi;i++)assert(b.n[i*4+1]>=0,'inverted face at '+id)
 }
}
assert.equal(narrow.size,0,'missing Willow Place apron')
const endOfLane=nav.aprons.find(p=>p[7]===50444)
assert(endOfLane&&abs(endOfLane[0]+36.779)<.08&&abs(endOfLane[1]-848.98)<.08)
assert(endOfLane[4]-endOfLane[6]>2.7)
const double=nav.aprons.find(p=>p[7]===50616)
assert(double&&abs(double[0]-47.609)<.08&&abs(double[1]-848.98)<.08)
assert(double[4]-double[6]>2.418)
// A parked bumper can still cover the lowered strip when the vehicle
// centre clears the house's recorded drive. Project both ends onto
// the actual curb axis, including vehicles parked at a slight angle.
let edges=0
for(const row of world.life.list){
 if(row[5]!==0)continue
 const car=box(row)
 for(const cut of nav.aprons){
  if(abs(cut[0]-car.x)>cut[4]+4||abs(cut[1]-car.z)>cut[4]+4)continue
  const [x,z,u,v,w]=cut
  if(abs((car.z-z)*u-(car.x-x)*v)>2.56)continue
  const [mid,radius]=car.limits(u,v)
  const gap=abs(mid-x*u-z*v)-radius-w
  assert(gap>.239,`car at ${car.x}, ${car.z} leaves ${gap}m at curb ${cut[7]}`)
  edges++
 }
}
assert(edges>50)
console.log({slopes:nav.aprons.length,shared:shared.length,driveways:served.length,stepped,edges})

