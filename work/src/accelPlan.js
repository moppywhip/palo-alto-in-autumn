// Ground line of the boardroom, approach to the basement, service wing
// and two through-paths. The colonnade overhangs this footprint.
import {Frame} from './mesh.js'
import {pi} from './palette.js'
import {seatRow} from './benches.js'
export const driveWest=544.832,driveEast=551.201
export const rear=38.843,shoulder=34.579,overlook=36.877
export const service=[554.123,38.888,562.222,46.381]
export const patioRows=[526.538,541.307]
export const rearPillars=[528.108,535.109,542.108,552.429,559.927]
export const oldGate=37.306,cowper=519.882
export const streetTree=[554.934,6.712]
const planted=[
 [530.691,42.233,4.493,1.862],[534.01,42.321,4.101,1.715],[537.629,42.362,4.523,1.861],
 [530.593,45.604,4.179,1.874],[534.132,45.614,4.187,1.688],[537.523,45.684,4.269,1.797]
]
export function survey500(data){
 const r=data.b.find(t=>t[0]===57592)
 if(!r)return
 r[2]=18.263
 // The plane on the small curb island survives the two-canopy merge
 // in the orthophoto. A second grid is visible south of the building
 // in the 3DEP vegetation returns, over an otherwise flat court.
 // Soil type 5 is a site-built planter, separate from the standard
 // University Avenue grates in the parking survey (type 1).
 const [x,z]=streetTree
 if(!data.t.some(p=>Math.abs(p[0]-x)<1.16&&Math.abs(p[1]-z)<1.16))
  data.t.push([x,z,0,9.637,4.389,.388,2,5,[0,54,-27,83,42,-62,-11]])
 for(let [j,[u,v,h,r]]of planted.entries()){
  if(!data.t.some(p=>Math.abs(p[0]-u)<.457&&Math.abs(p[1]-v)<.517))
   data.t.push([u,v,1,h,r,.147,3,5,[10,j%2?-13:11,4,-5,j*11-28,22,31]])
 }
}
export const treePlanters=planted.map(p=>p.slice(0,2))
export const beds=[
 // SW flower and grass beds, separating the walking paths from the street.
 [520.163,35.083,524.507,39.284,1],[520.192,39.296,522.112,40.795,1],
 [522.118,39.331,524.461,40.844,1],[520.172,43.127,524.53,45.862,3],
 [524.631,46.017,528.465,47.181,2],[539.654,46.026,542.669,47.229,2],
 [530.212,47.295,537.161,48.421,1],
 // Hedges and grasses around the garage retaining walls.
 [542.948,38.767,544.464,45.812,2],[551.561,38.882,553.726,44.029,2],
 [553.938,44.546,554.106,45.812,0],
 // East edge. Leave a clear path for the diagonal toward parking.
 [565.986,11.833,566.949,22.612,2],[565.91,22.626,566.967,34.567,2],
 [565.877,34.582,566.973,40.971,3],
 [562.46,23.573,563.383,29.792,1],[562.427,30.523,563.577,35.21,1],
 [562.594,35.559,563.424,39.651,2]
]
export function parkSeats(b,fn){
 for(let [i,x]of patioRows.entries())fn(new Frame(b,x,43.673,i?pi/2:-pi/2,.151),i)
}
export function grounds500(g){
 const f=new Frame(null)
 const rect=(x,z,X,Z,r=.035)=>g.rect(f,(x+X)*.5,(z+Z)*.5,X-x,Z-z,r)
 const [x,z]=streetTree
 g.rect(f,x,z,1.629,1.938,.037)
 // Lobby, conference room, stair cores and the basement shutter. Keep
 // the braced arcade accessible under the upper storeys on three sides.
 g.rect(f,521.87,21.177,1.397,.231,.069)
 rect(522.611,21.901,562.071,shoulder-.173,.061)
 rect(528.064,shoulder-.211,541.323,overlook+.03,.065)
 rect(541.289,shoulder-.311,driveWest,oldGate+.063,.071)
 rect(driveWest,shoulder-.237,driveEast,oldGate+.055)
 rect(driveEast,shoulder-.266,562.144,overlook+.187,.058)
 rect(542.731,36.618,driveWest,45.973,.048)
 rect(driveEast,36.582,551.54,45.919)
 rect(...service)
 for(let x of rearPillars)g.rect(f,x,rear-.48,.661,.962,.061)
 for(let [x,z,X,Z]of beds)rect(x,z,X,Z,.017)
 for(let [x,z]of treePlanters)g.rect(f,x,z,.913,.912,.02)
 parkSeats(null,q=>{
  g.rect(q,0,-.044,2.871,.659,.05)
  seatRow(g,q,'500 University',3,.869)
 })
 g.rect(f,545.391,39.132,.782,2.127,.062)
 g.rect(f,550.667,39.112,.723,2.037,.06)
 g.rect(f,543.767,46.254,1.884,.744,.03)
 g.rect(f,562.212,41.783,.432,4.629,.032)
}
