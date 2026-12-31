// 1930 Bryant. Two upper cross gables above the porch, then a larger
// projection with a second, lower gable over the front window bay.
import {M,tint} from './palette.js'
import {property,drive,walk} from './bryantRinconadaYard.js'
import {brick,strip,row,grass,loam,stoop} from './bryantNeighborsYard.js'
import {E,W,N,S,both,walls,rect,profileX,hipX,hipZ,gableX,shed,chimney} from './bryantNeighborsRoof.js'
import {lights,entry,porchLight,garage,drain,number,white,balustrade,vent} from './bryantNeighborsTrim.js'

const trim=0xe9e4d6,color=0x90947c,roof=0x746657,stone=0x8e806c
const siding={color,material:M.CLAP,roof,trim,skirt:.524,foundation:stone,stone:M.STONE}
const plan=[
 134.963,2022.432,134.963,2022.911,131.848,2022.911,131.848,2026.889,
 134.963,2026.889,134.963,2036.037,131.783,2036.037,131.783,2040.719,
 137.856,2040.719,137.856,2048.985,144.138,2048.985,144.138,2040.719,
 147.746,2040.719,147.746,2027.097,152.861,2027.097,152.861,2025.799,
 153.699,2025.799,153.699,2022.79,152.861,2022.79,152.861,2022.432
]
const top=[3.418,3.471,3.548,3.66,3.183,3.289,3.48,3.583,2.814,2.683,2.803,
 3.552,3.184,3.781,3.886,3.274,3.273,3.274,3.442,3.696]
// Behind the two front gables the ridge changes direction and a
// broad south dormer lifts the long plane above the garage.
function rooflines(f,l){
 const s={...siding,material:M.SHAKE}
 const section=[[2021.739,3.287],[2023.663,4.798],[2027.907,7.874],
  [2031.83,4.964],[2035.329,7.873],[2038.245,5.447],[2040.514,3.768],[2041.539,3.225]]
 profileX(f,l,s,134.442,148.323,134.96,147.749,2022.461,2040.707,3.179,section)
 // The two valleys converge towards the ridge. Only the short section
 // between the gables has a fascia, so it clears both upper sashes.
 for(const [x,h,a,b]of [[134.259,6.182,2030.016,2033.824],[148.468,6.236,2029.996,2033.794]]){
  const west=x<140,p=[141.512,7.826,2027.878],q=[141.512,7.826,2035.337]
  const A=[x,h,a],B=[x,h,b],points=west?[A,B,q,p]:[B,A,p,q]
  f.b.quad(...points.map(v=>f.p(...v)),roof,M.ROOF)
  f.b.quad(...points.reverse().map(([u,y,v])=>f.p(u,y-.131,v)),0xbdbaad,M.PLANK)
  f.box(x,h-.085,(a+b)/2,.112,.17,b-a,trim,M.PLANK)
  for(const [P,Q]of [[A,p],[B,q]])f.beam(P,Q,.056,.089,0x63584e,M.METAL)
 }
 f.box(141.512,7.82,2031.611,.128,.063,7.51,roof,M.ROOF)
 profileX(f,l,s,135.249,146.149,135.641,145.894,2023.132,2027.895,3.713,
  [[2022.581,5.903],[2027.91,7.847]])
 walls(f,rect(135.652,2023.12,145.89,2027.599),5.974,s,3.348)
 profileX(f,l,s,137.453,145.694,137.797,145.368,2035.493,2039.827,3.866,
  [[2035.397,7.791],[2040.255,5.963]])
 walls(f,rect(137.82,2035.8,145.365,2039.83),6.033,s,3.64)
 for(const x of [138.98,141.527,144.039])lights(f.sub(x,2039.831),l,0,5.151,1.459,1.14,2,1,trim)
 for(const x of [137.319,143.314])lights(f.sub(x,2023.119,N),l,0,5.132,1.682,1.262,2,1,trim)
 for(const [x,z]of [[131.163,2021.99],[131.289,2035.516]]){
  hipX(f,l,s,x,z,139.287,z+6.009,3.237,5.261,2.809,2.463)
 }
 profileX(f,l,s,146.336,153.473,null,152.867,2022.444,2027.144,3.417,
  [[2021.721,3.224],[2025.218,5.697],[2027.486,3.869],[2028.749,3.331],[2029.459,3.184]])
 gableX(f,l,{...s,inset:.53,spring:3.233},151.358,2022.247,154.239,2026.343,3.192,4.687,null,153.7)
 hipZ(f,l,s,137.099,2040.068,144.739,2049.473,2.436,3.927,1.524,2.114)
 gableX(f,l,{...s,inset:.57,spring:2.577},137.249,2044.74,144.733,2049.392,2.469,3.912,null,144.151)
 hipX(f,l,s,130.674,2041.766,136.743,2049.172,2.948,3.228,2.729,2.195)
 for(const x of [131.138,136.376])for(const z of [2042.105,2048.799])
  f.box(x,1.591,z,.152,2.978,.151,0x7d6654,M.PLANK,15)
 chimney(f,l,139.483,2022.993,1.037,.828,9.06,0xa58d74,M.STONE,3.571)
 chimney(f,l,141.593,2031.432,1.09,1.774,8.984,0x926e57,M.BRICK,6.653)
}
const railLine=150.197,base=.622
const pillars=[[railLine,2038.457],[railLine,2035.004],[railLine,2031.481],
 [railLine,2028.343],[152.879,2028.333]]
function porch(f,l){
 const w=9.944
 shed(f.sub(150.747,2034.205,E),l,siding,w,3.379,3.195,4.467)
 f.box(151.491,3.027,2029.121,3.099,.229,.226,trim,M.PLANK)
 f.box(railLine,3.009,2034.113,.22,.254,9.373,trim,M.PLANK)
 for(const [x,z]of pillars){
  f.box(x,.68,z,.504,1.156,.502,stone,M.STONE,15)
  f.box(x,1.283,z,.558,.086,.545,0xb6a793,M.CONCRETE)
  for(let j=0;j<4;j++){
   const q=f.sub(x,z,j*W)
   q.b.quad(q.p(-.171,1.316,.171),q.p(.171,1.316,.171),q.p(.108,3.21,.108),
    q.p(-.108,3.21,.108),white,M.PLANK)
  }
  if(l)for(const [y,d]of [[1.393,.377],[2.918,.33],[2.996,.365]])
   f.box(x,y,z,d,.084,d,trim,M.PLANK)
 }
 for(const [u,v]of [[2031.691,2034.788],[2035.26,2038.187]])
  balustrade(f.sub(railLine,(u+v)/2,E),l,v-u,base,1.449,trim)
 balustrade(f.sub(148.833,2038.443),l,2.235,base,1.449,trim)
 for(const z of [2028.848,2031.302]){
  f.box(151.453,.419,z,2.093,.629,.266,stone,M.STONE,15)
  f.box(151.453,.768,z,2.156,.091,.313,0xb9b19f,M.CONCRETE)
 }
 if(!l)return
 for(const z of [2031.491,2034.976,2038.452]){
  const q=f.sub(railLine,z,E)
  for(const sign of both){
   if(z<2032&&sign>0||z>2038&&sign<0)continue
   q.beam([.098*sign,2.537,0],[.612*sign,2.972,0],.114,.173,trim,M.PLANK)
  }
 }
}
function elevation(f,l){
 for(const x of [147.751,134.958]){
  const q=f.sub(x,2031.717,x>140?E:W)
  q.front(0,5.411,0,4.071,1.751,color,M.SHAKE)
  q.box(0,4.225,.048,9.764,.129,.091,trim,M.PLANK)
 }
 for(const z of [2027.819,2035.299]){
  const q=f.sub(147.753,z,E)
  const large=z>2032
  lights(q,l,0,large?5.72:5.774,large?2.154:1.537,large?1.309:.872,2,2,white)
  q.box(0,6.708,.077,3.048,.098,.154,trim,M.PLANK)
  vent(q,l,0,7.03,.588,.201,trim)
  if(l)for(const s of both)q.beam([s*1.31,6.709,.066],[s*1.379,6.709,.465],.12,.121,trim,M.PLANK)
 }
 const door=f.sub(147.749,2030.046,E)
 entry(door,l,base,0x5b3e29,trim,1.139,2.229,1)
 for(const sign of both){
  lights(door,l,.798*sign,1.839,.269,1.838,1,2,trim)
  porchLight(door,l,1.341*sign,2.044)
 }
 number(door,l,-1.334,1.652,'1930')
 lights(f.sub(147.749,2035.021,E),l,0,1.92,4.327,1.575,4,2,white)
 const bay=f.sub(153.702,2024.3,E)
 lights(bay,l,0,1.987,2.591,1.966,3,2,white)
 bay.box(0,3.111,.064,2.998,.126,.221,trim,M.PLANK)
 for(const s of both)bay.box(1.465*s,1.87,.031,.116,2.407,.144,trim,M.PLANK)
 if(l)for(const s of both){
  bay.box(s*1.232,3.553,.251,.129,.128,.486,trim,M.PLANK)
  bay.beam([1.232*s,3.242,.088],[1.232*s,3.533,.377],.102,.114,trim,M.PLANK)
 }
 for(const [x,z,a,n]of [[149.456,2022.43,N,2],[142.293,2022.43,N,2],[135.937,2022.43,N,1],
  [131.846,2024.881,W,3],[131.781,2038.465,W,3],[134.96,2028.984,W,2],
  [134.96,2034.209,W,2],[151.22,2027.099,S,2],[133.995,2040.721,S,2],
  [134.068,2036.035,N,2]])lights(f.sub(x,z,a),l,0,1.864,n*.813,1.477,n,2,white)
 for(const z of [2027.928,2035.323])lights(f.sub(134.958,z,W),l,0,5.932,1.96,1.377,2,1,trim)
 entry(f.sub(134.961,2031.555,W),l,.4,0x754f3b,trim,.924,2.116,1)
 const g=f.sub(144.14,2044.388,E)
 garage(g,l,4.889,2.096,0xe1dcce,white,5)
 for(const s of both)porchLight(g,l,s*2.815,2.074)
 if(l)for(const [x,z,a,h]of [[153.74,2022.87,E,3.051],[131.78,2040.608,W,3.078],
  [147.777,2040.56,E,3.244],[144.171,2048.909,E,2.44]])drain(f.sub(x,z,a),l,0,h,trim)
}
const crossing=2044.195
const path=2030.083
export const twin=property({
 id:63935,plan,siding,extent:[100.604,2020.155,165.02,2050.545],top,
 grounds:[
  strip(100.607,2020.152,162.129,2050.544,grass,M.GRASS,.114),
  strip(148.695,2020.333,156.493,2028.782,loam,M.SOIL,.121),
  strip(146.557,2031.146,154.144,2047.832,loam,M.SOIL,.122),
  strip(150.732,2029.097,walk(false,path)+.026,2031.071,0xb2a291,M.STONE,.149),
  ...Array.from({length:3},(_,i)=>strip(163.779+i*.373,2029.528,164.078+i*.373,2030.626,
   0xbfae91,M.STONE,.148)),
  strip(147.715,2027.019,150.361,2038.484,0xa5947d,M.STONE,base),
  ...stoop(150.361,path,E,2.122,.653,base,2.132,.323,0xbba48d,M.STONE),
  ...stoop(134.955,2031.52,W,1.883,1.142,.4,1.72,.326),
  strip(126.681,2026.868,134.983,2036.171,0xb89d7e,M.STONE,.14),
  strip(130.757,2041.887,137.922,2049.216,0xb69c82,M.STONE,.141),
  drive(false,144.098,crossing,4.216,0xb7b1a6),
  strip(144.116,2041.687,149.678,2047.451,0xb8b1a4,M.AGGREGATE,.15),
  ...both.map(side=>strip(149.42,crossing+side*2.114-.067,162.273,crossing+side*2.114+.067,
   brick,M.BRICKWALK,.154))
 ],
 posts:[...pillars.map(([x,z])=>[x,z,.286])],
 fences:[
  [100.574,2020.146,156.026,2020.146,1.815],[100.585,2020.191,100.585,2050.423,1.764],
  [153.173,2048.041,153.173,2050.56,1.881,'cedar',0x835e46],
  [145.297,2049.278,153.12,2049.278,1.82,'clipped',0x3c612e,.615],
  [152.704,2022.407,152.704,2020.16,1.733]
 ],
 beds:[
  ...row(163.917,2026.034,164.322,2028.464,6,.476,.479,0x778f3d),
  ...row(164.317,2031.612,164.364,2037.674,12,.542,.466,0x748c38),
  ...row(164.33,2038.246,164.264,2041.213,7,.513,.411,0x758d3f),
  ...row(151.55,2032.133,151.68,2038.386,11,.657,1.264,0x42512c),
  ...row(155.07,2023.323,154.311,2028.327,9,.667,1.463,0x4d622e),
  ...row(158.971,2031.796,158.221,2038.366,9,.643,.548,0x627735),
  ...row(159.227,2027.637,155.855,2028.415,7,.647,.627,0x5d6b36),
  ...row(155.479,2040.931,146.37,2040.347,13,.774,1.179,0x4d612a),
  ...row(151.427,2047.933,145.866,2048.057,9,.644,1.201,0x4d5e2e),
  [152.824,2031.959,.626,.754,0x747b38,0xddd792],[157.41,2040.431,.852,.637,0x637336],
  [154.756,2032.132,.785,.724,0x59713e],[156.491,2021.481,1.108,1.59,0x485f31]
 ],
 barriers(g){
  for(const z of [2028.848,2031.302])g.wall(150.385,z,152.489,z,.131)
  g.wall(railLine,2031.46,railLine,2038.431,.065)
  g.wall(railLine,2038.435,147.701,2038.435,.06)
  g.wall(147.75,2027.404,150.193,2027.404,.072)
  for(const x of [131.138,136.376])for(const z of [2042.105,2048.799])g.disc(x,z,.094)
 },
 build(f,l){
  rooflines(f,l)
  porch(f,l)
  elevation(f,l)
 }
})
