// The cottage just west of the corner house on Santa Rita.
// Its rear roof has a shallower pitch on the left, where it meets
// a full-height second storey. A flat carport shelters the side drive.
import {M,rng,pi,sin,cos,tint} from './palette.js'
import {W,E,S,N,both,rect,walls,gableZ,profileZ,profileX,shed,chimney} from './bryantNeighborsRoof.js'
import {lights,entry,reveal,porchLight,number,drain,cream,white,iron,garage} from './bryantNeighborsTrim.js'
import {property} from './bryantRinconadaYard.js'
import {strip,row,stoop,ribbon,grass,loam} from './bryantNeighborsYard.js'
import {lily} from './bryantRinconadaLily.js'
import {carBoundary,roadster} from './bryantRinconadaRoadster.js'

const butter=0xe1d8af,gray=0x827c73
const wallsAndRoof={color:butter,roof:gray,trim:0xeee9d9,skirt:.326,foundation:0xb9aa91}
const cottagePlan=[132.157,2215.696,132.157,2221.188,132.157,2226.541,137.066,2226.541,
 137.066,2227.728,137.384,2227.728,137.384,2227.28,138.686,2227.28,138.686,2227.728,
 142.967,2227.728,142.967,2215.696]
function pitches(f,l){
 const coat=wallsAndRoof
 profileZ(f,l,coat,2215.488,2223.308,2215.696,null,132.157,142.967,2.719,
  [[132.016,5.431],[137.739,7.934],[139.659,6.322],[143.122,2.763]])
 // Start the transverse roof at its intersection with the high west
 // wall and close the remaining piece of the other gable separately.
 profileX(f,l,coat,131.914,143.175,132.157,142.967,2221.188,2226.541,2.735,
  [[2221.188,5.436],[2223.343,7.932],[2226.901,2.576]])
 const east=f.sub(142.967,2221.188,E)
 shed(f.sub(141.288,2218.975,N),l,coat,3.766,2.23,2.637,4.873)
 east.b.tri(east.p(0,2.72,.001),east.p(2.15,2.72,.001),east.p(0,5.322,.001),butter,M.STUCCO)
 profileZ(f,l,coat,2223.675,2227.901,null,2227.728,137.066,142.967,2.737,
  [[137.012,2.507],[138.447,4.534],[140.261,7.027],[143.144,2.698]])
 chimney(f,l,132.279,2223.168,.534,.842,8.418,butter,M.STUCCO,1.296)
 // Narrow shed dormer and the dark rooflight next to it.
 const q=f.sub(136.246,2226.018,S)
 shed(q,l,coat,2.119,2.348,5.54,7.317)
 const inset={...coat,color:0xeee9db}
 walls(f,rect(135.308,2224.278,137.187,2225.871),[5.569,5.53,5.57,6.764],inset,3.731)
 for(const s of both){
  const p=(x,y,z)=>q.p(s*x,y,z)
  const pts=[p(.938,5.486,-.15),p(.938,7.041,-2.113),p(.938,5.486,-2.113)]
  q.b.tri(...(s>0?pts:pts.reverse()),white,M.CLAP)
 }
 lights(q.sub(0,-.145),l,0,4.796,1.39,1.488,2,4,white)
 const skylight=f.sub(137.887,2224.817,S)
 const plate=(w,a,b,r,c,m)=>{
  const edge=(u,v)=>skylight.p(u,5.759-1.506*v+r,v)
  skylight.b.quad(edge(-w,b),edge(w,b),edge(w,a),edge(-w,a),c,m)
 }
 plate(.388,-.391,.344,.077,0x5b5d5a,M.METAL)
 plate(.345,-.332,.28,.098,0x68808a,M.GLASS)
}

function entrance(f,l){
 const q=f.sub(138.035,2227.28,S)
 // Oak planks follow the radius of the small arch, with a darker
 // setback inside the return and a pair of heavy wrought hinges.
 q.arch(0,.453,.069,1.237,2.231,0x573720,M.PLANK)
 q.arch(0,.465,.085,1.091,2.164,0xbe8d4d,M.PLANK)
 reveal(q.sub(0,.437),l,1.302,2.063,2.737,.429,butter,.651,0xeae1c4)
 q.box(0,.494,.115,1.123,.047,.22,0xb6ae8d,M.STONE)
 if(l){
  for(let i=-3;i<=3;i++){
   const x=i*.136,h=1.58+Math.sqrt(.546**2-x*x)
   q.front(x,.485+h/2,.093,.011,h,0x875834,M.PLANK)
  }
  for(const y of [.823,1.844]){
   q.box(-.361,y,.094,.344,.053,.026,iron,M.IRON)
   q.disk(-.18,y,.112,.046,.046,iron,M.IRON,8)
  }
  q.box(.375,1.439,.11,.092,.317,.026,iron,M.IRON)
  q.ball(.375,1.491,.171,.044,0xae8a51,M.CHROME,.047,.059,7)
 }
 porchLight(q.sub(0,.446),l,.841,2.018)
 number(q.sub(0,.334),l,.956,1.687,271,iron)
}
function fenestration(f,l){
 for(const x of [133.628,135.805]){
  const q=f.sub(x,2226.541,S)
  lights(q,l,0,1.618,1.668,1.597,2,4,white)
  q.box(0,.732,.112,1.853,.092,.246,cream,M.STUCCO)
 }
 const q=f.sub(140.195,2227.728,S)
 lights(q,l,.666,1.684,2.657,1.67,3,4,white)
 lights(q,l,0,4.442,1.933,1.233,3,4,white)
 q.box(.663,.771,.095,2.871,.112,.216,cream,M.STUCCO)
 q.box(0,3.75,.079,2.087,.093,.17,cream,M.STUCCO)
 q.box(0,5.812,.04,.254,.494,.102,0xb8ac8c,M.STUCCO)
 if(l)for(let i=0;i<6;i++)q.box(0,5.662+i*.068,.104,.188,.033,.06,0x978768,M.PLANK)
 drain(q,l,2.633,2.809,0xbab298)
 drain(f.sub(132.398,2226.541,S),l,0,2.899,0xc3bda8)
 for(const x of [133.886,136.279,138.825,141.524]){
  const back=f.sub(x,2215.696,N)
  if(x===136.279)entry(back,l,.206,0x896c48,white,.909,2.052,2)
  else lights(back,l,0,1.564,1.416,1.364,2,4,white)
  if(x<140)lights(back,l,0,4.419,1.138,1.246,2,4,white)
 }
 for(const z of [2217.449,2220.341,2224.934]){
  const side=f.sub(132.157,z,W)
  lights(side,l,0,1.632,1.046,1.239,2,3,white)
  if(z<2222)lights(side,l,0,4.325,.973,1.128,2,3,white)
  lights(f.sub(142.967,z,E),l,0,1.628,1.314,.932,2,3,white)
 }
}
function canopy(f,l){
 const paint=0x796956
 f.box(144.323,2.236,2220.433,2.856,.105,5.173,0x9f9385,M.ROOF)
 f.box(145.708,2.152,2220.433,.143,.171,5.25,paint,M.PLANK)
 for(const z of [2218.053,2222.844]){
  f.box(145.651,1.167,z,.141,2.073,.147,paint,M.PLANK,15)
  f.box(144.303,2.155,z,2.829,.162,.144,cream,M.PLANK)
  f.beam([145.66,1.513,z],[145.072,2.108,z],.103,.105,paint,M.PLANK)
 }
 if(l)for(let i=0;i<6;i++)f.box(144.316,2.147,2218.436+i*.774,2.751,.133,.077,paint,M.PLANK)
}

// Portable basketball goals on two of the surveyed drives.
export function portableGoal(q,l){
 const paint=0x383733
 q.box(0,.21,-.223,.784,.18,1.161,paint,M.MATTE)
 q.pole(0,0,.226,3.169,.061,paint,M.METAL,.064,7)
 q.beam([0,.314,-.654],[0,1.216,0],.078,.066,paint,M.METAL)
 for(const y of [2.836,3.287])q.beam([0,y,0],[0,y+.246,.578],.071,.067,paint,M.IRON)
 q.front(0,3.388,.623,1.347,.834,0x76827e,M.GLASS)
 for(const t of both){
  q.box(t*.689,3.392,.608,.043,.896,.074,paint,M.MATTE)
  q.box(0,3.392+t*.432,.608,1.365,.043,.071,paint,M.MATTE)
  q.box(t*.274,3.289,.635,.019,.382,.016,white,M.MATTE)
  q.box(0,3.289+t*.193,.635,.576,.018,.016,white,M.MATTE)
 }
 const n=l?14:8
 q.box(0,3.066,.718,.163,.061,.198,0xb85226,M.METAL)
 for(let i=0;i<n;i++){
  const p=(u,r,h)=>[r*cos(u*2*pi/n),h,.998+r*sin(u*2*pi/n)]
  const a=p(i,.226,3.076),b=p(i+1,.226,3.076)
  q.pipe(a,b,.014,0xb85226,M.METAL,.014,5,false)
  if(l)for(const t of both)q.pipe(a,p(i+t,.159,2.684),.004,cream,M.FABRIC,.003,3,false)
 }
}
function courtyard(f,l){
 const R=rng(47907)
 for(let i=0;i<27;i++){
  const x=i<13?R.b(140.991,142.261):R.b(132.113,135.297)
  const z=i<13?R.b(2229.333,2233.055):R.b(2231.559,2236.779)
  lily(f,l,x,z,R.b(.244,.581),R.b(.388,.831),tint(0x587332,R.b(.798,1.174)),i%8===0)
 }
 for(let i=0;i<(l===2?67:26);i++){
  const x=R.b(131.428,142.071),z=R.b(2238.999,2239.921)
  f.ball(x,.148,z,R.b(.083,.169),R.pick([0xc5b193,0xa38f7b,0xb6a58f]),M.STONE,.066,.114,5)
 }
}
const walk=[139.418,2237.439,139.529,2236.413,139.461,2234.65,138.728,2232.133,138.035,2230.094,138.035,2227.37]

export const cottage=property({
 id:47907,extent:[131.041,2205.316,146.212,2237.362],siding:wallsAndRoof,plan:cottagePlan,
 top:[5.43,2.737,2.786,2.881,2.737,2.737,2.793,2.737,2.737,2.95,2.719],
 access:[[144.337,2240.107,S,3.014]],
 grounds:[
  strip(131.08,2205.204,146.199,2237.342,loam,M.SOIL,.111),
  strip(131.171,2205.517,140.651,2215.179,grass,M.GRASS,.127),
  strip(134.796,2213.947,141.651,2215.831,0xc5b6a3,M.STONE,.143),
  strip(142.888,2212.08,145.897,2237.445,0xc1b6a5,M.AGGREGATE,.146),
  strip(141.399,2212.073,142.891,2214.967,0xbcad9e,M.AGGREGATE,.145),
  ribbon(1.132,walk,0xbeaa96,M.STONE,.151),
  ribbon(1.154,[139.48,2236.741,141.218,2236.568,143.158,2235.903],0xb7a493,M.STONE,.149),
  ...stoop(138.035,2227.28,S,1.631,1.014,.457,1.66,.31,0x957255,M.STONE,.151),
  strip(131.403,2238.907,142.099,2240.016,0xa6987b,M.PEBBLE,.129)
 ],
 fences:[
  [131.101,2205.239,146.087,2205.239,1.573,'cedar',0x946748],
  [131.145,2205.332,131.144,2227.718,1.742,'cedar',0x8c6647],
  [146.144,2205.319,146.141,2226.312,1.746,'cedar',0x8e6b52],
  [146.111,2227.085,146.117,2235.331,1.029,'iron',0x595442,.082]
 ],
 beds:[
  ...row(131.913,2206.352,139.714,2206.415,6,.939,1.517,0x536329),
  ...row(131.761,2207.829,131.747,2214.147,4,.919,1.568,0x4a6035),
  ...row(132.374,2227.218,136.672,2227.283,5,.747,.895,0x526632),
  ...row(139.513,2228.351,142.121,2228.304,3,.929,.927,0x435f33),
  ...row(131.979,2229.324,132.008,2236.629,6,.934,1.282,0x586e3e),
  ...row(134.056,2230.462,136.446,2231.614,3,.974,1.031,0x465e31),
  [135.644,2234.711,.964,.822,0x576836],[136.726,2232.767,.812,.779,0x51713c],
  [135.162,2236.461,.871,.668,0x6a7038],[137.222,2236.912,.641,.628,0x506535],
  [140.799,2231.196,.887,.737,0x607b41],[141.362,2234.125,.934,1.043,0x475834],
  [142.314,2233.039,.472,.688,0x526338]
 ],
 posts:[[137.931,2235.568,.462],[145.651,2218.053,.084],[145.651,2222.844,.084]],
 barriers:carBoundary,
 build(f,l){
  pitches(f,l)
  entrance(f,l)
  fenestration(f,l)
  canopy(f,l)
  portableGoal(f.sub(137.931,2235.739,S),l)
  courtyard(f,l)
  roadster(f,l)
 }
})
export const cottageGarage=property({
 id:47906,extent:[141.082,2206.275,145.837,2212.125],siding:wallsAndRoof,
 plan:rect(141.112,2206.373,145.81,2212.097),top:2.471,
 build(f,l){
  gableZ(f,l,{...wallsAndRoof,inset:.133},140.991,2206.251,145.981,2212.259,2.383,4.736,2206.373,2212.097)
  const q=f.sub(143.459,2212.097,S)
  garage(q,l,3.968,1.939,0x726454,white,7)
  lights(q,l,0,3.187,.804,.807,2,3,white)
  entry(f.sub(141.112,2210.119,W),l,.159,0x897257,white,.891,1.873)
  lights(f.sub(141.112,2208.068,W),l,0,1.539,1.53,.874,2,3,white)
 }
})
