// Public approaches to the shopping district. Test the tyres as well as
// the centerline of each traffic lane, and walk the survey seam in reverse
// in the native stanfordWalk.mm harness when the ground mesh changes.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {inside} from '../src/mesh.js'
import {campusOutline} from '../src/campusBoundary.js'
import {northWalks} from '../src/stanfordWalk.js'
import {pos,local} from '../src/stanfordMall/axis.js'
import {plan} from '../src/stanfordMall/index.js'
import {cross,ramps,standards} from '../src/stanfordCenter/paving.js'
import {atAvenue} from '../src/stanfordCenter/avenues.js'

const city=new World(JSON.parse(readFileSync('geo/world.json')),null)
const g=city.nav
let samples=0
for(const l of city.life.traffic){
 if(!l.loop&&l.rail===null&&l.name!=='El Camino Real')continue
 if(l.loop){
  assert(l.stops.length===10)
  assert(l.len>1950&&l.len<2010)
  assert(Math.hypot(...l.point(0).map((v,i)=>v-l.point(l.len)[i]))<.83)
 }
 for(let t=0;t<l.len;t+=.415){
  const [x,z]=l.point(t)
  if(!atAvenue(x,z))continue
  const s=l.street.from(t)
  for(let h of [-1.062,0,1.062]){
   const X=x-s.v*h,Z=z+s.u*h
   if(!atAvenue(X,Z))continue
   assert.equal(g.skin(X,Z),1,l.name+' on curb at '+local(X,Z))
   samples++
  }
 }
}
assert(samples>25000)
for(const [name,p]of Object.entries(northWalks)){
 assert(!inside(...p[0],campusOutline)&&inside(...p.at(-1),campusOutline),name)
 let entered=false
 for(let i=1;i<p.length;i++){
  const [x,z]=p[i-1],dx=p[i][0]-x,dz=p[i][1]-z,n=Math.ceil(Math.hypot(dx,dz)/.114)
  for(let j=0;j<=n;j++){
   const X=x+dx*j/n,Z=z+dz*j/n
   if(inside(X,Z,campusOutline)){entered=true;continue}
   assert(!entered,name+' doubles back across border')
   assert(!g.occupied(X,Z,.376),name+' path blocked at '+[X,Z])
  }
 }
}
assert.equal(plan.crossings.length,cross.length)
for(const [x,z] of standards)assert(plan.level(...pos(x,z))?.y>.08,'post in vehicle lane '+[x,z])
for(const [p,x,z,u,v]of ramps){
 assert(Math.abs(1-Math.hypot(u,v))<.00001)
 assert(p.length>=3&&p.flat().every(Number.isFinite))
}
console.log(samples,'tyre and centerline samples,',cross.length,'crossings,',ramps.length,'curb ramps,',standards.length,'signals')
