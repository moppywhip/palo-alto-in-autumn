import assert from 'node:assert/strict'
import {addisonPlans} from '../src/addison.js'
import {checkPorches} from './streetside.js'

const plan={
 // approach centre, raised floor, recess, bottom tread and projecting windows
 // Enter the cedar gate on Addison, then turn into the west porch.
 51631:[-2.383,.823,1.641,1.531,-6.452,2.144,[-5.8824,-4.0649,1.564066,-9.794,-6.422,3.896]],
 51619:[.084,.906,1.752,1.477],
 51620:[1.98,.899,2.687,1.562],
 51632:[1.952,1.103,1.834,1.821,-1.884,.482],
 50545:[.018,1.096,2.162,1.899],
 50546:[.078,1.146,1.621,1.911,-2.878,.373],
 50517:[-.813,.591,1.741,1.038],
 50518:[1.958,.821,1.121,1.339],
 50547:[-4.388,.673,1.522,1.065]
}
assert.deepEqual(Object.keys(addisonPlans),Object.keys(plan))
const result=checkPorches(plan,undefined,open=>{
 for(let x=-28;x<154;x+=.117)for(let z of [695.13,695.52,695.92])open(x,z,.33)
})
assert.equal(result.drives,8)
assert.equal(result.bays,9)
console.log(result)
