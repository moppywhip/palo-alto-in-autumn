import assert from 'node:assert/strict'
import layout from '../geo/stanford/huang-seats.json' with {type:'json'}
import {checkSeats} from './campusSeats.js'
const {huangVisitors,huangArea}=await import('../src/huang.js')
const {frame,height,base,terraces}=layout
const seats=checkSeats({
 site:'Huang Engineering Center',add:huangVisitors,area:huangArea,frame,capacity:21,guests:5,
 level:terraces.rise,seatHeight:({support})=>support.table?height:terraces.rise,
 seatCheck(seat,[a,b]){
  if(seat.aisle){
   assert.equal(seat.base,base)
   assert(seat.corner)
  }else{
   const i=Math.round((seat.base-base)/terraces.rise)
   const edge=terraces.front+i*terraces.spacing
   assert(a<edge-.52&&a>edge-.62)
   assert(Math.abs(b-terraces.seats[i][0])<1e-5)
  }
 }
})
assert.equal(seats.filter(a=>a.aisle).length,13)
