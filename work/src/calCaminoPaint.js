// El Camino between College and Grant. Work in the same street frame as
// the restaurants. The approach bends by almost fifteen degrees between
// the two signals. All distances across a lane use its own local normal.
import {pi,hypot,M} from './palette.js'
import {pic,textFit} from './atlas.js'
import {span} from './willowApproachCraft.js'
import {ash} from './calAshPlan.js'
import {stopWord} from './junctions.js'

const white=0xe9e6d9,gold=0xe8b635,half=pi/2
// Ordinates along the two kerb lines, after the tangent returns.
const edges=[
 [[-248,-170.41,-137.54],[-236,-173.67,-140.73],[-215,-179.39,-146.31],[-211,-180.48,-147.39]],
 [[-180.64,-188.51,-155.48],[-154,-195.52,-162.63],[-125,-203.16,-170.42],[-110.8,-206.90,-174.24]],
 [[-88.75,-211.16,-178.54],[-80,-211.58,-179.50],[-70,-212.24,-180.63],
  [-60,-212.69,-181.19],[-42,-213.23,-181.27],[-21,-213.31,-181.37],[-14.13,-213.25,-181.39]],
 [[14.5,-213.25,-181.39],[34,-213.30,-181.48],[77,-213.41,-181.68],
  [98,-213.46,-181.77],[111,-213.49,-181.55],[139,-213.57,-181.75],
  [174,-213.66,-181.87],[187.4,-213.69,-181.88]]
]
// Distance from the outside face, towards the median on each side.
function street(f,rows,s){
 const col=s>0?1:2
 const point=(v,d=0)=>{
  let i=0
  while(i<rows.length-2&&v>rows[i+1][0])i++
  const a=rows[i],b=rows[i+1],slope=(b[col]-a[col])/(b[0]-a[0])
  return [a[col]+slope*(v-a[0])+s*d*hypot(1,slope),v]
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
function leftArrow(){
 return pic('Camino left',169,400,c=>{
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
function divided(b,[k,s,lo,hi],l){
 const f=ash(b),rows=edges[k],q=street(f,rows,s)
 const start=rows[0][0],end=rows.at(-1)[0]
 const here=t=>lo<=t&&t<hi
 for(const d of [7.026,10.226]){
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
  s>0?[[61.4,true],[end,false]]:[[98.774,true],[112.314,null],[139.61,true],[end,false]]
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
   s>0?[155.83,end]:[start,77.38]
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
 if(k===2||k===3){
  const v=k===2?-35.1:40.21
  for(const [i,a]of ['BIKE','BUS','ONLY'].entries()){
   const t=v+4.094*i*s
   if(here(t))word(q.at(t,1.914),a)
  }
 }
}
// Shared ramp centre points. Each band finishes within the throat of
// the diagonal, so the white rungs never continue onto the sidewalk.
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
 [[-179.852,-205.934,-183.442,-192.218,4],[-152.002,-197.378,-155.60,-183.079,5]]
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
 const legs=[
  [[-216.73,.177,-254.09,-.071]],
  [[-214.64,-98.991,-254.41,-99.923],[-172.084,-100.938,-137.773,-100.964]],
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
 for(let j=0;j<4;j++){
  if(i===2&&j===2)continue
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
export function caminoPaint(w,insert){
 const f=ash(null)
 for(let i=0;i<crossings.length;i++){
  const [u,v]=crossings[i][0],q=f.sub(u+17,v+9)
  insert(q.x,q.z,intersection,i,58.71)
 }
 for(const [k,rows]of edges.entries()){
  const start=rows[0][0],end=rows.at(-1)[0]
  const n=Math.ceil((end-start)/50),length=(end-start)/n
  for(const s of [-1,1]){
   const q=street(f,rows,s)
   for(let j=0;j<n;j++){
    const v=start+j*length,V=j===n-1?end:start+(j+1)*length
    const p=f.sub(...q.point((v+V)/2,8.5))
    insert(p.x,p.z,divided,[k,s,v,V],length*.531+12)
   }
  }
 }
}
