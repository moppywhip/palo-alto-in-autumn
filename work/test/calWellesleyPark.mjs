// Mayfield Park is the lawn at the library. The soccer complex has
// its own courts, seats, car parks and map label over on Page Mill.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {Batch,Frame} from '../src/mesh.js'
import {specs} from '../src/motors.js'
import {M} from '../src/palette.js'
import {setPrinter} from '../src/atlas.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {addPark,parkGround} from '../src/calWellesleyPark.js'
import {seatApproach,nearBench} from '../src/benches.js'
import {district} from '../src/grounding.js'
import {inOldPaloAlto} from '../src/oldPaloAltoBounds.js'
import {checkBatchFaces} from './planeFaces.js'

setPrinter(()=>[0,0,1,1])
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,f=ash(null)
const name='Mayfield Park'
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
const point=q=>({x:q.x,z:q.z})

assert.equal(M.HEARTWOOD&255,209)
assert.equal(M.TIMBER&255,210)
for(const [u,v,y]of [[-471,-99,.121],[-478,-103,.149],[-477.76,-118,.143]]){
 const p=point(f.sub(u,v))
 g.stream.spawn(p,false)
 assert.equal(district(p.x,p.z,data),name)
 assert.equal(parkGround.grade(p.x,p.z),y)
 assert.equal(g.floor(p),y)
}
// Start at every end so an error on streamed geometry can't be hidden
// by testing only on the way back. Use small strides across the seams.
let steps=0
function traverse(route){
 const p=point(f.sub(...route[0]))
 g.stream.spawn(p,false)
 for(const vertex of route.slice(1)){
  const {x,z}=p,{x:X,z:Z}=f.sub(...vertex)
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.066),dx=(X-x)/n,dz=(Z-z)/n
  for(let i=1;i<=n;i++){
   const y=g.floor(p)
   g.move(p,dx,dz)
   assert(Math.hypot(p.x-x-i*dx,p.z-z-i*dz)<.026,'Blocked at '+where(p)+' toward '+vertex)
   assert(inOldPaloAlto(p.x,p.z),'Beyond the walking map at '+where(p))
   assert(Math.abs(y-g.floor(p))<.15,'Abrupt step at '+where(p))
   steps++
  }
 }
}
const routes=[
 // Shared bay, curb ramp and sidewalk leading back to California Avenue.
 [[-506.282,-63.9],[-506.282,-89.546],[-506.282,-93.92]],
 [[-498.715,-55.23],[-498.8,-74.865],[-497.925,-77.349],[-496.33,-83.5],[-495.99,-86.642]],
 [[-514.102,-58.774],[-514.064,-77.012],[-514.233,-84.856],[-515.32,-88.574],[-515.11,-92.21]],
 // Both directions on the perimeter walk from brick to gravel.
 [[-514.96,-91.435],[-509.992,-91.416],[-506.282,-92.079],[-496.102,-92.219],[-491.765,-93.183],
  [-479.799,-93.43],[-477.96,-93.43],[-477.96,-123.42]],
 [[-498.675,-113.2],[-498.519,-114.703],[-488.41,-114.802],[-478.647,-114.605],[-475.749,-113.12],
  [-465.513,-113.106],[-465.461,-89.943],[-466.916,-87.276],[-482.94,-84.43],[-490.176,-84.43]],
 // Open lot and the gaps at the two ends of the lawn.
 [[-497,-71.095],[-488.228,-71.95],[-473.365,-73.768],[-469.656,-83.66],[-469.556,-118.641]],
 [[-499.31,-133.71],[-499.338,-126.95],[-498.692,-121.452],[-497.436,-120.722],
  [-494.578,-119.546],[-489.714,-120.433],[-478.124,-120.223]]
]
for(const route of routes){
 traverse(route)
 traverse(route.slice().reverse())
}
// Check the full bodies, including the corners extending outside the
// wheelbase. Several tree returns fell into these bays in the first scan.
const parked=world.lotCars.filter(([x,z])=>{
 const [u,v]=atAsh(x,z)
 return u> -512&&u< -500&&v> -117&&v< -64
})
assert.equal(parked.length,6)
for(const [x,z,a,k,,h]of parked){
 const q=new Frame(null,x,z,a),[length,width,,wheelbase]=specs[k]
 assert(g.inside(x,z)||g.occupied(x,z,.14),'Missing body at '+where(q))
 for(const s of [-1,1])for(const t of [-1,1]){
  const [X,,Z]=q.p(s*wheelbase/2,0,t*(width/2-.12))
  assert(Math.abs(g.height(X,Z)-h)<.009,'Wheel off the pavement at '+where({x:X,z:Z}))
 }
 for(const [X,Z,,,,b]of data.t){
  if(Math.abs(X-x)>5||Math.abs(Z-z)>5)continue
  const along=Math.abs(q.u*(X-x)+q.v*(Z-z))-length/2
  const across=Math.abs(q.u*(Z-z)-q.v*(X-x))-width/2
  assert(Math.max(along,across)>b/2+.16,'Tree in car at '+where(q))
 }
}
const seats=g.seatRows.filter(s=>s.site===name)
assert.equal(seats.length,5)
for(const s of seats){
 const [u,v,d]=seatApproach(s),p={x:s.x+u*d,z:s.z+v*d}
 g.stream.spawn(p,false)
 assert.equal(nearBench(world,p),s,'Wrong seat at '+where(p))
 const walker=new Walker(world)
 Object.assign(walker.p,p)
 assert(walker.sit(),'Seat unreachable at '+where(p))
 walker.stand()
 assert(!walker.seat&&Math.hypot(walker.p.x-p.x,walker.p.z-p.z)<.001)
}
const triangles=[]
for(let l=0;l<=2;l++){
 const b=new Batch(),w={lotCars:[]}
 addPark(w,(x,z,draw,r)=>draw(b,r,l))
 assert.equal(w.lotCars.length,6)
 checkBatchFaces(b,l,'Mayfield Park')
 triangles.push(b.ii/3)
 for(const tag of [M.HEARTWOOD,M.TIMBER]){
  let n=0
  for(let i=0;i<b.vi;i++)if(b.n[4*i+3]===tag)n++
  assert(n>30,'Missing wood on park seat at level '+l)
 }
}
console.log({steps,parked:parked.length,seats:seats.length,triangles})
