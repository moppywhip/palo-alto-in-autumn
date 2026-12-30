import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {setPrinter} from '../src/atlas.js'
import {house} from '../src/house.js'
import {facing} from '../src/porchFrame.js'
import {addisonHomes,addisonLots} from '../src/addison.js'
import {connection} from '../src/aprons.js'
import {surface} from './surface.js'

setPrinter(()=>[0,0,1,1])
const d=JSON.parse(readFileSync('geo/world.json'))
const {nav,batch:b}=new World(d,null)
const sites=d.b.filter(row=>addisonHomes.has(row[0]))
assert.equal(sites.length,9)
const before=JSON.stringify(sites)
addisonLots(d)
assert.equal(JSON.stringify(sites),before)
const plan={
 // approach centre, raised floor, recess, bottom tread and projecting windows
 51631:[-.401,.873,1.737,1.672,-3.71,.683],
 51619:[.084,.906,1.752,1.477],
 51620:[1.98,.899,2.687,1.562],
 51632:[1.952,1.103,1.834,1.821,-1.884,.482],
 50545:[.018,1.096,2.162,1.899],
 50546:[.078,1.146,1.621,1.911,-2.878,.373],
 50517:[-.813,.591,1.741,1.038],
 50518:[1.958,.821,1.121,1.339],
 50547:[-4.388,.673,1.522,1.065]
}
let samples=0,bays=0,drives=0,rays=0
function open(x,z,r=.301){
 assert(!nav.occupied(x,z,r)&&!nav.inside(x,z),'blocked at '+[x,z])
 samples++
}
b.growth=[]
b.expandGarden=true
for(const row of sites){
 const id=row[0],f=facing(null,row)
 const [depth,,,drive]=row[11][2]
 const [dx,B,D,toe,bay,projection]=plan[id]
 if(drive){
  assert(connection(drive)>0,'missing curb cut at '+id)
  drives++
 }
 // Walk from the public pavement through each gate as far as the step.
 for(let z=depth+1.36;z>toe+.421;z-=.067)
  for(let x of [dx-.189,dx,dx+.189]){
   const [X,,Z]=f.p(x,0,z)
   open(X,Z)
  }
 const [x,,z]=f.p(dx,0,toe-.21)
 assert(nav.occupied(x,z,.224)||nav.inside(x,z),'step missed '+id)
 for(let l=0;l<3;l++){
  b.vi=b.ii=b.growth.length=0
  house(b,row,l)
  assert(b.vi>500&&b.ii%3===0)
  assert(b.v.subarray(0,5*b.vi).every(Number.isFinite))
  assert(b.i.subarray(0,b.ii).every(j=>j<b.vi))
  // A side-facing door can leave the rear wall blank. It must still be
  // visible beyond both the original facade and the new porch header.
  for(let x of [dx-.172,dx+.082,dx+.219]){
   const hit=surface(b,f,x,B+1.174)
   assert(hit>=-D-.006&&hit<.338-D,JSON.stringify({id,l,x,hit,D}))
   rays++
  }
  const riser=surface(b,f,dx,.224,toe+.181)
  assert(Math.abs(riser-toe)<.064,JSON.stringify({id,l,riser,toe}))
  if(bay){
   const glass=surface(b,f,bay+.142,2.396,1.12)
   assert(glass>projection&&glass<projection+.24,JSON.stringify({id,l,glass}))
   bays++
  }
 }
}
assert.equal(drives,8)
assert.equal(bays,9)
for(let x=-28;x<154;x+=.117)for(let z of [695.13,695.52,695.92])open(x,z,.33)
console.log({cottages:sites.length,drives,rays,bays,samples})
