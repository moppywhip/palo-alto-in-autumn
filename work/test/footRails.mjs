// Exercise different inseams on the fixed height stool and brass rail.
import {strict as assert} from 'node:assert'
import {villageReaders} from '../src/villageGuests.js'
import {seated,lunge,salute,Stride,pose,transform} from '../src/pose.js'
import {showFloor} from '../src/villageSuitePlan.js'

const people={patrons:[],nav:{disc(){}},design(act,k){return {act,k}}}
villageReaders(people)
const raised=people.patrons.filter(a=>a.support)
const J=new Float32Array(Stride)
let feet=0,chairs=0
for(const {act,k,s,y,support} of raised){
 assert([seated,lunge,salute].includes(act))
 assert.equal(y,showFloor)
 if(act===seated)chairs++
 for(let i=0;i<180;i++){
  pose(J,0,act,i/17,0,0,0,k,k*.346+i*.012,0,1.3,1,null,support)
  for(const j of [0,1]){
   const d=2*j-1
   const [x,h,z]=transform(J,5+j*6,[.05,.001,d*.089]).map(v=>v*s)
   if(act===seated){
    assert(Math.abs(h-.191)<.006)
    assert(Math.abs(x-.405)<.041)
    assert(Math.abs(z)<.169)
    const hip=transform(J,2,[0,.916,d*.089])
    assert(Math.abs((hip[1]-.108)*s-.611)<.012)
   }else assert(Math.abs(h-s*support.raise)<.004)
   feet++
  }
 }
}
assert(chairs>=4)
console.log({platforms:raised.length,chairs,feet})
