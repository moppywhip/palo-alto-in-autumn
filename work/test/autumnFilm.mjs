// Native capture plan. Run from work with --print for the shot list,
// --samples for the per-shot shutter schedule or --timing for the edit.
// The edit overlaps two identical seconds of University at different
// times of day. See film/README.md for capture and preflight instructions.
import assert from 'node:assert/strict'
import {nearbyTable} from '../src/dining.js'
import {checkPlan,checkTrace} from './film/motion.mjs'

export const fps=60,lap=2*fps
export const titles=[],shots=[]
const shot=(name,seconds,light,time,...curve)=>{
 titles.push(name)
 shots.push([seconds,light,time,...curve])
}
const afternoon=1,gold=2,dusk=3

// Come down through a break in the crown to the line of the pavement.
// The far lamps and the direction of travel line up on the next cut.
shot('Emerson',6.25,afternoon,68.17,
 [7.253,763.064,1.928,.579,2.842,44],
 [7.325,763.758,1.857,.491,2.595,44],
 [7.412,764.552,1.742,.332,2.195,45],
 [7.533,765.477,1.621,.178,1.916,46],
 [7.672,766.624,1.543,.087,1.781,47])
shot('University',3.75,afternoon,73.79,
 [16.108,-.732,-.033,.013,4.017,50],
 [21.336,-1.087,-.117,.06,3.249,49],
 [26.719,-1.79,-.178,.092,2.505,48])
shot('Stanford Theatre',5,afternoon,77.54,
 {position:[36.032,-9.471,-.003,.197],flags:16,lead:36,fov:59,pan:.054,
  boom:[[-3.205,3.97,-.097,.006,59],[-3.181,4,-.279,.005,59],[-3.152,4.045,-.467,.018,60]]},
 [5,0,1,.046,.088])

// Hold the guest's eye level until the server sets down the plate.
// The ticket, hands, food and chair all come from the restaurant in play.
shot('Local Union',3.75,afternoon,24.86,
 [134.923,-9.931,-1.623,.103,1.685,55],
 [134.918,-12.076,-1.577,.082,1.652,55],
 [134.873,-14.103,-1.512,.059,1.621,54],
 [134.877,-15.861,-1.433,.036,1.594,52])
shot('At the bar',3.75,afternoon,28.61,
 {position:[134.93,-23.05,0,0],flags:0,meal:[1,1,30],location:'at the bar'},
 [1.8,0,0,0,0],[1.95,0,0,.028,.017])

// The southbound train passes the metal station letters and then the
// bicycle, on one continuous clock. Begin the cycling cut in motion.
shot('Palo Alto station',5,afternoon,19.65,
 [-227.411,-82.413,1.962,.171,1.871,51],
 [-227.579,-80.857,2.018,.195,1.941,49],
 [-227.747,-79.148,2.093,.219,2.055,47])
shot('Caltrain',3.75,afternoon,24.65,
 {position:[-230.705,72.901,1.561,.069],flags:17,lead:54,fov:50,shutter:.925},
 [3.75,0,1,.017,.026])
shot('Valley Way',3.75,afternoon,42.17,
 [-443.08,642.814,4.657,-.187,1.611,48],
 [-442.684,642.492,4.512,-.216,1.684,47],
 [-442.286,642.223,4.359,-.251,1.756,46])

// Let the pergola shadows give way to the long rows of palms. The lens
// rises on the ride while the wheels stay in the marked bike lane.
shot('Palm Drive',5,gold,51.81,
 {position:[-1276.0523,386.9119,2.7372,.031],flags:17,lead:54,fov:56,
  boom:[[-.506,4.863,.121,-.082,47.5],[-.53,5.496,.538,.043,46.5],[-.59,6.896,1.838,.415,45.5]],
  shutter:.975,pan:.148},
 [5,0,1,-.011,.013])
shot('Main Quad',3.75,gold,56.81,
 {position:[-1887,657,2.713,.121],flags:16,lead:36,fov:51},
 [3.75,0,1,.031,.106])
shot('Hoover carillon',2.5,gold,60.56,
 [-1710.95,883.048,2.788,.405,67.058,52],
 [-1711.536,883.069,2.72,.493,67.175,50],
 [-1712.076,883.074,2.645,.582,67.312,48])
shot('Over the Quad',3.75,gold,63.06,
 [-1725.366,884.641,3.41,-.257,67.233,37],
 [-1726.826,882.016,3.531,-.202,68.209,37],
 [-1728.419,879.313,3.652,-.155,69.352,37])

// Two lighting passes along one rail. Put the rising marquee in the
// left third, clear of the title on the right.
const start=[35.057,-6.471,.128,.144,3.304,50]
const velocity=[.404,-.133,-.0035,.0039,-.022,-.193]
const at=t=>start.map((p,i)=>p+t*velocity[i])
shot('Sunset',3.5,gold,71,at(0),at(3.5))
shot('Theatre lights',8.5,dusk,72.5,at(1.5),at(10))

// Complete every one of the 16 subpixel positions on every exposure.
// Partial cycles visibly alternate coverage in fine backlit branches.
export const samples=shots.map(()=>16)
export const frames=shots.map(([seconds,,,setup,...track])=>{
 const count=Math.round(seconds*fps)
 assert.equal(count,seconds*fps)
 if(Array.isArray(setup)){
  for(const key of [setup,...track])assert(key.length===6&&key.every(Number.isFinite))
 }else{
  assert.equal(count,track.reduce((sum,[seconds])=>sum+Math.round(seconds*fps),0))
  if(setup.meal){
   const [x,z]=setup.position
   const seat=nearbyTable({x,z})
   assert.equal(seat?.venue,setup.meal[0])
   assert.equal(seat?.location,setup.location)
  }else assert(setup.lead>=12&&setup.lead<=300)
 }
 return count
})
export const roll=frames.reduce((sum,count)=>sum+count,0)
assert.equal(roll-lap,60*fps)
assert.equal(frames.at(-1),8.5*fps)
assert.equal(shots.at(-2)[2]+shots.at(-2)[0]-lap/fps,shots.at(-1)[2])
const args=process.argv.slice(2)
const plan={shots,samples,frames,fps,lap,roll,titles}
checkPlan(plan)
if(args.includes('--trace'))checkTrace(args[args.indexOf('--trace')+1],plan)
if(args.includes('--samples'))console.log(samples.join(','))
if(args.includes('--print'))process.stdout.write(JSON.stringify(shots)+'\n')
if(args.includes('--timing')){
 let frame=0
 for(let i=0;i<shots.length;i++){
  const cut=frame-(i===shots.length-1?lap:0)
  console.log((cut/fps).toFixed(2).padStart(5),frame,frames[i],titles[i])
  frame+=frames[i]
 }
}
