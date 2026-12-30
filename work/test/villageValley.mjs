import assert from 'node:assert/strict'
import {lulus,karas,howie,valleySuites,valleyLights,counter50,tables60,stools60,ledge50,portion60} from '../src/villageValleyPlan.js'
import {pose,supper,Stride,transform} from '../src/pose.js'
import {shoulders} from '../src/person.js'
import {inPalm} from '../src/silverware.js'
import {sur,paperSource,suiteFront} from '../src/villageSuitePlan.js'
import {townspeople} from '../src/villageGuests.js'
import {cakeSide} from '../src/villageValleyWalk.js'
import {checkFronts} from './villageFronts.js'
import {marketLife} from '../src/villageLife.js'
import {roadside} from '../src/villageCorner.js'
import {setPrinter} from '../src/atlas.js'
import {Batch} from '../src/mesh.js'
import {checkCell} from '../src/verify.js'

// B2012 occupies the corner. Its side is a run of display glass,
// not another entrance or a second bakery. Keep the seam with the
// kitchen shop on the surveyed line despite the oblique return.
assert.equal(lulus.hi,karas.lo)
assert.equal(sur.lo,counter50)
assert.equal(sur.hi,howie.lo)
assert.equal(howie.hi,paperSource.lo)
const join=cakeSide(suiteFront(null,karas)).sub(counter50*.5,0)
const next=suiteFront(null,sur).sub((sur.lo-sur.hi)*.5,0)
assert(Math.hypot(join.x-next.x,join.z-next.z)<.001)

checkFronts(valleySuites,valleyLights,{
 4:[[7.831,14.971]],
 5:[[4.332,15.203],[27.037,40.426]]
},(s,l,{hinges,stamp,side,forward})=>{
 if(s===lulus)assert.equal(hinges.size,2,'Separate order and collection doors')
 if(s===karas)assert(side>=10&&forward>=4&&hinges.size===1,'Two windows and one door at the bakery')
 if(s===howie&&l)assert(stamp>=12,'The pizzeria lettering moves with the door')
})

// Check the coordinates and seat elevations used by the diner poses.
for(const [s,seats] of [
 [karas,ledge50.map(z=>({x:4.017,z,high:true}))],
 [howie,[...tables60.flatMap(t=>t.seats),...stools60.map(t=>({...t,high:true,occupied:t.used}))]]
]){
 const guests=townspeople[s.name].filter(row=>[3,10].includes(row[3]))
 for(const [x,z,a,act,key,scale,,,lift=0,course] of guests){
  const spot=seats.find(q=>Math.hypot(x-q.x,z-q.z)<.001)
  assert(spot&&spot.occupied!==false,'Seat missing at '+[s.name,x,z])
  assert(Math.abs(.445*scale+lift-(spot.high?.724:.445))<.025,'Wrong seat height')
  if(act===10){
   assert(key>=102&&key<=113,'Missing cutlery')
   const {plate}=spot
   assert.notEqual(portion60(plate.number),'empty')
   const j=new Float32Array(Stride),w=shoulders(key)
   let dipped=0
   for(let i=0;i<300;i++){
    pose(j,0,supper,i/30,0,0,0,key,key*.431,0,1.34,w,null,{raise:0,foot:0,course})
    const [u,y,v]=transform(j,15,[0,0,0]),blade=transform(j,8,inPalm(w))
    assert(Math.min(y,blade[1])>plate.top+.02)
    assert(Math.hypot(u-blade[0],y-blade[1],v-blade[2])>.03,'Overlapping cutlery')
    const h=portion60(plate.number)==='salad'?.116:.037
    if(Math.hypot(x-v*Math.sin(a)-plate.x,y-plate.top-h,z+u*Math.sin(a)-plate.z)<.022)dipped++
   }
   assert(dipped>18,'Fork never reaches the food')
  }
 }
 for(const seat of seats)if(seat.occupied){
  assert.equal(guests.filter(([x,z])=>seat.x===x&&seat.z===z).length,1,'Two people in a seat')
 }
}

// Keep both palm beds inside the visible cell even when the shop
// itself is behind the camera on the walk around the bakery.
const printed=new Set(),mock={nav:{disc(){},rect(){},post(){}}}
setPrinter(id=>{printed.add(id);return [0,0,1,1]})
let terraces=0,pizzas=0
function exterior(x,z,draw,q,r){
 if(draw.name==='taqueriaTerrace')terraces++
 else if(draw.name==='table'&&q.style===0)pizzas++
 else if(draw.name!=='corner')return
 for(const l of [0,1,2]){
  const b=new Batch()
  draw(b,q,l)
  checkCell({x,z,k:draw.name,extra:0},b)
  assert(b.vi>0)
  for(let i=0;i<b.vi;i++)assert(Math.hypot(b.v[i*5]-x,b.v[i*5+2]-z)<r)
 }
}
marketLife(mock,exterior)
roadside(mock,exterior)
assert.equal(terraces,1)
assert.equal(pizzas,5)
for(const key of ['49 • mosaic','60 • terrace','60 • marquee'])assert(printed.has(key))
