// Public level seven. The terrace wraps three sides of the lift/stair
// bulkhead. Mechanical plant occupies the Cowper end under a high screen.
import {Frame} from './mesh.js'
import {liftX,liftZ,shaftWalls,upperY,terraceName} from './graduateLift.js'

export const roofAt=(b,x=0,z=0,a=0)=>new Frame(b,x,z,a,upperY)
export const terraceGrid=[liftX-9.5,liftZ-8.75,218,145,76+70*218]
export const openRoof=[466.936,15.858,488.687,29.846]
export const coreRoof=[472.697,18.278,487.312,25.122]
export const terrace={name:terraceName,x:477.8,z:30.073,a:0,y:upperY,
 half:11.259,depth:14.467,ceiling:upperY+4.257,lights:[]}

const p=Math.PI/2
export const westBar=[470.671,19.326,472.712,24.985]
export const torches=[19.927,20.807,21.683,22.588,23.448,24.301]
export const tables7=[
 [469.133,17.551,.438,'woven'],[470.516,16.989,.266,'wood'],
 [467.861,19.946,.331],[467.848,22.046,.338],[467.839,24.214,.336],
 [469.632,28.191,.441,'woven'],[470.937,27.81,.224,'wood'],
 [468.317,27.556,.208,'wood'],[474.04,28.881,.343],
 [474.186,26.693,.351,'wood'],[476.666,29.178,.312],
 [479.891,26.686,.369,'tile'],[482.566,28.602,.362,'tile'],
 [485.337,28.945,.334],[486.709,26.638,.285,'wood']
]
// x, z, yaw, width, material, guests left to right. There are three
// seating groups around the bar and two others under the pergola.
export const divans=[
 [469.318,16.372,0,2.617,'cane',0,0,27],
 [474.071,25.722,.021,2.162,'dark',25,0,21],
 [479.941,25.696,0,2.134,'dark',0,0,0],
 [482.532,29.328,Math.PI,2.076,'dark',0,0,0],
 [482.607,25.683,0,2.019,'dark',0,30,0],
 [479.939,29.318,Math.PI,2.162,'dark',20,0,22],
 [470.814,28.869,1.995,1.131,'cane',0],
 [468.374,28.794,-2.132,1.136,'cane',23]
]
export const yuccas7=[
 [467.359,16.285,.88],[472.138,16.347,.978],[467.361,18.633,.742],
 [467.347,25.519,.991],[467.398,29.393,.964],[471.933,29.31,1.032],
 [472.942,25.598,.812],[475.42,25.539,.852],[478.135,25.572,.791],
 [481.213,25.496,.776],[483.903,25.554,.885],[478.291,29.425,.931],
 [481.291,29.519,.771],[483.876,29.422,.81],[488.356,29.43,.756],
 [488.208,26.461,.812],[488.169,16.335,.917],[475.533,17.895,.693],
 [483.342,17.852,.87]
]
export const posts7=[
 [467.049,17.29],[467.049,22.762],[467.049,27.674],
 [473.274,29.755],[478.783,29.755],[483.72,29.755],[488.337,29.753]
]
export const pergolas7=[[472.879,475.578],[478.202,483.908],[483.909,487.181]]
export function seatTerrace(b,seat){
 const at=(x,z,a,k,type='brocade')=>seat(roofAt(b,x,z,a),k,type)
 for(let i=0;i<6;i++)at(470.273,20.102+i*.815,-p+[.029,-.053,.08,.002,.038,.092][i],[0,0,23,21,0,31][i],'stool')
 at(467.571,16.836,-1.11,0,'club')
 at(467.644,17.832,-2.127,26,'club')
 at(470.474,17.893,2.179,0,'club')
 at(467.572,19.361,-.438,0)
 at(467.531,20.485,-2.643,0)
 at(467.549,21.491,-.561,0)
 at(467.576,22.648,-2.613,0)
 at(467.544,23.59,-.467,24)
 at(467.545,24.788,-2.872,29)
 at(469.149,27.121,-.38,0,'cane')
 at(470.047,27.124,.473,33,'cane')
 at(473.423,29.18,-2.063,0)
 at(474.687,29.223,2.033,0)
 at(476.071,29.321,-1.928,27)
 at(477.271,29.342,1.837,32)
 at(484.711,29.167,-2.014,0)
 at(485.933,29.213,1.957,0)
 at(487.792,28.712,1.904,0,'egg')
 at(487.824,27.382,1.294,0,'egg')
 at(486.817,25.761,.64,21,'club')
 at(485.123,25.75,-.442,0,'club')
}
export function terraceGuests(at){
 seatTerrace(null,(q,k,type)=>{
  if(!k)return
  const stool=type==='stool'
  at(stool?q.sub(0,0,0,.279):q,0,0,p,stool?5:0,k,1)
 })
 for(let [x,z,a,w,,...guests]of divans){
  const n=guests.length
  guests.forEach((k,i)=>{
   if(k)at(roofAt(null,x,z,a),((i+.5)/n-.5)*(w-.127),.034,p,0,k,1)
  })
 }
 for(let [x,z,a,k,action=2]of [
  [471.817,21.741,3.015,24],[472.016,23.991,2.763,26,3],
  [473.287,16.485,.411,33],[474.12,16.848,-2.671,31]
 ])at(roofAt(null,x,z),0,0,a,action,k,1)
}
export function terraceWalls(g){
 const f=roofAt(null)
 const rect=(x,z,X,Z,r=.016)=>g.rect(f,(x+X)*.5,(z+Z)*.5,X-x,Z-z,r)
 const [west,north,east,south]=openRoof,[L,T,R,B]=coreRoof
 rect(west-.521,north-.127,west,south+.112)
 rect(east,north-.219,east+.536,south+.296)
 rect(west-.179,north-.557,east+.056,north)
 rect(west-.109,south,east+.312,south+.641)
 // Vestibule. The service stairs and the original lift remain behind
 // glass. The floor above the car is a separate overrun.
 rect(L,T,R,21.511)
 rect(L,21.387,473.41,B)
 rect(473.219,23.594,475.483,B)
 rect(478.202,21.426,R,B)
 rect(477.772,21.743,478.311,23.472)
 rect(475.453,24.86,475.982,B)
 rect(477.682,24.86,478.266,B)
 shaftWalls(rect)
 rect(...westBar)
 rect(468.516,29.116,470.788,29.882)
 // Seated knees project beyond the feet of the chairs. Reserve the
 // narrow gaps to each side of the low tables and against the railing.
 rect(467.701,16.72,470.281,17.487)
 rect(468.64,27.83,470.676,28.426)
 rect(474.734,29.116,475.914,29.829)
 rect(484.927,25.286,486.889,25.754)
 rect(488.516,16.552,488.771,28.122)
 rect(487.248,18.654,487.499,24.494)
 for(let [x,z,r,type]of tables7){
  if(type==='tile')g.rect(f,x,z,3.226*r,1.375*r,.022)
  else g.post(f,x,z,r+.014)
 }
 for(let [x,z,a,w]of divans)g.rect(roofAt(null,x,z,a),0,-.04,w,.836,.036)
 for(let [x,z,s]of yuccas7)g.post(f,x,z,.343*s)
 for(let [x,z]of posts7)g.post(f,x,z,.079)
 for(let [x,X]of pergolas7)for(let u of [x,X])g.post(f,u,26.962,.116)
 for(let [x,X]of [[477.013,481.916],[484.081,486.973]])rect(x,17.754,X,18.291)
 seatTerrace(null,(q,k,type)=>{
  const r=type==='egg'?.993:type==='club'||type==='cane'?.747:type==='stool'?.542:.547
  g.rect(q,0,-.021,r,r+.043,.016)
 })
 terraceGuests((q,x,z,a,k)=>{if(k&&k!==5)g.rect(q,x,z,.459,.404,.022)})
}

export function roofNav(proto){
 const g=Object.create(proto)
 g.solids=new Map();g.caps=new Map()
 g.footprints=[];g.barriers=[]
 g.height=()=>upperY
 terraceWalls(g)
 return g
}

const light=(x,y,z,r,p,c=0xffcb8e)=>terrace.lights.push([x,upperY+y,z,r,p,c])
for(let z of torches)light(471.018,2.083,z,2.261,.281,0xffc480)
for(let z of [20.644,23.668])light(470.969,1.473,z,1.443,.219)
for(let z of [22.66,24.278])light(476.782,2.497,z,2.628,.424)
for(let x of [475.707,477.942])light(x,2.187,25.387,1.948,.321)
light(469.672,.519,29.11,2.37,.584,0xff832c)
light(470.431,.659,29.123,1.561,.284,0xff9928)
for(let [x,z]of [[467.96,18.584],[468.616,22.538],[468.286,26.529],[471.061,28.179],[473.784,27.681],[479.829,27.651],[482.548,28.435],[485.844,27.72],[487.444,29.066]])
 light(x,2.728,z,3.053,.183)
for(let x of [473.684,479.465,482.965,485.371])light(x,2.23,25.637,2.733,.322)
for(let x of [473.76,476.352,482.608,484.713,486.512])light(x,1.873,18.062,1.836,.311)
