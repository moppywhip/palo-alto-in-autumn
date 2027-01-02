import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {hoover,stanfordStadium} from '../mac/campusView.mjs'
const dem=readFileSync('assets/peninsula.dem')
assert.equal(dem.length,2048*2048*2)
const height=(x,z)=>dem.readInt16LE(2*(z*2048+x))/10
let grade=0
for(let i of [1023,1024])for(let j of [1023,1024])grade+=height(i,j)/4
assert(Math.abs(grade)<4)
function ridge(dx,dz){
 let best=-1e3
 for(let j=23;j<=944;j++){
  let x=Math.round(1023.5+j*dx),z=Math.round(1023.5+j*dz)
  let d=j*56
  best=Math.max(best,(height(x,z)-1.7)/d-d/14840000)
 }
 return best
}
assert(ridge(-1,0)>.034&&ridge(-1,0)<.059)
assert(ridge(1,0)>.011&&ridge(1,0)<.023)
assert(ridge(0,1)<.014)
const {trees,roofs,ground}=JSON.parse(readFileSync('assets/outlook.json'))
import {campusOutline} from '../src/campusBoundary.js'
import {inside} from '../src/mesh.js'
import {replacedRoof} from '../mac/horizon.mjs'
const data=JSON.parse(readFileSync('geo/world.json'))
const inTown=new Set(data.b.map(b=>b[0])),replaced=replacedRoof(data)
const retired=[],campus=[]
let shared=0
assert(roofs.length>4500&&trees.length>64000)
assert.equal(trees.length%4,0)
for(let j=0;j<trees.length;j+=4){
 let [x,z,y,h]=trees.slice(j,j+4).map(q=>.1*q)
 assert(Math.max(-584-x,x-884,-863-z,z-1453)>50&&Math.abs(y)<96&&h>=10&&h<=55)
}
for(let [id,y,h,p] of roofs){
 if(replaced(id,p)){
  if(inTown.has(id))shared++
  else if(p.some((x,i)=>i%2===0&&inside(x,p[i+1],campusOutline)))campus.push(id)
  else retired.push(id)
 }else assert(!inTown.has(id)&&id!==60436&&id!==60365)
 assert(p.length>=6&&p.length%2===0&&p.every(Number.isFinite))
 assert(y>=-45&&y<112&&h>=3&&h<=100)
}
if(data.oldPaloAlto){
 // As the map grows distant silhouettes become full buildings.
 // Check the additional outlines that intersect the Stanford survey
 // separately from the obsolete footprints inside the town streets.
 // These four roofs at the Stanford boundary now have walkable lots.
 const terrace=[44302,44303,44360,44370]
 for(const id of terrace)assert.equal(inTown.has(id),!!data.collegeTerrace)
 const remaining=[44433,60709,60712,60722,60723,60727,62650]
 assert.deepEqual(campus.sort((a,b)=>a-b),data.collegeTerrace?remaining:terrace.concat(remaining))
 assert(shared>=1200)
 assert.deepEqual(retired.sort((a,b)=>a-b),[44722,44741,48187,65540,67748])
 assert(replaced(-1,[-930,2505,400,2505,400,2508,-930,2508]))
}else assert.equal(shared+retired.length+campus.length,0)
assert.equal(ground[2],60)
assert(ground[3].every(row=>row.length===78&&row.every(Number.isFinite)))
for(let [shape,x,z,y] of [[hoover,-1716,886,96.24],[stanfordStadium,-790,822,40.93]]){
 const b=shape()
 let top=-1e4
 for(let j=0;j<b.vi;j++){
  let p=b.v[j*5],h=b.v[j*5+1],q=b.v[j*5+2]
  assert(Math.hypot(p-x,q-z)<147)
  top=Math.max(h,top)
 }
 assert(Math.abs(top-y)<.15)
 for(let j=0;j<b.ii;j++)assert(b.i[j]<b.vi)
}
console.log({roofs:roofs.length,crowns:trees.length/4,grade})
