import assert from 'node:assert/strict'
import {emersonPlans} from '../src/emersonSouth.js'
import {surface} from './surface.js'
import {checkPorches} from './streetside.js'

const plan={
 // Approach centre, raised floor, recess and bottom tread.
 51612:[-.691,.862,0,1.332],
 51617:[.44,.47,1.556,.807],
 66870:[-.942,.345,1.597,.454],
 51598:[-2.078,.993,2.573,1.542],
 51604:[5.53,1.143,2.648,1.755],
 66873:[.618,.807,2.302,1.415],
 50535:[3.013,.493,2.385,.729],
 50541:[-5.143,.397,2.606,.651],
 50542:[-1.568,.441,2.075,.725]
}
assert.deepEqual(Object.keys(emersonPlans),Object.keys(plan))
function details({id,l,f,b}){
 function hit(x,y,z,r,limit=.412){
  const d=surface(b,f,x,y,limit)
  assert(Math.abs(d-z)<r,JSON.stringify({id,l,x,y,d,z,r}))
 }
 // The dormer is behind the eave, with no extra wall covering it.
 if(id===51598)hit(.827,5.21,-1.099,.149)
 if(id===51604)for(let j=0;j<6;j++)hit(-5.112+j*1.773,.704,.223,.111)
 if(id===50541){
  for(let x of [-3.79,.154,2.864])hit(x,5.427,-1.116,.156)
  hit(-1.993,7.661,-.648,.055)
 }
 if(id===50542&&l){
  // The pickets turn down the side of the garden with a gap at
  // the footpath. Both faces must remain visible when the player turns.
  for(let x of [-4.396,-.583])hit(x,.878,3.955,.109,4.197)
  assert(surface(b,f,-1.568,1.071,4.21)<.34)
 }
}
const result=checkPorches(plan,details,open=>{
 for(let z=606;z<779;z+=.086){
  for(let x of [-7.81,-7.42,-7.057,7.121,7.414,7.713])open(x,z,.316)
 }
})
assert.equal(result.rays,81)
assert.equal(result.drives,4)
console.log(result)
