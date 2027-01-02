import assert from 'node:assert/strict'
import layout from '../geo/stanford/varian-seats.json' with {type:'json'}
import {checkSeats} from './campusSeats.js'
const {varianVisitors,varianArea}=await import('../src/varian.js')
const {frame,height,base,tables,offset}=layout
let laptops=0
checkSeats({
 site:'Varian courtyard',add:varianVisitors,area:varianArea,frame,capacity:9,guests:3,
 seatHeight:({support})=>{
  assert(support.table)
  if(support.rests.every(Boolean))laptops++
  return height
 },
 seatCheck(seat,approach,[a,b]){
  assert.equal(seat.base,base)
  assert(seat.aisle&&seat.corner)
  assert(tables.some(([u,v])=>Math.abs(Math.hypot(a-u,b-v)-offset)<1.e-5))
 }
})
assert.equal(laptops,layout.laptops.length)
