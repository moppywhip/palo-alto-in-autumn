// Collisions and return routes for both flanks of Oxford Avenue.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {Walker} from '../src/walker.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {salad,salon} from '../src/calOxfordNorthSaladPlan.js'
import {northApartments} from '../src/calOxfordNorth.js'
import {ash,atAsh} from '../src/calAshPlan.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert(data.oldPaloAlto,'Requires the California Avenue survey')
const world=new World(data),g=world.nav,f=ash(null)
for(const s of northApartments){
 assert(data.b.some(b=>b[0]===s.id),'Missing surveyed outline for '+s.id)
 assert.equal(localSites[s.id],s)
}
const point=([x,z])=>f.sub(x,z)
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
let steps=0
function walk(route,peak=0,jump=.16,minimum=-.002){
 for(const path of [route,route.slice().reverse()]){
  const {x,z}=point(path[0]),p={x,z}
  g.stream.spawn(p,false)
  let high=g.floor(p)
  for(let k=1;k<path.length;k++){
   const {x,z}=point(path[k-1]),{x:X,z:Z}=point(path[k])
   const n=Math.ceil(Math.hypot(X-x,Z-z)/.073),dx=(X-x)/n,dz=(Z-z)/n
   for(let i=1;i<=n;i++){
    const h=g.floor(p)
    g.move(p,dx,dz)
    const y=g.floor(p)
    assert(Math.hypot(p.x-x-dx*i,p.z-z-dz*i)<.027,'Blocked at '+where(p)+' toward '+path[k])
    assert(y>minimum&&Math.abs(h-y)<=jump,'Abrupt rise at '+[where(p),h,y])
    high=Math.max(y,high)
    steps++
   }
  }
  assert(high+.0001>=peak,'Missed elevation '+peak+' from '+path[0])
 }
}
// Oxford from the dry cleaner to the north corner, the close-set
// courts behind the white house, and the mouth of Staunton Court.
const oxEast=[-117.995,-310.409],oxCourt=[-114.561,-326.465]
for(let route of [
 [[-119.214,-308.699],oxEast,[-94.147,-310.565],[-85.865,-310.628],[-76.314,-310.713]],
 [oxEast,[-118.251,-312.304],oxCourt,[-111.076,-339.631]],
 [[-106.686,-310.448],[-105.019,-310.465],[-105.031,-311.741],[-105.268,-311.737]],
 [[-99.771,-310.494],[-94.086,-310.561],[-94.092,-315.082]],
 [[-85.97,-305.778],[-85.97,-310.471],[-85.96,-317.161]],
 [oxCourt,[-102.271,-326.447],[-98.684,-326.361],[-89.257,-326.321],
  [-89.148,-331.749],[-90.491,-332.433],[-90.478,-335.142],
  [-110.439,-335.126],[-112.081,-335.14]],
 [[-115.422,-323.518],[-114.086,-323.511],[-113.314,-319.713],[-114.118,-318.384]],
 [[-208.602,-317.264],[-222.183,-317.352],[-275.286,-317.683]],
 [[-212.718,-317.326],[-215.284,-317.317],[-215.25,-326.326]],
 [[-230.596,-317.513],[-230.558,-321.982]]
])walk(route)

// The white saloon stands on Oxford, clear of the El Camino bikeway. Beside
// the public walkway there is a clear lane to the private garages.
const gallery=[-108.822,-350.335],courtTurn=[-106.457,-353.136],oxStairs=[-67.969,-310.461]
for(let route of [
 [[-76.314,-310.713],oxStairs,[-68.157,-316.398]],
 [[-75.147,-304.556],[-75.137,-310.652],[-75.194,-321.112]],
 [[-73.724,-312.526],[-73.811,-321.962],[-73.857,-332.499],
  [-74.557,-337.145],[-75.124,-340.389]],
 [[-117.217,-316.941],[-115.998,-321.902]],
 [[-107.711,-309.71],[-107.68,-306.004],[-101.48,-305.967],[-101.477,-310.351]],
 [[-111.076,-339.631],[-110.524,-344.444],[-109.754,-347.343],gallery,
  [-108.016,-353.639],[-107.716,-355.621]],
 [[-111.67,-354.171],[-109.356,-353.455],courtTurn,[-100.882,-351.235],[-90.256,-350.766],[-86.202,-350.461]],
 [[-270.441,-317.735],[-272.537,-317.71],[-272.511,-324.15]],
 [[-261.14,-313.667],[-261.14,-317.652],[-261.073,-339.783]],
 [[-241.071,-313.049],[-241.093,-317.502],[-241.048,-334.862],
  [-241.117,-343.527],[-250.983,-343.486],[-252.334,-349.997]],
 [[-252.482,-317.555],[-252.494,-319.735]],
 [[-244.874,-317.339],[-244.865,-319.321]]
])walk(route)

// Keep a continuous two-way walk behind the stools on real concrete.
// Sample the insides of the passage as well as the center line so the
// test catches a misplaced street tree or grass verge before release.
const restaurant=salad(salon(f))
for(const d of [1.173,1.412,1.741]){
 const atWalk=x=>restaurant.sub(x,d)
 for(let x=7.417;x<13.18;x+=.047){
  const p=atWalk(x)
  assert.equal(g.skin(p.x,p.z),2,'Missing concrete near '+where(p))
  assert(g.floor(p)>.137&&!g.occupied(p.x,p.z,.281)&&!g.inside(p.x,p.z),'Tight aisle at '+where(p))
 }
 walk([7.417,13.18].map(x=>{
  const p=atWalk(x)
  return atAsh(p.x,p.z)
 }))
}

const seats=g.seatRows.filter(s=>s.site==='The Good Salad')
assert.equal(seats.length,4)
for(let seat of seats){
 const [a,b,h]=seatApproach(seat)
 const p={x:seat.x+a*h,z:seat.z+b*h}
 walk([gallery,atAsh(p.x,p.z)])
 assert.equal(nearBench(world,p),seat,'Wrong stool near '+where(p))
 const walker=new Walker(world)
 Object.assign(walker.p,p)
 assert(walker.sit(),'No stool near '+where(p))
 assert(Math.abs(g.height(seat.x,seat.z)-seat.base)<.006)
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-p.x,walker.p.z-p.z)<.001)
}
const cars=[]
for(let s of northApartments)s.extra?.({lotCars:cars})
assert.equal(cars.length,14)
// The ivory Beetle has a hand-built body. Verify the curb and
// wheel heights separately from those of instanced vehicles.
const beetle=f.sub(-104.551,-307.49,Math.PI-.0061)
for(let side of [-1,1])for(let axle of [-1.204,1.196]){
 const [x,,z]=beetle.p(axle,0,.623*side)
 assert(g.skin(x,z)===1&&Math.abs(g.height(x,z))<.005,'Wheel on the curb at '+where({x,z}))
 assert(g.inside(x,z)||g.occupied(x,z,.21),'Loose car at '+where({x,z}))
}
assert(!world.life.list.some(([x,z])=>Math.hypot(x-beetle.x,z-beetle.z)<2.34))
for(let d of [.654,1.054,1.516]){
 // Follow the tangent of the actual curb past the former curb space.
 const path=[-314,-320,-339.5].map(v=>[-118.23-.266*(v+320)-d*1.035,v])
 walk(path,0,.008)
 for(let at of path){
  const {x,z}=point(at)
  assert.equal(g.skin(x,z),1,'Bike lane at '+at)
  assert(!g.occupied(x,z,.446),'Bike blocked at '+at)
 }
}
console.log({steps,sites:northApartments.length,stools:seats.length,cars:cars.length})
