// Both garage entrances and each service cut are walked in a fully
// populated city, including the parked cars, diners, trees and curb cuts.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Paths} from '../src/walk.js'
import {Frame} from '../src/mesh.js'
import {nearBench,seatApproach} from '../src/benches.js'
import {specs} from '../src/motors.js'
import {plan} from '../src/stanfordMall/index.js'
import {descend} from '../src/stanfordMall/descent.js'
import {localSites} from '../src/localSites.js'
import {cal,local} from '../src/calBirchPlan.js'
import {decks,stairX,aisle,shermanHall} from '../src/calBirchGaragePlan.js'
import {cambridgeCars} from '../src/calBirchCambridgeLots.js'
import {surface} from './surface.js'
import {garageCars} from '../src/calBirchGaragePark.js'
import {checkSiteFaces} from './planeFaces.js'
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,paths=new Paths(g),f=cal(null)
const ids=[66560,44738],sites=ids.map(id=>localSites[id])
assert.equal(plan.halls.filter(h=>h===shermanHall).length,1)
let steps=0
const where=({x,z})=>local(x,z).map(t=>+t.toFixed(3))
function travel(points,start){
 const q=f.sub(...points[0]),p=start||{x:q.x,z:q.z}
 if(!start)g.stream.spawn(p,false)
 for(let [u,v]of points.slice(1)){
  const {x,z}=p,end=f.sub(u,v),n=Math.ceil(Math.hypot(end.x-x,end.z-z)/.103)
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
const stair=[[stairX,54.423],[stairX,91.82],[88,91.82],[88,86.448],[51,86.448]]
const circuit=[[17.413,aisle],[86.972,aisle],[86.972,86.215],[17.413,86.215],[17.413,aisle]]
const ramp=[[17.413,86.215],...circuit,...circuit.slice(1),...circuit.slice(1,4)]
for(let line of [stair,ramp]){
 const p=travel(line)
 assert.equal(p.deck?.layer,3)
 assert.equal(g.floor(p),decks[3])
 const walk=descend(paths,plan,p)
 assert(walk?.length>2)
 const down=travel(walk.map(([x,z])=>local(x,z)),{...p})
 assert(!down.deck)
 assert.equal(g.floor(down),decks[0])
 assert(!travel(line.slice().reverse(),p).deck)
}
both([[7,62.889],[17.413,62.889],[17.413,86.249],[90.138,86.249],[90.138,102.532]])
both([[60.531,12.61],[60.49,36.483],[60.314,48.734],[60.314,55.412],[stairX,55.412],[stairX,60.437]])
both([[14.832,-12.334],[14.832,-45.733],[14.864,-54.511],[14.864,-57.724]])
both([[74.982,-11.734],[74.982,-38.152],[74.981,-43.864],[73.14,-44.787],[73.013,-57.891]])
both([[19.562,-57.041],[19.562,-48.272]])
both([[103.949,58.901],[103.949,94.168]])
both([[7.498,61.878],[7.497,89.072]])
both([[12.46,99.278],[103.084,99.278]])
// All four signed one-way aisles, the building door and the lot's
// two public driveways from Cambridge and Birch.
for(let x of [7.843,22.629,37.643,52.207])both([[x,-57.992],[x,x===37.643?-96.834:-91.127]])
both([[67.884,-96.573],[67.884,-92.129]])
both([[79.102,-96.614],[79.102,-68.019],[109.816,-68.019]])
both([[73.013,-57.891],[73.013,-62.931],[75.04,-62.932]])
const seats=g.seatRows.filter(s=>s.site==='Birch Street'&&local(s.x,s.z)[1]>58&&local(s.x,s.z)[0]<104)
assert.equal(seats.length,16)
for(let s of seats){
 const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d}
 assert.equal(nearBench(world,p),s,'Missing place to sit at '+where(s))
 assert(Math.abs(g.floor(p)-s.base)<.007)
}
const cars=garageCars.concat(cambridgeCars)
assert.equal(cars.length,100)
for(let [x,z,a,k,color,y,i=0] of cars){
 const scope=g.above(i)
 const hits=world.lotCars.filter(([u,v,,,,h])=>Math.hypot(x-u,z-v)<.283&&Math.abs(h-y)<.276)
 assert.equal(hits.length,1,'Missing or doubled car at '+where({x,z}))
 if(i)assert.equal(y,decks[i])
 assert(scope.occupied(x,z,.286)||scope.inside(x,z))
 const [w,d,,wheelbase]=specs[k],q=new Frame(null,x,z,a)
 for(let s of [-1,1])for(let t of [-1,1]){
  const [X,,Z]=q.p(s*wheelbase/2,0,t*(d/2-.124))
  const h=i?g.floor({x:X,z:Z,deck:{layer:i,y}}):g.height(X,Z)
  assert(Math.abs(y-h)<.007,'Tire off surface at '+where({x:X,z:Z}))
 }
}
// The directional signs face the forecourt and remain visible above
// the open parking portals. The Caminar door stays behind its sign.
function inspect(id,b,l){
 if(id===66560){
  const q=f.sub(87.7825,96.679)
  for(let [x,y,target]of [[.332,3.658,.116],[-2.731,3.087,.144],[2.729,3.082,.139]]){
   const d=surface(b,q,x,y,.452)
   assert(Math.abs(d-target)<.006,'Hidden sign at '+[id,l,x,y,d])
  }
  for(let x of [-2.627,2.628]){
   const d=surface(b,q,x,1.663,1.051)
   assert(d< -3.691,'Blocked vehicle portal at '+[id,l,x,d])
  }
 }else{
  const q=f.sub(75.322,-91.627,Math.PI)
  const c=surface(b,q,9.294,2.791,.481)
  assert(Math.abs(c-.275)<.007,'Hidden sign at '+[id,l,c])
 }
}
const triangles=checkSiteFaces(sites,data,localSites,inspect)
console.log({sites:ids.length,steps,seats:seats.length,cars:cars.length,triangles})
