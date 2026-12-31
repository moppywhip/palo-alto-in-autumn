import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {checkMesh,checkSite,follow} from './siteSurvey.js'
import {M} from '../src/palette.js'
import {Batch,inside} from '../src/mesh.js'

const data=JSON.parse(readFileSync('geo/world.json'))
const world=new World(data,null),g=world.nav
checkSite(data,57439,[87.87,-533.02,105.878,-438.093],[10.24,10.45,10.45],16400,[])
checkSite(data,57441,[112.482,-516.51,159.1,-498.747],[9.16,9.37,9.37],8150,[])
checkSite(data,57505,[140.97,-495.05,158.716,-461.527],[8.91,9.12,9.12],5700,[])
checkSite(data,57507,[114,-454.485,158.923,-436.382],[10.73,10.95,10.95],7120,[])
checkSite(data,57506,[116.1,-471.262,135.629,-459.259],[5.82,5.91,5.91],1640,[])
const extras=[],cars=[]
localSites[57439].extra({nav:{rect(){}},lotCars:cars},(x,z,draw,p)=>extras.push([draw,p]))
assert.equal(extras.length,4)
checkMesh('front stair',...extras[0],[87.503,-456.176,159.845,-428.553],8.28,29600,['275'])
checkMesh('pool',...extras[1],[112.955,-499.03,138.513,-459.022],2.279,17500,['Mitchell paint 3 FT','Mitchell paint 8 FT'])
checkMesh('garden paths',...extras[2],[105.178,-516.129,162.53,-435.91],3.87,2689,[])
checkMesh('north lot',...extras[3],[101.683,-536.91,163.811,-515.88],1.625,1580,[])

// From either stair out to Bryant, measured at walking clearance and
// under the front arbor. The high threshold is exactly six risers.
for(const x of [110.434,133.233]){
 const y=follow(g,[[x,-430.674],[x,-457.642],[163.447,-457.642]],.347,.169)
 assert.equal(Math.max(...y),1.157)
 assert.equal(y.filter((v,i)=>i&&v-y[i-1]>.124).length,6)
 assert.equal(y.filter((v,i)=>i&&y[i-1]-v>.124).length,6)
}
follow(g,[[110.434,-456.667],[108.874,-456.667],[108.874,-525.117],[164.864,-525.117]])
const route=follow(g,[[163.378,-496.821],[159.037,-496.821],[159.037,-507.761]],.34,.168)
assert.equal(Math.max(...route),2.818)
assert.equal(route.filter((v,i)=>i&&v-route[i-1]>.124).length,16)

// Enter from the east between the clipped hedges. Go round the water
// in both directions and reach the covered doors of the clubhouse.
follow(g,[[133.233,-457.642],[140.327,-457.642],[140.327,-483.819],[130.56,-483.819],
 [130.56,-493.113],[119.954,-493.113],[119.954,-477.949],[130.56,-477.949],
 [130.56,-483.819],[130.56,-477.949],[125.49,-477.949],[125.49,-471.978]])
for(const [x,z]of [[125.3,-485.4],[132.55,-475.88],[118.36,-475.718],[129.5,-464.25]])
 assert(g.inside(x,z)||g.occupied(x,z,.329),'walked through '+[x,z])
const apron=g.aprons.find(a=>a[7]===57439)
assert(apron&&Math.abs(apron[0]-165.34)<.05)
assert.equal(cars.length,13)
for(let [x,z]of cars){
 assert(world.lotCars.some(p=>p[0]===x&&p[1]===z))
 assert(g.inside(x,z)||g.occupied(x,z,.3))
}

// A pavement at walk height occluded the lower water plane in an early
// build. Check the visible material above both basins across every batch.
for(let l=0;l<=2;l++){
 const b=new Batch()
 b.growth=[]
 b.unsurveyed=[]
 for(let [draw,record]of extras)draw(b,record,l)
 const points=[[124.661,-482.517],[127.33,-489.473],[131.94,-475.13],[133.22,-476.5],
  [110.412,-447.132],[110.334,-431.912],[133.461,-432.412],[133.34,-454.915]]
 const result=points.map(()=>[-1,0])
 const xyz=i=>[b.v[i*5],b.v[i*5+1],b.v[i*5+2]]
 for(let i=0;i<b.ii;i+=3){
  const u=b.i[i]
  if(b.n[u*4+1]<125)continue
  const [x,y,z]=xyz(u)
  if(y>1.6)continue // Ignore the canopy above the walk.
  const [a,,c]=xyz(b.i[i+1]),[d,,e]=xyz(b.i[i+2])
  for(let [j,[X,Z]]of points.entries()){
   if(y>result[j][0]&&inside(X,Z,[x,z,a,c,d,e]))result[j]=[y,b.n[u*4+3]]
  }
 }
 for(let [j,[y,m]]of result.entries()){
  if(j<4){
   assert.equal(m,M.MILLPOND,'water covered at '+points[j])
   assert(y<g.height(...points[j]))
  }else{
   assert.equal(m,M.AGGREGATE,'missing path at '+points[j])
   assert(Math.abs(y-g.height(...points[j]))<.002)
  }
 }
}
console.log({streetFlights:2,sideRisers:16,waterSamples:12,walkSamples:12,cars:cars.length})
