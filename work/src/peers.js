import {pi} from './palette.js'
import {park,peers,toStreet} from './peersPlan.js'
import {drawHouse,houseWalls} from './peersHouse.js'
import {groveFittings} from './peersGrove.js'
import {dogRun} from './peersRun.js'
import {playArea} from './peersPlay.js'
import {hardcourts,basketball} from './peersCourts.js'
import {parkBench,fountain,twinBins,table} from './scottFittings.js'
import {seatRow,diningSeat} from './benches.js'

// Small groups are culled and streamed with their own cell. A person
// seated on the rail side shouldn't load the detail on Park Boulevard.
const groups=[
 [playArea,20,-19,29.3],
 [hardcourts,18.96,16.62,26.2],
 [basketball,13.7,-48.48,18.61]
]
const benches=[
 [18.95,.714,-.011,.148],[21.995,32.46,pi-.012,.148],
 [-3.957,-31.63,-pi/2,.105],[-3.852,-24.81,-pi/2,.105],[-3.775,-18.39,-pi/2,.105],
 [2.779,-.991,pi,.105],[9.489,-37.116,0,.105],
 [-3.859,1.186,pi/2,.105],[-3.05,34.58,pi/2,.105]
]
const furnishings=[
 [fountain,-28.445,-12.53,.19,.139],
 [twinBins,-20.28,-11.42,.04,.105],
 [table,7.381,-3.285,-.378,.105],
 [table,-37.437,-12.516,-.124,.105],
 [table,-37.837,-8.046,.069,.105]
]
function draw(b,fn,level){fn(park(b),level,null)}
function fitting(b,[fn,x,z,a,y],l){fn(park(b).sub(x,z,a,y),l)}
function register(g){
 houseWalls(g)
 dogRun(g,null)
 const p=park(null)
 groveFittings(p,g,null)
 for(const [fn] of groups)fn(p,0,g)
 for(const pose of benches){
  const f=p.sub(...pose)
  g.rect(f,0,-.017,1.929,.596,.037)
  seatRow(g,f,peers)
 }
 for(const [fn,...pose] of furnishings){
  const f=p.sub(...pose)
  if(fn===fountain)g.rect(f,0,.242,.398,.699)
  if(fn===twinBins)g.rect(f,0,0,1.7,.712)
  if(fn===table){
   g.rect(f,0,0,2.144,1.734)
   for(const s of [-1,1])for(const side of [-1,1]){
    const seat=f.sub(0,.718*s,s===1?pi:0)
    diningSeat(g,seat.sub(.633*side,0),peers,-side,.449)
    const row=g.seatRows.at(-1)
    row.approach=.844
    row.packOffset=.708
   }
  }
 }
}
function addPark(w,insert){
 dogRun(null,insert)
 groveFittings(park(null),null,insert)
 for(const [fn,u,v,r] of groups)insert(...toStreet(u,v),draw,fn,r)
 for(const spec of [...benches.map(p=>[parkBench,...p]),...furnishings])
  insert(...toStreet(spec[1],spec[2]),fitting,spec,2.5)
}

export const peersHouse={id:63612,draw:drawHouse,walls:register,extra:addPark}
