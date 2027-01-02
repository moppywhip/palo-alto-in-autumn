import assert from 'node:assert/strict'
import layout from '../geo/stanford/shriram-seats.json' with {type:'json'}
import {checkSeats} from './campusSeats.js'
const {shriramVisitors,shriramArea}=await import('../src/shriram.js')
const {frame,height,terrace,promenade}=layout
const seats=checkSeats({
 site:'Shriram Center',add:shriramVisitors,area:shriramArea,frame,capacity:7,guests:3,
 seatHeight:()=>height,
 seatCheck(seat,[a,b]){
  const {base,x,rows,spacing}=seat.base===terrace.base?terrace:promenade
  assert.equal(seat.base,base)
  assert(Math.abs(a-x-.781)<.014)
  assert(rows.some(([pos])=>Math.abs(Math.abs(pos-b)-spacing*.5)<1e-5))
 }
})
assert.equal(seats.filter(a=>a.base===terrace.base).length,4)
