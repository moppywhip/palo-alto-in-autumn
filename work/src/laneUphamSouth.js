import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,ceil,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {iron,pane,door} from './millwork.js'
import {pots,bush,tuft} from './garden.js'
import {lantern} from './laneDetails.js'

import {shingleHip} from './laneTwin.js'
import {gable} from './lanePerry.js'
import {woodenSash,paintedDoor,steps} from './laneCottage.js'
import {base,windows} from './laneKipling.js'
import {kiplingCars} from './laneCars.js'

// The blue boarding house of 1902 now contains the realty office.
// 2023 survey photograph. Paired window sashes, a front gable over
// the left pair and an open porch occupying only the right half.
const trim=0xf0ece0,blue=0x546b86,eave=0x594e46,garnet=0xcf8198,
 navy=0x244366,satin=0xada59a,lawn=0x838039,coal=0x343130,copper=0x7b4e37,
 drift=0xd0bfa9,plaster=0xf1ddc3,walnut=0x5b3835,ink=0x363232
const boarding=b=>new Frame(b,437.834,-66.729,pi/2-.013)
function caseLight(q,l,x,b,w,h){
 let p=woodenSash(q,l,x,b,w,h,2,0,trim,0x8a857d)
 if(l===2){
  p.box(0,b+h/2,.176,.136,h+.067,.094,trim,M.PLANK)
  for(let y of [b-.063,b+h+.046])p.box(0,y,.181,w+.196,.092,.123,trim,M.PLANK)
 }
}
function cb(b,r,l){
 let f=boarding(b),R=rng(437)
 f.box(0,3.272,-5.367,9.011,6.297,7.83,blue,M.CLAP)
 f.box(-1.922,1.852,-.711,5.171,3.541,1.46,blue,M.CLAP)
 f.box(.067,4.922,-.713,8.996,3.053,1.462,blue,M.CLAP)
 f.box(.067,3.433,-.695,9.091,.179,1.513,trim,M.PLANK)
 f.box(.067,6.273,-.692,9.125,.144,1.532,trim,M.PLANK)
 f.box(.017,.518,-4.495,9.087,.747,9.023,0x445369,M.PLANK)
 f.box(2.464,.919,-.711,4.115,.137,1.488,0x92837b,M.PLANK)
 for(let x of [-4.433,.743,4.515]){
  f.box(x,4.891,.048,.139,2.877,.155,trim,M.PLANK)
  f.box(x,2.104,.049,.157,2.517,.168,trim,M.PLANK)
 }
 f.box(4.453,3.387,-.639,.189,.175,1.553,trim,M.PLANK)
 f.box(-1.911,.962,.094,5.311,.177,.169,trim,M.PLANK)
 for(let x of [-2.548,1.43])caseLight(f,l,x,4.197,1.913,1.85)
 for(let x of [-3.159,-1.071])woodenSash(f,l,x,1.322,1.311,1.761,1,0,trim,0x9f978a)
 let p=f.sub(2.503,-1.431)
 paintedDoor(p.sub(-.581,0,0,.979),l,1.088,2.204,0x344359,trim,437,1.122)
 paintedDoor(f.sub(.686,-.76,-pi/2,.989),l,.914,2.128,0x565458,trim,0,1.073)
 p.box(.839,2.168,.091,1.172,.458,.104,navy,M.METAL)
 sign(p,.839,2.219,.157,1.102,.113,'COLDWELL BANKER',0xf6f4f1,'Sans',653,1)
 sign(p,.839,2.052,.157,.591,.078,'REALTY',0xf6f4f1,'Sans',517,5)
 steps(f.sub(2.4,.029),l,2.492,.988,5,.283,0x8e7a64,coal)
 if(l){
  lantern(p,.911,2.991,.26,l,.257,coal)
  pots(p,1.418,.865,R,l,.882,0xae6a7c)
 }
 for(let s of [-1,1]){
  let q=f.sub(s*4.514,-4.522,-s*pi/2)
  windows(q,l,[[-1.773*s,1.526,.935,1.671],[-.084*s,4.121,.947,1.891],[-1.706*s,4.126,.974,1.847],[2.383*s,1.451,1.447,1.627,2]],trim)
  q.box(4.432*s,4.833,.061,.127,2.834,.128,trim,M.PLANK)
  q.box(-4.429*s,3.421,.066,.143,5.914,.136,trim,M.PLANK)
 }
 let wing=f.sub(.344,-8.857)
 base(wing,7.923,11.235,6.163,blue,M.CLAP,trim,.783)
 for(let s of [-1,1]){
  let q=wing.sub(3.971*s,-5.238,-s*pi/2)
  windows(q,l,[[-3.681,1.627,1.011,1.498],[.481,1.693,1.089,1.403],[2.958,1.588,1.557,1.512,2],[-3.113,4.013,1.497,1.532,2],[2.68,4.06,1.134,1.463]],trim)
  q.box(2.012*s,3.403,.063,.095,5.711,.108,trim,M.PLANK)
 }
 let shed=f.sub(-3.768,-19.369)
 base(shed,4.681,5.559,6.071,tint(blue,.895),M.CLAP,trim,.551)
 shingleHip(shed.sub(0,-2.791),l,5.345,6.039,6.143,1.179,eave,trim)
 let rear=shed.sub(0,-5.588,pi)
 windows(rear,l,[[1.128,1.52,1.114,1.371],[-.941,4.086,1.498,1.602,2]])
 paintedDoor(rear.sub(-.971,0,0,.659),l,.981,2.074,navy,trim)
 steps(rear.sub(-.989,.121),l,1.281,.717,3,.295,0x96908c,trim)
 for(let s of [-1,1])windows(shed.sub(s*2.346,-2.832,-s*pi/2),l,[[.027,4.226,1.628,1.485,2],[-1.546,1.586,.81,1.303]])
 shingleHip(wing.sub(0,-5.56),l,8.488,12.243,6.247,1.736,0x6b5f55,trim)
 shingleHip(f.sub(0,-4.368),l,9.873,9.935,6.447,1.992,eave,trim,3.831)
 gable(f.sub(-2.437,.48),l,4.057,4.091,6.492,1.334,eave,blue,trim,M.CLAP)
 f.box(-2.464,6.989,.545,.478,.49,.064,trim,M.PLANK)
 if(l)for(let j=0;j<5;j++)f.box(-2.467,6.835+.077*j,.612,.385,.041,.086,0x645f52,M.PLANK)
 if(l)for(let x of [-3.354,-1.463])f.box(x,6.236,.183,.143,.223,.295,trim,M.PLANK)
 f.box(.336,7.899,-10.819,2.493,.411,3.782,0x443d38,M.METAL)
 for(let s of [-1,1]){
  let q=f.sub(.334,-10.716+.808*s)
  q.box(0,8.298,0,1.557,.839,1.429,satin,M.METAL)
  q.pole(0,0,8.696,.042,.459,0x454147,M.METAL,.476,11)
 }
 f.box(5.947,.102,-11.18,3.198,.097,28.288,0x999180,M.ROAD)
 f.box(.014,.102,1.604,9.069,.127,3.19,lawn,M.MOSS)
 f.box(2.419,.163,1.565,1.799,.054,3.31,0xb69b86,M.BRICKWALK)
 if(l){
  for(let i=0;i<10;i++){
   let x=-3.981+i*.55
   bush(f,x,.171,2.154,.553,1.174+.331*cos(.554*i),R.pick([0x465220,0x3a5825,0x5a6933]),R,l,i>5?garnet:0)
   bush(f,x,.157,1.098,.637,.843,0x59642e,R,l,i%2?0xb7354f:0)
  }
  for(let i=0;i<5;i++)bush(f,4.052,.163,.312+i*.486,.528,1.782,R.pick([0x526330,0x354829]),R,l,i%2?garnet:0)
  for(let j=0;j<7;j++)bush(f,4.714,.109,-16.611-.839*j,.51,1.452,R.pick([0x4f622a,0x496325]),R,l)
 }
}

function ironwork(q,l,w,y,h){
 for(let a of [y,y+h])q.box(0,a,0,w,.046,.058,ink,M.METAL)
 for(let j of [-1,1])q.box(j*(w/2-.029),y+.49*h,0,.054,h+.112,.051,ink,M.METAL)
 if(!l)return
 let n=2*ceil(w/.253)
 for(let j=1;j<n;j++){
  let x=w*(j/n-.5)
  q.box(x,y+h/2,0,.019,h,.022,ink,M.METAL)
  if(j%2&&l===2){
   for(let s of [-1,1])q.ring(x+s*.057,y+h*.69,.007,.094,.174,.016,ink,M.METAL,8,0,TAU)
   q.box(x,y+.319*h,0,.041,.068,.043,ink,M.METAL)
  }
 }
}
function casements(f,l,x,w,b,t,n,r=false){
 let q=f.sub(x,.023)
 q.box(0,(b+t)/2,0,w+.138,t-b+.168,.145,tint(drift,.858),M.STUCCO)
 pane(q,0,w,b,t,n,0xefeee3,23,l,.087,b+.717*(t-b),.063,0xa49c8b)
 q.box(0,b-.102,.059,w+.256,.125,.258,walnut,M.PLANK)
 if(l===2)for(let j=0;j<n;j++)q.box(w*((j+.5)/n-.5),b+.87*(t-b),.116,.029,.259*(t-b),.044,0xeee5d6,M.PLANK)
 if(r)ironwork(q.sub(0,.211),l,w+.218,b-.06,.812)
}
const pueblo=b=>new Frame(b,440.318,-51.893,pi/2-.017)
function home(b,r,l){
 let v=pueblo(b),R=rng(443)
 // The roof survey gives two ridges, the tallest parallel to Kipling.
 v.box(0,3.133,-4.602,8.621,5.998,9.212,plaster,M.STUCCO)
 v.box(0,.311,-4.601,8.701,.411,9.259,drift,M.STUCCO)
 let q=v.sub(-.146,-4.423,-pi/2)
 gable(q.sub(0,4.499),l,8.943,9.01,6.112,1.864,0x7c6859,drift,plaster,M.STUCCO)
 for(let i of [-1,1]){
  let face=v.sub(i*4.308,-4.375,-i*pi/2)
  face.box(0,6.263,0,8.969,.731,.235,plaster,M.STUCCO)
  for(let [w,t] of [[7.011,7.112],[4.672,7.547],[2.671,7.978],[1.307,8.273]])face.box(0,(t+6.501)*.5,.063,w,t-6.497,.154,plaster,M.STUCCO)
  for(let [x,w,t] of [[3.993,1.011,6.653],[2.948,1.157,7.163],[1.813,1.127,7.61],[.971,.746,8.04],[0,1.331,8.328]])for(let s of (x?[-1,1]:[1]))face.box(x*s,t,.076,w,.122,.237,drift,M.STUCCO)
 }
 v.box(.154,6.23,.052,8.984,.462,.183,plaster,M.STUCCO)
 v.box(.155,6.475,.051,9.049,.119,.24,drift,M.STUCCO)
 let wing=v.sub(-4.865,-4.368)
 wing.box(0,3.154,-2.651,3.077,5.905,5.348,0xe9d3b8,M.STUCCO)
 wing.box(0,6.092,-2.657,3.249,.186,5.493,drift,M.STUCCO)
 wing.box(.147,1.908,-7.087,3.113,3.483,4.129,0xe7d6c0,M.STUCCO)
 wing.box(.178,3.579,-7.106,3.257,.227,4.321,drift,M.STUCCO)
 let rear=v.sub(.591,-8.935)
 rear.box(0,3.122,-2.32,7.383,5.989,4.677,0xe8d4bb,M.STUCCO)
 gable(rear.sub(0,-4.679,pi),l,7.563,5.078,6.112,1.354,0x7a675a,plaster,plaster,M.STUCCO)
 let stack=v.sub(4.256,-4.502)
 stack.box(0,4.426,0,.771,8.517,1.143,plaster,M.STUCCO)
 stack.box(0,8.69,0,.859,.129,1.229,drift,M.STUCCO)
 stack.box(0,8.947,0,.436,.473,.647,0x786153,M.STONE)
 stack.box(0,9.209,0,.492,.083,.71,0x7c6156,M.METAL)
 let door=v.sub(-1.817,.106,0,.607)
 paintedDoor(door,l,1.086,2.199,walnut,drift,443,1.141)
 for(let i of [-1,1])lantern(v,-1.833+i*1.087,2.144,.236,l,false,coal)
 casements(v,l,1.995,2.256,1.171,2.787,3,true)
 casements(v,l,-2.122,1.895,4.023,5.551,2)
 casements(v,l,1.957,2.013,4.069,5.548,2)
 let porch=v.sub(-1.927,1.098)
 porch.box(0,.418,0,4.267,.543,2.246,0xc6a48b,M.STUCCO)
 porch.box(0,.724,0,4.341,.097,2.272,0xac7256,M.TILE)
 for(let s of [-1,1]){
  porch.box(s*1.903,1.982,.961,.441,2.523,.469,plaster,M.STUCCO)
  porch.box(s*1.917,.972,.126,.453,.663,1.914,plaster,M.STUCCO)
  porch.box(s*1.919,1.299,.095,.558,.101,1.938,drift,M.STUCCO)
  ironwork(porch.sub(s*1.926,-.115,pi/2),l,1.659,1.391,.682)
  ironwork(porch.sub(s*1.982,.044,pi/2),l,2.066,3.398,.749)
 }
 porch.box(0,3.185,.078,4.377,.391,2.394,plaster,M.STUCCO)
 porch.box(0,3.389,.078,4.446,.117,2.496,drift,M.STUCCO)
 for(let j=0;j<6;j++)porch.sub(-1.736+j*.696,1.315,pi/2).pole(0,0,3.057,.108,.084,copper,M.PLANK,.084,8)
 ironwork(porch.sub(0,1.069),l,4.047,3.4,.771)
 for(let j of [-1,1])porch.box(1.932*j,3.728,1.042,.39,.791,.378,plaster,M.STUCCO)
 steps(porch.sub(0,1.196),l,2.306,.734,3,.299,0xbf8765,iron)
 if(l)for(let s of [-1,1])pots(porch,s*1.467,.694,R,l,.871,s>0?0xdb4f63:0xf8ac5c)
 let side=v.sub(4.318,-6.762,-pi/2)
 for(let [x,w] of [[-5.102,1.83],[-2.664,1.441],[.934,1.67],[4.364,1.923]]){
  casements(side,l,x,w,1.294,2.777,2,x>0)
  casements(side,l,x,w,4.066,5.517,2)
 }
 let n=wing.sub(-1.572,-2.623,pi/2)
 casements(n,l,0,4.321,4.238,5.706,6)
 casements(n,l,-.128,1.509,1.427,2.591,2)
 let e=rear.sub(0,-4.697,pi)
 for(let x of [-1.88,.792,2.221])casements(e,l,x,x<0?1.775:.934,4.010,5.459,x<0?2:1)
 casements(e,l,-1.712,1.903,1.398,2.711,3)
 paintedDoor(e.sub(1.98,.028,0,.291),l,.934,2.182,walnut,drift)
 e.box(1.92,.197,.456,1.534,.342,.917,0xb2a59a,M.STONE)
 v.box(-1.019,.101,2.897,11.369,.099,5.924,lawn,M.MOSS)
 v.box(-1.87,.149,4.448,2.083,.065,3.014,0xc49d78,M.BRICKWALK)
 if(l){
  for(let j=0;j<7;j++){
   bush(v,.801+.481*j,.178,1.137,.456,.604+.273*sin(j),0x45632f,R,l,j%2?0xcf5939:0)
   bush(v,-4.759,.171,.015+.733*j,.472,1.192,R.pick([0x566834,0x314729]),R,l,j%3?0xf3d5bc:0)
  }
  for(let j=0;j<4;j++)tuft(v,.587+.837*j,.176,4.377,.459,.642,0x7c873d,R,l)
 }
 for(let [x,w] of [[-4.912,3.901],[1.833,5.071]]){
  let p=v.sub(x,5.527)
  p.box(0,.367,0,w,.518,.251,plaster,M.STUCCO)
  p.box(0,.669,0,w+.08,.119,.311,drift,M.STONE)
  for(let j of [-1,1])p.box((w-.32)*.5*j,.771,0,.397,1.242,.434,plaster,M.STUCCO)
  ironwork(p,l,w-.418,.71,.578)
 }
}
function detached(b,r,l){
 let q=new Frame(b,462.009,-58.24,pi/2-.006)
 q.box(0,1.274,-3.347,7.63,2.357,6.691,plaster,M.STUCCO)
 gable(q.sub(-3.819,-3.355,pi/2),l,6.999,7.703,2.396,1.268,0x726453,plaster,drift,M.STUCCO)
 for(let i of [-1,1]){
  q.box(1.807*i,1.198,.069,3.338,2.104,.17,0x8b7164,M.PLANK)
  for(let j=0;j<5;j++)q.box(1.807*i,.323+.38*j,.184,3.36,.04,.062,walnut,M.PLANK)
  pane(q,1.807*i,3.124,1.916,2.189,5,walnut,23,l,.144,0,.042,0x847469)
 }
 casements(q.sub(0,-6.72,pi),l,1.325,1.635,1.314,2.13,2)
}
export const kiplingSouth={57615:cb,57582:home,57616:detached}
export function kiplingSouthBlocks(g,r){
 if(r[0]===57615){
  let q=boarding(null)
  g.poly(r[4])
  g.rect(q,2.363,.812,2.635,1.543)
  g.rect(q,-1.78,1.869,5.582,1.491)
  g.rect(q,4.028,1.465,.834,2.621)
  g.rect(q,-3.736,-25.904,1.341,1.193)
  kiplingCars(g)
 }else if(r[0]===57582){
  let q=pueblo(null)
  g.poly(r[4])
  g.rect(q,-1.902,2.661,2.452,.934)
  g.rect(q,-4.916,5.527,3.943,.312)
  g.rect(q,1.819,5.527,5.212,.306)
  g.rect(q,4.407,-4.56,.458,1.231)
  g.rect(q,-1.321,-14.129,1.598,.921)
 }else if(r[0]===57616)g.poly(r[4])
 else return false
 return true
}
