// The glazed corners and the upper-floor stair each consume some of
// the narrow sidewalk. Check entry, access and the route out from all
// three rooms, including both sides of the little table inside G.V.
import assert from 'node:assert/strict'
import {g,walk,report} from './eastWalks.js'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {shopDoor} from '../src/university460Plan.js'
import {finalShops,guestsShops,shopSeats,stairs470,tailor,gv,phone} from '../src/university468Plan.js'

const guests=checkGuests(guestsShops,chair=>shopSeats(null,chair))
const hinges=finalShops.map(t=>shopDoor(null,t).sub(t.hinge*t.dw*.5,0))
function aisle(t,checks,min){
 const start=[[t.dx,-1.751],[t.dx,t.inset+.316]]
 const paths=checks.map(v=>[...start,...v].map(([x,d])=>[t.x-x,t.z+d]))
 for(let [x,z]of paths.at(-1))assert(!g.inside(x,z),'closed at '+[x,z])
 return checkExits(t,paths,min)
}
const elite=aisle(tailor,[
 [[.594,2.587],[.158,3.419]],
 [[.939,3.289],[.939,4.346]]
],257)
// A sharp cut toward the spare chair compresses the camera against the
// angled pane, though the visitor still has a clear route on foot.
walk([[451.091,9.911],[451.091,13.38],[451.673,13.792],[452.641,14.179]],.066,false)
const boutique=aisle(gv,[
 [[.69,4.015],[.707,6.249],[.701,7.471]],
 [[.013,3.873],[-.635,4.198],[-.65,7.382],[-.295,8.738],[-.26,10.271],[.023,11.543]]
],587)
const service=aisle(phone,[
 [[.074,3.144],[-.541,4.03],[-.861,4.77]],
 [[.03,3.525],[.695,4.653],[1.196,5.757],[1.259,6.93]],
 [[-.062,4.145],[-.662,5.601],[-.677,7.037]]
],694)
walk([[442.988,8.64],[446.749,9.762],[449.894,10.003]])
walk([[450.094,10.047],[453.984,10.054],[459.618,9.932],[462.852,10.044]])
walk([[stairs470.x,10.088],[stairs470.x,12.388]])
assert(g.inside(stairs470.x,stairs470.z+stairs470.d+.124))
for(let t of finalShops)assert(g.inside(t.x,t.z+t.depth+.215))
const triangles=checkShop(1016,[450.26,9.347,462.988,33.662],hinges,
 ['468','470','472','476','ELITE CLEANERS','TAILORING','472 script','CaliPhonia','476 side LEDs','OPEN',
  '468 ticket','PICK UP','G.V.','Fitting Room','476 repairs','476 counter','476 repair order','476 small screens 1',
  'CABLES  +  POWER','TABLET  +  LAPTOP','UNLOCK'])
console.log({guests,triangles,elite,boutique,service})
report()
