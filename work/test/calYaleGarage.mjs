// Walk up all four routes, descend each manually and with the game's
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
import {cambridge} from '../src/calYaleGarage.js'
import {slab,upper,split,bank,west as W,east as E,north,south,cambridgeHall} from '../src/calYaleGaragePlan.js'
import {cambridgeCars,cambridgeStalls} from '../src/calYaleGaragePark.js'
import {surface} from './surface.js'
import {checkSiteFaces} from './planeFaces.js'

const data=JSON.parse(readFileSync(process.argv[2]||'geo/world.json'))
assert.equal(localSites[cambridge.id],cambridge)
const world=new World(data),g=world.nav,paths=new Paths(g),f=ash(null)
assert.equal(plan.halls.filter(h=>h===cambridgeHall).length,1)
assert.deepEqual(cambridgeStalls,[76,81])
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
const west=[[-140.625,-93.959],[-140.625,-83.422],[-112.46,-83.422]]
const east=[[-64.433,-53.697],[-64.433,-67.479],[-89.653,-67.479]]
const ramplines=[-1,1].map(s=>{
 const ahead=split+s*bank*.5,road=split+s*7.941
 return [[-102.536,s<0?-93.818:-54.439],[-102.536,road],[-88.855,road],
  [-88.855,ahead],[-113.687,ahead],[-113.687,road],[-128.586,road]]
})
for(let points of [west,east,...ramplines]){
 const p=travel(points)
 assert.equal(p.deck?.layer,1)
 assert.equal(g.floor(p),upper)
 const down=descend(paths,plan,p)
 assert(down?.length>2,'Missing route down from '+where(p))
 const a=travel(down.map(([x,z])=>atAsh(x,z)),{...p})
 assert(!a.deck&&g.floor(a)===slab,'Missed return via '+where(a))
 assert(!travel(points.slice().reverse(),p).deck)
}
for(let z of [-83.118,-67.633])both([[-146.722,z],[-59.799,z]])
// Cross beneath the upper deck at the high end of both ramps.
both([[-102.557,-93.344],[-102.557,-83.068],[-107.252,-83.068],
 [-107.252,-67.623],[-102.548,-67.623],[-102.548,-54.285]])
both([[-140.441,-93.318],[-66.411,-93.318]])
both([[-59.319,-56.627],[-144.822,-56.627]])
for(const [x,z,a,k,color,y,i]of cambridgeCars){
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
// The arch soffits must leave both entrances unobstructed from the
// pavement. Check the signed cart lanes at both ends as well.
function inspect(id,b,l){
 for(let y of [1.762,2.241]){
  const d=surface(b,f.sub(-107.252,split,0),0,y,3.554)
  assert(d< -4.011,'Blocked footpath under ramp at '+[l,y,d])
 }
 for(let [u,v,a]of [[-140.625,north,Math.PI],[-102.559,north,Math.PI],
  [-64.433,south,0],[-102.559,south,0],
  [W,-83.111,Math.PI/2],[E,-83.118,-Math.PI/2],
  [W,-67.944,Math.PI/2],[E,-67.944,-Math.PI/2]]){
  const d=surface(b,f.sub(u,v,a),0,1.813,.614)
  assert(d< -1.123,'Blocked portal at '+[l,u,v,d])
 }
}
const triangles=checkSiteFaces([cambridge],data,localSites,inspect)
console.log({steps,stalls:cambridgeStalls,cars:cambridgeCars.length,triangles})
