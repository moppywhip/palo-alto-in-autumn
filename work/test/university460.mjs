// Check the two paths around the dispensing bench, the salon aisle and
// the service lane. In particular the shop at 464 is a full door-depth
// farther in than the two adjacent panes of angled display glass.
import assert from 'node:assert/strict'
import {g,walk,report} from './eastWalks.js'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {westPair,eyes,moon,shopDoor,seatsPair,guestsPair} from '../src/university460Plan.js'

const guests=checkGuests(guestsPair,chair=>seatsPair(null,chair))
const hinges=westPair.map(t=>shopDoor(null,t).sub(t.dw*.5,0))
const paths=(t,paths)=>paths.map(path=>path.map(([x,d])=>[t.x-x,t.z+d]))
const entry=[[-.042,-1.822],[-.042,1.618]]
const optical=checkExits(eyes,paths(eyes,[
 [...entry,[.018,2.401]],
 [...entry,[1.373,2.883],[1.366,8.226],[.799,9.414],[.357,9.914]],
 [...entry,[-.429,2.486],[-1.397,3.079],[-1.379,8.594],[-.656,9.659]]
]),410)
const passage=[[.019,-1.251],[.019,2.538],[-.041,4.118],[.165,6.112],[.231,9.232]]
const salon=checkExits(moon,paths(moon,[
 [[.019,-1.658],[.019,2.184],[-.41,2.631]],
 passage,[...passage,[.274,11.56],[.219,12.904],[.031,13.811],[.088,14.432]]
]),495)
walk([[441.591,10.086],[445.425,10.033],[450.094,10.047]])
walk([[441.745,32.144],[448.146,32.237],[455.414,32.431],[462.398,32.384]])
for(let t of westPair)assert(g.inside(t.x,t.z+t.depth+.345))
assert(g.inside(445.589,18.081))
const triangles=checkShop(1016,[440.908,9.432,450.248,33.662],hinges,
 ['460','464','460 glasses mat','Site for Sore Eyes','CÉLINE','Massage','464 board','464 services','Beautiful Moon Salon',
  'Hair • Nails','460 coast 0','460 coast 1','460 coast 2','Maui Jim','Lafont','OPTOMETRY'])
console.log({guests,triangles,optical,salon})
report()
