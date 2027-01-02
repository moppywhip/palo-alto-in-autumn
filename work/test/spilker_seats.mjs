import assert from 'node:assert/strict'
import layout from '../geo/stanford/spilker-seats.json' with {type:'json'}
import {checkSeats} from './campusSeats.js'
const {spilkerVisitors,spilkerArea}=await import('../src/spilker.js')
const {frame,height,base,benches,spacing,oak}=layout
const seats=checkSeats({
 site:'Spilker Engineering',add:spilkerVisitors,area:spilkerArea,frame,capacity:16,guests:6,
 seatHeight:({y})=>y===base?height:oak.height,
 seatCheck(seat,[a,b],[x,z]){
  assert(Math.abs(Math.hypot(x-a,z-b)-.781)<.014)
  if(seat.base===base){
   assert(benches.some(([X,Z,theta])=>{
    const d=(a-X)*Math.cos(theta)+(b-Z)*Math.sin(theta)
    return Math.abs(Math.hypot(x-X,z-Z)-spacing/2)<.001&&Math.abs(d-.781)<.014
   }))
  }else{
   assert(Math.abs(Math.hypot(x-oak.x,z-oak.z)-oak.radius)<.001)
   assert(Math.abs(Math.hypot(a-oak.x,b-oak.z)-oak.radius+.781)<.014)
   assert(Math.abs(seat.raise+.465-oak.height)<.001)
  }
 }
})
assert.equal(seats.filter(a=>a.base===base).length,12)
