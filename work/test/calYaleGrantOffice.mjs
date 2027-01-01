import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Frame} from '../src/mesh.js'
import {World} from '../src/world.js'
import {specs} from '../src/motors.js'
import {localSites} from '../src/localSites.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {grantGarage} from '../src/calYaleGrantGarage.js'
import {grantOffice} from '../src/calYaleGrantOffice.js'
import {outsideCars} from '../src/calYaleGrantDrive.js'
import {onRamp} from '../src/crosswalk.js'
import {surface} from './surface.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=ash(null)
assert.equal(localSites[65650],grantOffice)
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



// Full length of sidewalk across both dropped curbs.
both([[-215.3,131.692],[-215.449,211.981]])

// Independent paths to the office, side entrance and ATMs.
both([[-215.307,173.303],[-224.816,173.303]])
both([[-215.309,169.628],[-222.398,169.628],[-222.398,172.93],[-225.091,172.93]])
both([[-215.171,145.994],[-229.271,145.994],[-228.205,146.419]])
both([[-215.313,145.872],[-221.789,145.872],[-221.789,147.123]])
both([[-215.371,197.564],[-220.191,197.564],[-221.489,197.552]])

// Each access drive and the loop from Mayfield Place.
both([[-213.421,140.538],[-215.913,140.538],[-250.316,140.997],[-264.602,141.955],[-277.013,141.041],[-277.013,150.031]])
both([[-215.316,202.493],[-241.125,201.449],[-264.361,201.284],[-292.641,201.522],[-292.641,134.391]])

// Both landings on the folded stairs and both ways up to the rear door.
both([[-215.433,140.538],[-258.773,141.861],[-258.773,176.711],[-257.573,178.199],[-257.573,186.142],[-258.773,193.968],[-258.266,201.541],[-215.413,202.415]])
both([[-258.766,141.191],[-258.766,157.003],[-263.058,157.003]])
both([[-258.496,200.876],[-258.496,184.662],[-263.19,184.662]])
both([[-258.537,172.937],[-255.061,172.937]])
both([[-258.409,163.058],[-255.564,163.185],[-255.597,172.714]])

// Western approaches.
both([[-296.36,124.413],[-296.36,138.741],[-292.569,141.382],[-292.569,156.516],[-285.76,156.516]])
both([[-292.577,185.872],[-285.333,185.872]])

// ATM from the short staircase behind the bicycle hoops.
both([[-215.363,140.541],[-226.004,140.541],[-234.878,140.918],[-234.878,145.306],[-229.014,145.306],[-228.478,146.55]])

const cuts=g.aprons.filter(a=>a[7]===65650)
assert.equal(cuts.length,2)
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
outsideCars.add(parked)
assert.equal(parked.lotCars.length,20)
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
// Sight lines finish on glass at the two office entries, rather than a
// wall or an unfilled hole. The private doors remain shut.
function inspect(id,b,l){
 if(id!==65650)return
 for(let [x,z,r]of [[-225.785,172.864,-Math.PI/2],[-254.431,172.864,Math.PI/2],[-221.716,147.742,Math.PI]]){
  const q=f.sub(x,z,r)
  for(let s of [-1,1]){
   const d=surface(b,q,.582*s,2.017,.402)
   assert(d>.026&&d<.098,'Missing or obscured door at '+[x,z,l,s,d])
  }
  assert(g.occupied(q.x,q.z,.286),'Door collision at '+[x,z])
 }
}
const triangles=checkSiteFaces([grantOffice,grantGarage],data,localSites,inspect)
console.log({steps,aprons:cuts.length,cars:parked.lotCars.length,combinedTriangles:triangles})
