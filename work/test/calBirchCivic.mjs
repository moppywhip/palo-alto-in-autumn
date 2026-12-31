// The public entry, terrace, stairs and streets are all open.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {nearBench,seatApproach} from '../src/benches.js'
import {localSites} from '../src/localSites.js'
import {cal,local} from '../src/calBirchPlan.js'
import {surface} from './surface.js'
import {checkSiteFaces} from './planeFaces.js'
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const ids=[2200250,2200251],sites=ids.map(id=>localSites[id])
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
const routes=[
 [[124.836,85.257],[128.209,85.279]],
 [[130.114,83.492],[139.534,83.492],[139.534,85.55],[140.997,85.55]],
 [[130.434,85.934],[139.567,85.924],[139.377,89.769],[139.745,91.427],[139.689,92.084],[144.041,92.143],[144.483,94.51],[144.483,98.651]],
 [[123.638,92.21],[126.457,92.181],[136.733,88.976],[139.373,88.975],[139.641,92.307],[144.184,92.307],[145.934,93.727],[168.316,93.731],[168.316,100.312]],
 [[126.61,55.344],[126.61,89.584]],
 [[130.968,98.113],[179.474,98.981],[193.029,99.705],[203.271,99.205],[221.022,98.754],[232.941,98.454],[235.658,95.316],[235.73,59.711]],
 [[128.57,55.79],[239.417,55.791]],
 [[143.826,98.014],[143.825,94.035],[170.717,94.034]],
 [[123.516,92.283],[124.896,92.378],[124.925,95.225],[129.358,97.883],[182.973,98.863]],
 [[131.468,79.797],[125.838,79.797],[125.727,65.294]]
]
for(let line of routes)both(line)
const seats=g.seatRows.filter(s=>s.site==='Birch Plaza'||s.site==='Sherman Avenue')
assert.equal(seats.length,22)
for(let s of seats){
 const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d}
 assert.equal(nearBench(world,p),s,'Missing seat approach at '+where(s))
 assert(Math.abs(g.floor(p)-s.base)<.007)
 assert(!g.occupied(p.x,p.z,.248)&&!g.inside(p.x,p.z))
}
function inspect(id,b,l){
 function exposed(q,x,y,target){
  const d=surface(b,q,x,y,.596)
  assert(Math.abs(d-target)<.006,'Obstruction at '+[id,l,x,y,d])
 }
 if(id===2200250){
  exposed(f.sub(129.823,81.618),.263,1.371,.252)
  exposed(f.sub(142.257,91.771),.099,3.615,.045)
  exposed(f.sub(135.866,80.712,Math.PI/2),1.793,6.17,.047)
  exposed(f.sub(141.393,83.301,Math.PI/2),1.751,2.473,0)
 }else exposed(f.sub(226.793,90),.134,4.313,.078)
}
const triangles=checkSiteFaces(sites,data,localSites,inspect)
console.log({sites:ids.length,steps,seats:seats.length,triangles})
