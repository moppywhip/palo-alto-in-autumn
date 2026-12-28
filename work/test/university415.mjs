// Both ends of the fitting counter, the display door, the cashier station
// and the accessible fitting table at the rear of Peninsula Optical.
import assert from 'node:assert/strict'
import {walk,report} from './eastWalks.js'
import {checkShop,checkGuests,checkExits} from './eastInteriors.js'
import {at415,optician,entry415,doorW,opticianGuests,opticianSeats,shelves} from '../src/university415Plan.js'

const hinge=entry415(at415()).sub(doorW/2,0)
const labels=['415','PENINSULA OPTICAL','415 chalk','NEW ARRIVALS','SUNGLASSES','CARTIER','LINDBERG']
for(let bay of shelves)labels.push(...bay.slice(2).flat())
const triangles=checkShop(51737,[365.703,-25.451,370.808,-9.456],[hinge],labels)
const people=checkGuests(opticianGuests,seat=>opticianSeats(null,seat))
assert.deepEqual(people,[6,8,4])
assert.equal(optician.lights.length,31)
const paths=[
 [[.019,-1.796],[.019,1.028],[-.563,1.799],[-1.211,2.648],[-1.388,4.693],[-1.388,10.208],[-.869,11.842],[-.153,12.675]],
 [[.019,-1.721],[.019,1.088],[.777,1.894],[.959,2.721],[1.394,3.656],[1.392,8.739]]
].map(path=>path.map(([x,d])=>[optician.x+x,optician.z-d]))
const routes=checkExits(optician,paths,1260)
walk([[365.32,-9.651],[370.865,-9.651]])
console.log({triangles,people,...routes})
report()
