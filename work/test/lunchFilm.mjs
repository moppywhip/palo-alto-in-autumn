// The Local Union walk in Preview 50. The bar and the outside two-top
// are playable seats. The server and plate follow the normal game clock.
import assert from 'node:assert/strict'
import {diningSeats,nearbyTable} from '../src/dining.js'
const shots=[
 // Projecting sign and sidewalk
 [3.3,1,10.86,
  [127.43,-9.224,-0.109,0.113,1.588,56],
  [128.44,-9.142,-0.148,0.119,1.581,56],
  [129.455,-9.031,-0.205,0.15,1.585,56]],
 // Through the doors and along the aisle to the right-hand bar
 [12.2,1,14.16,
  [134.924,-9.057,-1.576,0.093,1.663,61],
  [134.949,-10.871,-1.583,0.075,1.668,61],
  [134.86,-12.687,-1.587,0.063,1.672,61],
  [134.793,-14.473,-1.611,0.03,1.684,60],
  [134.883,-16.225,-1.628,0.042,1.687,60],
  [134.954,-17.954,-1.538,0.074,1.696,59],
  [134.93,-19.676,-1.478,0.102,1.696,58],
  [134.793,-21.419,-1.156,0.119,1.7,58],
  [134.793,-23.003,-0.495,0.129,1.71,58],
  [134.809,-24.076,-0.079,0.146,1.726,57],
  [134.849,-24.633,0.087,0.146,1.735,56]],
 // Continue on the same clock through the two-handed shake.
 [1.75,1,26.36,
  [135.202,-26.45,-0.228,0.008,1.605,36],
  [135.249,-26.957,0.018,0.018,1.639,35]],
 // Order the burger
 [3.25,1,28.11,
  {position:[134.93,-23.05,0,0],flags:0,meal:[1,1],location:"at the bar"},
  [3.25,0,0,0,0]],
 // The guest and the bar
 [2.5,1,31.36,
  {position:[134.93,-23.05,0,0],flags:16,meal:[1,1,135,true],location:"at the bar"},
  [2.5,0,0,0.092,0.014]],
 // Look back to the transom
 [3.6,1,33.86,
  [135.138,-28.84,1.593,0.103,1.701,61],
  [134.942,-26.456,1.637,0.074,1.716,61],
  [134.965,-24.101,1.668,0.038,1.689,61]],
 // Cross the end of an empty table under the lights. Keep the lens
 // in the open bay between the two parties.
 [2.9,1,16.69,
  [140.331,-5.398,3.285,-0.032,1.668,58],
  [140.068,-5.584,3.339,-0.084,1.689,58],
  [139.803,-5.766,3.385,-0.133,1.706,58]],
 // Berry French toast by the doors
 [3.25,1,46,
  {position:[136.215,-9.641,-1.571,0],flags:0,meal:[1,2],location:"by the doors"},
  [3.25,0,0,0,0]],
 // Street side of the folding doors
 [3.25,1,61.5,
  {position:[136.215,-9.641,-1.571,0],flags:16,meal:[1,2,158,true],location:"by the doors"},
  [3.25,0,0,-0.015,0.066]]
]
const samples=[6,6,7,6,5,6,5,6,5]
const fps=60
assert.equal(samples.length,shots.length)
for(let j=1;j<6;j++)assert(Math.abs(shots[j][2]-shots[j-1][2]-shots[j-1][0])<1e-6)
let frames=0
for(const [length,,,setup,...points] of shots){
 const ticks=length*fps
 assert(Number.isInteger(ticks))
 frames+=ticks
 if(!setup.meal){
  assert([setup,...points].every(p=>p.length===6&&p.every(Number.isFinite)))
  continue
 }
 const [x,z]=setup.position
 const seat=nearbyTable({x,z})
 const [venue,dish,at,third]=setup.meal
 assert(diningSeats.includes(seat))
 assert.equal(seat.venue,venue)
 assert.equal(seat.location,setup.location)
 assert(dish===1||dish===2)
 if(third)assert(at>=120&&setup.flags===16)
 assert.equal(points.reduce((t,[duration])=>t+duration,0),length)
}
assert.equal(frames,36*fps)
if(process.argv.includes('--samples'))console.log(samples.join(','))
if(process.argv.includes('--print'))console.log(JSON.stringify(shots))
