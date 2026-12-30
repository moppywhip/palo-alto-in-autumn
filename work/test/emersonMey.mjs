// Walk in through both restaurants, return by a different aisle and
// verify every sampled interior start can still find the public pavement.
import assert from 'node:assert/strict'
import {visit} from './shopVisit.js'
import {w,g,checkLabels,buildingCheck,walk,report} from './eastWalks.js'
import {westShops} from '../src/westShops.js'
import {kebab,mey,meyGuests} from '../src/emersonMeyPlan.js'
import {rooms,roomAt} from '../src/rooms.js'
import {venues} from '../mac/fixtures.mjs'

visit(westShops[59640],59640,kebab,[
 [[2.748,-1.491],[2.748,1.517],[1.893,2.734],[1.893,14.186],[-2.862,14.186],[-2.862,1.236]],
 [[-1.091,1.236],[-1.091,3.766],[1.89,3.766]]
])
visit(westShops[59641],59641,mey,[
 [[2.767,-1.281],[2.767,17.683],[-3.222,17.683],[-3.222,3.682],[-.917,3.682],[-.917,16.926]],
 [[2.767,17.68],[2.767,20.594]]
])
// Test the actual model on either side of each moving door, where
// missing collision cannot by itself detect a bar across the doorway.
for(let [t,id] of [[kebab,59640],[mey,59641]]){
 const z=t.z-t.door
 buildingCheck(id,7.1,9.35,[-9.046,-9.28,-9.851,-10.09,-10.72].map(x=>[x,z-.31,z+.31]))
 const r=venues.filter(v=>v.plan===t)
 assert.equal(r.length,1,t.name+' lighting')
 assert(r[0].lights.length>10)
 for(let [x,y,v] of r[0].lights){
  assert.equal(rooms[roomAt(x,v)]?.name,t.name)
  assert(y<t.ceiling)
 }
}
checkLabels(['632','632 flame blade','632 flame window','632 saffron and ink','632 salon','632 kilim','632 muted rug','640','Meyhouse','640 dinner card','640 ceramic brush','640 rear wall'])
let visitors=0
function guest(p){
 const actor=w.life.crowd.patrons.find(a=>Math.hypot(a.x-p.x,a.z-p.z)<.003)
 assert(actor&&Math.abs(actor.y-p.y)<.002)
 assert(g.inside(p.x,p.z)||g.occupied(p.x,p.z,.241))
 assert.equal(rooms[roomAt(p.x,p.z)].name,kebab.contains(p.x,p.z)?kebab.name:mey.name)
 visitors++
}
let stools=0,staff=0
meyGuests((p,k,h)=>{
 guest(p)
 if(!h)return
 const a=w.life.crowd.patrons.find(a=>Math.hypot(a.x-p.x,a.z-p.z)<.003)
 assert.equal(a.support.tabletop,h.tabletop)
 assert.equal(a.support.foot,h.foot)
 stools++
},p=>{guest(p);staff++})
assert(stools>=8&&staff>=4&&visitors>40)
// Heaters and the menu board must not interrupt the walk from the
// gallery on the Hamilton side of the block towards Forest.
walk([[-7.814,201.25],[-7.814,228.35]])
report()
