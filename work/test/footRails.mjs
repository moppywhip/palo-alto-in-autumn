// Exercise different inseams on the fixed height stool and brass rail.
import {strict as assert} from 'node:assert'
import {townspeople,villageReaders} from '../src/villageGuests.js'
import {seated,supper,lunge,salute,Stride,pose,transform} from '../src/pose.js'
import {showFloor} from '../src/villageSuitePlan.js'

const people={patrons:[],nav:{disc(){}},design(act,k){return {act,k}}}
villageReaders(people)
const names=Object.entries(townspeople).flatMap(([name,rows])=>rows.map(()=>name))
assert.equal(names.length,people.patrons.length)
people.patrons.forEach((p,i)=>p.shop=names[i])
const raised=people.patrons.filter(a=>a.support)
const J=new Float32Array(Stride)
let feet=0,chairs=0,bar=0,window=0,brass=0,bakery=0,pizza=0,meals=0
for(const {act,k,s,y,support,shop} of raised){
 assert([seated,lunge,salute,supper].includes(act))
 assert.equal(y,showFloor)
 let reach,top,seat
 if(act===seated){
  chairs++
  switch(shop){
   case 'Kara’s Cupcakes': bakery++;reach=.141;top=.222;seat=.724;break
   case 'Howie’s Artisan Pizza': pizza++;reach=.201;top=.2265;seat=.724;break
   case 'KOHLER': brass++;reach=.405;top=.191;seat=.611;break
   case 'GOTT’S':
    if(support.rail*s<.22){
     window++;reach=.168;top=.2645;seat=.698
    }else{
     bar++;reach=support.rail*s>.35?.381:.323;top=.268;seat=.724
    }
    break
   default: assert.fail('Missing stool dimensions for '+shop)
  }
 }else if(act===supper){
  meals++
  assert.equal(shop,'Howie’s Artisan Pizza')
  assert(support.course&&!support.rail)
  assert.equal(support.raise,0)
 }
 for(let i=0;i<180;i++){
  pose(J,0,act,i/17,0,0,0,k,k*.346+i*.012,0,1.3,1,null,support)
  for(const j of [0,1]){
   const d=2*j-1
   const [x,h,z]=transform(J,5+j*6,[.05,.001,d*.089]).map(v=>v*s)
   if(act===seated){
    assert(Math.abs(h-top)<.006)
    assert(Math.abs(x-reach)<.041)
    assert(Math.abs(z)<.169)
    const hip=transform(J,2,[0,.916,d*.089])
    assert(Math.abs((hip[1]-.108)*s-seat)<.012)
   }else assert(Math.abs(h-s*support.raise)<.004)
   feet++
  }
 }
}
assert(brass>=4&&bar===5&&window===6)
assert(bakery===1&&pizza===3&&meals>0)
console.log({platforms:raised.length-meals,chairs,meals,feet})
