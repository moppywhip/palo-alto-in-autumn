import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
import {building} from '../src/block.js'
import {World} from '../src/world.js'
import {box,overlaps} from './parkedCars.mjs'
import {facing} from '../src/porchFrame.js'
import {inspect} from '../mac/frontage.mjs'
import {M} from '../src/palette.js'
import {checkMesh,checkPaving,follow} from './siteSurvey.js'

const data=JSON.parse(readFileSync('geo/world.json'))
assert(data.southgate)
const w=new World(data,null),g=w.nav
// Curb spaces must still leave room for a bicycle when the other side
// is occupied. Check both noses and tails against the full driveway cuts.
const curbCars=w.life.list.filter(([x,z,a,k,color,y])=>
 !y&&x> -470&&x< -240&&z>1416&&z<1573).map(box)
assert.equal(curbCars.length,13)
for(const car of curbCars){
 const {f,l,w,x,z}=car
 for(const b of curbCars)if(b!==car)assert(!overlaps(car,b,.34))
 for(const t of [-.5,0,.5]){
  for(const u of [-.5,.5]){
   const [X,,Z]=f.p(t*l,0,u*w)
   assert.equal(g.skin(X,Z),1,'parked wheel or bumper over a curb')
  }
  const [X,,Z]=f.p(t*l,0,-2.484)
  assert.equal(g.skin(X,Z),1)
  assert(!g.occupied(X,Z,.529),'bike line squeezed by parked cars')
 }
 for(const [X,Z,u,v,r]of g.aprons){
  if(Math.abs((x-X)*v-(z-Z)*u)>2.56)continue
  const [center,reach]=car.limits(u,v)
  assert(Math.abs(center-X*u-Z*v)>reach+r+.239,'obstructed driveway')
 }
}
const byId=new Map(data.b.map(r=>[r[0],r]))
assert(!byId.has(67011),'former outbuilding over the Mariposa paving')
assert.equal(byId.get(49897)[11][2][3],null,'two openings on the shared Escobita drive')
for(const id of [49936,67012,49897,49919,49656,49694]){
 const r=byId.get(id)
 assert(r[1]===(id===49694?5:0)&&r[10]&&(r[1]===5||r[11]),'missing surveyed house or garage '+id)
}

// Two sections through Portola, Madrono, Escobita, Castilleja and
// Mariposa. Each has its own width, planting strip and sidewalks.
for(const [z,runs] of [
 [1516,[[-536.69,7.93],[-456,7.44],[-375.84,7.7],[-327.38,7.62],[-251.16,7.56]]],
 [1542,[[-540.82,7.52],[-460.36,7.38],[-380.12,7.68],[-327.4,7.62],[-251.1,7.5]]]
]){
 for(const [x,width] of runs){
  for(let t=.067;t<width-.037;t+=.067)assert.equal(g.skin(x+t,z),1,'narrow road '+[x,t,z])
  for(const s of [-1,1]){
   const sample=d=>g.skin(x+(s>0?width:0)+s*d,z)
   assert.notEqual(sample(.043),1,'wide road '+[x,s,z])
   assert.equal(sample(2.53),2,'missing walk '+[x,s,z])
   assert.notEqual(sample(3.52),2,'walk in yard '+[x,s,z])
  }
 }
}

function stairs(id,limits,budget,h,start,profile,pavement){
 const r=byId.get(id),f=facing(null,r)
 const {report}=inspect(w,r)
 assert.equal(report.source,'Site drawing')
 assert.deepEqual(Object.keys(report.views),['street','walk','return'])
 assert(report.aprons.some(([i])=>i===id))
 for(const [label,[x,z,yaw,pitch,eye]] of Object.entries(report.views)){
  assert.equal(g.skin(x,z),label==='street'?1:2)
  assert(!g.inside(x,z)&&!g.occupied(x,z,.31))
  assert(Math.abs(eye-g.height(x,z)-1.63)<.002)
  assert(Math.abs(pitch)<.5&&Math.cos(yaw)*(f.x-x)+Math.sin(yaw)*(f.z-z)>0)
 }
 function place(x,z){const [a,,b]=f.p(x,0,z);return [a,b]}
 checkMesh(id,building,r,limits,h,budget,[])
 // The old ground tile seam at 1536 bisected these drives. Check the
 // delivered ramp and both wings using the actual world, after fitting.
 const cuts=g.aprons.filter(k=>k[7]===id)
 assert.equal(cuts.length,1,'curb across driveway at '+id)
 const [x,z,u,v,half,d]=cuts[0]
 assert(half>1.67&&d>1.77&&d<1.83)
 for(const a of [-1.15,0,1.15]){
  const at=t=>[x+a*u-t*v,z+a*v+t*u]
  const values=follow(g,[at(-.48),at(d+.86)])
  assert(values.at(0)<.03&&values.at(-1)>.13)
 }
 for(const x of [-.24,0,.24]){
  const values=follow(g,[place(x,start),place(x,.73)],.34,.164)
  assert.deepEqual([...new Set(values.map(y=>Math.round(1000*y)))],profile,'treads at '+id)
 }
 const checks=pavement.map(([z,mat,tol=.012,x=0])=>[...place(x,z),mat,tol])
 checkPaving(g,[[building,r]],checks,y=>y+.28)
}

stairs(67012,[-286,1521,-251,1540],15200,5.99,8.58,
 [139,146,302,451,600],[
 [7.34,M.BRICKWALK],[6.46,M.BRICKWALK],[4.22,M.BRICKWALK],[1.52,M.BRICKWALK]
])
stairs(49936,[-415,1510,-379,1537],11100,8.08,9.64,
 [139,149,287,421,555,715,868,1021],[
 [8.18,M.BRICKWALK],[5.69,M.BRICKWALK],[2.69,M.BRICKWALK],[1.19,M.STONE],
 [4.18,M.GRASS,.018,-3.7],[5.68,M.GRASS,.018,4.12]
])
stairs(49862,[-279,1484,-251,1504],16300,6.4,6.8,
 [139,147,262,418,567],[
 [5.28,M.CONCRETE],[3.02,M.CONCRETE],[1.62,M.CONCRETE],[.324,M.CONCRETE]
])
// The Escobita lane is recorded on the blue house. Test the second
// porch off axis, then make sure the garage opens onto the driveway.
{
 const row=byId.get(49897),f=facing(null,row)
 const place=(x,z)=>{const [a,,b]=f.p(x,0,z);return [a,b]}
 checkMesh(49897,building,row,[-418,1530,-382,1553],7.11,9200,[])
 for(const x of [-2.014,-1.797,-1.562]){
  const h=follow(g,[place(x,8.69),place(x,.627)],.341,.157)
  assert.deepEqual([...new Set(h.map(y=>Math.round(y*1000)))],[139,145,294,435])
 }
 checkPaving(g,[[building,row]],[7.62,4.7,1.51].map(z=>[...place(-1.797,z),M.CONCRETE,.012]))
 const garage=byId.get(49901)
 checkMesh(49901,building,garage,[-416,1522,-404,1537],5.136,1700,[])
 const q=facing(null,garage,3)
 const at=z=>{const [a,,b]=q.p(-.74,0,z);return [a,b]}
 assert(g.inside(...at(-.22)))
 follow(g,[at(1.623),at(.568)])
 assert(q.u*f.u+q.v*f.v>.998,'garage should face Escobita')
}
console.log('Southgate streets, driveways, brick walks, porch steps and lawn grades')
