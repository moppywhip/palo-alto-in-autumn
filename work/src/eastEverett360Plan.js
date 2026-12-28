// Everett House. Under the east bays the recessed garage wall is
// 1.59 m inboard of the balcony. The three sides of the rear stack
// also project beyond the ground floor and its service walk.
import {clamp,pi} from './palette.js'
import {specs} from './motors.js'
import {surveyAprons} from './surveyAprons.js'

export const cx=271.531,lip=-274.063,lobby=-265.494,ground=1.528
export const lowFlight=[-272.083,-271.108,.151,.477,3]
export const highFlight=[-269.414,-267.019,.477,ground,8]
export const driveEdge=286.593,gate=281.494
export const sedan=[283.826,-237.174,-pi/2+.011,1,0x39475b,.153]
const walkWidth=3.61
const shell=[
 261.353,-266.557,268.217,-266.557,268.217,-266.904,270.011,-266.904,
 270.011,lobby,273.051,lobby,273.051,-266.904,274.845,-266.904,
 274.845,-266.557,gate,-266.557,gate,-247.596,277.117,-247.596,
 277.117,-229.346,265.832,-229.346,265.832,-247.596,261.353,-247.596
]
export function install360(d){
 const r=d.b.find(row=>row[0]===57596)
 if(!r)return
 r[2]=17.334
 r[4]=shell.slice()
 r[5]=4
 r[6]=8.042
 r[7]=[0,2,4,6,8,10,12,14]
 // Two little trees stand out in the beds, not against the upstairs
 // window. The small red-leafed tree on the east faces the driveway.
 if(d.t)for(let a of d.t){
  if(a[0]===263.8&&a[1]===-268.31){a[0]=262.782;a[1]=-270.128;a[4]=1.947}
  if(a[0]===266.83&&a[1]===-268.05){a[0]=268.181;a[1]=-270.346;a[4]=2.145}
  if(a[0]===283.75&&a[1]===-272.25){a[0]=280.006;a[1]=-271.567;a[4]=3.037}
  if(a[0]===285.25&&a[1]===-234.25){a[0]=285.668;a[1]=-232.983}
 }
 // The north drive meets the existing curb. Its continuation to
 // Waverley is a separate access, outside the gated side garden.
 if(d.s&&d.k)surveyAprons(d,[[284.261,-277.382,-.000589,2.782,1.41,.493]],57596)
}
export function grade360(x,z){
 if(x<257.121||x>driveEdge||z<lip||z>-226)return null
 if(x>gate&&z>-274.038&&z<-227.324)return .153
 if(Math.abs(x-cx)>walkWidth*.5||z>lobby+.076)return null
 const [a,b,y,Y]=z>=highFlight[0]?highFlight:lowFlight
 return y+(Y-y)*clamp((z-a)/(b-a))
}
export function walls360(f,g){
 const rect=(x,X,z,Z,r=.04)=>g.rect(f,(x+X)*.5,(z+Z)*.5,X-x,Z-z,r)
 // Leave both flights and the middle landing open up to the timber door.
 for(let s of [-1,1]){
  rect(cx+1.621*s-.049,cx+1.621*s+.049,-272.416,-266.781)
  if(s===1)g.wall(cx+1.228,-269.653,cx+1.228,-266.742,.071)
  g.disc(cx+s*2.179,-271.388,.224)
 }
 rect(258.499,269.788,-273.019,-266.592)
 rect(273.278,281.251,-273.029,-266.612)
 rect(257.111,261.119,-266.614,-244.522)
 rect(275.936,281.103,-269.994,-266.543)
 rect(261.008,265.888,-247.782,-227.802)
 rect(276.994,281.418,-247.603,-226.449)
 rect(257.129,286.779,-226.993,-215.233)
 rect(257.043,260.355,-230.243,-226.811)
 // Side wood fences and the gate to the pool.
 g.wall(257.071,-270.481,257.071,-215.302,.111)
 g.wall(driveEdge,-268.061,driveEdge,-222.147,.096)
 g.wall(281.304,-226.912,driveEdge,-226.912,.107)
 g.wall(267.921,-224.85,283.613,-224.85,.066)
 g.wall(257.019,-240.123,261.628,-240.123,.122)
 g.wall(285.27,-235.209,285.27,-226.996,.043)
 g.disc(281.744,-265.823,.203)
 const [x,z,a,k]=sedan,[d,w]=specs[k]
 g.rect(f.sub(x,z,a),0,0,d-.114,w-.052,.076)
}
