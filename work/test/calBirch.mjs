// Actual walking, dining anchors and built surfaces on the 300 block.
// An explicit file is useful during the city survey before publishing it.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Batch,Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {Walker} from '../src/walker.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {calBirchFronts as calBirch} from '../src/calBirch.js'
import {cal,local} from '../src/calBirchPlan.js'
import {calBirchStalls} from '../src/calBirchLots.js'
import {localSites} from '../src/localSites.js'
import {checkSiteFaces} from './planeFaces.js'
import {survey} from './calWestGrantSurvey.js'
import {surface} from './surface.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const ids=[59425,59421,59420,59423,59422,44744,59731,44745,59732,59733]
assert.deepEqual(calBirch.map(s=>s.id),ids)
const position=([u,v])=>{
 const [x,,z]=f.p(u,0,v)
 return {x,z}
}
const where=({x,z})=>local(x,z).map(y=>+y.toFixed(3))
let steps=0
function travel(points,min=0){
 for(let path of [points,points.slice().reverse()]){
  const p=position(path[0])
  g.stream.spawn(p,false)
  let high=g.floor(p)
  for(let i=1;i<path.length;i++){
   const {x,z}=p,{x:X,z:Z}=position(path[i])
   const n=Math.ceil(Math.hypot(X-x,Z-z)/.093),u=(X-x)/n,v=(Z-z)/n
   for(let j=1;j<=n;j++){
    const h=g.floor(p)
    g.move(p,u,v)
    const y=g.floor(p)
    assert(Math.hypot(p.x-x-u*j,p.z-z-v*j)<.021,'Blocked path at '+where(p)+' on '+path[i])
    assert(y>=-.002&&Math.abs(y-h)<.183,'Height jump at '+[where(p),h,y])
    high=Math.max(y,high)
    steps++
   }
  }
  assert(high+.0001>=min,'Route missed elevation '+min+' from '+path[0])
 }
}
// Public street, storefronts on both sides, open stair and both cuts.
travel([[.671,0],[104.763,0]])
travel([[.931,-12.324],[31.532,-12.337],[33.316,-12.664],[46.715,-12.297],[73.265,-12.317],[76.511,-11.661],[78.717,-12.374],[85.916,-12.323],[87.288,-11.777],[89.527,-12.15],[102.685,-12.413]],.139)
travel([[10.581,12.442],[61.581,12.324],[63.561,10.476],[76.657,10.393],[79.931,12.192],[90.597,12.289],[91.461,12.835]],.139)
travel([[26.245,-10.62],[26.245,-14.72],[29.935,-14.72],[29.935,-16.25],[24.833,-16.25],[21.745,-15.027]],3.709)
travel([[14.832,-12.334],[14.832,-45.733],[14.864,-53.663]],.139)
travel([[74.982,-11.734],[74.982,-38.152],[74.981,-43.864],[73.14,-44.787],[73.013,-53.681]],.139)
travel([[60.531,12.61],[60.49,36.483],[60.314,48.734]],.148)
travel([[95.689,11.237],[95.691,41.782]],.148)
// Tent opening, side aisle under the umbrellas and access to both halves
// of the recessed dining courtyard.
travel([[49.398,12.547],[49.945,9.041],[49.571,5.546],[48.261,4.899],[48.191,3.896],[48.891,1.624]],.139)
travel([[50.819,12.002],[50.864,16.162],[50.574,19.587],[46.931,19.537]],.151)
travel([[50.815,12.437],[51.033,14.415],[51.693,15.286],[51.737,18.672]],.151)
for(let coords of [[7,-17],[24,-20],[35,-15],[58,-16],[94,-16],[16,17],[16,44],[45,25],[65,18],[81,19],[73,-1.761],[98,-1.798]]){
 const {x,z}=position(coords)
 assert(g.inside(x,z),'Missing footprint at '+coords)
}

function inBlock({x,z}){
 const [u,v]=local(x,z)
 return u>.36&&u<104&&v>-14&&v<20.225
}
const diners=world.life.crowd.patrons.filter(inBlock)
const seats=g.seatRows.filter(inBlock)
assert.equal(diners.length,48)
assert.equal(seats.length,73)
const available=new Set([...world.benches.values()].flat())
for(let s of seats){
 assert(available.has(s),'Unavailable seat at '+where(s))
 const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d}
 assert.equal(nearBench(world,p),s,'Wrong seat offered at '+where(p))
}
const people=seats.concat(diners)
for(let [i,s]of people.entries()){
 assert(Math.abs((s.base??s.y)-g.floor(s))<.004,'Floating chair or guest at '+where(s))
 for(let p of people.slice(i+1))assert(Math.hypot(p.x-s.x,p.z-s.z)>.57,'Crowded chairs at '+[where(s),where(p)])
}
// A chair can have standing room but be cut off by a table or barriers.
// Flood the accessible floor from the central promenade in 10 cm steps.
const columns=711,rows=351,seen=new Uint8Array(columns*rows)
const index=(x,z)=>Math.round((x-11)*10)+Math.round((z+14)*10)*columns
const here=i=>position([11+i%columns*.1,-14+Math.floor(i/columns)*.1])
const queue=[index(42,0)]
seen[queue[0]]=1
for(let i=0;i<queue.length;i++){
 let a=queue[i]
 for(let j of [a-1,a+1,a-columns,a+columns]){
  if(j<0||j>=seen.length||seen[j]||Math.abs(j%columns-a%columns)>1)continue
  const {x,z}=here(j)
  if(!g.occupied(x,z,.293)&&!g.inside(x,z)){
   seen[j]=1
   queue.push(j)
  }else seen[j]=2
 }
}
const walker=new Walker(world)
for(let s of seats){
 const [u,v,d]=seatApproach(s),i=index(...local(s.x+u*d,s.z+v*d))
 let found
 for(let a=-4;a<=4&&!found;a++)for(let b=-4;b<=4;b++){
  const j=i+a*columns+b
  if(seen[j]===1&&nearBench(world,here(j))===s){found=here(j);break}
 }
 assert(found,'No walkable approach to chair at '+where(s))
 Object.assign(walker.p,{x:found.x,z:found.z})
 assert(walker.sit(),'Cannot sit at '+where(s))
 assert.equal(walker.seat.site,s.site)
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-found.x,walker.p.z-found.z)<.001)
}
// Follow the service lane from Birch into the paved gaps behind the
// stores, including the narrow approach to the row of covered doors.
travel([[95.691,41.782],[95.69,48.211],[96.87,49.931],[103.772,50.126]])
travel([[103.742,42.168],[103.713,46.687],[103.728,52.173]])
travel([[121.46,53.281],[127.19,54.339],[148.613,54.351],[148.598,40.255]])
travel([[178.394,53.127],[217.743,53.539],[217.732,27.815]])
travel([[238.536,53.816],[231.416,53.811],[221.439,53.838]])
travel([[233.997,53.133],[221.713,53.113],[221.739,51.932]])
travel([[195.144,53.419],[195.107,47.127]])
const laneCheck=survey(data,world)
const laneVehicles=laneCheck.parked([localSites[59733]],4)
for(let [x,z,a,y]of calBirchStalls){
 const cars=world.lotCars.filter(c=>Math.hypot(c[0]-x,c[1]-z)<.219)
 assert.equal(cars.length,1,'Duplicate or missing parked car at '+where({x,z}))
 assert(g.occupied(x,z,.287)||g.inside(x,z),'Unblocked parked car at '+where({x,z}))
 const [,,A,k,,base]=cars[0]
 assert.equal(a,A)
 assert.equal(y,base)
 const [,w,,wheelbase]=specs[k],q=new Frame(null,x,z,a)
 for(let dx of [-1,1])for(let dz of [-1,1]){
  const [X,,Z]=q.p(dx*wheelbase/2,0,dz*(w/2-.12))
  assert(Math.abs(y-g.height(X,Z))<.007,'Wheel not on service drive at '+where({x:X,z:Z}))
 }
}
// The cover wall, return lip and sign must remain in the same order
// through every level. A hidden plaque can otherwise survive a count test.
const plaques={
 59425:[[0,-13.72,0,7.053,4.909,.145]],
 59420:[[0,-12.337,0,34.091,3.833,.056],[0,-12.337,0,39.187,4.121,.181],[0,-12.337,0,41.896,4.008,.185]],
 59423:[[0,-14.156,0,54.598,2.675,.088],[0,-14.156,0,55.582,3.368,.083]],
 44745:[[59.213,20.204,Math.PI,10.956,5.161,.076]],
 59732:[[78.717,14.473,Math.PI,6.683,2.881,3.419],[78.717,14.473,Math.PI,10.122,2.875,3.369]],
 59733:[[90.927,13.866,Math.PI,7.031,1.616,-.042]]
}
function inspect(id,b,l){
 if(id===59733){
  for(let [u,v]of [[98.986,42.526],[101.051,49.917],[148.621,47.304],[148.628,40.145],
                   [193.002,48.045],[195.15,50.867],[217.72,37.143],[217.76,47.295],
                   [125.457,55.681],[168.663,55.909],[215.18,56.273],[234.461,56.764]])laneCheck.foot(b,u,v)
  let draws=0
  localSites[id].extra({lotCars:[]},(x,z,draw,record,radius)=>{
   const p=new Batch()
   draw(p,record,l)
   assert(p.vi>24&&radius<28)
   for(let i=0;i<p.vi;i++)assert(Math.hypot(p.v[i*5]-x,p.v[i*5+2]-z)<radius,'Service drive exceeds its render bounds')
   draws++
  })
  assert.equal(draws,6)
 }
 for(let [x,z,a,u,y,target]of plaques[id]||[]){
  const depth=surface(b,f.sub(x,z,a),u,y,target+.148)
  assert(Math.abs(depth-target)<.005,'Hidden panel at '+[id,l,u,y,target,depth])
 }
}
const triangles=checkSiteFaces(calBirch,data,localSites,inspect)
console.log({sites:ids.length,steps,seats:seats.length,diners:diners.length,cars:calBirchStalls.length+laneVehicles.length,triangles})
