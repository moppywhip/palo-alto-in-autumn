import assert from 'node:assert/strict'
import layout from '../geo/stanford/sequoia-seats.json' with {type:'json'}
import {checkSeats} from './campusSeats.js'
const {sequoiaVisitors,sequoiaArea}=await import('../src/sequoiaHall.js')
const {courtName}=await import('../src/campusCourts.js')
const {frame,height,base,benches:[[x,z,heading]],spacing}=layout
const seats=checkSeats({
 site:'Sequoia Hall',add:sequoiaVisitors,area:sequoiaArea,frame,capacity:2,guests:1,
 seatHeight:()=>height,
 seatCheck(seat,[a,b],[u,v]){
  assert.equal(seat.base,base)
  assert.equal(courtName(seat.x,seat.z,base),seat.site)
  assert(Math.abs(seat.raise+.465-height)<.001)
  assert(Math.abs((a-u)*Math.cos(heading)+(b-v)*Math.sin(heading)-.781)<.014)
  assert(Math.abs((u-x)*Math.cos(heading)+(v-z)*Math.sin(heading))<.001)
 }
})
assert(Math.abs(Math.hypot(seats[0].x-seats[1].x,seats[0].z-seats[1].z)-spacing)<.002)
