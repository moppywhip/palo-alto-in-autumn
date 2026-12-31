// The 2025 orthophoto replaces the superseded pitched house in the LAS.
// Three distinct white roofs and three arrays, with a narrow walkway
// along the north edge of the concrete wall facing Bryant.
import {M,tint,rng} from './palette.js'
import {both,E,W,N,S,rect} from './bryantNeighborsRoof.js'
import {number,entry} from './bryantNeighborsTrim.js'
import {strip,ribbon,loam,row} from './bryantNeighborsYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {solar} from './bryantNeighborsNorth.js'
import {property,drive} from './bryantApproachYard.js'

const coal=0x373634,panel=0xbbafa1,batten=0x74503a,concrete=0xccc4b8
const cast={color:panel,material:M.CONCRETE,skirt:.212,foundation:0x958879}
const bronze={color:batten,material:M.VERTICAL_SIDING,skirt:.197}
const entrance=0x7b472c
function eaves(f,x,z,X,Z,h){
 const u=(x+X)/2,v=(z+Z)/2
 f.box(u,h-.207,v,X-x-.131,.168,Z-z-.138,0x8f6448,M.PLANK,47)
 f.box(u,h-.082,v,X-x,.164,Z-z,coal,M.METAL,31)
 f.flat(u,h+.003,v,X-x-.286,Z-z-.286,0xe8e6de,M.ROOF)
}
function band(q,l,w,y,h,count,shade=0x65767a){
 q.front(0,y,.02,w,h,coal,M.METAL)
 const a=(w-.116)/count
 for(let j=0;j<count;j++){
  const x=a*(j+.5-count/2)
  q.front(x,y,.039,a-.047,h-.103,tint(shade,1-.031*(j%3)),M.GLASS)
  if(l&&j)q.box(x-a*.5,y,.047,.039,h-.04,.061,coal,M.METAL,29)
 }
 for(const t of both)q.box(0,y+(h-.052)*.5*t,.063,w+.042,.068,.115,coal,M.METAL)
}
function planting(f,l){
 const R=rng(2140)
 for(let i=0;i<4;i++)for(let j=0;j<(i%2?9:8);j++){
  const x=158.113+i*1.001+R.b(-.107,.132),z=2302.511+j*.735+(i%2?0:.361)+R.b(-.107,.084)
  const pale=i>1||j%2
  bunch(f,l,x,z,R.b(.334,.532),R.b(.452,.77),tint(pale?0xb7aa62:0x637337,R.b(.872,1.147)))
  if(l===2&&pale)for(let k=0;k<3;k++){
   const a=R.b(-.146,.147),b=R.b(-.116,.176),h=R.b(.657,.852)
   f.pipe([x,.166,z],[x+a,h,z+b],.006,0x9e9355,M.PLANK,.004,3,false)
   f.pipe([x+a,h,z+b],[x+1.26*a,h+.139,z+1.35*b],.013,0xdacc8e,M.WEED,.026,4,false)
  }
 }
}
const longHouse=property({
 id:48192,extent:[132.69,2300.53,162.451,2315.753],siding:cast,
 plan:[132.766,2301.963,132.766,2311.271,140.401,2311.271,140.401,2312.968,142.41,2312.968,
  142.41,2311.271,146.914,2311.271,146.914,2307.352,149.19,2307.352,149.19,2314.107,
  157.432,2314.107,157.432,2308.899,157.432,2301.941,149.19,2301.941,149.19,2305.881,148.627,2305.881,148.627,2301.963],
 top:[3.449,3.446,3.399,3.388,3.394,3.443,3.441,3.304,.216,.216,.216,3.823,3.817,3.827,3.302,3.434,3.44],
 grounds:[
  drive(false,157.413,2311.421,5.027,0xbfbcb2),
  strip(157.37,2301.972,162.312,2308.919,0x735d45,M.SOIL,.119),
  strip(157.386,2313.992,162.254,2315.752,loam,M.SOIL,.116),
  strip(146.968,2300.548,162.413,2301.974,0xbab7a7,M.CONCRETE,.155),
  strip(147.985,2301.86,149.279,2305.885,0x9e917c,M.AGGREGATE,.149),
  strip(149.158,2308.891,157.412,2314.137,0x9d968a,M.AGGREGATE,.145),
  strip(149.109,2314.117,157.432,2315.724,0x99816b,M.GRAVEL,.138),
  strip(132.768,2311.271,147.109,2313.868,0xaa9886,M.STONE,.141)
 ],
 fences:[
  [132.796,2300.555,155.721,2300.555,1.712,'cedar',0x695343],
  [132.737,2315.54,157.726,2315.54,1.849,'cedar',0x694a35],
  [147.905,2300.551,147.905,2301.946,1.957,'cedar',0x76432d],
  [157.741,2315.053,161.557,2315.053,1.872,'hedge',0x3e5321,.872]
 ],
 beds:[
  ...row(157.828,2302.204,157.828,2308.693,8,.366,.741,0x4d5b26),
  [159.331,2304.434,.392,.422,0x866637,0xc9b675],
  [159.581,2307.098,.377,.476,0x55632b,0xefdfb2],
  [158.104,2314.584,.552,1.323,0x496035],[160.932,2314.726,.479,1.091,0x738443]
 ],
 build(f,l){
  eaves(f,132.737,2301.786,148.834,2311.454,3.657)
  eaves(f,140.162,2311.376,142.563,2313.142,3.638)
  eaves(f,146.62,2305.694,149.279,2307.559,3.529)
  eaves(f,148.939,2301.341,158.226,2314.368,4.015)
  solar(f,l,150.887,2304.142,3.856,5.394,4.187,.012,4)
  solar(f,l,132.922,2304.627,6.958,3.147,3.786,.021,7)
  solar(f,l,136.238,2307.907,3.635,1.941,3.813,.027,4)
  solar(f,l,140.384,2304.662,5.746,5.15,3.798,.012,6)
  const q=f.sub(157.432,2305.391,E)
  q.front(0,1.383,.008,6.964,2.35,concrete,M.CONCRETE)
  band(q,l,7.033,3.156,1.123,4,0x544b43)
  q.box(0,2.628,.096,7.026,.063,.243,0xb7aea3,M.CONCRETE)
  for(const t of both)q.box(t*3.479,3.138,.057,.152,1.211,.159,0x563923,M.PLANK,29)
  if(l){
   for(let j=-2;j<=2;j++)q.front(j*1.375,1.379,.012,.012,2.325,0xaea598)
   for(let i=-1;i<=1;i++)q.front(0,1.377+.569*i,.013,6.938,.012,0xb2a598)
   if(l===2)for(let x=-2.783;x<=2.8;x+=1.391)for(let y=.518;y<=2.352;y+=.568)
    q.disk(x,y,.018,.021,.021,0x837868,M.CONCRETE,6)
  }
  const door=f.sub(157.432,2311.409,E)
  // The view towards the west is open above the slats. The front
  // is a sliding timber screen in a metal frame.
  for(const j of both){
   door.box(j*2.464,2.003,-.09,.142,3.759,.163,coal,M.METAL,31)
   door.box(j*2.467,2.009,-7.719,.181,3.752,.178,coal,M.METAL,31)
  }
  door.box(0,3.688,-.134,5.013,.167,.205,0x5f4537,M.PLANK)
  for(const s of [-1,0,1])door.box(s*2.327,1.198,.015,.072,1.923,.072,coal,M.METAL)
  for(const y of [.239,2.184])door.box(0,y,.019,4.937,.084,.086,coal,M.METAL)
  if(l){
   for(let i=0;i<17;i++){
    door.box(0,.288+i*.113,.082,4.933,.093,.065,tint(0x995436,1-.009*(i%6)),M.PLANK)
   }
  }else door.front(0,1.198,.083,4.935,1.883,0x8f4f36,M.PLANK)
  f.box(153.329,2.004,2308.896,8.211,3.786,.147,0x93735d,M.VERTICAL_SIDING,31)
  const north=f.sub(155.214,2301.941,N)
  entry(north,l,.155,entrance,0x4d382c,1.121,2.483)
  band(north.sub(1.062,0),l,.646,1.409,2.456,1)
  number(north,l,-1.166,1.687,2140,coal)
  band(f.sub(151.022,2301.941,N),l,2.454,3.117,.979,2)
  for(const x of [135.502,140.656,145.906])band(f.sub(x,2301.963,N),l,4.492,2.668,1.288,3)
  for(const x of [135.745,144.759])band(f.sub(x,2311.271,S),l,3.821,1.715,2.777,3)
  band(f.sub(148.633,2303.923,E),l,3.28,1.775,2.863,2)
  for(let j=0;j<3;j++)f.flat(158.651+j*1.466,.159,2301.251,.019,1.334,0x7f776d,M.CONCRETE)
  planting(f,l)
 }
})

const gardenWing=property({
 id:48191,extent:[120.376,2300.511,132.739,2315.712],siding:bronze,
 plan:[120.674,2309.865,120.674,2313.254,132.701,2313.254,132.701,2302.012,125.921,2302.012,125.921,2309.865],
 top:3.467,
 grounds:[strip(120.349,2309.189,125.838,2314.212,0x948270,M.GRAVEL,.138)],
 fences:[[120.511,2315.54,132.737,2315.54,1.849,'cedar',0x694a35],[120.526,2300.555,132.796,2300.555,1.712,'cedar',0x695343]],
 build(f,l){
  eaves(f,125.719,2301.769,132.723,2313.412,3.712)
  eaves(f,120.466,2309.717,125.778,2313.412,3.695)
  band(f.sub(125.921,2305.883,W),l,6.072,1.734,2.681,4)
  band(f.sub(123.916,2313.254,S),l,4.971,2.712,.913,3)
  band(f.sub(129.787,2313.254,S),l,4.737,2.663,.958,3)
  band(f.sub(129.217,2302.012,N),l,5.421,2.862,.66,3)
 }
})
const gardenRoom=property({
 id:47909,extent:[100.691,2300.542,120.578,2315.712],siding:bronze,
 plan:rect(102.5,2301.96,111.88,2311.32),top:3.153,
 fences:[[100.7,2315.54,120.511,2315.54,1.849,'cedar',0x694a35],[100.709,2300.555,120.526,2300.555,1.712,'cedar',0x695343],
  [100.76,2300.555,100.76,2315.54,1.779]],
 grounds:[
  strip(111.843,2301.953,119.263,2311.324,0x8a934c,M.GRASS,.114),
  ribbon(1.151,[111.825,2306.559,115.232,2306.559,118.198,2307.621,125.993,2307.621])
 ],
 build(f,l){
  eaves(f,102.417,2301.845,112.048,2311.489,3.371)
  solar(f,l,104.977,2305.141,2.088,3.624,3.547,.021,2)
  solar(f,l,107.447,2305.141,3.098,3.624,3.547,.021,3)
  band(f.sub(111.88,2308.732,E),l,3.41,1.598,2.591,3)
  band(f.sub(111.88,2303.962,E),l,3.234,1.598,2.591,2)
  entry(f.sub(111.88,2306.558,E),l,.151,batten,coal,1.109,2.579,1)
  for(const z of [2304.338,2308.813])band(f.sub(102.5,z,W),l,3.54,2.406,.798,2)
 }
})
export const modern=[longHouse,gardenWing,gardenRoom]
