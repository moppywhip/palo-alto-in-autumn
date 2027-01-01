// Run against geo/world.json or supply a south survey as argv[2].
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame,bounds} from '../src/mesh.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {localSites} from '../src/localSites.js'
import {calParkSouth} from '../src/calParkSouth.js'
import {cal,point,local} from '../src/calParkFrame.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {specs} from '../src/motors.js'
import {checkSiteFaces} from './planeFaces.js'
import {surface} from './surface.js'
import {checkPaving} from './siteSurvey.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const ids=calParkSouth.map(s=>s.id)
assert.equal(new Set(ids).size,ids.length)
for(const id of ids){
 assert.equal(data.b.filter(b=>b[0]===id).length,1,'Missing or duplicate building '+id)
}
const world=new World(data),g=world.nav,f=cal(null)
for(const i of [65541,65542,65543,65544,43239,65546,65550,65551,65552,65553,65554,65555,65556,65557,65558,65559,65560,65561,65562,65563,65564,65565,65566,65567,65568,65569,65570]){
 assert(ids.includes(i))
}
const pos=([u,v])=>{
 const [x,z]=point(f,u,v)
 return {x,z}
}
const label=({x,z})=>local(x,z).map(u=>+u.toFixed(3))
const blocked=([x,z],r)=>g.inside(x,z)||g.occupied(x,z,r)
let steps=0
function route(list,r=.35,step=.032){
 let low=Infinity,high=-Infinity
 for(let path of [list,list.slice().reverse()]){
  const p=pos(path[0])
  g.stream.spawn(p,false)
  for(let i=1;i<path.length;i++){
   const a=pos(path[i-1]),b=pos(path[i])
   const n=Math.ceil(Math.hypot(a.x-b.x,a.z-b.z)/.071)
   const dx=(b.x-a.x)/n,dz=(b.z-a.z)/n
   for(let j=1;j<=n;j++){
    const h=g.floor(p)
    g.move(p,dx,dz)
    const y=g.floor(p)
    assert(Math.hypot(p.x-a.x-j*dx,p.z-a.z-j*dz)<.027,'Cannot reach '+path[i]+' at '+label(p))
    assert(!blocked([p.x,p.z],r),'Obstruction at '+label(p))
    assert(Math.abs(y-h)<=step,'Grade break at '+[label(p),h,y])
    high=Math.max(high,y)
    low=Math.min(low,y)
    steps++
   }
  }
 }
 return [low,high]
}

// Full descent through the sidewalk crossing. The garage gate closes
// the lower end and the parapets prevent stepping off the retaining walls.
for(let u of [289.41,291.535,293.628]){
 const [low,high]=route([[u,104.13],[u,85.55]],.535)
 assert(low< -2.38&&high>.14,'Private garage slope')
 assert(blocked(point(f,u,84.695),.343))
}
for(let u of [288.402,294.693]){
 for(let v of [84.917,87.941,93.316,99.721])assert(blocked(point(f,u,v),.342))
}
for(let v of [101.09,101.608,102.245]){
 route([[285.077,v],[298.047,v]],.366,.066)
}
route([[287.286,102.225],[287.146,84.772]])
route([[296.313,101.351],[296.31,97.555]])
route([[302.655,102.001],[302.655,95.077]],.338,.055)
route([[309.355,102.06],[309.355,95.028]],.338,.055)

// The aisle between the two rows of angled stalls remains clear.
route([local(-224.81,2522.48),local(-224.776,2696.11)],.479)
for(const z of [2532.25,2548,2580,2595,2616,2636,2667,2689,2704]){
 assert(blocked([-234.528,z],.318),'Missing garden screen at '+z)
 assert(!blocked([-231.174,z],.551),'Obstructed parking bay at '+z)
}

// The driveway entrance faces the garage. The back parking lane has a
// short jog around the last corner of the office and exits onto Grant.
route([[289.68,109.796],[289.661,115.911],
 ...[[-282.81,2606.99],[-282.649,2658.71],[-281.286,2661.471],[-278.061,2662.998],
     [-277.744,2665.093],[-277.62,2676.814],[-277.294,2679.254],[-277.093,2683.393]]
 .map(([x,z])=>local(x,z))],.487,.039)
route([local(-289.263,2635.32),local(-275.696,2635.37)],.409,.042)
route([local(-290.577,2595.631),local(-281.718,2595.994)],.384,.041)

// Park Boulevard turning into Sherman, along the screened porch and
// across the hammerhead opposite the residential garage.
route([[252.907,140.034],[252.958,114.193],[253.328,112.957],[270.364,112.776],[286.441,112.706]],.368,.087)
route([[253.275,129.317],[255.725,129.317]],.378,.034)
route([[253.546,114.484],[257.312,114.572]],.37,.039)
assert(blocked(point(f,256.425,129.334),.329))
assert(blocked(point(f,264.277,113.951),.329))

// Stay on the continuous walk between the curb trees and the shadow
// of the fins. Turn into the recessed lobby, then round the corner.
route([[248.878,112.845],[248.908,184.981]],.734,.024)
route([[253.132,116.21],[253.158,186.981]],.445,.032)
for(let [u,v]of [[252.481,118.053],[252.459,169.367]])assert(blocked(point(f,u,v),.153))
route([[253.391,139.911],[253.349,191.54],[253.789,193.518],
 [255.514,194.991],[256.718,195.221],[281.723,195.431]],.424,.046)
route([[253.472,154.412],[257.575,154.433]],.377,.033)
route([[253.652,170.197],[255.571,170.367]],.369,.033)
// Follow the unbroken Park sidewalk into the office, across the open
// parking drive, then turn east on the Grant side toward the garage.
route([[252.726,211.334],[252.776,237.619],[252.779,259.599],[252.74,280.523]],.379,.052)
route([[252.744,236.723],[253.873,236.715]])
route([[252.801,248.089],[268.593,248.102]],.421,.05)
route([[252.768,210.373],[253.438,209.504],[254.879,209.149],[271.049,209.074],[293.633,208.823]],.389,.048)
route([[248.235,211.3],[248.177,271.69]],.811,.026)
for(const v of [201.661,204.143,206.697]){
 const [low,high]=route([[293.37,v],[312.91,v]],.456,.026)
 assert(low< -2.44&&high>.029&&high<.051,'Sloped drive on Grant')
 assert(blocked(point(f,313.764,v),.216),'Garage not closed at '+v)
}
for(const u of [295.23,297.94,303.17,311.437]){
 for(const v of [200.81,207.551])assert(blocked(point(f,u,v),.221),'Missing retaining wall '+[u,v])
}
const seats=g.seatRows.filter(s=>s.site==='2555 Park')
const available=new Set([...world.benches.values()].flat())
assert.equal(seats.length,18)
for(const s of seats){
 const [x,z,r]=seatApproach(s),p={x:s.x+x*r,z:s.z+z*r}
 assert(available.has(s),'Missing seat at '+label(s))
 assert(Math.abs(g.floor(s)-s.base)<.004,'Raised seat at '+label(s))
 assert(!blocked([p.x,p.z],.329),'Bench approach at '+label(p))
 assert.equal(nearBench(world,p),s,'Seat selection at '+label(p))
 const [u,v]=local(p.x,p.z)
 route([[253.341,v],[u,v]],.329)
}
const cars=[]
for(let s of calParkSouth)s.extra?.({lotCars:cars})
const street=cars.filter(v=>v[5]===0)
assert.equal(street.length,10)
assert.equal(street.filter(([x,z])=>local(x,z)[0]>258).length,5)
for(let [x,z,a,k]of street){
 const [length,width]=specs[k],car=new Frame(null,x,z,a)
 const [cx,cz]=local(x,z),grant=cx>258
 if(grant)assert(Math.cos(car.a-f.a)*(cz<201?-1:1)>.994,'Wrong side of Grant at '+label(car))
 else assert(Math.sin(car.a-f.a)<-.995,'Wrong side of Park at '+label(car))
 for(let i of [-1,1])for(let j of [-1,1]){
  const p=point(car,i*length/2,j*width/2),[u,v]=local(...p)
  assert.equal(g.skin(...p),1,'Street parking off road at '+[u,v])
  if(grant){
   assert(u>261&&u<293&&Math.abs(v-202.113)>2.661,'Grant lane or gate at '+[u,v])
  }else if(cz>200){
   assert(u>249.141&&u<251.19&&v>227&&v<237,'Grant crossing or bike lane at '+[u,v])
  }else{
   assert(u>249.814&&u<252.047,'Curb or cycle lane at '+[u,v])
   assert(v<181&&v>116&&Math.abs(v-130.065)>3.6,'Driveway or crossing at '+[u,v])
  }
 }
}
for(let v of cars){
 const [x,z,a,k,,h]=v
 const [,w,,axle]=specs[k],car=new Frame(null,x,z,a)
 const found=world.lotCars.filter(p=>Math.hypot(p[0]-x,p[1]-z)<.191)
 assert.deepEqual(found,[v],'Car mismatch at '+label(car))
 assert(blocked([x,z],.28))
 for(let i of [-1,1])for(let j of [-1,1]){
  const wheel=point(car,i*axle/2,j*(w/2-.134))
  assert(Math.abs(h-g.height(...wheel))<.006,'Wheel off ground at '+label(car))
 }
}
setPrinter(()=>[0,0,1,1])
const strip=[[295.59,98.14,M.BRICKWALK],[286.94,97.05,M.ROAD],[302.793,99.17,M.CONCRETE]]
for(let u of [289.548,291.529,293.492])for(let j=0;j<25;j++){
 strip.push([u,85.781+.584*j,M.CONCRETE])
}
checkPaving(g,[[localSites[65546].draw,[]]],strip.map(([u,v,m])=>[...point(f,u,v),m]))
const laneChecks=[[-278.072,2661.623,M.ROAD],[-277.428,2673.452,M.ROAD],[-272.282,2674.282,M.ROAD]]
for(let i=0;i<20;i++)laneChecks.push([-275.789,2601.142+i*3.057,M.CONCRETE])
for(let z of [2623.197,2624.151,2626.764])laneChecks.push([-277.51,z,M.CONCRETE])
checkPaving(g,[[localSites[65554].draw,[]]],laneChecks)
const porch=[[257.61,154.341],[255.73,170.21],[258.726,193.596],[263.107,193.579],[271.034,194.271]]
for(let s of seats){
 const [u,v]=local(s.x,s.z)
 porch.push([u-.413,v])
}
checkPaving(g,[[localSites[65544].draw,[]]],porch.map(([u,v])=>[...point(f,u,v),M.CONCRETE]))
const drive=[]
for(let j=0;j<24;j++)for(const v of [201.661,204.143,206.697]){
 drive.push([...point(f,295.422+.739*j,v),M.CONCRETE])
}
// The planter over the roll-up door is below street-level eye height
// but more than two metres over the ramp. Follow the rider downhill.
checkPaving(g,[[localSites[65565].draw,[]]],drive,h=>h+2)
const lot=[[254.036,236.812,M.CONCRETE],[257.652,248.137,M.ROAD],[267.829,247.933,M.ROAD]]
checkPaving(g,[[localSites[65567].draw,[]]],lot.map(([u,v,m])=>[...point(f,u,v),m]))
const neighbors=[65545,65547,65548,65549,2200149].map(k=>localSites[k])
const heights=new Map([
 [65541,8.27],[65542,5.87],[65543,9.75],[65544,12.34],[43239,4.96],
 [65546,12.52],[65550,11.92],[65554,6.73],[65560,11.62],[65564,11.67],
 [65565,11.527],[65566,12.173],[65567,9.769],[65568,11.661],[65569,4.002],[65570,11.387]
])
const tris=checkSiteFaces([...calParkSouth,...neighbors],data,localSites,(id,b,l)=>{
 if(ids.includes(id)){
  // Native camera sweeps use the block's radius as their broad phase.
  // Include the remote garden walls and parking aisles in this check.
  const [x,z,X,Z]=bounds(data.b.find(p=>p[0]===id)[4])
  const cell=world.blocks.get(Math.floor((x+X)/90)*1000+Math.floor((z+Z)/90))
  let reach=0
  for(let i=0;i<b.vi*5;i+=5)reach=Math.max(reach,Math.hypot(b.v[i]-cell.x,b.v[i+2]-cell.z))
  assert(reach<=45+cell.extra,'Outside camera sweep at '+[id,l,reach,cell.extra])
 }
 if(id===65568){
  const q=f.sub(254.227,272.903,Math.PI/2)
  const bay=surface(b,q,1.223,4.708,1.154)
  assert(bay>.88&&bay<.923,'Projected screen at 2585, level '+[l,bay])
  assert(Math.abs(surface(b,q,-1.71,5.73)+.012)<.002,'Blank wall beside bay at 2585')
 }
 if(!heights.has(id))return
 let roof=0
 for(let i=0;i<b.vi;i++)roof=Math.max(roof,b.v[i*5+1])
 assert(Math.abs(roof-heights.get(id))<.065,'Roof height on '+[id,l,roof])
})
console.log({sites:ids.length,steps,cars:cars.length,seats:seats.length,surfaces:strip.length+laneChecks.length+porch.length+drive.length+lot.length,trianglesIncludingNeighbors:tris})
