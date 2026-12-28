// From the tiled arcade to Wildseed's patio. Use the real hinged doors,
// staff and table service, on the same clock through every camera cut.
import {strict as assert} from 'node:assert'
import {diningSeats,nearbyTable} from '../src/dining.js'
import {village} from '../src/villagePlan.js'
const local=village(null)
const fps=60
const shots=[],samples=[]
let ticks=0
function take(n,length,...path){
 const frames=length*fps
 assert(Number.isInteger(frames)&&n>=5&&path.length>=2)
 const points=path[0].meal?path:path.map(([x,z,a,b,y,fov])=>{
  const p=local.sub(x,z,a)
  return [p.x,p.z,p.a,b,y,fov].map(k=>+k.toFixed(5))
 })
 assert(points.slice(path[0].meal?1:0).every(p=>p.every(Number.isFinite)))
 shots.push([length,1,37.33+ticks/fps,...points])
 samples.push(n)
 ticks+=frames
}
function serve(id,location,dish,servedFor=0){
 const seat=diningSeats.find(s=>s.table.id===id)
 const [x,z]=seat.table.approach
 assert.equal(nearbyTable({x,z}),seat)
 assert.equal(seat.location,location)
 assert.equal(seat.venue,2)
 return {position:[x,z,seat.center,0],location,flags:servedFor?16:0,
  meal:servedFor?[2,dish,servedFor*fps,true]:[2,dish]}
}
// The camera follows the clear strip between the pantry and the windows.
take(6,8.25,
 [166.114,77.354,.087,.082,1.644,58],
 [167.724,77.574,.053,.069,1.656,58],
 [169.329,77.745,.014,.043,1.671,59],
 [170.934,77.884,-.027,.017,1.683,59],
 [172.54,77.958,-.037,.016,1.706,58],
 [174.15,77.964,-.029,.024,1.702,57],
 [175.744,77.831,-.006,.028,1.678,56],
 [177.343,77.733,.023,.033,1.667,56])
take(6,2.5,
 [182.82,77.833,-.116,.045,1.606,60],
 [184.808,77.677,-.064,.031,1.575,60])
// A turn along the green bar. The spoon continues to move on the cut.
take(6,2.25,
 [173.027,71.493,-.62,.022,1.8,56],
 [174.598,71.412,-.923,.005,1.805,55])
take(7,2.25,
 [178.531,70.365,-2.065,-.061,1.494,40],
 [178.168,70.487,-1.664,.133,1.536,48])
take(6,2.25,
 [185.31,71.646,-1.253,.027,1.877,54],
 [186.772,71.65,-1.626,.015,1.879,54])
// A hot plate and a view back across the blue banquette.
take(6,3.75,serve('shibori','by the banquette',1),[3.75,0,0,0,0])
take(5,2.5,serve('shibori','by the banquette',1,3.75),[2.5,0,0,.251,.031])
// From the oak tables to the afternoon light on the patio.
take(6,3.75,serve('oak','on the patio',2),[3.75,0,0,0,0])
take(5,2.5,serve('oak','on the patio',2,3.75),[2.5,0,0,-.159,.057])
assert.equal(ticks,30*fps)
if(process.argv.includes('--print'))console.log(JSON.stringify(shots))
if(process.argv.includes('--samples'))console.log(samples.join(','))
