// The Sherman to Grant passage, arcade, restaurant and both sides
// of the residential stretch. Walk the same paths in both directions.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {specs} from '../src/motors.js'
import {Frame} from '../src/mesh.js'
import {World} from '../src/world.js'
import {localSites} from '../src/localSites.js'
import {cal,local} from '../src/calBirchPlan.js'
import {nearBench,seatApproach} from '../src/benches.js'
import {checkSiteFaces} from './planeFaces.js'
import {starPoint,starTables} from '../src/calWestGrantStarPlan.js'
import {slopeGrade} from '../src/calWestGrantRamp.js'
import {stepGrade} from '../src/calWestGrantSteps.js'
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=cal(null)
const ids=[43206,43207,43220,44760,44761,44725,65458,43208,43209,65646,65647,43213,43214]
const sites=ids.map(id=>localSites[id])
let steps=0
const where=({x,z})=>local(x,z).map(t=>+t.toFixed(3))
function travel(points,start){
 const q=f.sub(...points[0]),p=start||{x:q.x,z:q.z}
 if(!start)g.stream.spawn(p,false)
 for(let [u,v]of points.slice(1)){
  const {x,z}=p,end=f.sub(u,v),n=Math.ceil(Math.hypot(end.x-x,end.z-z)/.061)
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
const routes=[
 [[-180.181,193.768],[-180.063,217.249],[-180.067,275.74],[-179.931,298.717]],
 [[-178.841,299.176],[-156.871,299.189],[-132.973,299.19],[-123.24,299.199]],
 [[-179.641,207.985],[-145.255,207.952],[-105.882,207.971]],
 [[-151.453,205.751],[-151.352,214.658],[-156.35,217.117],[-156.353,239.716],[-156.363,251.904]],
 [[-163.651,205.256],[-163.537,211.403],[-171.867,215.408],[-171.884,246.707],[-171.899,251.682],[-156.356,251.656]],
 [[-145.358,235.657],[-156.224,235.627]],
 [[-156.36,251.662],[-155.338,259.162],[-155.329,280.139],[-155.183,302.176]],
 [[-179.991,260.617],[-170.634,260.618],[-170.375,261.793]],
 [[-180.033,269.051],[-178.973,269.025]],
 [[-171.893,299.192],[-171.898,295.201]],
 [[-179.954,293.609],[-178.301,293.576]],
 [[-142.616,302.241],[-142.615,261.544],[-126.472,261.551],[-125.667,299.678]],
 [[-138.341,299.239],[-138.311,290.758]],
 [[-179.731,114.573],[-156.691,114.621],[-133.094,114.253]],
 [[-180.181,115.833],[-180.194,157.947],[-180.175,193.768]],
 [[-178.78,120.486],[-178.643,154.827],[-178.706,177.147],[-178.771,192.895]],
 [[-176.052,138.537],[-176.059,141.131]],
 [[-179.011,139.472],[-175.823,139.472]],
 [[-179.13,167.078],[-175.911,167.078]],
 [[-179.807,194.543],[-132.07,194.477],[-80.002,194.46],[-59.293,194.322]],
 [[-167.021,113.897],[-167.021,119.67],[-167.021,125.038]],
 [[-167.021,121.992],[-156.693,121.992],[-156.693,130.447],[-156.693,146.732]],
 [[-156.445,113.641],[-156.442,122.38],[-156.444,137.416],[-156.131,144.19]],
 [[-157.34,120.35],[-144.302,120.351],[-144.298,124.061],[-137.412,124.061],[-137.412,132.634],[-138.093,132.634]],
 [[-131.933,111.657],[-131.944,131.528],[-131.901,143.738],[-139.773,146.371],[-154.204,146.389],[-153.648,166.973],[-148.413,176.516],[-148.409,197.011]],
 [[-145.517,154.377],[-145.517,166.392],[-145.524,170.217]],
 [[-142.81,154.245],[-142.81,171.032]],
 [[-140.194,154.199],[-140.194,169.704]],
 [[-128.31,194.633],[-128.317,186.954]],
 [[-115.743,194.066],[-115.78,182.541]],
 [[-107.112,194.137],[-107.117,167.772]],
 [[-98.321,194.682],[-98.282,178.347]],
 [[-87.715,194.537],[-87.727,186.756]],
 [[-80.461,194.591],[-80.481,186.734]],
 [[-66.431,196.888],[-66.469,181.908],[-65.714,166.697]],
 [[-123.395,207.801],[-123.347,218.662]],
 [[-102.193,208.367],[-102.184,235.513],[-117.295,235.491],[-144.091,235.601]]
]
for(let line of routes)both(line)
const seats=g.seatRows.filter(s=>s.site==='Sherman Plaza'||s.site==='Grant Avenue')
assert.equal(seats.length,10)
for(const s of seats){
 const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d}
 assert.equal(nearBench(world,p),s,'Missing seat approach at '+where(s))
 assert(Math.abs(g.floor(p)-s.base)<.021,'Ground at '+where(p))
 assert(!g.occupied(p.x,p.z,.248)&&!g.inside(p.x,p.z))
 travel([where(p),local(p.x+u*.412,p.z+v*.412)],p)
}
for(let tab of starTables(null)){
 const [x,z]=tab.approach,[u]=starPoint(x,z)
 const endpoint=local(x,z)
 if(tab.outside)both([[-167.021,115.219],[-167.021,116.529],endpoint])
 else both([[-167.021,116.452],[-167.021,121.878],[-166.737-u,121.878],endpoint])
}
for(let x of [-145.453,-143.886,-142.691,-140.151]){
 let prev=-10
 for(let z=154.341;z<165.322;z+=.051){
  const p=f.sub(x,z),height=g.floor(p),grade=slopeGrade(x,z)
  assert(Math.abs(height-grade)<.001,'No garage height at '+where(p))
  assert(height>prev-.001,'Reverse slope at '+where(p))
  prev=height
 }
}
for(let i=0;i<21;i++){
 const x=-137.414,z=125.126+(i+.5)*6.619/21
 const q=f.sub(x,z),h=stepGrade(x,z)
 assert(Math.abs(g.floor(q)-h)<.001)
 assert(Math.abs(h-(1.129+3.392*(i+1)/21))<.00001)
}
for(let [x,z]of [[-151.148,272.48],[-169.233,266.487],[-138.64,274.179],[-165.161,291.752],[-142.871,153.211],[-174.569,174.589],[-166.999,128.193],[-123.141,227.432],[-80.419,184.55],[-115.297,168.226]]){
 const p=f.sub(x,z)
 assert(g.inside(p.x,p.z)||g.occupied(p.x,p.z,.274),'Unblocked building core at '+[x,z])
}
// Check every tire against the grade, including crossfalls in the lot.
const lotCars=[]
for(const site of sites)site.extra?.({lotCars})
assert.equal(lotCars.length,46)
for(const [x,z,a,k,color,y]of lotCars){
 const same=world.lotCars.filter(c=>Math.hypot(c[0]-x,c[1]-z)<.194)
 assert.equal(same.length,1,'Parking conflict at '+where({x,z}))
 assert(g.inside(x,z)||g.occupied(x,z,.289),'Unblocked car at '+where({x,z}))
 const [,w,,run]=specs[k],q=new Frame(null,x,z,a)
 for(const s of [-1,1])for(const t of [-1,1]){
  const [X,,Z]=q.p(s*run/2,0,t*(w/2-.121))
  assert(Math.abs(y-g.height(X,Z))<.008,'Tire height at '+[where({x:X,z:Z}),y,g.height(X,Z)])
 }
}
const triangles=checkSiteFaces(sites,data,localSites)
console.log(sites.length+' west Grant sites, '+steps+' measured walking steps and '+triangles+' triangles')
