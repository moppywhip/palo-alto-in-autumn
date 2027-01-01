// Walk up four double flights, descend each manually and with the game's
// street directions, then check parked wheels and storey separation.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {Frame} from '../src/mesh.js'
import {World} from '../src/world.js'
import {Paths} from '../src/walk.js'
import {specs} from '../src/motors.js'
import {localSites} from '../src/localSites.js'
import {plan} from '../src/stanfordMall/index.js'
import {descend} from '../src/stanfordMall/descent.js'
import {ash,atAsh} from '../src/calAshPlan.js'
import {grantGarage} from '../src/calYaleGrantGarage.js'
import {levels,split,bank,west as W,east as E,north,stairX,pitch,leg,rest,stairs,grantHall} from '../src/calYaleGrantPlan.js'
import {grantCars,grantStalls} from '../src/calYaleGrantStalls.js'
import {surface} from './surface.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert.equal(localSites[grantGarage.id],grantGarage)
const world=new World(data),g=world.nav,paths=new Paths(g),f=ash(null)
assert.equal(plan.halls.filter(h=>h===grantHall).length,1)
assert.deepEqual(grantStalls,[28,32,32])
let steps=0
const where=({x,z})=>atAsh(x,z).map(v=>+v.toFixed(3))
function travel(route,p=null){
 const start=f.sub(...route[0])
 if(!p){
  p={x:start.x,z:start.z}
  g.stream.spawn(p,false)
 }
 for(let j=1;j<route.length;j++){
  const {x,z}=p,{x:X,z:Z}=f.sub(...route[j])
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.072),dx=(X-x)/n,dz=(Z-z)/n
  for(let i=1;i<=n;i++){
   const y=g.floor(p)
   g.move(p,dx,dz)
   const Y=g.floor(p)
   assert(Math.hypot(p.x-x-i*dx,p.z-z-i*dz)<.023,'Blocked at '+where(p)+' toward '+route[j])
   assert(Math.abs(y-Y)<.166,'Abrupt rise at '+[where(p),y,Y])
   steps++
  }
 }
 return p
}
function both(points){
 for(let route of [points,points.slice().reverse()])assert(!travel(route).deck)
}

const west=W+3.955,east=E-2.607,center=-277.103
const up=[]
for(const {z,s}of stairs){
 const l=stairX-s*pitch,h=stairX+s*pitch,toe=z-s*.734,mid=z+s*(leg+rest*.51)
 const rise=[[l,toe],[l,mid],[h,mid],[h,toe]]
 up.push([[E+4.07,toe],...rise,...rise,[E-1.034,toe]])
}
for(const s of [-1,1]){
 const top=split+s*bank/2,drive=split+s*14.227
 up.push([[center,north-1.857],[center,split-14.227],[west,split-14.227],
  [west,top],[east,top],[east,drive],[west,drive],
  [west,top],[east,top],[east,drive],[center,drive]])
}
for(const points of up){
 const p=travel(points)
 assert.equal(p.deck?.layer,2)
 assert.equal(g.floor(p),levels[2])
 const down=descend(paths,plan,p)
 assert(down?.length>2,'Missing route down from '+where(p))
 const a=travel(down.map(([x,z])=>atAsh(x,z)),{...p})
 assert(!a.deck&&Math.abs(g.floor(a)-levels[0])<.021,'Missed return via '+where(a))
 const back=travel(points.slice().reverse(),p)
 assert(!back.deck)
}
for(let s of [-1,1]){
 const apron=[east,split+s*bank/2],bottom=[-273.88,apron[1]],route=[apron,bottom]
 const p=travel(route)
 assert(g.floor(p)<-1.02&&!p.deck)
 const gate=f.sub(-274.468,apron[1])
 assert(g.occupied(gate.x,gate.z,.286),'Gate missing from the private ramp')
 both(route)
}
for(const [x,z,a,k,color,y,i]of grantCars){
 const hits=world.lotCars.filter(([u,v,,,,h])=>Math.hypot(x-u,z-v)<.159&&Math.abs(y-h)<.196)
 assert.equal(hits.length,1,'Parking conflict at '+where({x,z}))
 const deck=g.above(i)
 assert(deck.occupied(x,z,.282)||deck.inside(x,z),'Unblocked vehicle at '+where({x,z}))
 const [,d,,len]=specs[k],q=new Frame(null,x,z,a)
 for(const s of [-1,1])for(const t of [-1,1]){
  const Q=q.sub(s*len/2,t*(d/2-.117))
  const h=g.floor({x:Q.x,z:Q.z,deck:i?{layer:i,y}:null})
  assert(Math.abs(y-h)<.007,'Tire elevation at '+[where(Q),y,h])
 }
}

// Test the actual openings, including headroom beneath the rising slab.
function inspect(id,b,k){
 for(const {z,s}of stairs){
  const q=f.sub(E,z-s*.734,-Math.PI/2)
  for(const h of levels){
   const d=surface(b,q,0,h+1.753,.497)
   assert(d< -1.149,'Stair entrance blocked at '+[k,z,h,d])
  }
 }
 const n=surface(b,f.sub(center,north,Math.PI),0,1.96,.781)
 assert(n< -4.229,'Garage portal blocked at '+[k,n])
 for(const s of [-1,1]){
  const q=f.sub(-267.614,split+s*bank/2,-Math.PI/2)
  for(const h of [1.691,2.019]){
   const d=surface(b,q,0,h,.161)
   assert(d< -3.051,'Basement clearance at '+[s,k,d,h])
  }
 }
}
const triangles=checkSiteFaces([grantGarage],data,localSites,inspect)
console.log({steps,stalls:grantStalls,cars:grantCars.length,triangles})
