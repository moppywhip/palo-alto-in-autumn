// Check the whole Grant block in a populated city, including the apron
// cuts, the angled clinic ramp and the curved entrance canopy.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {span} from '../src/willowApproachCraft.js'
import {court,threshold,base} from '../src/calBirchGrantPlan.js'
import {grantCars} from '../src/calBirchGrantLots.js'
import {localSites} from '../src/localSites.js'
import {cal,local} from '../src/calBirchPlan.js'
import {surface} from './surface.js'
import {checkSiteFaces} from './planeFaces.js'
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const ids=[43244],sites=ids.map(id=>localSites[id])
let steps=0
const where=({x,z})=>local(x,z).map(t=>+t.toFixed(3))
function travel(points,start){
 const q=f.sub(...points[0]),p=start||{x:q.x,z:q.z}
 if(!start)g.stream.spawn(p,false)
 for(let [u,v]of points.slice(1)){
  const {x,z}=p,end=f.sub(u,v),n=Math.ceil(Math.hypot(end.x-x,end.z-z)/.061)
  const du=(end.x-x)/n,dv=(end.z-z)/n
  for(let j=1;j<=n;j++){
   const y=g.floor(p)
   g.move(p,du,dv)
   const h=g.floor(p)
   assert(Math.hypot(p.x-x-j*du,p.z-z-j*dv)<.021,'Blocked at '+where(p)+' toward '+[u,v])
   assert(Math.abs(y-h)<.178,'Step at '+[where(p),y,h])
   steps++
  }
 }
 return p
}
function both(points){
 for(let path of [points,points.slice().reverse()])assert(!travel(path).deck)
}
const q=court(f)
const position=(u,v)=>where(q.sub(u,v))
const routes=[
 // Continuous public walks on Sherman, Birch, Park and Grant.
 [[126.213,112.964],[233.523,113.038]],
 // Walk on the building side of the stop at Sherman, then back to mid-walk.
 [[123.729,116.134],[124.659,117.167],[124.661,118.446],[123.734,119.864],[123.746,191.942]],
 [[236.677,117.122],[236.729,191.672]],
 [[128.417,194.994],[233.29,195.217]],
 // Through lanes connecting all five curb cuts.
 [[168.26,110.512],[168.316,116.038],[176.577,124.859],[190.738,124.177],[196.124,124.271],[196.493,110.133]],
 [[196.543,114.278],[197.804,134.426],[202.902,145.878],[206.473,147.516],[224.027,144.683],[239.124,143.694]],
 [[225.275,122.186],[225.326,182.792],[201.064,182.431],[197.331,189.248],[197.411,197.238]],
 [[197.461,190.178],[199.344,181.143],[203.891,171.034],[204.227,149.054]],
 [[141.13,197.289],[141.176,188.821],[137.131,171.784],[135.068,164.312]],
 [[197.463,187.214],[193.823,185.966],[185.345,187.082],[178.428,187.078],[172.537,185.945],[162.138,185.977],[149.671,184.328],[142.972,188.874]],
 // Both clinic approaches and front entrance under the portico.
 [[138.32,112.632],[138.32,119.236],position(-1.282,5.671),position(-1.282,-.738),position(6.538,-.762)],
 [[151.572,112.341],position(6.623,-4.839),position(6.628,-.766)],
 [position(6.614,-5.612),position(31.437,-5.72),position(35.436,-5.737)],
 [[141.218,187.861],position(36.187,37.286),position(37.227,34.266),position(39.425,32.116),position(39.425,26.427)],
 [position(40.191,31.812),position(40.193,26.364)],
 [[124.065,161.741],[132.258,160.429],position(27.69,31.682),position(30.847,31.133)]
]
for(let line of routes)both(line)
for(let i of [10,11,13,14])assert.equal(g.floor(travel(routes[i])),threshold)
assert.equal(grantCars.length,44)
for(let [x,z,a,k,c,y]of grantCars){
 assert.equal(base,y)
 const hits=world.lotCars.filter(([u,v])=>Math.hypot(x-u,z-v)<.296)
 assert.equal(hits.length,1,'Missing or doubled car at '+where({x,z}))
 assert(g.occupied(x,z,.246)||g.inside(x,z))
 const [,d,,wheelbase]=specs[k],vehicle=new Frame(null,x,z,a)
 for(let s of [-1,1])for(let t of [-1,1]){
  const [X,,Z]=vehicle.p(s*wheelbase/2,0,t*(d/2-.124))
  assert(Math.abs(y-g.height(X,Z))<.006,'Tire off ground at '+where({x:X,z:Z}))
 }
}
function inspect(id,b,l){
 // Both roof caps end above the return wall. A sign error once left
 // a narrow strip extending over each street-facing approach.
 for(let j=0;j<b.vi;j++){
  if(b.v[5*j+1]<7.591)continue
  const x=b.v[5*j]-q.x,z=b.v[5*j+2]-q.z
  const u=x*q.u+z*q.v,v=z*q.u-x*q.v
  assert(u>=-.36&&u<58.59,'Roof outside footprint at '+[u,v])
  assert(u<42.43?v>=-.75&&v<26.65:v>=-8.02&&v<34.31,'Long roof cap at '+[u,v])
 }
 function visible(p,x,y,target){
  const d=surface(b,p,x,y,.611)
  assert(Math.abs(d-target)<.006,'Obstructed sign or door at '+[id,l,x,y,d])
 }
 for(let u of [-.722,.721])visible(q.sub(6.814,0,Math.PI),u,4.809,.262)
 visible(q.sub(6.814,0,Math.PI),.035,5.055,.26)
 visible(q.sub(6.814,0,Math.PI),.314,2.479,.024)
 visible(q.sub(0,1.732,Math.PI/2),.043,5.055,.193)
 visible(q.sub(39.27,25.779),-.218,2.471,.024)
 visible(span(q,26.947,33.961,30.265,34.584),.132,3.356,.044)
}
const triangles=checkSiteFaces(sites,data,localSites,inspect)
console.log({sites:ids.length,steps,cars:grantCars.length,triangles})
