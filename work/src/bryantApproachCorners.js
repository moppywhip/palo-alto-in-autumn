// The houses west of the sanctuary. Washington has its own pair of
// millwork garage doors, the next garage opens onto Bryant, and a brick
// drive runs along the west wall of the tile bungalow on California.
import {M,rng,tint} from './palette.js'
import {cart} from './eastHomeParts.js'
import {agave} from './straps.js'
import {both,E,N,S,W,walls,rect,gableX,gableZ,hipX,hipZ,profileX,shed,chimney} from './bryantNeighborsRoof.js'
import {cream,white,dark,lights,porchLight,entry,number,garage,column,drain,balustrade} from './bryantNeighborsTrim.js'
import {slab,strip,stoop,row,plant,brick,loam} from './bryantNeighborsYard.js'
import {property,drive} from './bryantApproachYard.js'

const green=0x435e2b,plum=0x493f43,terra=0xb77153,soft=0xd6c8ad
const sand={color:0xe0cfab,trim:0xf1ebdc,roof:0x74604b,skirt:.304}
const wash=property({
 id:47969,extent:[127.16,2394.046,162.274,2410.267],siding:sand,
 plan:[132.168,2397.838,132.168,2403.62,129.416,2403.62,129.416,2409.801,
  141.269,2409.801,141.269,2406.092,150.587,2406.092,150.587,2408.479,153.91,2408.479,
  153.91,2399.633,141.269,2399.633,141.269,2398.688,138.348,2398.688,138.348,2397.838],
 top:[4.592,2.854,2.918,2.811,2.961,2.808,2.822,2.799,2.89,2.944,2.969,2.996,4.594,4.476],
 access:[[134.764,2391.437,N,5.529]],
 posts:[[138.636,2398.112,.081],[140.909,2398.112,.081]],
 grounds:[
  strip(132.231,2394.068,138.005,2397.898,0xab9883,M.HERRINGBONE,.149),
  strip(137.124,2394.071,140.821,2397.115,0xac7052,M.BRICKWALK,.152),
  ...stoop(139.828,2398.688,N,2.379,1.051,.493,1.66,.32,brick,M.BRICKWALK),
  strip(139.796,2394.883,158.988,2399.761,loam,M.SOIL,.123),
  strip(154,2395.339,161.573,2409.765,0x83964e,M.GRASS,.116),
  strip(141.28,2406.092,150.69,2409.703,0xa39986,M.STONE,.144),
  strip(153.898,2406.873,162.212,2408.329,0xa59981,M.HERRINGBONE,.149)
 ],
 fences:[
  [127.299,2397.433,127.299,2409.858,1.604],
  [127.368,2395.151,131.872,2395.151,.373,M.BRICK,0x9a5945,.389],
  [127.369,2395.675,131.796,2395.675,1.608,'clipped',green,1.014],
  [131.921,2395.28,131.921,2397.567,.518,M.BRICK,0x9c5946,.214],
  [138.244,2395.088,159.881,2395.088,.508,M.BRICK,0x9e5a42,.237],
  [138.243,2395.084,138.243,2395.913,.486,M.BRICK,0xa25c46,.244],
  [159.872,2395.09,161.394,2396.72,.512,M.BRICK,0xa15f43,.247],
  [161.395,2396.713,161.395,2406.906,.511,M.BRICK,0x9d5a42,.224],
  [161.387,2408.312,161.387,2410.044,.494,M.BRICK,0xa5654a,.219],
  [160.922,2396.675,160.922,2406.47,1.998,'clipped',0x425629,.931],
  [160.872,2408.772,160.872,2410.077,1.895,'clipped',0x495d2e,.98],
  [140.003,2410.076,160.927,2410.076,1.764,'hedge',0x4c5c28,.792],
  [157.676,2406.876,161.38,2406.876,1.65],
  [157.668,2408.353,161.38,2408.353,1.654]
 ],
 beds:[
  ...row(138.717,2394.615,158.943,2394.615,18,.334,.416,0x6b7c3f,0xd29081),
  ...row(141.42,2398.789,153.811,2398.789,8,.916,1.299,0x445920),
  ...row(154.779,2396.337,154.779,2406.309,6,.818,1.467,green),
  ...row(157.389,2395.824,159.717,2395.985,3,.743,1.687,green),
  [143.781,2397.721,.911,1.323,0x5a6929,0xe0b8a3],[151.605,2397.886,.93,1.31,0x735030],
  [147.792,2398.105,1.188,1.403,0x2c5221],[157.017,2398.069,1.332,2.259,0x45552a],
  [160.15,2404.508,1.087,1.852,0x394925]
 ],
 build(f,l){
  hipZ(f,l,sand,131.772,2397.401,138.737,2404.245,4.295,5.601,3.525,2.946)
  walls(f,rect(132.149,2397.889,138.357,2403.871),4.515,sand,2.678)
  profileX(f,l,sand,137.627,154.252,null,153.91,2399.633,2406.092,2.791,
   [[2399.245,2.754],[2401.878,3.837],[2404.635,2.819],[2406.393,2.671]])
  hipX(f,l,sand,129.095,2403.21,141.659,2410.119,2.654,3.879,3.011,2.968)
  hipX(f,l,sand,137.975,2398.026,141.744,2403.828,2.723,3.81,.854,.916)
  hipZ(f,l,sand,150.236,2402.014,154.144,2408.805,2.596,3.385)
  const patio={...sand,roof:0xdad7c7}
  shed(f.sub(146.946,2406.664),l,patio,10.043,3.018,2.683,3.181)
  for(let x=141.691;x<150.513;x+=.362)f.box(x,2.541,2407.062,.07,.128,1.472,0xcabea9,M.PLANK)
  const canopy=f.sub(135.258,2397.846,N)
  canopy.box(0,2.617,.512,6.404,.187,1.116,cream,M.PLANK)
  for(const s of both){
   const x=135.258+s*1.419,q=f.sub(x,2397.838,N)
   q.box(0,1.283,.04,2.806,2.277,.076,0xc8bc9f,M.PLANK)
   q.front(0,1.279,.089,2.672,2.21,0xe0d0b3,M.PLANK)
   lights(q.sub(0,.089),l,0,1.713,.704,.721,1,1,cream,plum)
   q.box(.989,.874,.125,.166,.027,.052,dark,M.METAL)
   if(l)for(const t of both)q.box(.903*t,1.297,.119,.028,.077,.039,dark,M.IRON)
   lights(q,l,0,3.557,1.435,1.187,2,1,cream,plum)
   if(l===2)for(let i=-6;i<=6;i++)q.front(0,3.556+i*.081,.046,1.399,.029,0xe7ddc8,M.PLANK)
   column(canopy,l,s*3.039,.938,.159,2.601,.094,cream)
  }
  if(l){
   const vines=f.sub(0,-1.075,S,2.243)
   plant(vines,l,47969,row(132.081,2397.824,138.295,2397.824,14,.379,.516,0x3c582c))
  }
  chimney(f,l,135.845,2401.739,.716,.583,5.958,sand.color,M.STUCCO,3.786)
  const q=f.sub(139.828,2398.688,N)
  entry(q,l,.493,0x4c3f32,cream,1.089,2.101)
  porchLight(q,l,.924,1.963,dark)
  number(q,l,-.96,1.766,280,dark)
  for(const j of both)column(q,l,j*1.136,.576,.493,2.767,.112,cream)
  const stack=f.sub(145.352,2399.633,N)
  stack.box(0,1.343,.389,1.532,2.449,.866,sand.color,M.STUCCO,31)
  stack.box(0,2.417,.397,1.681,.188,.961,0xecdcb9,M.STUCCO)
  chimney(f,l,145.352,2399.351,.989,.718,5.229,sand.color,M.STUCCO,2.436)
  for(const x of [142.964,147.607,151.155])lights(f.sub(x,2399.633,N),l,0,1.693,1.19,1.392,2,1,cream,plum)
  for(const z of [2401.772,2404.82])lights(f.sub(153.91,z,E),l,0,1.749,1.166,1.306,2,1,cream,plum)
  entry(f.sub(153.91,2407.573,E),l,.149,0x604433,white,.914,2.048,2)
  for(const x of [131.454,134.745,138.015])lights(f.sub(x,2409.801,S),l,0,1.55,1.501,1.228,2,1,cream)
  for(const x of [143.421,146.743,149.144])lights(f.sub(x,2406.092,S),l,0,1.498,1.504,1.264,2,1,cream)
  drain(f.sub(138.348,2398.145,E),l,0,4.155,cream)
  const rail=f.sub(149.068,2395.088,N)
  balustrade(rail,l,21.536,.691,1.493,white)
  for(let i=0;i<=9;i++){
   const x=(i-4.5)*2.391
   rail.box(x,1.123,0,.142,.978,.141,white,M.PLANK)
   rail.box(x,1.598,0,.192,.064,.187,white,M.PLANK)
  }
  balustrade(f.sub(138.249,2395.537,E),l,.871,.65,1.497,white)
 }
})

const putty={color:0xafa395,trim:0xece5d5,roof:0x67574a,skirt:.538,material:M.CLAP}
const sideGable={...putty,gable:white,cladding:M.CLAP}
const fence2220=[
 [154.535,2417.686,158.636,2417.686],
 [158.636,2417.686,158.636,2419.055],
 [158.636,2419.055,160.073,2419.055],
 [160.073,2419.055,160.073,2422.531],
 [160.073,2424.669,160.073,2430.378]
]
function pickets(q,l,width){
 for(const y of [.631,1.195])q.box(0,y,0,width,.081,.063,white,M.PLANK)
 const posts=Math.max(1,Math.round(width/2.387))
 for(let j=0;j<=posts;j++){
  const x=(width-.104)*(j/posts-.5)
  q.box(x,.937,0,.119,.903,.121,white,M.PLANK)
  if(l){
   q.box(x,1.342,0,.158,.038,.157,cream,M.PLANK)
   q.box(x,1.406,0,.135,.082,.139,white,M.PLANK)
  }
 }
 if(!l){q.front(0,.971,.016,width,.702,white,M.FENCE);return}
 const n=Math.ceil(width/.151)
 for(let i=0;i<n;i++){
  const x=width*((i+.5)/n-.5)
  q.box(x,.947,.033,.078,.739,.047,white,M.PLANK,47)
  q.b.tri(q.p(x-.039,1.315,.057),q.p(x+.039,1.315,.057),q.p(x,1.407,.057),white,M.PLANK)
  if(l===2)q.b.tri(q.p(x+.039,1.315,.01),q.p(x-.039,1.315,.01),q.p(x,1.407,.01),cream,M.PLANK)
 }
}

const picket=property({
 id:47970,extent:[143.113,2410.271,162.294,2437.923],siding:putty,
 plan:[143.938,2413.288,143.938,2416.785,145.929,2416.785,145.929,2420.356,144.587,2420.356,
  144.587,2422.823,146.082,2422.823,146.082,2430.237,153.952,2430.237,153.952,2418.296,
  154.249,2418.296,154.249,2413.288],
 top:[2.774,2.815,2.877,2.812,2.778,2.838,2.891,2.941,2.881,3.131,3.296,3.013],
 posts:[[155.551,2422.587,.121],[155.551,2424.617,.121]],
 barriers(g){g.wall(158.167,2411.233,158.966,2411.233,.368)},
 grounds:[
  drive(false,154.201,2413.481,5.16,0xb6a993,M.HERRINGBONE),
  strip(157.689,2410.802,159.556,2411.741,0xb4a38c,M.HERRINGBONE,.147),
  strip(154.239,2411.326,157.724,2417.568,0xbba788,M.BRICKWALK,.149),
  strip(153.931,2418.254,160.123,2430.331,0x788d49,M.GRASS,.484),
  strip(154.309,2417.682,158.634,2418.389,0x768f4b,M.GRASS,.48),
  strip(159.129,2418.25,162.18,2430.941,loam,M.SOIL,.117),
  ...stoop(153.952,2423.601,E,2.457,1.656,.689,2.149,.326,0xaa6f51,M.BRICKWALK,.487),
  strip(155.889,2422.719,159.128,2424.483,0xc89a77,M.BRICKWALK,.49),
  ...stoop(159.059,2423.6,E,2.048,1.107,.494,1.941,.367,brick,M.BRICKWALK),
  strip(161.219,2422.622,162.235,2424.578,0xc2b7a0,M.AGGREGATE,.151),
  slab([143.257,2431.103,158.527,2430.651,161.963,2432.347,161.936,2436.84,143.257,2437.874],loam,M.SOIL,.119),
  strip(143.252,2417.107,145.624,2420.272,0xa7957f,M.STONE,.149)
 ],
 fences:[
  [143.282,2411.026,143.282,2434.976,1.712,'cedar',0x775b45],
  [143.269,2434.919,156.546,2433.798,1.841,'cedar',0x735e4e],
  [156.489,2433.8,160.249,2430.289,1.736,'cedar',0x70543a],
  [154.687,2410.622,154.687,2413.486,1.774,'cedar',0x765943],
  ...fence2220.map(p=>[...p,.36,M.BRICK,0x9c6147,.182]),
  [144.209,2411.023,154.599,2411.023,2.239,'hedge',green,.858],
  [154.416,2410.62,160.94,2410.62,1.553,'cedar',0x795841],
  [143.653,2435.526,159.391,2434.163,1.96,'hedge',0x395324,1.32],
  [159.176,2434.292,161.148,2430.813,1.983,'hedge',0x4d632d,1.153]
 ],
 beds:[
  ...row(160.644,2419.437,160.644,2422.328,4,.471,.638,0x506c37,0xf0b8ae),
  ...row(160.644,2425.177,160.644,2430.026,6,.465,.611,0x738840,0xeb9a85),
  ...row(143.863,2436.626,160.665,2435.026,15,.741,.946,0x637542),
  ...row(157.37,2432.938,160.892,2431.603,4,1.217,2.308,0x536229),
  [154.968,2432.203,1.423,2.219,0x3f5621],[150.308,2432.108,1.095,1.83,0x5d7c38]
 ],
 build(f,l){
  // Carts sit against the fence, outside the approach to the garage.
  cart(f.sub(158.167,2411.233,-.068,.006),l,0x23517a,1.02)
  cart(f.sub(158.966,2411.246,-.164,.006),l,0x385638,.976)
  const topRail=f.sub(158.311,2410.623)
  topRail.box(0,1.992,0,5.191,.083,.113,0x9a785a,M.PLANK)
  if(l)for(let i=-11;i<=11;i++)topRail.box(i*.226,1.798,0,.046,.339,.054,0x87674d,M.PLANK,15)
  gableZ(f,l,{...putty,inset:.367,spring:2.94},145.593,2412.853,154.401,2430.53,2.775,4.556,2413.288,2430.237)
  gableX(f,l,{...sideGable,inset:.254,spring:4.325},147.623,2412.939,154.609,2418.394,4.32,5.389,147.959,154.249)
  const front=f.sub(154.249,2415.667,E)
  for(const side of both){
   const x=side*2.502,u=side*1.649
   f.b.quad(front.p(x,3.026,0),front.p(u,3.026,0),front.p(u,4.511,0),front.p(x,4.373,0),putty.color,M.CLAP,[1,0,0])
  }
  front.front(0,3.767,.019,3.332,1.516,putty.color,M.CLAP)
  walls(f,rect(147.962,2413.248,154.246,2418.089),4.326,putty,3.127)
  lights(front.sub(0,.024),l,0,3.771,2.042,1.217,3,2,white)
  front.box(0,4.436,.097,4.974,.086,.191,white,M.PLANK)
  garage(front,l,2.914,2.167,0xe3dbca,cream,0,true)
  shed(front.sub(0,.735),l,putty,4.617,.879,2.66,2.936)
  for(const j of both){
   column(front,l,j*1.941,.554,.148,2.613,.146,cream)
   front.beam([j*1.936,2.205,.477],[j*1.936,2.655,.099],.105,.083,cream,M.PLANK)
  }
  drain(front,l,2.27,4.186,cream)
  if(l){
   const rail=f.sub(152.387,2412.762,N)
   rail.box(0,2.915,0,3.449,.135,.942,white,M.PLANK)
   balustrade(rail.sub(0,.428),l,3.373,2.984,3.811,white,.068)
   for(const t of both)balustrade(rail.sub(1.689*t,-.011,W),l,.896,2.984,3.811,white,.079)
  }
  gableX(f,l,{...putty,inset:.199,spring:2.689},144.343,2420.047,148.218,2423.19,2.621,3.288,144.587,null)
  chimney(f,l,152.311,2418.577,.587,.417,4.956,0x92644d,M.BRICK,2.134)
  const q=f.sub(153.952,2423.601,E)
  entry(q,l,.689,0xf2e7cc,white,1.002,2.037)
  for(const t of both){
   lights(q,l,t*.793,1.758,.327,1.821,1,1,white)
   column(q,l,t*1.015,1.599,.688,2.843,.146,white)
   q.box(t*1.103,2.906,.913,.152,.165,2.033,white,M.PLANK)
   lights(q,l,t*3.203,1.787,2.313,1.322,3,1,putty.trim)
  }
  q.box(0,2.876,1.741,2.531,.185,.193,cream,M.PLANK)
  if(l)for(let j=-4;j<=4;j++)q.box(j*.279,3.021,.983,.092,.128,2.203,white,M.PLANK)
  q.box(0,1.565,.125,.382,.063,.046,0x7c6849,M.METAL)
  number(q,l,0,2.894,2220,dark)
  for(const x of [147.793,151.958])lights(f.sub(x,2430.237,S),l,0,1.687,1.756,1.298,2,1,cream)
  for(const z of [2424.988,2428.324])lights(f.sub(146.082,z,W),l,0,1.739,1.546,1.213,2,1,cream)
  const elevated=f.sub(0,0,S,.373)
  plant(elevated,l,47970,[
   [155.107,2427.397,1.156,1.883,0x46592a],[154.983,2429.384,1.155,1.786,0x495e37],
   [155.183,2419.208,.93,.839,0x416126],[155.758,2421.126,.781,.995,0x465a29]
  ])
  for(const [x,z,X,Z]of fence2220)pickets(f.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x)+Math.PI),l,Math.hypot(X-x,Z-z))
 }
})

const mission={color:0xeadbc0,trim:0xddccb0,gutter:0x89614c,roof:0xad5d42,finish:M.TILE,skirt:.359}
const gravel=0x7f5742
const california=property({
 id:47966,extent:[127.143,2410.254,143.107,2439.811],siding:mission,
 // The small rear garage spans the narrow strip behind Washington.
 plan:[132.101,2419.241,132.101,2430.124,141.672,2430.124,141.672,2419.241],
 top:[3.069,2.917,3.016,3.285],
 access:[[129.669,2442.293,-.08444,3.842]],
 grounds:[
  slab([127.752,2416.186,127.752,2439.802,131.78,2439.423,131.78,2416.186],0xb37555,M.HERRINGBONE,.15),
  strip(131.73,2430.053,134.477,2433.907,0xb97857,M.BRICKWALK,.154),
  ...stoop(133.226,2430.124,S,1.708,.918,.46,1.552,.358,0xab684d,M.BRICKWALK),
  strip(134.029,2430.076,141.732,2433.012,0x88563e,M.SOIL,.346),
  slab([131.751,2433.007,142.61,2432.931,143.051,2438.42,131.751,2439.269],0x865942,M.SOIL,.117),
  strip(132.209,2410.601,141.84,2419.244,0x81904e,M.GRASS,.114)
 ],
 fences:[
  [127.302,2410.259,127.302,2437.915,1.639,'hedge',0x385629,.672],
  [127.539,2410.387,142.746,2410.387,1.738],
  [134.438,2430.476,134.438,2432.948,.324,M.STUCCO,mission.color,.197],
  [134.431,2432.956,141.7,2432.956,.324,M.STUCCO,mission.color,.183],
  [141.704,2432.973,141.704,2430.213,.306,M.STUCCO,mission.color,.181],
  [142.482,2431.167,142.482,2436.787,1.495,'hedge',0x49642c,1.142]
 ],
 beds:[
  [136.979,2437.548,.754,.534,0x80923b],[135.226,2435.658,.947,.712,0x456346],
  [140.787,2435.543,.802,.593,0x637a32],[141.965,2432.146,.696,1.734,0x375126],
  ...row(134.734,2436.461,134.516,2438.561,4,-.717,.951,0x748843),
  ...row(139.56,2437.974,142.359,2437.851,6,-.792,.539,0x4d702d),
  ...row(137.508,2412.229,142.817,2412.229,5,.976,1.886,0x436111)
 ],
 barriers(g){g.poly(rect(128.923,2410.542,132.717,2416.402))},
 build(f,l){
  // The clay pitch is on the street half. A low, near-flat roof sits
  // behind the ridge and the chimney rises over the left bay.
  profileX(f,l,mission,131.88,142.043,132.101,141.672,2419.241,2430.124,2.777,
   [[2418.913,3.332],[2420.677,3.307],[2424.642,3.842],[2430.454,2.843]])
  gableZ(f,l,{...mission,inset:.239,spring:2.865},137.508,2424.548,141.948,2430.37,2.895,3.847,null,2430.124)
  chimney(f,l,135.698,2422.964,.456,.561,4.492,0xe6d4b5,M.STUCCO,3.056)
  const door=f.sub(133.226,2430.124,S)
  entry(door,l,.46,0x305a7a,cream,1.024,2.109)
  door.front(0,2.752,.159,1.061,.257,0x415669,M.GLASS)
  for(const j of both)door.front(j*.211,2.752,.182,.031,.26,white)
  number(door,l,-.871,1.793,275,0x4d483d)
  const bay=f.sub(135.862,2430.124,S)
  const panels=[-1.435,0,-.839,.589,.839,.589,1.435,0]
  for(let i=0;i<6;i+=2){
   const [x,z,X,Z]=panels.slice(i,i+4),w=Math.hypot(X-x,Z-z)
   const q=bay.sub((x+X)/2,(z+Z)/2,Math.atan2(Z-z,X-x))
   q.front(0,1.46,0,w,2.589,mission.color,M.STUCCO)
   lights(q,l,0,1.804,w-.218,1.49,i===2?2:1,2,0xdbd5c5,0,0x678383)
   if(l===2)for(let j=-7;j<=7;j++)q.front(0,1.804+j*.091,.048,w-.228,.037,0xb7c5ae,M.PLANK)
  }
  hipZ(f,l,mission,134.168,2428.398,137.603,2431.013,2.703,3.226,1.06,1.166)
  const q=f.sub(139.74,2430.124,S)
  lights(q,l,0,1.786,1.683,1.603,2,2,0xdad2bb,0,0x597272)
  q.b.tri(q.p(-.319,3.267,.035),q.p(.319,3.267,.035),q.p(0,3.476,.035),0x49483b,M.IRON)
  for(const j of both){
   q.box(j*1.728,1.529,.821,.117,2.457,.123,0x754835,M.PLANK)
   if(l)for(let k=0;k<17;k++)q.box(j*1.728,.621+.117*k,.473,.072,.044,.793,0x825338,M.PLANK)
  }
  q.box(0,2.715,.842,4.303,.14,.163,0x79543f,M.PLANK)
  for(let j=-7;j<=7;j++)q.box(j*.272,2.824,.53,.087,.103,1.537,0x785137,M.PLANK)
  for(const z of [2421.461,2425.389,2428.463])lights(f.sub(132.101,z,W),l,0,1.676,1.486,1.261,2,1,0xd9d0bc)
  for(const x of [133.687,137.614,140.334])lights(f.sub(x,2419.241,N),l,0,1.72,1.405,1.24,2,1,cream)
  const raised=f.sub(0,0,S,.238)
  plant(raised,l,47966,row(134.583,2432.506,141.699,2432.506,7,.588,.719,0x657832))
  const R=rng(47966)
  for(const [x,z,r,c] of [[136.225,2434.492,.879,0x486948],[133.965,2434.197,.794,0x3d653f],
   [136.962,2435.341,.655,0x466e42],[139.531,2435.777,.861,0x9c7450]])agave(f,l,x,.117,z,r,c,R)
  if(l)for(let j=0;j<2;j++){
   const n=j?32:23
   for(let i=0;i<n;i++){
    const x=132.153+i*10.26/n,z=(j?2438.981:2435.839)-.084*(x-132.153)+R.b(-.136,.136)
    const r=R.b(.128,.276),h=R.b(.111,.211)
    f.ball(x,h*.57+.057,z,r,tint(gravel,R.b(.718,1.341)),M.STONE,h,r*.83,l===2?6:4)
   }
  }
  walls(f,rect(128.923,2410.542,132.717,2416.402),2.731,mission)
  profileX(f,l,{...mission,finish:M.ROOF,roof:0x9f907d},128.741,132.947,128.923,132.717,2410.542,2416.402,2.605,
   [[2410.381,2.697],[2416.617,3.132]])
  garage(f.sub(130.737,2416.402,S),l,2.661,2.183,0x93634d,cream)
 }
})
export const corners=[wash,picket,california]
