// The approach walks below Alma. Inspect actual ground and collision
// layers as well as isolated streaming sections on all three settings.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {setPrinter} from '../src/atlas.js'
import {World} from '../src/world.js'
import {Batch,projectToSegment} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {treeBase} from '../src/land.js'
import {trackX} from '../src/track.js'
import {oregonGrade,oregonCrossing,oregonLeafGrade} from '../src/caltrainOregon.js'
import {oregonProfile} from '../src/caltrainOregonPlan.js'
import {oregonCars} from '../src/caltrainHorizon.js'
import {box,overlaps} from './parkedCars.mjs'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert(data.oldPaloAlto&&data.oregon,'Bake the Oregon profiles with geo/south.py')
setPrinter(()=>[0,0,1,1])
const world=new World(data),g=world.nav
const jobs=[],counts=[0,0,0]
const add=(x,z,m,o,r)=>jobs.push([x,z,m,o,r])
oregonCrossing(add,{data:{oldPaloAlto:true}},trackX)
assert.equal(jobs.length,0)
oregonCrossing(add,{data,nav:g},trackX)
const b=new Batch()
const plaza=data.r.some(([name,,,,,,p])=>name==='Park Boulevard'&&p[p.length-1]>=3033)
let parkPaint=0,parkRoof=0,parkPoles=0,sideStops=0
let low=Infinity,slope=0,walked=0,step=0
for(let l=0;l<3;l++)for(const [x,z,m,o,r] of jobs){
 b.vi=b.ii=0
 m(b,o,l)
 counts[l]+=b.vi
 for(let i=0;i<b.vi;i++){
  const [X,Y,Z,U,V]=b.v.subarray(5*i,5*i+5)
  assert(Number.isFinite(X+Y+Z+U+V),m.name)
  assert(Math.hypot(X-x,Z-z)<=r+.15,m.name+' outside its streaming radius')
  if(o?.n&&o?.kind){
   const [dx,dy,dz]=o.n
   assert(dy>.96)
   slope=Math.max(slope,Math.hypot(dx,dz)/dy)
   low=Math.min(low,Y)
  }
 }
 if(plaza&&l===2){
  // The short diagonal branch beyond the bridge has an oblique
  // stop bar. Check the stencil's corners as well as the road centre.
  if(m.name==='sideStop'){
   assert(g.skin(x,z)!==1&&g.height(x,z)===o[1],'stop post outside verge')
   sideStops++
  }
  if(m.name==='bridge'||m.name==='mill'||m.name==='millTail'||m.name==='sideStop'){
   for(let j=0;j<b.vi;j++){
    const X=b.v[5*j],Z=b.v[5*j+2],mat=b.n[4*j+3]
    if(b.v[5*j+1]>.06||mat!==M.WHITELINE&&mat!==M.SIGN)continue
    assert(g.skin(X,Z)===1&&g.height(X,Z)===0,'paint in kerb at '+[X,Z])
    parkPaint++
   }
  }
  if(m.name==='mast'){
   assert(g.skin(x,z)!==1&&g.height(x,z)===o[5],'signal outside verge')
   parkPoles++
  }
  if(m.name==='plazaCover'){
   // The two city survey polygons form a single roof and an open
   // court. Count the upward area once, excluding rooftop equipment.
   for(let j=0;j<b.ii;j+=3){
    const p=5*b.i[j],q=5*b.i[j+1],r=5*b.i[j+2],v=b.v
    if(Math.abs(v[p+1]-11.816)>.001||v[q+1]!==v[p+1]||v[r+1]!==v[p+1])continue
    parkRoof+=((v[q+2]-v[p+2])*(v[r]-v[p])-(v[q]-v[p])*(v[r+2]-v[p+2]))/2
   }
  }
  assert(m.name!=='office','duplicate east elevation')
 }
 if(m.name==='median'){
  const [x,y,,X,Y]=o
  for(let j=0;j<b.vi;j++)if(b.n[4*j+3]===M.WHITELINE){
   const h=y+(Y-y)*(b.v[5*j]-x)/(X-x)
   assert(Math.abs(b.v[5*j+1]-h-.014)<.0001,'lane stripe off Oregon grade')
  }
 }
 for(let j=0;j<b.ii;j++)assert(b.i[j]<b.vi,m.name)
}
if(plaza){
 assert(parkPaint>=520&&parkPoles===4&&sideStops===4)
 assert(Math.abs(parkRoof-5244.52)<1,'Park Plaza roof area '+parkRoof)
 for(let z=2848;z<=3031;z+=.35)for(const d of [-4.42,-2.08,2.08,4.42]){
  const x=-307.42+.0863*(z-2848)+d
  assert(g.skin(x,z)===1&&g.height(x,z)===0,'missing pavement south of Sheridan at '+[x,z])
 }
}
assert(low< -7.45&&low> -7.7)
assert(slope<.092)
assert(counts[0]>10000&&counts[2]>counts[0])
assert.equal(oregonGrade(null,-176,2617),null)
assert.equal(oregonGrade(data.oregon,-154,2699),null)
assert.equal(g.skin(-154,2699),1)
assert.equal(g.floor({x:-154,z:2699}),0)
assert(g.inside(-203.86,2703.49))
// The old cap crossed Park at z2746 and generated a sidewalk and
// street trees on the through lane. Trace both carriageways through
// that exact seam, then follow the deck to the two offset junctions.
const trunks=data.t.filter(([x,z])=>x< -300&&x> -332&&z>2738&&z<2865)
for(let i=0;i<=432;i++){
 const z=2740+i*.25,x=-317.16+.0851*(z-2740)
 for(const u of [-5.36,-2.12,0,2.12,5.36]){
  const a=x+u
  assert.equal(g.skin(a,z),1,'missing Park Boulevard at '+[a,z])
  assert.equal(g.height(a,z),0)
  assert(!g.occupied(a,z,.348),'obstruction on Park at '+[a,z])
  if(z>=2794&&z<2830)assert.equal(oregonLeafGrade(g,a,z),null)
 }
 for(const [X,Z,,,w,d]of trunks){
  const distance=Math.hypot(x-X,z-Z)
  assert(distance>6.79+d/2,'tree on Park Boulevard at '+[X,Z])
 }
}
assert(oregonLeafGrade(g,-175.31,2741.85)< -6.8,'equipment pad should be behind the lower shoulder')
assert(oregonLeafGrade(g,-326.9,2820)< -4.8,'lower roadway ends before Park Boulevard')
// The diagonal continues west under Park, then rises to meet the
// original survey. Check the roadside grade as well as the median,
// including both joins with the ramps and the old x = -353 seam.
for(let i=1;i<oregonProfile.main.length;i++){
 const [x,n,a,b,s,y]=oregonProfile.main[i-1]
 if(x>=-330)break
 const [X,N,A,B,S,Y]=oregonProfile.main[i]
 const steps=Math.ceil((X-x)/.32)
 for(let k=0;k<=steps;k++){
  const t=k/steps,lerp=(p,q)=>p+(q-p)*t
  const u=lerp(x,X),h=lerp(y,Y)
  for(const z of [lerp(n+a,N+A)/2,lerp(a+b,A+B)/2,lerp(b+s,B+S)/2]){
   const grade=oregonLeafGrade(g,u,z)
   assert(grade!=null&&Math.abs(grade-h)<.002,'gap in westbound cut '+[u,z])
   assert.equal(g.skin(u,z),0,'flat pavement covers the cut '+[u,z])
  }
 }
}
for(const [x,z,h] of [[-386,2884,-.934],[-385.21,2895,-.258],[-380.4,2899.79,-.058],
 [-410.52,2853.48,-.301],[-381.1,2845,-1.476],[-420,2853.48,-.038]]){
 const grade=oregonLeafGrade(g,x,z)
 assert(grade!=null&&Math.abs(grade-h)<.01,'missing lower ramp '+[x,z])
}
for(let k=-20;k<=20;k++){
 const x=-353+k*.043
 for(const [z,kind] of [[2790.91,2],[2798.6,1],[2806.1,2],[2825.19,2],
  [2859.53,2],[2895.95,2],[2901.91,1]])
  assert.equal(g.skin(x,z),kind,'Sheridan or Page Mill seam '+[x,z])
}
assert(g.occupied(-358,2830,.28),'unguarded corner above Oregon')
for(const [x,z,dx,dz] of [[-360.04,2829.1,.06,.023],[-359.7,2828,.05,.06]]){
 const p={x,z}
 assert.equal(g.skin(x,z),2)
 for(let j=0;j<87;j++){
  const h=g.floor(p)
  g.move(p,dx,dz)
  assert(Math.abs(g.floor(p)-h)<.04&&!g.occupied(p.x,p.z,.255))
 }
 assert(p.x>-358.3&&p.z<=2829.65,'walk escaped the upper guard '+[p.x,p.z])
}
const cars=world.life.list.filter(([x,z])=>x< -199&&x> -302&&z>2766&&z<2905)
const bodies=cars.map(box)
assert(oregonCars.length>20)
for(const [i,c] of oregonCars.entries()){
 const car=box(c),{x,z,l,w,f}=car
 assert(cars.includes(c)&&g.inside(x,z),'missing office parking space '+i)
 for(const u of [-.5,0,.5])for(const v of [-.5,0,.5]){
  const [a,,b]=f.p(u*l,0,v*w)
  assert.equal(g.skin(a,b),6,'office parking crosses curb at '+[a,b])
  assert(Math.abs(g.height(a,b)-car.y)<.01)
 }
 for(const [j,other] of bodies.entries())if(cars[j]!==c)
  assert(!overlaps(car,other,.21),'two cars share space at '+[x,z])
}
for(const side of ['north','west'])for(const f of [.31,.5,.69]){
 const points=[]
 for(const [a,b,c,d] of oregonProfile[side]){
  const x=a+(c-a)*f,z=b+(d-b)*f
  if(!points.length){
   // Start on the ungraded street to catch a raised turf strip or kerb
   // across a ramp mouth. The first metre must remain at street height.
   const k=(side==='north'?1.12:-1.12)/Math.hypot(d-b,c-a)
   points.push([x-(d-b)*k,z+(c-a)*k])
  }
  if(z>2644){
   const [u,v]=points.at(-1)
   points.push([u+(x-u)*(2643.94-v)/(z-v),2643.94])
   break
  }
  points.push([x,z])
 }
 for(const path of [points,points.slice().reverse()]){
  const [x,z]=path[0],p={x,z}
  for(let k=1;k<path.length;k++){
   const [a,c]=path[k-1],[X,Z]=path[k],n=Math.ceil(Math.hypot(X-a,Z-c)/.093)
   for(let j=1;j<=n;j++){
    const y=g.floor(p)
    g.move(p,(X-a)/n,(Z-c)/n)
    const err=Math.hypot(p.x-a-(X-a)*j/n,p.z-c-(Z-c)*j/n)
    const msg=side+' ramp at '+p.x.toFixed(3)+', '+p.z.toFixed(3)
    assert(err<.002,msg)
    assert(!g.occupied(p.x,p.z,.362)&&!g.inside(p.x,p.z),msg)
    assert.equal(g.skin(p.x,p.z),1,msg)
    const height=g.floor(p)
    step=Math.max(step,Math.abs(height-y))
    assert(Math.abs(height-y)<.01,msg+' step '+(height-y))
    if(p.z>2643.74)assert(height< -2.7,msg)
    walked++
   }
  }
 }
}
for(const [x,,z,X,,Z,covered] of data.oregon.walls){
 if(covered||Math.min(z,Z)>2644)continue
 assert(g.occupied((x+X)*.5,(z+Z)*.5,.144),'unguarded drop at '+x+', '+z)
}
// Cross Oregon Avenue from the curved north walk to the triangular
// island. The opening must fit walkers shoulder to shoulder as well.
const corner=[[-151.204,2595.781],[-152.737,2597.412],[-152.39,2608.722],[-152.223,2611.334]]
let toe=0
for(const u of [-.447,0,.447]){
 const p={x:corner[0][0]+u,z:corner[0][1]}
 for(let i=1;i<corner.length;i++){
  const [x,z]=corner[i-1],[X,Z]=corner[i]
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.048)
  for(let j=1;j<=n;j++){
   const y=g.floor(p)
   g.move(p,(X-x)/n,(Z-z)/n)
   const h=g.floor(p)
   assert(!g.occupied(p.x,p.z,.355))
   if(p.z>2598.32&&p.z<2608.33)assert(Math.abs(h)<.009)
   toe=Math.max(toe,Math.abs(y-h))
  }
  assert(Math.hypot(p.x-X-u,p.z-Z)<.002)
 }
}
assert(toe<=.029,'abrupt step crossing Oregon Avenue')
// No suspended surface paint or projected junction stripes over a cut.
let paint=0,paired=0
for(const cell of world.blocks.values()){
 if(cell.x+cell.extra< -232||cell.x-cell.extra> -75||cell.z+cell.extra<2535||cell.z-cell.extra>2693)continue
 const {vi,v,n}=world.emit(cell,2)
 for(let j=0;j<vi;j++){
  if(n[4*j+3]!==M.WHITELINE)continue
  const x=v[5*j],y=v[5*j+1],z=v[5*j+2]
  if(x< -196||x> -104||z<2575||z>2644)continue
  paint++
  const h=oregonGrade(data.oregon,x,z)
  if(h!=null)assert(Math.abs(y-h)<.04,'stray line at '+[x,y,z])
  if(x> -155.13&&x< -150.26&&z>2600&&z<2609)paired++
  if(x> -169&&x< -157&&z>2596&&z<2614)assert(y<.022,'extra Alma crossing')
 }
}
assert(paint>15&&paired>=8)
for(const [x,z,X,Z] of [[-173.692,2567.16,-170.07,2566.85],[-149.733,2632.48,-153.35,2632.74]]){
 assert(g.occupied(x,z,.084))
 assert(world.light.lamps.some(([u,v,h,k])=>Math.hypot(u-X,v-Z)<.035&&h>9&&k>.62))
}
// Even distant trees drop leaves onto a lower road instead of the
// continuation of the upper bank. Check the small, individually
// modelled leaves as well as the wider clumps at middle distance.
let leaves=0
for(const t of data.t){
 if(t[0]< -438||t[0]> -19||t[1]<2568||t[1]>2920)continue
 for(const l of [1,2]){
  b.vi=b.ii=0
  treeBase(b,t,l,g)
  for(let j=0;j<b.vi;j++){
   const mat=b.n[4*j+3]
   if(mat!==M.LITTER&&mat<99)continue
   const x=b.v[5*j],y=b.v[5*j+1],z=b.v[5*j+2],h=oregonLeafGrade(g,x,z)
   if(h!=null&&h<-.39){
    // A leaf resting on the upper bank can overlap the 272 mm cap.
    if(y-h>=.155)assert(data.oregon.walls.some(([u,,v,U,,V,covered])=>{
     const [X,Z]=projectToSegment(x,z,u,v,U,V)
     return !covered&&Math.hypot(x-X,z-Z)<=.136
    }),'floating leaf above Oregon at '+[x,y,z])
    leaves++
   }
  }
 }
}
assert(leaves>70)
console.log('Oregon Expressway checks',{counts,low,slope,walked,step,toe,paint,leaves,parkPaint,parkRoof})
