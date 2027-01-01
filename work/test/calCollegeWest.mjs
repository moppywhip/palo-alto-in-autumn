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
both([[-311.309,-189.044],[-311.227,-171.337],[-311.203,-155.228]])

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
// Between the College parking deck and Cambridge there are two
// driveways through the Yale walk. Follow the back of the sidewalk
// behind the tree wells, then go through the shared parking court.
both([[-311.122,-183.645],[-311.207,-156.126],[-311.319,-133.218],
 [-311.51,-122.524],[-311.573,-111.201],[-310.043,-108.296],[-307.249,-107.59]])
both([[-314.937,-150.391],[-309.775,-150.387],[-294.028,-150.396],[-294.271,-147.428]])
for(let v of [-153.194,-151.66,-150.279,-148.991,-145.826]){
 const q=f.sub(-291.569,v)
 assert(g.inside(q.x,q.z)||g.occupied(q.x,q.z,.212),'Gap behind the rear clerestory at '+where(q))
}
both([[-311.323,-141.762],[-310.028,-141.725]])
both([[-315.622,-124.35],[-308.115,-124.346],[-292.834,-124.341],
 [-289.576,-122.331],[-289.543,-104.257]])
both([[-311.385,-117.261],[-308.013,-117.222]])
both([[-305.801,-124.204],[-305.731,-120.926]])
both([[-295.611,-124.751],[-295.583,-120.919]])
// Paired approach to 576 and its next-door cottages. Walk to the
// vermilion agency door, then to the two side porches and garages.
both([[-307.276,-107.632],[-295.376,-107.655],[-280.658,-107.48],[-274.288,-107.501],
 [-271.668,-107.17],[-268.737,-107.416],[-259.993,-107.468]])
both([[-302.122,-107.486],[-302.122,-109.866],[-302.067,-111.065],[-301.597,-111.058]])
both([[-284.336,-104.44],[-284.355,-110.637],[-284.292,-125.915],[-285.929,-127.213],
 [-285.774,-131.836],[-283.526,-132.494],[-283.512,-134.437]])
for(let v of [-117.534,-122.712])both([[-284.144,v],[-280.896,v]])
// West-facing private garages and the sidewalk in front of 2305.
both([[-268.641,-104.983],[-268.646,-116.717],[-268.514,-143.748]])
for(let [x,v]of [[-267.348,-116.461],[-265.69,-122.072],[-265.663,-127.688],
 [-265.395,-133.63],[-267.084,-139.632],[-265.443,-145.284]])
 both([[-268.582,v],[x,v]])
both([[-311.483,-88.472],[-311.48,-68.483]])
both([[-308.088,-92.274],[-300.236,-92.267],[-280.226,-92.241],[-269.336,-92.254]])
both([[-311.384,-77.811],[-306.687,-77.832]])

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
assert.equal(parked.lotCars.length,23)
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
const triangles=checkSiteFaces([...collegeWest,localSites[44528],localSites[44647],localSites[44345]],data,localSites)
console.log({steps,aprons:cuts.length,cars:parked.lotCars.length,combinedTriangles:triangles})
