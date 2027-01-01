// @ts-check
// College at Park. The PAST photograph shows through the rounded porch
// from both streets. Keep that void all the way to the screen door.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,rng} from './palette.js'
import {apron,ash,site,outline,solids,wall} from './calAshPlan.js'
import {square} from './willowApproachCraft.js'
import {cover,infill,window,vent,spout,number} from './calCollegeTimber.js'
import {bush,tuft,fieldstone} from './garden.js'

const lime=0xded4c2,old=0xc4baa9,white=0xefece1,roof=0x736452
const base=0x9a9285,iron=0x514942,red=0xa43625
const main={x:4.321,y:4.702,pitch:.407,left:-.307,right:9.21,front:-.582,rear:-10.986}
const small={x:2.167,y:3.82,pitch:.381,left:-.397,right:4.657,front:.266,rear:-.91}
const back={x:4.91,y:4.385,pitch:.37,left:-.322,right:10.236,front:-10.863,rear:-14.019}
const a=.79,b=2.773,end=4.202,depth=1.338,th=.189
const height=2.831,landing=.613
const body=[0,-depth,3.488,-depth,3.488,-th,end,-th,end,-.817,8.623,-.817,
 8.623,-2.781,9.991,-2.781,9.991,-5.387,8.898,-5.387,8.898,-8.963,
 9.886,-8.963,9.886,-9.943,10.088,-9.943,10.088,-11.288,9.781,-11.674,9.781,-13.657,0,-13.657]
/** @template {Batch|null} B @param {Frame<B>} f */
const frame=f=>f.sub(317.398,-174.341,pi-.012)
const path=apron(),p=frame(ash(null)),cx=(a+b)/2
path.put(p,[cx-.857,.099,cx+.881,.099,cx+.876,3.587,cx+.73,4.217,cx+.731,7.783,
 cx-.748,7.782,cx-.743,4.198,cx-.847,3.562],.171,0xb0a897,M.AGGREGATE)
// The exposed edges under the nosing are deliberate. The floor follows
// the same tread outline including the last few centimetres of overhang.
for(let i=0;i<2;i++){
 const z=.723-i*.309
 path.put(p,square(cx,z-.1545,b-a+.018,.309),landing-.147*(2-i),red,M.CONCRETE,.135,2)
}
path.put(p,[a-.012,.105,b+.012,.105,b+.012,-.211,3.498,-.211,3.498,-depth,
 .174,-depth,.174,-.211,a-.012,-.211],landing,0xcebda5,M.AGGREGATE,.117,4)
path.put(p,[-1.516,-8.035,-1.11,-1.58,.742,.161,.819,2.294,1,4.11,.962,7.6,
 -.923,7.62,-1.449,7.107,-2.213,6.184,-2.966,5.094,-3.084,1.775,-2.712,-3.57],
 .119,0x9c9149,M.GRASS)
path.put(p,[2.677,1.429,7.111,1.187,9.035,3.356,8.516,7.552,2.577,7.571,2.571,4.127],.13,0xab954c,M.GRASS)
path.put(p,[2.779,3.668,3.119,-.453,8.132,-.517,10.868,.837,11.116,3.742,10.153,5.604,
 8.236,5.992,6.572,5.112,4.12,5.622,3.101,5.011],.14,0x72553c,M.SOIL)
path.put(p,[-.084,-1.899,-.137,-13.991,-.881,-14.142,-1.36,-8.992,-1.514,-2.151],
 .121,0x86694b,M.SOIL)

/**
 * Plaster returns on the inside of an opening with just the two upper
 * corners eased. Each segment has an outside, an inside and a soffit.
 * @param {Frame} q @param {Detail} l @param {number} x @param {number} X
 * @param {number} h @param {number} r @param {number} H
 */
function corners(q,l,x,X,h,r,H){
 const n=l===2?10:l?6:4
 const points=[x,h-r]
 for(let j=1;j<=n;j++){
  const t=j*pi/(2*n)
  points.push(x+r-r*Math.cos(t),h-r+r*Math.sin(t))
 }
 for(let j=n;j>=0;j--){
  const t=j*pi/(2*n)
  points.push(X-r+r*Math.cos(t),h-r+r*Math.sin(t))
 }
 for(let k=0;k<points.length-2;k+=2){
  const u=points[k],v=points[k+1],s=points[k+2],t=points[k+3]
  const A=q.p(u,v,0),B=q.p(s,t,0),C=q.p(s,t,-th),D=q.p(u,v,-th)
  q.b.quad(A,B,q.p(s,H,0),q.p(u,H,0),lime,M.STUCCO)
  q.b.quad(C,D,q.p(u,H,-th),q.p(s,H,-th),old,M.STUCCO)
  q.b.quad(D,C,B,A,0xc1b8a8,M.STUCCO)
 }
}

/** @param {Frame} q @param {Detail} l */
function porch(q,l){
 const pier=/** @param {number} u @param {number} w */(u,w)=>{
  q.box(u,(height+.012)/2,-th/2,w,height-.012,th,lime,M.STUCCO,15)
 }
 pier(a/2,a)
 pier((b+end)/2,end-b)
 corners(q,l,a,b,2.669,.243,height)
 const side=q.sub(0,0,pi/2)
 const i=-1.086,j=-.391
 for(const [s,t,h] of [[-depth,i,height],[i,j,1.241],[j,-th,height]])
  side.box((s+t)/2,(h+.012)/2,-th/2,t-s,h-.012,th,lime,M.STUCCO,h===1.241?19:s===-depth?7:11)
 corners(side,l,i,j,2.609,.128,height)
 q.box(1.816,2.81,-depth*.53,3.504,.083,depth-.018,0xd6caba,M.PLANK,32)
 infill(q,small,0,end,height,0,lime)
 number(q,l,3.265,2.448,0,'211')
 side.box(-.296,1.991,.018,.153,.157,.031,0x847267,M.IRON)
 side.front(-.294,1.991,.036,.115,.127,0x4c4237,M.METAL)
 for(let i=0;i<3;i++){
  const h=landing-.147*(2-i),z=.724-i*.309
  q.box(cx,h-.015,z+.001,b-a+.047,.036,.047,0xc34b30,M.CONCRETE,31)
 }
 if(l){
  q.box(cx,landing-.083,.109,b-a-.013,.135,.048,0xe1d2ba,M.CONCRETE)
  for(let i=-4;i<=4;i++){
   const x=cx+i*.341
   if(Math.abs(i)<3)q.front(x,landing-.082,.136,.009,.127,0x937958,M.MATTE)
   q.flat(x,landing+.003,-.613,.007,1.402,0x9f8f79,M.MATTE)
  }
  for(let i=0;i<4;i++)q.flat(cx,landing+.005,-.219-i*.341,3.109,.009,0x94816c,M.MATTE)
  for(let j=0;j<5;j++)q.flat(cx,.175,1.239+j*1.413,j<3?1.645:1.424,.011,0x726a5c,M.MATTE)
 }
}
/** @param {Frame} q @param {Detail} l */
function screen(q,l){
 const f=q.sub(1.692,-depth)
 f.box(0,1.648,.036,1.056,2.122,.091,0x776956,M.PLANK,29)
 f.front(0,1.659,.087,.922,2.04,0x544338,M.PLANK)
 f.front(0,2.151,.128,.851,.941,0x43474b,M.WINDOW,[0,0,1,1])
 for(const x of [-.459,.459])f.box(x,1.655,.119,.062,2.071,.057,white,M.PLANK)
 for(const y of [.646,1.653,2.667])f.box(0,y,.125,.869,.066,.054,white,M.PLANK,29)
 f.front(0,1.147,.132,.851,.941,0x36373a,M.FABRIC)
 window(q.sub(0,-depth),l,2.928,1.969,.754,1.189,1,white,3)
 if(!l)return
 f.box(.457,1.548,.168,.067,.187,.036,iron,M.METAL,29)
 f.pipe([.455,1.472,.193],[.455,1.613,.225],.018,white,M.METAL)
 f.box(.773,1.706,.039,.371,.105,.053,iron,M.IRON,29)
 f.box(.773,1.732,.077,.346,.032,.055,0xbda479,M.METAL,31)
 f.disk(.649,1.881,.049,.041,.019,0xb7a183,M.METAL,9)
 f.box(0,.628,.164,.945,.032,.218,0xa89877,M.METAL,31)
}
/** @param {Frame} q @param {Detail} l */
function cottage(q,l){
 cover(q,l,main,roof,white)
 cover(q,l,small,roof,white)
 cover(q,l,back,0x726554,white)
 // The continuous street wall turns in under the low gable. The setback
 // immediately behind it is deeper than the next window to the west.
 q.front(1.744,1.441,-depth,3.488,2.856,old,M.STUCCO)
 q.front((8.623+end)/2,1.351,-.817,8.623-end,2.682,lime,M.STUCCO)
 infill(q,main,end,8.623,2.692,-.817,lime)
 infill(q,main,0,end,2.869,-.819,lime)
 const backWall=q.sub(0,-13.657,pi)
 backWall.front(-4.8905,1.217,0,9.781,2.412,old,M.STUCCO)
 infill(backWall,{...back,x:-back.x},-9.781,0,2.423,0,old)
 const east=q.sub(0,0,pi/2)
 east.front((-10.831-depth)/2,1.44,0,10.831-depth,2.854,lime,M.STUCCO)
 east.front(-12.244,1.263,0,2.826,2.503,lime,M.STUCCO)
 const high=q.sub(0,-10.866,pi)
 infill(high,{...main,x:-main.x},-8.623,0,2.214,0,lime)
 east.box(-7.436,.185,.015,12.109,.152,.046,base,M.CONCRETE,29)
 q.sub(3.488,0,pi/2).front((-depth-th)/2,1.422,0,depth-th,2.823,old,M.STUCCO)
 q.sub(end,0,-pi/2).front((.817+th)/2,1.472,0,.817-th,2.919,lime,M.STUCCO)
 window(q.sub(0,-.817),l,6.322,1.876,2.237,1.355,2,white,3)
 window(east,l,-3.894,1.912,1.331,1.384,2,white)
 window(east,l,-8.462,2.084,.922,1.073,1,white)
 window(east,l,-11.874,1.802,1.504,1.169,2,white)
 for(const u of [-2.791,-7.817,-11.383])vent(east,l,u,.416)
 for(const u of [-2.916,-6.924])window(backWall,l,u,1.705,1.342,1.166,2,white)
 spout(east,l,-13.47,0,2.712,white)
 // Two small projections interrupt the opposite wall. Their shallow
 // sheds meet the steep main roof above the window heads.
 for(const [start,stop,x] of [[-2.781,-5.387,9.991],[-8.963,-11.664,10.071]]){
  const r=q.sub(x,(start+stop)/2,-pi/2)
  r.box(0,1.22,-.802,start-stop,2.414,1.604,lime,M.STUCCO,13)
  r.box(0,2.481,-.649,start-stop+.226,.128,1.745,white,M.PLANK)
  r.box(0,2.568,-.676,start-stop+.298,.075,1.869,roof,M.ROOF)
  window(r,l,0,1.624,1.539,1.196,2,white)
 }
 const west=q.sub(8.623,0,-pi/2)
 west.front(7.22,1.382,0,12.806,2.743,old,M.STUCCO)
 window(west,l,6.869,1.768,1.218,1.296,2,white)
 q.sub(9.781,0,-pi/2).front(12.594,1.201,0,2.126,2.374,old,M.STUCCO)
}

/** @param {Frame} q @param {Detail} l */
function yard(q,l){
 const r=rng(211407)
 // The small tree and the denser street trees are survey placements.
 // Only the understory is planted here. Leave the letter slot and steps
 // visible from the left half of the walk.
 for(let i=0;i<13;i++){
  const u=3.749+i*.585,t=1.215+1.047*Math.sin(.186*i)
  bush(q,u,.128,t,r.b(.979,1.244),r.b(2.133,2.741),r.pick([0x4c612f,0x384d28,0x43512c]),r,l)
 }
 for(let i=0;i<8;i++){
  const u=5.362+i*.779
  bush(q,u,.119,4.198+.673*Math.sin(i*.446),r.b(.693,1.243),r.b(1.594,2.474),r.pick([0x5e642b,0x555c2f,0x3c522c]),r,l)
 }
 for(let i=0;i<6;i++)bush(q,7.024+i*.808,.119,6.263+r.b(-.3,.3),r.b(.913,1.272),
  r.b(1.867,3.035),r.pick([0x49552b,0x3f4b23,0x56622c]),r,l)
 for(let x of [-2.479,-1.858,-1.202,-.549,.072]){
  bush(q,x,.123,-13.891,.549,r.b(.624,1.102),0x32442a,r,l)
 }
 if(!l)return
 for(let j=0;j<30;j++){
  const v=.626+j*.231
  for(const x of [cx-(v<4?.868:.747),cx+(v<4?.89:.77)]){
   fieldstone(q,x,.193,v,.128,r.b(.119,.159),.288,r.pick([0xab9173,0x9e8267,0x977858]),r)
   if(j%4===2)tuft(q,x+(x<cx?-.074:.082),.112,v,.184,r.b(.126,.239),0x777137,r)
  }
 }
 if(l===2)for(let j=0;j<47;j++){
  const u=j%2?r.b(-1.567,.635):r.b(2.997,6.814)
  tuft(q,u,.119,r.b(2.731,7.269),r.b(.126,.237),r.b(.045,.134),r.pick([0xb1a25a,0x8a863f,0xc49e5c]),r)
 }
 for(let i=0;i<21;i++)
  tuft(q,r.b(-.944,-.352),.106,-2.125-i*.534,r.b(.194,.378),r.b(.091,.357),r.pick([0x929450,0x656335]),r)
 const gate=q.sub(11.173,-.042)
 gate.box(0,.946,-6.682,.096,1.671,12.937,0x82674d,M.FENCE)
 for(let i=0;i<7;i++){
  const t=-.285-2.103*i
  gate.box(-.057,.944,t,.134,1.792,.126,0x68523b,M.PLANK,31)
 }
}
/** @param {Frame} f @param {Detail} l */
function draw(f,l){
 const q=frame(f)
 cottage(q,l)
 porch(q,l)
 screen(q,l)
 yard(q,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const q=frame(f)
 outline(g,q,body)
 solids(g,q,[[0,th,-depth,0],[th,a,-th,0],[b,end,0,-th]])
 wall(g,q,3.958,.682,9.821,2.471,.679)
 wall(g,q,5.361,4.126,10.972,4.563,.621)
 wall(g,q,7.162,6.179,10.96,6.335,.563)
 wall(g,q,11.173,-.229,11.173,-13.116,.084)
}
export const collegeCorner=site(44772,draw,walls,path)
