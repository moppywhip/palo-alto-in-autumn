// The branch stays closed. Verify the unbroken shell, doors, clipped ivy,
// the customer approach from both sidewalks and the return past the lot.
import assert from 'node:assert/strict'
import {walk,report,g,d,w,buildingCheck,checkParking} from './eastWalks.js'
import {checkShop} from './eastInteriors.js'

const a=d.b.find(r=>r[0]===59695),b=d.b.find(r=>r[0]===59696),c=d.b.find(r=>r[0]===59697)
assert.equal(a[4][0],b[4][4])
assert.equal(b[4][0],c[4][0])
for(let z of [11.588,13,20,31.241])for(let x of [353.04,356.793,373.19,373.334,373.59,385.89])assert(g.inside(x,z))
buildingCheck(59695,7.283,8.255,[[362.416,9.321,10.512],[351.115,10.767,38.641],[365.447,38.367,40.988]])
buildingCheck(59696,7.349,8.337,[[381.567,9.379,10.513],[378.045,34.097,39.318]])
const bank=checkShop(59695,[350.899,10.019,373.931,38.81],[],['400','us','bank','us bank','LOBBY HOURS','ATM'])
const wing=checkShop(59696,[373.301,10.007,388.936,36.111],[],['FDC','Wealth','Business'])
const cars=w.lotCars.filter(([x,z])=>x>373.398&&x<388.537&&z>33.27&&z<38.99)
checkParking(cars)
assert(cars.length>=2)
// Turn the corner under the two signs, stop at the walk-up, then
// continue along the other two walls to the service lane behind 428.
walk([[389.283,9.46],[374.296,9.468],[362.78,9.492],[351.314,9.467],[351.23,23.366],[351.197,25.696],[351.138,38.615],
 [359.651,38.775],[374.751,38.811],[378.225,38.715],[378.258,34.302]])
walk([[362.787,9.356],[362.773,10.657]])
walk([[351.139,25.698],[352.101,25.693]])
walk([[351.14,23.337],[352.108,23.333]])
console.log({bank,wing,parked:cars.length})
report()
