// The barber's right hand leaf, the space between the waiting customers
// and the hydraulic chairs, and the continuous path back to University.
import assert from 'node:assert/strict'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {g,report} from './eastWalks.js'
import {at490,width490,barber,barberGuests,barberSeats} from '../src/presidentRetailPlan.js'

const guests=checkGuests(barberGuests,seat=>barberSeats(null,seat))
assert.deepEqual(guests,[4,7,3])
const entry=[[484.897,9.858],[484.897,12.156],[485.663,14.216]]
const route=checkExits(barber,[
 [...entry,[485.786,15.947],[485.799,18.426]],
 [...entry,[486.109,14.818]],
 [...entry,[485.786,15.947],[485.906,16.483],[486.288,17.151]]
],580)
for(let i=0;i<26;i++)assert(!g.occupied(484.897,9.858+i*.088,.313))
const triangles=checkShop(1018,[484.186,9,499.997,19.997],[at490().sub(width490/2,0)],
 ['490 scissor transfer','490','490 dial','Cowper hotel wrap day','Cowper red wrap night','490 ribbon','490 counter card 0','490 counter card 1','480'])
console.log({guests,route,triangles})
report()
