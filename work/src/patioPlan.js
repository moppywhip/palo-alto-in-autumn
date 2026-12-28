// 412 Emerson. Standing on the curb, increasing u runs to the right
// toward Lytton. Depth d runs west, through the two covered courtyards.
import {Frame} from './mesh.js'
import {pi,abs,sin,cos} from './palette.js'
import {swingPair} from './doors.js'
export const patio={x:-9.17,z:-108.81,a:-pi/2,y:.162,
 left:-5.548,right:5.594,door:-.043,width:2.007,recess:.758,
 depth:22.326,grid:[-47.4,-115.1,321,219,314,50]}
export const patioFrame=b=>new Frame(b,patio.x,patio.z,patio.a,patio.y)
export const porchDoor=f=>f.sub(patio.door,-patio.recess)
export const bar412={u:3.253,start:1.974,end:15.914,h:1.073}
export const columns=[1.528,4.351,7.222,10.104,12.977,15.864]
export const courtGate=[23.683,26.378],westGate=[28.477,30.328]
export function inPatio(x,z){
 if(x> -9.22||z< -114.46||x< -47.19||z> -89.253)return false
 const u=patio.z-z,d=patio.x-x
 if(d<22.435){
  if(u< -5.486||u>5.552||d<(abs(u-patio.door)>1.412?.157:patio.recess-.051))return false
  return d<17.83||u< -1.36
 }
 if(u>-.408)return d>27.045
 if(u> -6.488)return d<31.184
 return d>23.097&&d<31.179
}

// One long bar, the dance floor toward the rear and two separate
// seating courts. Negative occupants are waiting for their orders.
const tables=[
 // u, depth, length, width, yaw, seats along far and near edges, style
 [3.377,1.362,1.324,.743,.074,[0,-22],[30,26],'high'],
 [3.463,3.881,1.413,.821,0,[33,25],[-21,29],'high'],
 [1.334,4.067,.804,.815,-.094,[0],[0],'high'],
 [3.317,6.44,1.613,.833,-.024,[26,-32],[31,48],'high'],
 [1.298,6.801,.814,.82,.018,[34],[-30],'high'],
 [3.411,9.217,1.474,.846,.039,[0,0],[-33,0],'high'],
 [3.387,11.874,1.365,.75,-.047,[51,31],[-22,48],'high'],
 [.129,10.768,.781,.757,.24,[0],[0],'high'],
 [3.553,14.51,1.477,.785,0,[29,-35],[0,32],'high'],
 [-3.868,28.91,1.617,.797,.064,[0,28],[0,-32],'high'],
 // Mesh-backed chairs and stone pavers in the main garden.
 [-8.532,27.998,1.417,.814,pi/2,[50,31],[0,48],'iron'],
 [-10.514,25.116,1.398,.902,.019,[-21,25],[27,-29],'iron'],
 [-12.233,28.858,1.248,.821,-.021,[26,0],[33,48],'iron'],
 [-13.071,25.327,1.344,.927,-.132,[0,0],[0,0],'iron'],
 [-15.525,25.541,1.455,.88,.069,[-27,48],[29,32],'iron'],
 [-17.96,25.867,1.444,.913,.03,[0,0],[0,0],'iron'],
 [-15.593,29.566,1.545,.813,.034,[26,0],[-29,32],'iron'],
 [-18.153,29.488,1.254,.841,.056,[-50,21],[-26,35],'iron'],
 // Under the separate tension shades in the west yard.
 [2.527,28.307,.973,.749,.065,[25],[27],'tall'],
 [2.441,30.782,1.31,.73,-.013,[0,0],[0,0],'tall'],
 [2.493,33.176,1.384,.748,-.047,[31,49],[0,-29],'tall'],
 [2.466,35.74,1.375,.77,.079,[0,0],[0,0],'tall'],
 [.219,35.168,.711,.736,.051,[24],[-31],'tall']
]
export function patioSeating(b,table,seat,part){
 const f=patioFrame(b)
 for(let [i,row]of tables.entries()){
  const [offset,d,w,D,a,away,near,type]=row
  const u=d<22.43?-offset:offset
  const rear=d>22.43
  if(part!==undefined&&part!==rear)continue
  const q=f.sub(u,-d,a),h=type==='iron'?.762:1.064
  table?.(q,w,D,h,type,i)
  for(let [j,people]of [away,near].entries())for(let [n,k]of people.entries()){
   const v=w*((n+.5)/people.length-.5),z=(D*.5+(k?.251:.208))*(j?1:-1)
   seat?.(q.sub(v,z,(j?pi:0)+(k?0:.119*sin(i*4.375+j*2.51))),k,h,type,i*4+n+2*j)
  }
 }
 if(part!==false){
  for(let i=0;i<4;i++)seat?.(f.sub(-11.019+i*.769,-29.693,pi),0,1.091,'counter',133+i)
 }
 if(part===true)return
 for(let [j,k]of [0,22,29,-34,0,-32,26,0,33,-24,-48,29,0,-22,0,30,31,-21].entries()){
  const a=bar412
  const d=a.start+.42+j*(a.end-a.start-.84)/17
  seat?.(f.sub(a.u-.325,-d,-pi/2+(k<0?.121*sin(j*3.812):0)),k,a.h,'bar',101+j)
 }
}
export function patioGuests(at){
 const f=patioFrame(null)
 patioSeating(null,null,(q,k,h,type,i)=>{
  if(!k)return
  const high=type!=='iron'
  at(high?q.sub(0,0,0,.302):q,0,0,pi/2,high?5:k<0?0:15,abs(k),.982+.017*cos(i*1.713))
 })
 for(let [x,d,a,k,p]of [
  [4.292,4.901,2.831,44,3],[4.216,8.938,-2.691,46,2],
  [4.335,14.182,.144,45,4],[4.131,17.332,2.361,24,2],
  [3.217,17.366,-.216,32,2],[-8.661,30.497,1.496,47,4]
 ])at(f,x,-d,a,p,k,.986)
}

export const palms=[
 [4.527,28.068,3.124],[4.55,30.763,1.271],
 [4.619,33.467,3.336],[4.643,36.218,1.338]
]
export const planters=[[4.572,29.382],[4.602,32.114],[4.626,34.832]]
export const backHeat=[[-14.326,30.605],[-18.854,27.903],[-8.88,23.798]]
export function patioWalls(g){
 const f=patioFrame(null),t=patio,a=bar412
 const fill=(u,d,U,D,r=.044)=>g.rect(f,(u+U)/2,-(d+D)/2,U-u,D-d,r)
 // Solid frame around the paired leaves. Include the door stiles and
 // thresholds in the playable sweep. The recess faces out toward Emerson.
 fill(-5.827,.023,t.door-1.474,.246)
 fill(-5.797,-.222,-5.336,.139)
 fill(5.24,-.217,5.697,.143)
 fill(t.door+1.474,.023,5.656,.246)
 for(let s of [-1,1]){
  const p=(x,d)=>{const [u,,z]=f.p(t.door+x*s,0,-d);return [u,z]}
  g.poly([...p(1.593,.031),...p(1.631,.138),...p(1.086,.902),...p(.963,.788)],.055)
 }
 swingPair(porchDoor(f),0,g,t.width)
 // Both the brass handles and overhead pivots project beyond the glass.
 for(let s of [-1,1])g.rect(porchDoor(f),s*t.width*.5,.548,.256,.962,.077)
 fill(-5.906,.015,-5.287,22.493)
 fill(5.376,.028,5.671,26.995)
 fill(-1.365,17.648,5.561,27.121)
 fill(-5.412,.934,-4.856,1.988)
 fill(a.u,a.start,5.421,a.end)
 fill(-5.411,2.648,-5.072,14.296)
 for(let d of columns)fill(1.446,d-.122,1.704,d+.123)
 fill(2.158,16.792,5.417,17.762)
 fill(-1.141,17.284,1.287,17.678)
 fill(-5.298,18.319,-5.036,21.54)
 fill(-1.637,18.206,-1.299,21.696)
 fill(-2.146,22.237,-1.243,22.51)
 fill(-5.394,22.246,-4.974,22.473)
 patioSeating(null,(q,w,d)=>g.rect(q,0,0,w,d,.041),(q,k,h,type)=>{
  g.rect(q,0,type==='bar'?0:-.026,.456,.484,.054)
 },false)
}
export function courtyardWalls(g){
 const f=patioFrame(null)
 const fill=(u,d,U,D,r=.05)=>g.rect(f,(u+U)/2,-(d+D)/2,U-u,D-d,r)
 fill(-6.566,22.259,-5.295,23.267)
 fill(-6.577,23.129,-6.344,courtGate[0])
 fill(-6.597,courtGate[1],-6.347,31.289)
 fill(-6.581,31.098,-.31,37.988)
 fill(-.519,27.018,-.273,westGate[0])
 fill(-.506,westGate[1],-.281,31.361)
 fill(-5.971,27.992,-5.616,30.517)
 fill(-1.633,24.048,-.793,26.702)
 fill(-19.701,22.921,-6.45,23.566)
 fill(-19.63,23.164,-19.274,31.165)
 fill(-19.598,31.018,-6.383,34.26)
 fill(-13.522,29.949,-7.521,31.113)
 fill(-7.492,29.683,-6.505,31.174)
 fill(-19.405,29.062,-18.996,31.157)
 fill(-18.825,23.485,-17.086,24.079)
 fill(-.38,26.97,5.672,27.182)
 fill(-.376,37.838,5.603,38.036)
 fill(4.199,27.635,5.633,36.852)
 fill(5.379,27.009,5.658,37.973)
 for(let [x,d]of backHeat)g.post(f,x,-d,.269)
 patioSeating(null,(q,w,d)=>g.rect(q,0,0,w,d,.042),(q,k,h,t)=>{
  g.rect(q,0,-.026,.461,.481,.049)
 },true)
}

// Each light belongs to exactly one covered zone. Open portals share
// edges but the solid wall around them keeps the light out of 420 Emerson.
const zone=(left,right,d,D,high,bulbs)=>{
 const f=patioFrame(null),u=(left+right)/2,q=f.sub(u,-d)
 return {x:q.x,z:q.z,a:q.a,y:q.y,half:(right-left)/2,depth:D-d,ceiling:high,
  lights:bulbs.map(([x,k,h,...rest])=>[...f.p(x,h,-k),...rest])}
}
export const patioZones=[
 zone(-5.564,5.58,.153,22.408,3.625,[
  [4.719,3.811,2.264,2.303,.421,0x65b1ff],
  [4.724,8.002,2.199,2.526,.387,0x68bbff],
  [4.691,12.114,2.232,2.421,.401,0x7292ff],
  [4.638,14.978,2.226,2.414,.331,0x68abff],
  [2.988,3.897,2.46,2.592,.462,0xffb970],
  [2.972,7.287,2.453,2.463,.534,0xffbf82],
  [2.95,10.66,2.444,2.561,.486,0xffae68],
  [2.966,14.018,2.43,2.546,.432,0xffbd81],
  [.006,1.696,3.017,2.86,.352,0xffb57f],
  [-3.684,2.942,2.756,3.188,.48,0x7bb4ff],
  [-2.599,5.94,3.292,3.197,.513,0xf5f4ff],
  [-3.788,9.161,2.758,3.107,.452,0x84aaff],
  [-3.291,12.411,2.814,3.045,.438,0xffb672],
  [.659,16.146,3.156,3.021,.506,0xff9962],
  [3.624,16.857,2.479,2.633,.372,0x8e77ff],
  [-3.42,17.547,2.855,2.704,.453,0xffbd7e],
  [-3.435,20.511,2.943,2.738,.385,0xffc07c]
 ]),
 zone(-6.474,-.412,22.408,31.178,3.174,[
  [-2.927,23.812,2.589,2.696,.497,0xffbe89],
  [-3.929,28.801,2.242,2.51,.499,0xffba71],
  [-1.512,29.457,2.612,2.873,.374,0x87bdff]
 ]),
 zone(-.412,5.553,27.079,37.902,3.716,[
  [2.244,28.197,2.762,2.938,.423,0xffb779],
  [2.842,30.907,2.564,2.768,.454,0xffc37a],
  [2.343,33.167,2.496,2.599,.41,0xffbf73],
  [2.251,35.808,2.717,3.089,.411,0xffbc77]
 ]),
 zone(-19.456,-6.474,23.075,31.243,3.859,[
  [-8.857,28.638,2.737,3.052,.391,0x6bcdff],
  [-12.17,29.749,2.493,2.744,.445,0x8fb8ff],
  [-10.315,25.498,2.835,3.193,.46,0xffc176],
  [-13.373,25.699,2.678,2.741,.367,0xffca96],
  [-16.739,26.255,2.481,2.92,.416,0xffc786],
  [-15.778,29.429,2.761,2.859,.447,0xffbf78],
  [-18.454,29.378,2.724,2.663,.389,0x94bfff]
 ])
]
export const patioLights=patioZones.flatMap(a=>a.lights)
