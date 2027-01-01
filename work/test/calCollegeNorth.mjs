import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Frame} from '../src/mesh.js'
import {World} from '../src/world.js'
import {specs} from '../src/motors.js'
import {localSites} from '../src/localSites.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {collegeNorth} from '../src/calCollegeWest.js'
import {onRamp} from '../src/crosswalk.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=ash(null)
for(let s of collegeNorth)assert.equal(localSites[s.id],s)
let steps=0
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
function travel(route){
 const start=f.sub(...route[0])
 const p={x:start.x,z:start.z}
 g.stream.spawn(p,false)
 for(let j=1;j<route.length;j++){
  const {x,z}=p,{x:X,z:Z}=f.sub(...route[j])
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.072),dx=(X-x)/n,dz=(Z-z)/n
  for(let i=1;i<=n;i++){
   const y=g.floor(p)
   g.move(p,dx,dz)
   const Y=g.floor(p)
   assert(Math.hypot(p.x-x-i*dx,p.z-z-i*dz)<.023,'Blocked at '+where(p)+' toward '+route[j])
   assert(Math.abs(y-Y)<.166,'Abrupt rise at '+[where(p),y,Y])
   steps++
  }
 }
 return p
}
function both(points){
 for(let route of [points,points.slice().reverse()])assert(!travel(route).deck)
}

// Continue through Staunton Court to the Oxford corner.
both([[-237.22,-272.05],[-237.194,-293.126],[-237.144,-300.223],[-238.096,-301.517],[-239.519,-302.432],[-266.118,-302.638]])
both([[-237.163,-278.764],[-244.971,-278.764]])
both([[-237.353,-274.101],[-244.072,-274.001],[-260.911,-274.264]])
both([[-254.532,-305.027],[-254.532,-297.331]])
both([[-268.537,-303.34],[-268.537,-291.16]])
for(let u of [-249.304,-259.76])both([[u,-302.578],[u,-297.424]])
// Court between the low rear pair and the garage.
both([[-237.187,-246.512],[-254.916,-246.527],[-255.219,-259.558],[-255.272,-271.923]])
both([[-255.164,-259.633],[-268.323,-259.644]])
// The private gallery stair is a single raised route facing Oxford.
both([[-303.38,-302.743],[-303.381,-296.573],[-302.811,-296.493],[-295.869,-296.485]])
both([[-309.686,-292.311],[-309.694,-289.621],[-308.773,-289.609]])
const cuts=g.aprons.filter(a=>[65722,44428,44429].includes(a[7]))
assert.equal(cuts.length,4)
for(let k of cuts){
 const [x,z,u,v,w,d]=k
 for(let a=-w+.013;a<w;a+=.129){
  for(let t of [.23,d*.5,d-.039,d-.001]){
   const X=x+u*a-v*t,Z=z+v*a+u*t
   assert(Math.abs(g.height(X,Z)-onRamp(k,X,Z))<1e-5,'Apron covered at '+where({x:X,z:Z}))
  }
 }
}
const parked={lotCars:[]}
for(let s of collegeNorth)s.extra?.(parked)
assert.equal(parked.lotCars.length,11)
for(let [x,z,a,k,color,y]of parked.lotCars){
 const cars=world.lotCars.filter(([X,Z])=>Math.hypot(X-x,Z-z)<.126)
 assert.equal(cars.length,1,'Parking conflict at '+where({x,z}))
 assert(g.inside(x,z)||g.occupied(x,z,.27),'No parked car collision at '+where({x,z}))
 const [,d,,len]=specs[k],q=new Frame(null,x,z,a)
 for(let s of [-1,1])for(let t of [-1,1]){
  const Q=q.sub(s*len/2,t*(d/2-.117))
  assert(Math.abs(y-g.height(Q.x,Q.z))<.008,'Wheel at '+where(Q))
 }
}
// Intersect against the immediately adjacent garden wall and garage rails.
const triangles=checkSiteFaces([...collegeNorth,localSites[44458]],data,localSites)
console.log({steps,aprons:cuts.length,cars:parked.lotCars.length,combinedTriangles:triangles})
