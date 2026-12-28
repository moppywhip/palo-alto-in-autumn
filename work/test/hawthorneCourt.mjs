import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Frame,inside} from '../src/mesh.js'
import {setPrinter} from '../src/atlas.js'
import {specs} from '../src/motors.js'
import {M} from '../src/palette.js'
import {trolleyBarn,barn,barnLength,barnWidth} from '../src/trolleyBarn.js'
import {hawthorneStudio,studio,highEntry,postDoor} from '../src/hawthorneStudio.js'
import {almaClinic,almaFrame,half,clinicDoor,wingStart} from '../src/almaClinic.js'
import {alma235} from '../src/alma235.js'
import {hawthorneCourt} from '../src/hawthorneCourt.js'

setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync('geo/world.json'))
const w=new World(data,null),g=w.nav
const parcel=id=>data.b.find(r=>r[0]===id)
const tags=[59463,59464,59465,59469]
const before=[data.t.length,data.s.length,data.surveyedAprons.length,data.lots.length]
hawthorneCourt(data)
assert.deepEqual([data.t.length,data.s.length,data.surveyedAprons.length,data.lots.length],before)
assert.deepEqual(tags.map(id=>g.aprons.filter(a=>a[7]===id).length),[1,1,2,1])
assert.equal(parcel(59463)[1],3)
assert.equal(parcel(59464)[1],3)
assert.equal(parcel(59469)[1],0)
assert(!data.t.some(r=>r[0]===-158.23&&r[1]===-356.67))
const lines=[
 [[-92.38,-414.142],[-92.39,-371.835],[-93.542,-369.391],[-93.561,-347.13]],
 [[-126.1,-415.369],[-94.921,-415.349],[-92.391,-413.86]],
 [[-115.294,-417.242],[-115.29,-406.992]],
 [[-98.32,-415.31],[-98.28,-408.133]],
 [[-93.378,-354.043],[-104.18,-354.041]],
 [[-164.336,-414.823],[-164.331,-411.88],[-163.709,-406.593],[-163.741,-342.823]],
 [[-165.649,-369.987],[-137.224,-369.962],[-136.441,-368.541],[-135.453,-367.532]],
 [[-154.217,-370.075],[-154.217,-372.026]],
 [[-92.39,-371.824],[-97.944,-371.729],[-97.931,-372.84]],
 [[-165.938,-348.193],[-155.311,-348.162]],
 [[-159.911,-348.562],[-158.251,-349.071]]
]
// Keep the continuous path along both sides of this block, the barn's
// entrance, both office doors and both shops open all the way to the sill.
let samples=0
for(const line of lines){
 for(let i=1;i<line.length;i++){
  const [x,z]=line[i-1],[X,Z]=line[i],n=Math.ceil(Math.hypot(X-x,Z-z)/.028)
  let h=g.height(x,z)
  for(let j=0;j<=n;j++){
   const u=x+(X-x)*j/n,v=z+(Z-z)*j/n,y=g.height(u,v)
   assert(!g.inside(u,v)&&!g.occupied(u,v,.285),'obstructed walk '+[u,v])
   assert(Math.abs(h-y)<.051,'step '+[u,v,h,y])
   h=y
   samples++
  }
 }
}
const cars=w.lotCars.filter(([x,z])=>x> -163.3&&x< -92.9&&z> -415.1&&z< -344.79)
assert.equal(cars.length,13)
assert(!cars.some(([x,z])=>x< -125&&z> -362))
for(let [x,z,a,k] of cars){
 assert(g.inside(x,z))
 const q=new Frame(null,x,z,a),[L,W]=specs[k]
 for(let i of [-1,0,1])for(let j of [-1,0,1]){
  const [X,,Z]=q.p(i*L*.5,0,j*W*.5)
  assert(!tags.some(id=>inside(X,Z,parcel(id)[4])),'car '+[x,z]+' clips a wall at '+[X,Z])
 }
}
const barrier=(q,x,z,expected=true)=>{
 const [X,,Z]=q.p(x,0,z)
 assert.equal(g.inside(X,Z),expected,'boundary at '+[X,Z])
}
barrier(barn(null),barnWidth*.5-.06,-barnLength*.5)
barrier(barn(null),barnWidth*.5+.547,-barnLength*.5,false)
barrier(studio(null),0,-.638,false)
barrier(studio(null),0,-1.478)
barrier(highEntry(null),postDoor,-.259)
barrier(almaFrame(null),half-.153,-clinicDoor)
barrier(almaFrame(null),half+.362,-clinicDoor,false)
barrier(almaFrame(null),14.241,-wingStart-.123)
barrier(almaFrame(null),14.241,-wingStart+.588,false)
const b=w.batch
let triangles=0
for(const [id,render] of [[59463,trolleyBarn],[59464,almaClinic],[59465,hawthorneStudio],[59469,alma235]]){
 for(let l of [0,1,2]){
  b.vi=b.ii=0
  render(b,parcel(id),l)
  const p=b.v.subarray(0,5*b.vi)
  assert(b.vi>96&&b.ii>189&&p.every(Number.isFinite),'geometry '+[id,l])
  let glazing=0
  for(let j=0;j<b.vi;j++)if([M.GLASS,M.WINDOW,M.BLINDS,M.SHOP].includes(b.n[j*4+3]))glazing++
  assert(glazing>3,'missing glazing '+[id,l])
  triangles+=b.ii/3
 }
}
console.log({samples,parked:cars.length,triangles})
