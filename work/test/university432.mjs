// Appointment showroom with two kitchens and a wardrobe gallery.
// Surveyed south frontage, all routes into the room and back out to
// University, and a second walk from the parking lot along the service lane.
import assert from 'node:assert/strict'
import {walk,report,g,d,buildingCheck} from './eastWalks.js'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {at432,entry432,doorW,showroomGuests,showroomSeats,showroom} from '../src/university432Plan.js'

const block=d.b.find(r=>r[0]===59697)
const next=d.b.find(r=>r[0]===1015)
assert.equal(block[4][6],next[4][2])
assert.equal(block[4][8],405.458)
assert.equal(next[4][3],11.727)
buildingCheck(1015,8.33,8.67,[[418,36.442,37.957],[409.43,36.418,37.911]])
buildingCheck(59697,17.72,18.074,[[397.731,36.411,46.017],[390.951,9.682,12.14]])
const hinges=[-1,1].map(s=>entry432(at432()).sub(s*doorW/2,0))
const labels=['428','432','INDOORRA','432 elevations','432 quartzite','432 hours','432 induction','432 combi','432 coffee','HARDWARE']
const triangles=checkShop(59697,[388.511,9,405.462,44.201],hinges,labels)
const people=checkGuests(showroomGuests,seat=>showroomSeats(null,seat))
assert.deepEqual(people,[5,9,3])
assert.equal(showroom.lights.length,30)
const start=[[0,-1.58],[0,1.362]]
const paths=[
 [...start,[-1.517,2.102],[-3.714,2.121],[-4.276,3.437],[-4.318,8.308],[-4.384,13.313],[-4.117,14.786],[-.265,14.777],[-.142,9.018]],
 [...start,[2.817,1.658],[3.691,2.833],[4.508,6.678],[4.38,9.077],[2.532,9.157],[.228,10.022],[.069,14.273]],
 [...start,[-2.989,2.145],[-3.574,3.133],[-3.707,5.069],[-1.775,5.088]],
 [...start,[3.413,1.733],[3.557,4.983],[.003,5.074]]
].map(p=>p.map(([x,d])=>[showroom.x-x,showroom.z+d]))
const routes=checkExits(showroom,paths,5200)
walk([[389.214,9.787],[412.462,9.807]])
walk([[397.741,45.322],[397.741,37.658],[398.376,37.17],[427.982,37.17]])
assert(!g.inside(390.953,11.809))
assert(g.inside(390.958,12.785))
console.log({triangles,people,...routes})
report()
