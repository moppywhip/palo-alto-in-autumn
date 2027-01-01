// At a photo angle over the Local Union counter, the camera can see both
// the player and the next guest, even where they overlap in plan.
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {World} from '../src/world.js'
import {Walker} from '../src/walker.js'
import {diningSeats,starSeats,odoriSeats} from '../src/dining.js'

const world=new World(JSON.parse(readFileSync('geo/world.json')),null)
const w=new Walker(world),life=world.life
const {hypot,abs}=Math
const bar=diningSeats.find(a=>a.table.bar)
function sit(q,delivery=3.95){
 const [x,z]=q.table.approach
 w.go({x,z,a:q.center,b:0})
 w.p.fov=60
 assert(w.sit())
 assert(w.service.order(w.seat,1))
 w.service.advance(delivery,w.p,w.seat)
 Object.assign(w.seat,{orbiting:true,a:q.center,b:-.131,focus:null,view:59,orbit:null})
 w.follow.reset()
 w.follow.solve(1/60,true)
}
function poseFrame(x,y,z,time){
 Object.assign(w.follow.camera,{x,y,z})
 return life.frame(w.p.x,w.p.z,time,w.follow)
}

function check(frame){
 const [n,data]=frame
 let neighbor
 for(let i=0;i<n*16;i+=16){
  if(data[i+7]!==5)continue
  const x=data[i+1],z=data[i+3],visible=data[i+8]===0?1:data[i+9]
  assert(visible>=0&&visible<=1)
  if(abs(x-135.793)<.001&&abs(z+22.27)<.001)neighbor=visible
 }
 assert.notEqual(neighbor,undefined)
 return neighbor
}
sit(bar)
let worst=0,last
for(let i=0;i<=180;i++){
 const u=i/180,t=31.916+u
 const value=check(poseFrame(135.742,1.666+u*.862,-21.575,t))
 if(!i)assert(value<.06,'the nearby guest blocks the player at eye height')
 if(last!==undefined)worst=Math.max(worst,abs(value-last))
 if(i===180)assert.equal(value,1,'camera over the same guest')
 last=value
}
assert(worst<.094,'opacity jump '+worst)
for(let i=0;i<=90;i++){
 assert.equal(check(poseFrame(136.912,2.595,-21.44,31.916+i/30)),1,'clear side of the portrait')
}
// From this angle the face is clear but the guest obscures the dish.
// Service should never cut the guest out in a single frame.
sit(bar,1.3)
last=1
for(let i=0;i<=48;i++){
 const value=check(poseFrame(135.145,2.086,-21.51,31.916+i/60))
 assert(abs(value-last)<.07,'meal arrival '+[i,value,last])
 last=value
 w.service.advance(1/60,w.p,w.seat)
}
assert(last<.08,'meal remains hidden')
let checks=0
const seats=[...diningSeats,...starSeats,...odoriSeats]
for(const q of seats){
 sit(q)
 const {x,y,z}=w.follow.camera
 for(let j=0;j<12;j++){
  const [n,data]=poseFrame(x,y,z,39+j*.13)
  for(let i=0;i<n*16;i+=16){
   if(data[i+7]!==5||data[i]===64||!data[i+8]||hypot(data[i+1]-q.x,data[i+3]-q.z)>3.5)continue
   assert.equal(data[i+9],1,'guest faded at '+q.table.id+' '+[data[i+1],data[i+3],data[i+9]])
   checks++
  }
 }
}
assert(checks>200)
console.log('Portraits at',seats.length,'seats,',checks,'clear guests, largest fade step',worst)
