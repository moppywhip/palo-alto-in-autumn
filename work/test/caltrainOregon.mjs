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

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert(data.oldPaloAlto&&data.oregon,'Bake the Oregon profiles with geo/south.py')
setPrinter(()=>[0,0,1,1])
const world=new World(data),g=world.nav
const jobs=[],counts=[0,0,0]
const add=(x,z,m,o,r)=>jobs.push([x,z,m,o,r])
oregonCrossing(add,{data:{oldPaloAlto:true}},trackX)
assert.equal(jobs.length,0)
oregonCrossing(add,{data},trackX)
const b=new Batch()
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
 if(m.name==='median'){
  const [x,y,,X,Y]=o
  for(let j=0;j<b.vi;j++)if(b.n[4*j+3]===M.WHITELINE){
   const h=y+(Y-y)*(b.v[5*j]-x)/(X-x)
   assert(Math.abs(b.v[5*j+1]-h-.014)<.0001,'lane stripe off Oregon grade')
  }
 }
 for(let j=0;j<b.ii;j++)assert(b.i[j]<b.vi,m.name)
}
assert(low< -7.45&&low> -7.7)
assert(slope<.092)
assert(counts[0]>10000&&counts[2]>counts[0])
assert.equal(oregonGrade(null,-176,2617),null)
assert.equal(oregonGrade(data.oregon,-154,2699),null)
assert.equal(g.skin(-154,2699),1)
assert.equal(g.floor({x:-154,z:2699}),0)
assert(g.inside(-203.86,2703.49))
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
 if(t[0]< -275||t[0]> -19||t[1]<2568||t[1]>2843)continue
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
console.log('Oregon Expressway checks',{counts,low,slope,walked,step,toe,paint,leaves})
