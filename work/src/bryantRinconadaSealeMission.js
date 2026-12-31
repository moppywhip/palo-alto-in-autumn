// 1836 Bryant. Four short tile pitches run into a broad flat deck.
// The single-storey roof terrace and the tall stack are to the east.
import {M} from './palette.js'
import {N,S,E,W,both,rect,walls,profileZ,shed} from './bryantNeighborsRoof.js'
import {entry,number,lights,garage,porchLight,drain} from './bryantNeighborsTrim.js'
import {property,drive} from './bryantRinconadaYard.js'
import {loam,brick,strip,stoop,ribbon,row} from './bryantNeighborsYard.js'
import {cart} from './eastHomeParts.js'
import {lily} from './bryantRinconadaLily.js'

const color=0xe9deca,roof=0xb86b4d,trim=0xb3896a,iron=0x403a35
const spec={color,roof,trim,finish:M.TILE,skirt:.275,foundation:0xa78e74}
const plan=[135.163,1897.432,135.163,1906.159,148.764,1906.159,148.764,1906.967,
 155.348,1906.967,155.348,1900.991,153.028,1900.991,153.028,1897.283,
 150.941,1897.283,150.941,1897.434]
const wing=[148.617,1897.375,148.617,1906.932,155.325,1906.932,155.325,1901.025,153.011,1901.025,153.011,1897.375]
function tiledDeck(f,l){
 const low=rect(134.689,1897.081,149.338,1906.276)
 const high=rect(136.238,1898.517,147.979,1905.097)
 walls(f,rect(135.168,1897.434,148.854,1906.154),6.009,spec,3.835)
 for(let i=0;i<8;i+=2){
  const j=(i+2)%8,p=[low[i],5.883,low[i+1]],q=[low[j],5.883,low[j+1]]
  const a=[high[i],6.879,high[i+1]],b=[high[j],6.879,high[j+1]]
  const width=Math.hypot(q[0]-p[0],q[2]-p[2]),depth=Math.hypot(a[0]-p[0],a[2]-p[2],.996)
  const project=([x,y,z])=>((x-p[0])*(q[0]-p[0])+(z-p[2])*(q[2]-p[2]))/width
  for(const [r,s,t,y]of [[p,q,b,0],[b,a,p,1]]){
   f.b.tri(f.p(...r),f.p(...s),f.p(...t),roof,M.TILE,null,
    [project(r),depth*y,project(s),depth*y,project(t),depth*(1-y)].map(v=>v/2.117))
  }
  f.pipe(p,a,.095,0xc17a55,M.TILE,.095,7,false)
  f.beam([p[0],5.811,p[2]],[q[0],5.811,q[2]],.153,.123,0x8a634b,M.PLANK)
  f.beam(a,b,.084,.164,trim,M.TILE)
  if(l===2){
   const n=Math.round(width/.232)
   for(let k=0;k<n;k++){
    const u=(k+.5)/n
    const x=p[0]+(q[0]-p[0])*u,z=p[2]+(q[2]-p[2])*u
    f.pipe([x,5.902,z],[x+.186*(q[2]-p[2])/width,6.006,z-.186*(q[0]-p[0])/width],
     .071,0xc47f5c,M.TILE,.068,6,true)
   }
  }
 }
 f.b.poly([high],6.87,0xaa9883,M.ROOF)
 f.box(142.027,5.797,1901.676,14.591,.073,9.137,0xb29f84,M.PLANK,47)
 f.b.poly([wing],3.833,0xbaaca0,M.ROOF)
 for(let i=2;i<wing.length;i+=2){
  const j=(i+2)%wing.length
  f.beam([wing[i],3.819,wing[i+1]],[wing[j],3.819,wing[j+1]],.261,.171,color,M.STUCCO)
 }
 f.box(141.213,7.071,1900.578,.469,.529,.476,0xcfbca7,M.STUCCO,31)
 f.box(141.213,7.399,1900.578,.564,.134,.564,0x796556,M.METAL,31)
 const u=155.518,v=1904.299
 f.box(u,2.637,v,.944,5.112,1.739,color,M.STUCCO,15)
 f.box(u,5.184,v,.995,.22,1.808,0xe3d1b8,M.STUCCO,31)
 f.box(u,5.323,v,1.019,.068,1.843,0xbca98d,M.CONCRETE,31)
 for(const j of both){
  f.pole(u,v+.466*j,5.319,.281,.151,0xa07a52,M.TILE,.164,10)
  f.pole(u,v+.466*j,5.548,.081,.192,0xa46e4c,M.TILE,.194,10)
 }
 shed(f.sub(146.881,1907.63,S),l,spec,3.667,1.636,2.623,3.237)
}

// The painted rail has paired diagonal bars and short verticals
// along each return above the full-height casement windows.
const bone=0xcbc8b8
function gallery(f,l){
 for(const [x,z,a,w]of [[155.215,1906.064,E,1.607],[155.215,1902.251,E,2.386],[154.107,1901.097,N,2.137],
  [153.013,1899.092,E,3.635],[151.038,1897.484,N,3.881],[151.997,1906.828,S,6.508]]){
  const q=f.sub(x,z,a),n=Math.ceil(w/.437)
  for(const y of [3.986,4.498])q.box(0,y,0,w,.039,.061,bone,M.IRON)
  for(let j=0;j<=n;j++){
   const u=w*(j/n-.5)
   q.box(u,4.185,0,.031,.679,.036,bone,M.IRON)
   if(l&&j<n)for(const s of both)q.beam([u,4.241+.216*s,0],[u+w/n,4.241-.216*s,0],.019,.024,bone,M.IRON)
  }
 }
}
function lattice(q,l,w,h,y,n=3){
 q.front(0,y,.014,w,h,0xb1a693,M.GLASS)
 for(const j of both){
  q.box(0,y+j*h*.5,.047,w+.086,.056,.066,iron,M.METAL,29)
  q.box(w*j*.5,y,.047,.06,h+.048,.066,iron,M.METAL,29)
 }
 const count=h>2?7:4
 if(l){
  for(let i=1;i<n;i++)q.box(w*(i/n-.5),y,.04,.025,h,.026,iron,M.IRON,29)
  for(let i=1;i<count;i++)q.box(0,y+h*(i/count-.5),.052,w,.023,.024,iron,M.IRON,29)
 }
 q.box(0,y-h/2-.064,.063,w+.113,.082,.158,0xa5886e,M.CONCRETE,31)
}
const entryZ=1898.192
function facades(f,l){
 for(const z of [1902.294,1906.024])lattice(f.sub(155.351,z,E),l,.947,2.479,1.943)
 for(const x of [151.285,154.058])lattice(f.sub(x,1906.971,S),l,1.161,2.198,1.931)
 lattice(f.sub(153.032,1899.926,E),l,1.947,1.932,1.653,5)
 const q=f.sub(153.033,entryZ,E)
 entry(q,l,.316,0x613d2f,0x775641,.978,2.23,3)
 number(q,l,.737,1.588,'1836',iron)
 porchLight(q,l,-.73,2.204,iron)
 shed(f.sub(153.766,1899.873,E),l,spec,2.319,.789,2.706,3.074)
 if(l)for(let i=-5;i<=5;i++){
  const z=1899.873+.209*i
  f.pipe([153.812,2.714,z],[153.019,3.103,z],.085,0xc07953,M.TILE,.079,7,true)
 }
 for(const z of [1899.157,1901.859,1904.722])lattice(f.sub(148.862,z,E),l,1.756,1.37,4.906,4)
 for(const x of [136.896,140.223,143.197,146.573]){
  lattice(f.sub(x,1897.428,N),l,1.419,1.317,4.953)
  lattice(f.sub(x,1906.168,S),l,1.476,1.311,4.954)
  lights(f.sub(x,1897.428,N),l,0,1.755,1.449,1.476,2,2,iron)
  lights(f.sub(x,1906.166,S),l,0,1.768,1.564,1.532,2,2,iron)
 }
 for(const z of [1899.684,1903.764]){
  lattice(f.sub(135.157,z,W),l,1.531,1.35,4.975)
  lattice(f.sub(135.157,z,W),l,1.781,1.964,1.815)
 }
 drain(f.sub(148.857,1906.163,S),l,-.361,5.766,0x866850)
 gallery(f,l)
}

// The two-leaf iron gate crosses the brick drive behind a clipped
// hedge. The garden path enters separately, near the north boundary.
const driveZ=1908.572
const ground=[
 strip(115.754,1895.221,162.357,1910.303,0x818549,M.GRASS,.119),
 strip(153.064,1895.188,162.363,1907.232,loam,M.SOIL,.121),
 strip(163.974,1895.236,165.043,1906.705,0x76563c,M.SOIL,.123),
 strip(155.278,1901.141,157.536,1906.999,0x58452e,M.SOIL,.126),
 strip(156.029,1899.879,160.125,1905.891,0xb17052,M.BRICKWALK,.139),
 ribbon(1.166,[162.467,1896.582,159.991,1896.574,158.473,1896.941,157.048,1897.968,155.843,entryZ,153.063,entryZ],
  0x9c6042,M.BRICKWALK,.149),
 ...stoop(153.038,entryZ,E,1.53,1.234,.316,1.396,.323,brick,M.BRICKWALK,.149),
 drive(false,122.481,driveZ,2.846,0xa16045,M.BRICKWALK),
 strip(115.753,1902.723,122.481,1909.891,0x8a7562,M.AGGREGATE,.146),
 strip(128.846,1900.604,130.518,1903.175,0xb79170,M.AGGREGATE),
 strip(130.515,1901.569,135.166,1903.178,0xb27350,M.BRICKWALK,.148)
]
const fence=[
 [159.712,1907.292,159.712,1909.992,.914,'iron',iron,.059],
 [159.812,1907.208,162.226,1907.213,.661,'clipped',0x546330,.35],
 [160.168,1907.004,160.168,1897.745,.806,'clipped',0x555c2b,.378],
 [160.096,1897.712,159.623,1897.702,.828,'clipped',0x53622e,.378],
 [154.098,1896.166,157.035,1896.166,1.776,'cedar',0x8e6842,.113],
 [155.719,1910.154,162.189,1910.154,1.723,'hedge',0x455624,.296],
 [116.135,1910.255,155.601,1910.255,1.856,'cedar',0x875432,.113],
 [105.884,1895.331,136.508,1895.331,1.757,'cedar',0x825836,.103]
]
const bins=[[165.741,1906.111,0x355442,1.004],[165.699,1905.237,0x363633,.791],[165.737,1904.061,0x365f88,.941]]
const beds=[
 ...row(160.812,1898.123,160.829,1906.997,7,.361,.471,0x57672d),
 ...row(159.947,1909.961,162.099,1909.961,4,.383,2.717,0x3c5d2b),
 ...row(153.554,1899.003,153.624,1900.942,3,.531,.66,0x8c922b),
 ...row(156.418,1901.077,156.449,1906.547,5,.359,.586,0x77863a,0xe9d4a3),
 [156.339,1904.276,.366,1.263,0x655136,0xba7163],[159.033,1895.743,.687,1.131],
 [155.597,1900.256,.689,.724,0x7a923a],[156.635,1906.372,.478,.951,0x7b8a32],
 [155.975,1901.375,.553,1.024,0x67762b],[153.162,1909.991,.294,1.778,0x385528]
]
export const mission=property({
 id:50354,plan,top:3.837,siding:spec,extent:[101.148,1895.155,165.101,1910.35],
 grounds:ground,beds,fences:fence,posts:bins.map(([x,z])=>[x,z,.325]),
 barriers(g){g.poly(rect(155.348,1903.417,155.984,1905.164))},
 build(f,l){
  tiledDeck(f,l)
  facades(f,l)
  for(const [x,z,c,h]of bins)cart(f.sub(x,z,E,-.133),l,c,h)
  for(const z of [1895.403,1896.921,1898.672,1899.153,1899.678,1902.542,1903.095,1905.675,1906.261])
   lily(f,l,164.459,z,.391,.45,0x4b652f)
  for(const [x,z]of [[155.906,1900.059],[156.562,1900.631],[159.234,1897.713]])
   lily(f,l,x,z,.619,1.114,0x587132,true)
  for(const z of [1907.172,1910.003]){
   f.box(159.705,.634,z,.104,1.046,.092,iron,M.IRON,31)
   f.ball(159.705,1.176,z,.071,0x806f51,M.IRON,.072,.071,7)
  }
 }
})
export const missionOutbuilding=property({
 id:50355,plan:[124.794,1895.913,124.794,1899.712,128.945,1899.712,128.945,1900.602,
  130.493,1900.602,130.493,1899.712,132.744,1899.712,132.744,1895.913],
 top:[2.796,2.755,2.67,2.693,2.696,2.741,3.04,2.748],siding:spec,
 extent:[124.071,1895.276,133.307,1901.224],
 build(f,l){
  const t={...spec,roof:0x816b55,trim:0xbaa489,finish:M.ROOF}
  profileZ(f,l,t,1895.628,1899.948,1895.911,1899.714,124.794,132.744,2.756,
   [[124.261,2.647],[129.538,3.391],[132.986,2.993]])
  shed(f.sub(129.697,1900.788,S),l,t,1.931,1.269,2.671,3.134)
  entry(f.sub(129.697,1900.606,S),l,.165,0x79533d,iron,.872,1.966,2)
  lights(f.sub(126.583,1899.718,S),l,0,1.591,1.492,1.161,2,2,iron)
 }
})
export const missionGarage=property({
 id:50362,plan:rect(107.173,1902.473,115.762,1910.233),
 top:[2.269,2.27,2.937,2.27],siding:spec,extent:[106.647,1902.042,116.273,1910.256],
 build(f,l){
  profileZ(f,l,{...spec,roof:0x8b8070,finish:M.ROOF},1902.171,1910.271,1902.467,1910.237,
   107.173,115.762,2.268,[[106.843,2.371],[116.072,3.008]])
  for(const z of [1904.531,1908.191])garage(f.sub(115.766,z,E),l,2.973,2.113,0x8b6245,0x794831,3)
  for(const x of [109.363,113.181])lights(f.sub(x,1902.468,N),l,0,1.63,1.616,.81,2,2,iron)
 }
})
