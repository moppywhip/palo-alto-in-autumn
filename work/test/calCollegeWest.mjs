import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Frame} from '../src/mesh.js'
import {World} from '../src/world.js'
import {specs} from '../src/motors.js'
import {localSites} from '../src/localSites.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {collegeWest} from '../src/calCollegeWest.js'
import {onRamp} from '../src/crosswalk.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=ash(null)
for(let s of collegeWest)assert.equal(localSites[s.id],s)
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

// Clear sidewalks with trees, service poles, hydrant and curb paint.
both([[-308.11,-209.494],[-285.46,-209.133],[-260.239,-209.013],[-240.018,-208.753]])
both([[-307.737,-191.721],[-280.95,-191.556],[-265.026,-191.453]])
both([[-311.037,-189.044],[-311.167,-171.337],[-311.203,-155.228]])

// Angled parking, setback windows, secured school gate and trellis.
both([[-281.979,-204.207],[-281.979,-210.418]])
for(let u of [-293.316,-273.312,-268.761,-266.638,-261.662,-257.751,-246.913])
 both([[u,-209.283],[u,-210.644]])
both([[-237.095,-212.427],[-237.009,-225.364],[-237.451,-247.077]])

both([[-236.008,-229.526],[-244.245,-229.495],[-254.41,-229.583]])
both([[-237.23,-238.304],[-243.444,-238.216]])
both([[-310.71,-214.263],[-310.257,-224.72],[-310.606,-229.891],[-310.459,-245.245]])
both([[-312.541,-230.156],[-306.487,-230.172]])

// The central passage follows the measured slope, staying below both
// decks and clear of the upper landing between each pair of stair rails.
both([[-237.29,-245.59],[-237.118,-259.831],[-237.233,-273.061]])
for(let z of [-270.819,-248.753])both([[-237.023,z],[-240.534,z]])
for(let z of [-259.786,-261.928,-257.644])both([[-236.213,z],[-250.129,z]])
for(let [u,y]of [[-238.297,.139],[-242.149,-.351],[-250.77,-1.837]]){
 const p=f.sub(u,-259.786)
 assert(Math.abs(g.height(p.x,p.z)-y)<.005,'Descent height '+where(p))
}
for(let [u,v]of [[-250.916,-259.786],[-240.317,-257.154],[-244.772,-262.418]]){
 const p=f.sub(u,v)
 assert(g.occupied(p.x,p.z,.21),'Garage barrier '+where(p))
}

// Paired glass doors and covered connection in the 577–599 court.
both([[-293.613,-191.842],[-293.613,-190.991]])
both([[-299.713,-196.497],[-299.713,-171.992]])
both([[-288.892,-191.717],[-288.839,-170.386]])
both([[-277.592,-196.331],[-277.566,-174.489],[-287.208,-174.461]])
both([[-277.692,-193.338],[-277.698,-180.582],[-274.599,-180.379],[-274.599,-169.862]])
for(let [z,y]of [[-180.14,.146],[-175.127,.3595],[-170.017,.573]]){
 const p=f.sub(-274.601,z)
 assert(Math.abs(g.height(p.x,p.z)-y)<.005,'Ramp height '+where(p))
}
const cuts=g.aprons.filter(a=>[44527,44453,44447,44495,44458,44452,44640,44647,44648].includes(a[7]))
assert.equal(cuts.length,10)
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
for(let s of collegeWest)s.extra?.(parked)
assert.equal(parked.lotCars.length,16)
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
// Include the strip shared by two independently streamed parking courts.
const triangles=checkSiteFaces([...collegeWest,localSites[44528]],data,localSites)
console.log({steps,aprons:cuts.length,cars:parked.lotCars.length,combinedTriangles:triangles})
