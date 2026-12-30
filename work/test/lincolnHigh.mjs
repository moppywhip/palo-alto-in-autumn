import assert from 'node:assert/strict'
import {lincolnHigh} from '../src/lincolnHigh.js'
import {surface} from './surface.js'
import {checkPorches} from './streetside.js'

const plan={
 50436:[.174,.496,.326,.635],
 50420:[-3.001,.592,2.137,1.023],
 50445:[4.538,.532,1.104,.93]
}
assert.deepEqual(Object.keys(plan),Object.keys(lincolnHigh))
const result=checkPorches(plan,({id,b,f,l})=>{
 if(id===50420){
  // Street view through the open pergola to the higher rear wall.
  const D=surface(b,f,-4.572,3.692,1)
  assert(D < -1.82 && D > -2.14,JSON.stringify({l,D}))
 }
 if(id===50445)for(let x of [-8.004,-4.71,1.633,4.813,8.202]){
  const depth=surface(b,f,x,4.813)
  assert(depth>.037&&depth<.154,JSON.stringify({l,x,depth}))
 }
},open=>{
 for(let x=-117;x<-47;x+=.078)for(let z of [835.25,835.686,836.12,850.867,851.306,851.746])
  open(x,z,.318)
})
assert.equal(result.drives,1)
assert.equal(result.rays,27)
console.log(result)
