import assert from 'node:assert/strict'
import layout from '../geo/stanford/hewlett-seats.json' with {type:'json'}
import {checkSeats} from './campusSeats.js'
const {hewlettVisitors,hewlettArea}=await import('../src/hewlett.js')
const {courtName}=await import('../src/campusCourts.js')
const {frame,base,height,wall}=layout
const site='Hewlett Teaching Center'
checkSeats({
 site,add:hewlettVisitors,area:hewlettArea,frame,capacity:5,guests:3,
 seatHeight:()=>height,
 seatCheck(seat,[a,b],[x,z]){
  assert.equal(seat.base,base)
  assert.equal(courtName(seat.x,seat.z,base),site)
  assert(Math.abs(x-a)<.001&&Math.abs(b-z-.781)<.014)
  assert(Math.abs(z-wall.center-wall.depth/2+wall.inset)<.001)
  assert(x>wall.start+.5&&x<wall.end-.5)
 }
})
const [x,z,c,s]=frame
const here=(a,b)=>hewlettArea(x+c*a-s*b,z+s*a+c*b)
for(const q of [[-81.5,107.5],[-57.9,105.5],[-88.2,133.1],[-52.,138.6]])assert.equal(here(...q),site)
for(const q of [[-98.,101.],[-62.,78.],[-40.,108.],[-75.,144.]])assert.equal(here(...q),undefined)
