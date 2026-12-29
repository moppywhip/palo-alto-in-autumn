// The point set comes from the most detailed model. A walk over a
// lookup boundary must be independent of the coarser model on screen.
import assert from 'node:assert/strict'
import {rng} from '../src/palette.js'
import {shoppingFixtures} from '../mac/retailLight.mjs'
import {local,fixtureGrid,venues,cells} from '../mac/fixtures.mjs'
import {mallRooms} from '../src/stanfordMall/rooms.js'
import {anchors} from '../src/stanfordCenter/anchors.js'
const rooms=shoppingFixtures()
const random=rng(38863)
let count=0,peak=0,checks=0
for(let shop of [...mallRooms,...anchors]){
 const floors=rooms.filter(r=>r.plan.name===shop.name)
 assert(floors.length,'unlit '+shop.name)
 for(let r of floors){
  for(let [X,Y,Z,radius,k,c,down]of r.lights){
   assert(shop.contains(X,Z),shop.name+' outside footprint '+[X,Z])
   assert(Y>r.plan.y&&Y<r.top&&radius>.1&&k>0&&c>0&&down>0&&down<=1,'invalid luminaire')
  }
  count+=r.lights.length
  const {plan,depth,width,lights}=r
  const {rows,refs,w,pitch}=cells(r)
  let lamps=lights.map(([x,,z,r])=>[...local(plan,x,z),r])
  for(let i=0;i<850;i++){
   const x=random.b(-width,width),z=random.b(0,depth)
   let t=Math.floor(z/pitch)*w+Math.floor((x+width)/pitch)
   const [start,n]=rows[t]
   const indexes=new Set(refs.slice(start,start+n))
   for(let j=0;j<lamps.length;j++){
    const [a,b,r]=lamps[j]
    if((a-x)**2+(b-z)**2<r*r)assert(indexes.has(j),plan.name+' light cut off at '+[x,z])
   }
   checks++
   peak=Math.max(peak,n)
  }
 }
}
const grid=fixtureGrid([...venues,...rooms])
const u=new Uint32Array(grid.buffer,grid.byteOffset,grid.byteLength/4)
const f=new Float32Array(grid.buffer,grid.byteOffset,grid.byteLength/4)
assert.equal(u[11],venues.length+rooms.length)
const old=venues.reduce((k,r)=>k+r.lights.length,0)
assert.equal(u[12],count+old)
for(let i=0;i<u[12];i++)assert.equal(f[u[10]+8*i+7]>0,i>=old)
assert(peak<28,'too many lamps per retail cell '+peak)
console.log('Direct lighting',rooms.length,'floors',count,'lights',checks,'samples, peak',peak)
