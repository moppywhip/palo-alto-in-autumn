// El Camino between Oxford and Page Mill. Work in the same street frame as
// the restaurants. The approach bends by almost fifteen degrees between
// the two signals. All distances across a lane use its own local normal.
import {pi,M} from './palette.js'
import {pic,textFit} from './atlas.js'
import {span} from './willowApproachCraft.js'
import {ash} from './calAshPlan.js'
import {approach,collegeBars,grantBars,dividedSections as edges,station,throughOffset} from './calCaminoLanes.js'
import {stopWord} from './junctions.js'
import {westApproach} from './calYaleSouthPaint.js'

const white=0xe9e6d9,gold=0xe8b635,half=pi/2
// Distance from the outside face, towards the median on each side.
function street(f,rows,s){
 const point=(v,d=0)=>{
  let i=0
  while(i<rows.length-2&&v>rows[i+1][0])i++
  const a=station(rows,i,s,d),b=station(rows,i+1,s,d)
  return [a+(b-a)*(v-rows[i][0])/(rows[i+1][0]-rows[i][0]),v]
 }
 const path=(a,b,d,D=d)=>span(f,...point(a,d),...point(b,D))
 const at=(v,d)=>{
  const [x,z]=point(v,d),dir=path(v-s,v+s,d).a
  // The front of a road stencil is its negative local z.
  return f.sub(x,z,dir-f.a+half)
 }
 return {point,path,at}
}
function mark(q,w,c=white,y=.014){
 q.flat(0,y,0,q.len,w,c,M.WHITELINE)
}
function shoulder(q,lo,hi,open,here){
 if(open){
  for(let v=lo;v<hi-.58;v+=3.651){
   if(!here(v))continue
   const end=Math.min(v+1.219,hi)
   mark(q.path(v,end,1.973),3.127,0x68a754,.013)
   mark(q.path(v,end,3.556),.142)
   mark(q.path(v,end,.434),.121)
  }
 }else{
  for(let v=lo;v<hi;v+=8.53){
   if(!here(v))continue
   const end=Math.min(v+8.53,hi)
   mark(q.path(v,end,2.167),.111)
   mark(q.path(v,end,3.112),.164)
   if(end-v>2.7)mark(q.path(v+.847,v+2.246,2.227,3.062),.147,white,.015)
  }
 }
}
export function leftArrow(right=false){
 return pic(right?'Camino right':'Camino left',169,400,c=>{
  if(right){c.translate(169,0);c.scale(-1,1)}
  c.fillStyle='#fff'
  c.beginPath()
  c.moveTo(161,393);c.lineTo(132,393);c.lineTo(132,149)
  c.bezierCurveTo(132,128,126,117,98,117)
  c.lineTo(91,117);c.lineTo(103,193);c.lineTo(5,100)
  c.lineTo(103,7);c.lineTo(91,84);c.lineTo(98,84)
  c.bezierCurveTo(138,84,161,101,161,149);c.closePath();c.fill()
 })
}
function word(q,label){
 const uv=pic('Camino line/'+label,175,224,c=>{
  textFit(c,label,87,112,163,211,'Helvetica Neue',800,'#fff',2.5)
 })
 q.flat(0,.02,0,1.923,2.576,white,M.SIGN,uv)
}
// Continuous shoulder and turn-pocket spans are clipped to short
// streaming cells. Keep the dash pattern in avenue coordinates so
// crossing an edge cannot restart a dash or move a stripe.
function paintEnd(k,s){
 // The skew of the College crossing puts its ends nearly 11 m apart.
 return k===0?(s>0?-216.816:-206.148):edges[k].at(-1)[0]
}
function divided(b,[k,s,lo,hi],l){
 const f=ash(b),rows=edges[k],q=street(f,rows,s)
 const start=rows[0][0],end=paintEnd(k,s)
 const here=t=>lo<=t&&t<hi
 for(const d of [throughOffset-1.6,throughOffset+1.6]){
  for(let v=start+.28;v<end-.704;v+=11.494)
   if(here(v))mark(q.path(v,Math.min(v+3.051,end-.128),d),.12)
 }
 for(let v=start;v<end;v+=7.01)if(here(v))mark(q.path(v,Math.min(end,v+7.01),3.78),.122)
 // Solid diagonal buffers alternate with the green yield bars through
 // driveways and boarding zones. The Sherman entrance leaves a gap.
 const runs=[
  [[end,true]],
  s>0?[[-150.913,true],[-134.642,false],[end,true]]:[[-171.532,true],[-130.182,false],[end,true]],
  s>0?[[end,true]]:[[-85.431,true],[-65.83,false],[end,true]],
  s>0?[[61.4,true],[end,false]]:[[98.774,true],[112.314,null],[139.61,true],[end,false]],
  // PD-23A and 24A. Dashed green continues north across the garage
  // at 2051. The southbound side keeps its pattern into the Oxford jog.
  s>0?[[-274.23,true],[end,false]]:[[-292.603,true],[end,false]]
 ][k]
 let a=start
 for(const [e,open]of runs){
  if(open!==null&&e>lo&&a<hi)shoulder(q,a,e,open,here)
  a=e
 }
 // Distances to the median vary by the width of a single turn bay.
 const [left,right]=[
   s>0?[start,end]:[0,0],
   s>0?[-151.74,end]:[start,-162.53],
   s>0?[-54.58,end]:[start,-76.64],
   s>0?[155.83,186.46]:[start,77.38],
   s>0?[0,0]:[start,-315.562]
 ][k]
 if(right>left){
  for(let v=left;v<right;v+=6.7)
   if(here(v))mark(q.path(v,Math.min(v+6.7,right),13.426),.146,white,.016)
  if(k===2&&s>0){
   // Former turn bay facing the car-free street.
   for(let v=left+.828;v<right-2.46;v+=3.529)
    if(here(v))mark(q.path(v,v+2.137,13.539,16.401),.201,white,.0154)
  }else if(l){
   const near=s>0?right-5.823:left+5.823
   for(let v=near;v>left+2.5&&v<right-2.5;v-=30.46*s)
    if(here(v))q.at(v,14.94).flat(0,.021,0,1.843,4.869,white,M.SIGN,leftArrow())
  }
 }
 if(!l)return
 if(k===1&&s<0)for(const d of [5.45,8.62,11.82]){
  if(here(start+36.43))word(q.at(start+36.43,d),'PED')
  if(here(start+26.715))word(q.at(start+26.715,d),'XING')
 }
 if(k===4&&s>0){
  // The advance warning straddles the side street. Each word is
  // read by drivers in all three through lanes before College.
  for(const [v,label]of [[-318.684,'PED'],[-299.417,'XING']])if(here(v)){
   const p=q.at(v,throughOffset)
   // Beside the narrowest part of the median the inside lane tapers.
   for(const x of [3.25,0,v< -310?-2.712:-3.125])word(p.sub(x,0),label)
  }
  for(const [i,a]of ['BIKE','BUS','ONLY'].entries()){
   const v=-292.366+i*4.094
   if(here(v))word(q.at(v,1.914),a)
  }
 }
 if(k===2||k===3){
  const v=k===2?-35.1:40.21
  for(const [i,a]of ['BIKE','BUS','ONLY'].entries()){
   const t=v+4.094*i*s
   if(here(t))word(q.at(t,1.914),a)
  }
 }
}
// Shared corner ramps. College also has a separate pair set farther
// north than the two corner returns for the side streets.
export const crossings=[
 [[-214.451,-8.781],[-180.97,-12.03],[-180.926,11.458],[-214.428,8.729]],
 [[-208.577,-106.658],[-173.863,-108.508],[-177.274,-93.722],[-213.199,-92.075]],
 [[-181.631,-209.111],[-149.099,-199.691],[-154.333,-183.703],[-187.058,-190.95]]
]
function ladder(q,w,y){
 const d=q.len-1.383,n=Math.round(d/1.427),step=d/n
 for(let i=0;i<n;i++)q.flat(-d*.5+(i+.5)*step,y,0,.578,w,white,M.WHITELINE)
}
// Dashes run along both edges of each junction, inset from the
// pedestrian crossing so none are hidden under its white rungs.
const cycleGaps=[
 [[-211.39,-6.921,-211.49,6.726,4],[-183.483,-9.393,-183.432,9.316,6]],
 [[-205.786,-104.481,-208.859,-94.478,4],[-176.765,-106.008,-179.199,-96.031,4]],
 [[-179.852,-205.934,-183.442,-192.218,4],[-152.002,-197.378,-155.979,-184.427,5]]
]
function continuous(f,i){
 for(const [x,z,X,Z,n]of cycleGaps[i]){
  const q=span(f,x,z,X,Z),step=q.len/n
  for(let j=0;j<n;j++){
   const h=(j-(n-1)*.5)*step
   q.flat(h,.013,0,1.034,2.135,0x60a855,M.WHITELINE)
   for(const k of [-1,1])q.flat(h,.015,k*1.079,1.034,.131,white,M.WHITELINE)
  }
 }
}
function sector(f,i){
 if(i===0)return westApproach(f)
 const legs=[
  null,
  [[-214.64,-98.991,-235.071,-99.729],[-172.084,-100.938,-137.773,-100.964]],
  [[-187.941,-200.31,-221.106,-200.329],[-147.172,-191.746,-113.748,-191.681]]
 ][i]
 for(const row of legs){
  const q=span(f,...row)
  for(const s of [-.107,.107])q.flat(0,.013,s,q.len,.098,gold,M.WHITELINE)
 }
}
function intersection(b,i,l){
 const f=ash(b),corners=crossings[i]
 continuous(f,i)
 sector(f,i)
 if(i!==2)for(let j=0;j<4;j++){
  const p=corners[j],end=corners[(j+1)%4]
  const q=span(f,...p,...end)
  ladder(q,j%2?2.763:2.977,j%2?.018:.0165)
 }
 if(i===0){
  // Two bike boxes behind the limit lines and the west side crossing.
  for(const [u,v,a]of [[-211.54,-16.23,pi],[-183.19,16.06,0]]){
   const q=f.sub(u,v,a)
   q.flat(0,.016,0,3.09,3.665,0x4d995f,M.WHITELINE)
   q.flat(.141,.021,.06,1.486,2.984,white,M.SIGN,leftArrow())
  }
 }
 if(i===2){
  for(const bar of collegeBars)mark(span(f,...bar),.305,white,.019)
  striped(span(f,-178.803,-214.878,-149.91,-204.054),25)
  striped(span(f,-185.15,-206.114,-187.685,-195.836),9)
  striped(span(f,-149.009,-197.631,-152.425,-186.881),9)
  mark(span(f,-188.712,-200.087,-189.964,-194.213),.305)
  mark(span(f,-146.736,-197.899,-147.965,-191.935),.305)
  if(l)for(const [x,z,a]of [[-144.601,-194.764,-half],[-192.514,-197.197,half]]){
   f.sub(x,z,a).flat(0,.021,0,2.374,2.652,white,M.SIGN,stopWord())
  }
  return
 }
 for(const bar of limits[i])mark(span(f,...bar),.305,white,.0228)
}
// First two limit lines correspond to the vehicle gates in southTraffic.
// Dimensions are in the Cal Ave frame rather than the rotated road axis.
const limits=[
 [[-213.019,-14.079,-196.756,-14.079],[-198.175,14.222,-181.639,14.222],
  [-216.64,.18,-216.64,6.281]],
 [[-206.68,-109.746,-190.197,-110.724],[-194.968,-88.432,-178.921,-89.467],
  [-214.367,-98.74,-215.686,-93.986],[-171.302,-106.977,-172.786,-101.11]]
]
// A dedicated cycle lane uses the straight arrow, with no shared-lane
// chevrons. Draw the two wheels long in plan for the low rider's view.
export function bicycle(){
 return pic('Caltrans lane cycle',128,384,c=>{
  c.lineWidth=5
  c.strokeStyle='#fff'
  c.fillStyle='#fff'
  c.beginPath()
  c.moveTo(64,4);c.lineTo(105,93);c.lineTo(72,73)
  c.lineTo(72,167);c.lineTo(56,167);c.lineTo(56,73)
  c.lineTo(23,93);c.closePath();c.fill()
  for(const x of [26,102]){
   c.beginPath();c.ellipse(x,333,21,46,0,0,pi*2);c.stroke()
  }
  c.lineJoin='round'
  c.beginPath()
  c.moveTo(26,333);c.lineTo(44,258);c.lineTo(86,258)
  c.lineTo(56,333);c.closePath()
  c.moveTo(56,333);c.lineTo(38,223)
  c.moveTo(28,223);c.lineTo(49,223)
  c.moveTo(102,333);c.lineTo(80,216);c.lineTo(97,216)
  c.quadraticCurveTo(110,226,98,243)
  c.stroke()
 })
}
// Track the middle lane instead of the edge around the two median
// tapers. Offsets increase to the driver's left, in both directions.
// The turn bay markers and the live traffic follow these same rows.
function pageMill(b,[s,lo,hi],l){
 const q=street(ash(b),approach,s),start=approach[0][0],end=approach.at(-1)[0]
 const here=v=>lo<=v&&v<hi
 function stripe(a,z,d,w=.146){
  for(const [v]of approach){
   if(v<=a)continue
   const last=Math.min(z,v)
   for(let t=a;t<last-.001;t+=8.4)
    if(here(t))mark(q.path(t,Math.min(t+8.4,last),d),w)
   if(v>=z)break
   a=v
  }
 }
 // The dashed lines retain the cadence of the previous length.
 for(let v=198.684;v<end-1;v+=11.494){
  if(!here(v)||v<214&&v+3.051>208.66)continue
  for(const d of [-1.6,1.6])mark(q.path(v,Math.min(end,v+3.051),d),.12)
 }
 stripe(start,208.657,-4.846,.122)
 stripe(212.36,end,-4.846,.122)
 if(s>0){
  stripe(260.5,end,4.8)
  stripe(277.5,end,7.991)
 }else stripe(213.361,246.38,4.8)
 // Short green bars cross the bus stops, side streets and the transition
 // from buffered to unbuffered cycle lanes. Don't fill the midblock.
 function green(a,z,width){
  for(let t=a;t<z-.575;t+=3.651){
   if(!here(t))continue
   const v=Math.min(t+1.219,z),d=width(t)
   mark(q.path(t,v,-4.848-d/2),d,0x60a855,.013)
   mark(q.path(t,v,-4.848-d),.112,white,.015)
  }
 }
 if(s>0){
  // Leave the concrete gutter clear as the cycle lane narrows.
  green(215.903,229.974,v=>Math.min(3.107,q.point(v)[0]+213.73-4.848-.402))
 }else{
  green(216.136,239.12,()=>3.106)
  green(299.987,end,v=>Math.min(3.548,1.899+(v-299.987)*.123))
 }
 if(!l)return
 for(const v of (s>0?[245.3,269.8,292.1,318.1,335.9]:[243.52,294.87])){
  if(here(v))q.at(v,-6.006).flat(0,.022,0,1.106,3.287,white,M.SIGN,bicycle())
 }
 const turn=(v,d,right=false)=>{
  if(here(v))q.at(v,d).flat(0,.021,0,1.843,4.869,white,M.SIGN,leftArrow(right))
 }
 if(s>0){
  for(const v of [289.12,332.809,371.747]){
   turn(v,6.385)
   turn(v,9.51)
  }
  for(const v of [352.68,371.412])turn(v,-5.992,true)
 }else{
  turn(220.284,6.411)
  turn(241.129,6.411)
  for(const [i,t]of ['BIKE','BUS','ONLY'].entries()){
   const v=365.742-i*4.094
   if(here(v))word(q.at(v,-6.729),t)
  }
 }
}
export const avenueRamps=[
 [[-180.421,195.491],[-180.814,207.495]],
 [[-179.643,300.929],[-177.407,312.753]]
]
// The beacon crossings have continuous outer lines. Trim the
// rungs to meet those lines so the paint never doubles in a turn.
function striped(q,n){
 const pitch=q.len/(2*n+1)
 for(const s of [-1,1])q.flat(0,.014,s*1.462,q.len,.301,white,M.WHITELINE)
 for(let i=0;i<n;i++)
  q.flat((i-(n-1)*.5)*pitch*2,.014,0,pitch,2.623,white,M.WHITELINE)
}
// Both avenues have side-street crossings. The Grant mast arms point
// toward the additional crossing just south of the right-turn island.
function sideStreet(b,i,l){
 const f=ash(b),[north,south]=avenueRamps[i]
 const [u,v,right]=i?[-175.557,303.766,305.657]:[-177.569,198.272,200.421]
 if(i)ladder(span(f,...north,...south),2.353,.018)
 else{
  for(const bar of grantBars)mark(span(f,...bar),.304)
  striped(span(f,-213.146,210.679,-182.494,210.486),26)
  striped(span(f,-179.597,195.904,-179.541,206.592),8)
 }
 mark(span(f,u,i?301.28:195.944,u,right),.318,white,.016)
 if(!l)return
 f.sub(u+3.59,v,-half).flat(0,.021,0,2.32,2.61,white,M.SIGN,stopWord())
 if(i===0)f.sub(u+11.282,v,-half).flat(0,.021,0,2.194,5.756,white,M.SIGN,leftArrow(true))
}
// No path across the raised median. The two crossings lead back to
// different Oxford sidewalks, about 7 m apart, along the El Camino curb.
export const oxfordRamps=[
 [[-152.005,-317.467],[-158.426,-301.915]],
 [[-119.225,-308.641],[-123.418,-297.163]]
]
function oxford(b,_,l){
 const f=ash(b)
 const approaches=[
  // Ends of the crosswalk, stop bar, and stencil on the side street.
  [-154.427,-314.79,-157.792,-303.506, -159.431,-309.493,-160.583,-303.897, -163.806,-306.84,half],
  [-118.954,-308.391,-121.998,-297.82, -116.526,-308.288,-117.642,-302.812, -113.308,-305.43,-half]
 ]
 for(const [u,v,U,V,a,d,A,D,x,z,t] of approaches){
  const q=span(f,u,v,U,V)
  for(const k of [-1,1])q.flat(0,.017,k*1.334,q.len-.426,.134,white,M.WHITELINE)
  ladder(q,2.518,.017)
  mark(span(f,a,d,A,D),.306,white,.019)
  if(l)f.sub(x,z,t).flat(0,.022,0,2.287,2.675,white,M.SIGN,stopWord())
 }
}
export function caminoPaint(w,insert){
 const f=ash(null)
 const o=f.sub(-139.24,-307.46)
 insert(o.x,o.z,oxford,null,29.67)
 for(const [i,[north]]of avenueRamps.entries()){
  const q=f.sub(north[0]+(i?7:-11),north[1]+6)
  insert(q.x,q.z,sideStreet,i,i?18:32)
 }
 for(const s of [-1,1]){
  const q=street(f,approach,s)
  for(let v=approach[0][0];v<approach.at(-1)[0];v+=48){
   const p=f.sub(...q.point(v+24))
   insert(p.x,p.z,pageMill,[s,v,v+48],38)
  }
 }
 for(let i=0;i<crossings.length;i++){
  const [u,v]=crossings[i][0],q=f.sub(u+17,v+9)
  insert(q.x,q.z,intersection,i,58.71)
 }
 for(const [k,rows]of edges.entries()){
  for(const s of [-1,1]){
   const start=rows[0][0],end=paintEnd(k,s)
   const n=Math.ceil((end-start)/50),length=(end-start)/n
   const q=street(f,rows,s)
   for(let j=0;j<n;j++){
    const v=start+j*length,V=j===n-1?end:start+(j+1)*length
    const p=f.sub(...q.point((v+V)/2,8.5))
    insert(p.x,p.z,divided,[k,s,v,V],length*.531+12)
   }
  }
 }
}
