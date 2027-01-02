import assert from 'node:assert/strict'
import layout from '../geo/stanford/packard-seats.json' with {type:'json'}
import {checkSeats} from './campusSeats.js'
const {packardVisitors,packardArea}=await import('../src/packard.js')
const {courtName}=await import('../src/campusCourts.js')
const {frame,base,height,wall,tables,offset}=layout
const site='Packard Electrical Engineering'
let typing=0
checkSeats({
 site,add:packardVisitors,area:packardArea,frame,capacity:15,guests:8,
 seatHeight:({support})=>{
  if(!support.table)return wall.height
  if(support.rests.every(Boolean))typing++
  return height
 },
 seatCheck(seat,[x,z],[a,b]){
  assert.equal(courtName(seat.x,seat.z,seat.base),site)
  if(seat.aisle){
   assert.equal(seat.base,base)
   assert(tables.some(([u,v])=>Math.abs(Math.hypot(a-u,b-v)-offset)<1.e-5))
   assert(Math.abs(Math.hypot(a-x,b-z)-.801)<.002)
  }else{
   assert.equal(seat.base,wall.base)
   assert(Math.abs(x-a)<.001&&Math.abs(z-b-.781)<.014)
   assert(Math.abs(b-wall.center-wall.depth/2+wall.inset)<.001)
  }
 }
})
assert.equal(typing,layout.laptops.length)
const [x,z,c,s]=frame
const here=(a,b)=>packardArea(x+c*a-s*b,z+s*a+c*b)
for(const p of [[-106.66,98.16],[-131.,108.35],[-123.92,138.5]])assert.equal(here(...p),site)
for(const p of [[-98.,100.],[-124.,79.],[-126.,144.]])assert.equal(here(...p),undefined)
