// Two loops, a crossover and two return stairs. The middle of
// the upper Mayfield aisle runs directly above the crossover.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Paths} from '../src/walk.js'
import {localSites} from '../src/localSites.js'
import {plan} from '../src/stanfordMall/index.js'
import {tread} from '../src/stanfordMall/flight.js'
import {descend} from '../src/stanfordMall/descent.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {cambridgeEast} from '../src/calCambridge.js'
import {deckCars,stallCount} from '../src/calThompsonPark.js'
import {specs} from '../src/motors.js'
import {mid,crossEnd,stairs,slab,upper,lowerCrest,upperCrest,road,thompsonHall} from '../src/calThompsonPlan.js'
import {surface} from './surface.js'
import {checkSiteFaces} from './planeFaces.js'

const thompson=cambridgeEast.find(site=>site.id===59593)
const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
const world=new World(data),g=world.nav,paths=new Paths(g),f=ash(null)
assert.equal(plan.halls.filter(h=>h===thompsonHall).length,1)
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
let steps=0
function travel(route,p=null){
 const start=f.sub(...route[0])
 if(!p){
  p={x:start.x,z:start.z}
  g.stream.spawn(p,false)
 }
 for(const dest of route.slice(1)){
  const {x,z}=p,{x:X,z:Z}=f.sub(...dest)
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.074),dx=(X-x)/n,dz=(Z-z)/n
  for(let i=1;i<=n;i++){
   const y=g.floor(p)
   g.move(p,dx,dz)
   const Y=g.floor(p)
   assert(Math.hypot(p.x-x-i*dx,p.z-z-i*dz)<.024,'Blocked at '+[where(p),p.deck?.layer||0,y]+' toward '+dest)
   assert(Math.abs(y-Y)<.163,'Abrupt rise at '+[where(p),y,Y])
   steps++
  }
 }
 return p
}
const a=156.204,b=215.612,n=-83.567,s=-66.816
const under=[[a,-94.019],[a,s],[b,s],[b,-93.764]]
const loop=[[a,n],[b,n],[b,s],[a,s],[a,n]]
const up=[[a,-93.861],[a,s],[mid,s],[mid,n]]
function returnTrip(p){
 const down=descend(paths,plan,p)
 assert(down?.length>2,'Missing route down from '+where(p))
 const q=travel(down.map(([x,z])=>atAsh(x,z)),{...p})
 assert(!q.deck,'Missed landing via '+where(q))
 assert(Math.abs(g.floor(q)-road(0,...atAsh(q.x,q.z)))<.02)
}
for(let route of [under,loop,[[152.8,-56.23],[152.8,-62.306],[154.983,-64.292],[a,s],[a,n],[a,-93.714]],
 [[219.019,-56.11],[219.019,-61.73],[b,-65.41],[b,n],[b,-93.227]]]){
 for(const path of [route,route.slice().reverse()])assert(!travel(path).deck)
}
const halfway=travel(up.slice(0,3))
assert(Math.abs(g.floor(halfway)-lowerCrest)<.001)
const p=travel(up)
assert.equal(p.deck?.layer,1)
for(let route of [loop,loop.slice().reverse()]){
 const q=travel([[mid,n],...route,[mid,n]],{...p})
 assert.equal(q.deck?.layer,1)
 assert(Math.abs(g.floor(q)-g.floor(p))<.001)
}
const high=travel([[mid,n],[b,n],[b,s],[mid,s]],{...p})
assert(Math.abs(g.floor(high)-upperCrest)<.001)
returnTrip(high)
assert(!travel(up.slice().reverse(),p).deck)
for(const stair of stairs){
 const path=[]
 for(let j=0;j<=48;j++)path.push(atAsh(...tread(stair,stair.run*j/48)))
 path.unshift(atAsh(...tread(stair,-.91)))
 path.push(atAsh(...tread(stair,stair.run+.949)))
 const q=travel(path)
 assert.equal(q.deck?.layer,1)
 assert(Math.abs(g.floor(q)-upper)<.001)
 returnTrip(q)
 assert(!travel(path.slice().reverse(),q).deck)
 assert.equal(g.floor(q),slab)
}
// Approach each entrance and stair landing on foot, from the sidewalk
// or the service lane. A journey that starts on a riser can mask a
// blocked approach or the wrong layer at the bottom of a stairwell.
for(const path of [
 [[125.78,-92.947],[237.879,-92.947]],
 [[a,-92.924],[a,-89.477],[151.34,-89.477],[151.34,-93.172]],
 [[b,-92.904],[b,-89.461],atAsh(...tread(stairs[0],-.91))],
 [[152.801,-56.827],atAsh(...tread(stairs[1],-.91))]
]){
 for(const route of [path,path.slice().reverse()])assert(!travel(route).deck)
}
// Compare all four wheel locations to the walkable surface on the
// correct level. Vehicles can point either way across a pitched bay.
let contacts=0
assert.deepEqual(stallCount,[90,99])
assert(deckCars.length>80)
for(const {park,k,t} of deckCars){
 const [x,z,a,,,y,grade,bank]=park
 const floor=g.above(k)
 assert(world.lotCars.includes(park))
 assert(floor.inside(x,z),'Missing parked car at '+where({x,z}))
 const [,width,,axle]=specs[t]
 const u=Math.cos(a),v=Math.sin(a)
 for(const dx of [-axle/2,axle/2])for(const dz of [-.42*width,.42*width]){
  const pt={x:x+dx*u-dz*v,z:z+dx*v+dz*u}
  const clearance=y+dx*grade+dz*bank-floor.floor(pt)
  assert(Math.abs(clearance-.004)<.005,'Wheel '+where(pt)+' at '+clearance+' m on layer '+k)
  contacts++
 }
}
// Verify the physical openings independently of the collision grid.
function inspect(id,batch,l){
 for(const [x,z,v]of [[a,-91.762,0],[b,-91.777,0],[152.8,-58.28,Math.PI],[219.019,-58.272,Math.PI]]){
  for(const y of [1.491,2.161]){
   const h=surface(batch,f.sub(x,z,v),0,y,1.857)
   assert(h< -1.618,'Obstruction in entry at '+[x,z,l,h])
  }
 }
 for(const y of [1.162,1.947]){
  const h=surface(batch,f.sub(mid,crossEnd),0,y+slab,.037)
  assert(h> -1&&h<=.037,'Missing service room wall below crossover')
 }
}
const triangles=checkSiteFaces([thompson],data,localSites,inspect)
console.log({steps,contacts,triangles})
