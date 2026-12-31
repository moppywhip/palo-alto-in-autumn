// The point set comes from the most detailed model. A walk over a
// lookup boundary must be independent of the coarser model on screen.
import assert from 'node:assert/strict'
import {rng} from '../src/palette.js'
import {shoppingFixtures} from '../mac/retailLight.mjs'
import {local,fixtureGrid,venues,cells} from '../mac/fixtures.mjs'
import {mallRooms} from '../src/stanfordMall/rooms.js'
import {anchors} from '../src/stanfordCenter/anchors.js'
import {connected} from '../src/campusBoundary.js'
import {campusRooms,bookName,levels} from '../src/whitePlaza/bookPlan.js'
const rooms=shoppingFixtures()
const bookstore=rooms.filter(r=>r.plan.name===bookName)
assert.deepEqual(bookstore.map(r=>r.plan.y).sort((a,b)=>a-b),connected?levels:[])
const random=rng(38863)
let count=0,peak=0,checks=0
for(let shop of [...mallRooms,...anchors,...campusRooms]){
 const floors=rooms.filter(r=>r.plan.name===shop.name)
 assert(floors.length,'unlit '+shop.name)
 for(let r of floors){
  for(let [X,Y,Z,radius,k,c,down]of r.lights){
   // At the top of a dining table the radial falloff in Fixtures.metal
   // must still deliver light, even under the highest ceiling.
   const h=Y-r.plan.y,d=h-.76
   const f=Math.max(0,1-(d/radius)**2)
   if(h>3.8)assert(k*2.86*f*f/(1+.924*d*d)>.018,shop.name+' lamp too short at '+h)
   assert(r.footprint.contains(X,Z),shop.name+' outside footprint '+[X,Z])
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
// The theatre's shaded pendants are directional too. Check the actual
// beam of every fixture, including the older omnidirectional bulbs.
let lampIndex=0
for(const room of [...venues,...rooms])for(const lamp of room.lights){
 const down=lamp[6]??0
 assert.equal(f[u[10]+8*lampIndex+7],Math.fround(down),room.plan.name+' beam '+lampIndex)
 if(lampIndex>=old)assert(down>0)
 lampIndex++
}
assert.equal(lampIndex,u[12])
// Query the actual binary at every instrument. Verify priority across
// neighbouring L-shaped leases as well as the room-local lamp index.
const masks=u[10]+8*u[12]
assert(masks<u.length)
function matches(id,x,y,z){
 const k=u[7]+12*id
 if(y<=f[k+6]||y>=f[k+7])return false
 const dx=x-f[k],dz=z-f[k+1]
 const a=dx*f[k+2]+dz*f[k+3]+f[k+4],b=dx*f[k+3]-dz*f[k+2]
 if(a<=0||a>=f[k+4]*2||b<=0||b>=f[k+5])return false
 const cell=u[k+11]+Math.floor(a*f[k+8])+Math.floor(b*f[k+8])*u[k+9]
 const off=u[masks+cell]
 if(off<2)return off===0
 let inside=false
 for(let i=off+1,j=off+2*u[off]-1;i<off+2*u[off];j=i,i+=2){
  if((f[i+1]>z)!==(f[j+1]>z)&&x<f[i]+(f[j]-f[i])*(z-f[i+1])/(f[j+1]-f[i+1]))inside=!inside
 }
 return inside
}
let checked=0
for(const [id,r]of rooms.entries()){
 const target=id+venues.length
 for(const [x,y,z]of r.lights){
  const i=Math.floor(x/16)-(u[2]|0),j=Math.floor(z/16)-(u[3]|0)
  const k=16+2*(i+j*u[4]),start=u[6]+u[k]
  const list=u.subarray(start,start+u[k+1])
  const got=list.find(index=>matches(index,x,y,z))
  assert.equal(got,target,r.plan.name+' lamp assigned to '+rooms[got-venues.length]?.plan.name+' at '+[x,y,z])
 }
 for(let i=0;i<400;i++){
  const a=random.b(-r.width,r.width),b=random.b(0,r.depth),p=r.plan
  const x=p.x+a*Math.cos(p.a)+b*Math.sin(p.a)
  const z=p.z+a*Math.sin(p.a)-b*Math.cos(p.a)
  const value=matches(target,x,r.plan.y+1,z)
  if(value!==r.footprint.contains(x,z)){
   assert([-.001,.001].some(dx=>[-.001,.001].some(dz=>r.footprint.contains(x+dx,z+dz)===value)),p.name+' binary wall disagreement at '+[x,z])
  }
  checked++
 }
}
console.log('Verified',count,'lamp locations and',checked,'samples against lease outlines')
assert(peak<28,'too many lamps per retail cell '+peak)
console.log('Direct lighting',rooms.length,'floors',count,'lights',checks,'samples, peak',peak)
