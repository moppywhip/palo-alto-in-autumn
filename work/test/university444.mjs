// Check both sides of the party wall, the high street windows and two
// narrow circulation routes between service lines and real tables.
import assert from 'node:assert/strict'
import {g,walk,report} from './eastWalks.js'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {twoRestaurants,simmer,momo,entryRestaurant,guests444,tables444} from '../src/university444Plan.js'

const seats=checkGuests(guests444,chair=>twoRestaurants.forEach(t=>tables444(null,t,null,chair)))
const hinges=twoRestaurants.map(t=>entryRestaurant(null,t).sub(t.hinge*t.dw*.5,0))
const triangles=checkShop(1015,[416.868,10.591,425.253,29.334],hinges,
 ['444','448','444 self order','444 serving options','444 delivery','444 logotype','448 sign','448 skyline true','Indo Nepali Cuisine'])
const front=[[1.164,-1.81],[1.164,1.796],[1.061,3.082],[1.017,4.988],[1.031,6.931],[.672,7.998],[.067,9.076]]
const rear=[[-1.21,-1.165],[-1.21,1.199],[-.343,1.327],[-.223,2.512],[.132,3.882],[-.009,5.444],[.121,6.689],[.319,7.994],[.261,10.914]]
const paths=(t,paths)=>paths.map(path=>path.map(([x,d])=>[t.x-x,t.z+d]))
const rice=checkExits(simmer,paths(simmer,[
 [[1.164,-1.63],[1.164,.862],[.41,1.226]],
 front,[...front,[-.089,11.345],[.066,13.656],[.229,14.664]]
]),430)
const dumplings=checkExits(momo,paths(momo,[
 [[-1.21,-1.38],[-1.21,1.338],[-.371,1.774],[-.344,2.823]],
 rear,[...rear,[.227,12.431],[.322,13.982]]
]),430)
walk([[416.252,10.043],[421.35,10.048],[425.454,10.037]])
for(let t of twoRestaurants)assert(g.inside(t.x,t.z+t.depth+.534))
assert(g.inside(421.051,18.081))
console.log({seats,triangles,rice,dumplings})
report()
