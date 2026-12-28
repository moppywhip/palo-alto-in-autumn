// Exercise different inseams on the fixed height stool and brass rail.
import {strict as assert} from 'node:assert'
import {villageReaders} from '../src/villageGuests.js'
import {seated,lunge,salute,Stride,pose,transform} from '../src/pose.js'
import {showFloor} from '../src/villageSuitePlan.js'

const people={patrons:[],nav:{disc(){}},design(act,k){return {act,k}}}
villageReaders(people)
const raised=people.patrons.filter(a=>a.support)
const J=new Float32Array(Stride)
let feet=0,chairs=0,bar=0,window=0,brass=0
for(const {act,k,s,y,support} of raised){
 assert([seated,lunge,salute].includes(act))
 assert.equal(y,showFloor)
 const roadside=support.foot*s>.25
 const sill=roadside&&support.rail*s<.22
 if(act===seated){
  chairs++
  if(sill)window++
  else if(roadside)bar++
  else brass++
 }
 for(let i=0;i<180;i++){
  pose(J,0,act,i/17,0,0,0,k,k*.346+i*.012,0,1.3,1,null,support)
  for(const j of [0,1]){
   const d=2*j-1
   const [x,h,z]=transform(J,5+j*6,[.05,.001,d*.089]).map(v=>v*s)
   if(act===seated){
    const reach=sill?.168:roadside?(support.rail*s>.35?.381:.323):.405
    assert(Math.abs(h-(sill?.2645:roadside?.268:.191))<.006)
    assert(Math.abs(x-reach)<.041)
    assert(Math.abs(z)<.169)
    const hip=transform(J,2,[0,.916,d*.089])
    assert(Math.abs((hip[1]-.108)*s-(sill?.698:roadside?.724:.611))<.012)
   }else assert(Math.abs(h-s*support.raise)<.004)
   feet++
  }
 }
}
assert(brass>=4&&bar===5&&window===6)
console.log({platforms:raised.length,chairs,feet})
