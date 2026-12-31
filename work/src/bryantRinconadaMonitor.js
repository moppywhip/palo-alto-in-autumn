// A long tiled house around an open court. The small monitor above
// the garage sits in front of a taller ridge running north–south.
import {M,pi,rng,sin,cos,tint} from './palette.js'
import {W,E,S,N,both,rect,walls,gableX,gableZ,hipX,hipZ,ridge} from './bryantNeighborsRoof.js'
import {lights,entry,garage,porchLight,number,cream,iron,white,drain} from './bryantNeighborsTrim.js'
import {strip,row,ribbon,loam,grass,stoop,slab} from './bryantNeighborsYard.js'
import {parked,rolls} from './bryantApproachTile.js'
import {property,drive} from './bryantRinconadaYard.js'
import {lily} from './bryantRinconadaLily.js'

const chalk=0xe5d7bc,walnut=0x795038,slate=0x615344,brick=0xb47755
const villa={color:chalk,roof:0xb5603b,trim:0xd6c4a3,finish:M.TILE,gutter:0x9d7352}
const plan=[185.652,2043.476,185.652,2050.048,193.786,2050.048,193.786,2052.949,
 192.342,2052.949,192.342,2053.635,187.349,2053.635,187.349,2061.921,
 188.627,2061.921,188.627,2062.646,191.812,2062.646,191.812,2061.974,
 192.94,2061.974,192.94,2063.086,197.114,2063.086,197.114,2062.069,
 200.661,2062.069,200.661,2055.693,203.789,2055.693,203.789,2054.92,
 213.73,2054.92,213.73,2053.893,217.819,2053.893,217.819,2048.844,
 224.208,2048.844,224.208,2052.472,226.388,2052.472,226.388,2053.218,
 228.665,2053.218,228.665,2052.472,231.162,2052.472,231.162,2053.166,
 233.481,2053.166,233.481,2052.249,234.595,2052.249,234.595,2044.183,
 222.154,2044.183,222.154,2043.415,217.989,2043.415,217.989,2044.469,
 200.853,2044.469,200.853,2043.476]
const heights=[2.392,2.386,3.501,3.693,3.644,3.442,3.424,3.315,
 3.278,3.256,3.272,3.238,3.17,3.174,3.169,3.173,3.211,2.349,2.36,2.62,2.57,
 2.608,2.589,2.724,2.702,2.831,2.833,2.81,2.822,2.806,2.811,2.813,2.823,2.829,
 2.678,2.733,2.712,2.721,2.71,2.862,2.674,2.411]

// The high wing rises behind the broad, low front gable. The
// opaque chimney in front has a wide cap and a much narrower throat.
function tallWing(f,l){
 const inset={...villa,inset:.199}
 walls(f,rect(192.566,2052.707,197.045,2063.12),5.693,inset,2.83)
 gableZ(f,l,inset,192.431,2052.377,197.392,2063.312,5.637,6.437,2052.707,2063.12)
 // A small upper return faces the entry arch.
 walls(f,rect(191.942,2052.822,192.791,2054.791),5.851,villa,3.28)
 hipX(f,l,villa,191.664,2052.589,194.671,2055.025,5.792,6.341,1.441,.219)
 lights(f.sub(191.942,2053.777,W),l,0,4.872,1.043,1.243,2,3,cream)
 const y=5.303
 for(const z of [2054.193,2057.532,2060.771]){
  lights(f.sub(192.566,z,W),l,0,y-.291,1.388,.821,2,3,cream)
  lights(f.sub(197.045,z,E),l,0,y-.543,1.363,1.221,2,3,cream)
 }
 const q=f.sub(187.327,2057.598,W)
 q.box(0,1.967,0,1.575,3.791,.973,0xe6d9bd,M.STUCCO,15)
 const levels=[[3.862,.787,.481],[4.468,.557,.394],[5.177,.477,.361],[5.721,.562,.451],[5.826,.653,.53]]
 for(let k=1;k<levels.length;k++){
  const ring=([h,u,v])=>[[-u,h,v],[u,h,v],[u,h,-v],[-u,h,-v]].map(p=>q.p(...p))
  const a=ring(levels[k-1]),b=ring(levels[k])
  for(let i=0;i<4;i++){
   const j=(i+1)%4
   q.b.quad(a[i],a[j],b[j],b[i],0xe4d7bb,M.STUCCO)
  }
 }
 q.box(0,5.886,0,1.369,.122,1.139,cream,M.STUCCO)
 q.box(0,6.054,0,1.084,.222,.839,slate,M.IRON,15)
 q.box(0,6.196,0,1.306,.118,1.029,0xb7a688,M.CONCRETE)
 if(l)for(const t of both)q.box(t*.468,6.054,.423,.094,.233,.135,chalk,M.STUCCO)
}
function tileWork(f,l){
 hipX(f,l,villa,185.294,2043.122,201.252,2050.373,2.298,3.456,3.739,3.299)
 rolls(f.sub(185.294,2046.752,W),l,villa,7.195,2.283,.31)
 const monitor={...villa,trim:0xe4d4b4,inset:.109,roof:0xa95737}
 walls(f,rect(191.684,2046.275,201.098,2047.974),4.096,monitor,2.912)
 gableX(f,l,monitor,191.466,2046.12,201.386,2048.106,4.036,4.361,191.684,201.098)
 const q=f.sub(191.684,2047.119,W)
 q.front(0,3.797,.009,.734,.369,0x36392b,M.IRON)
 if(l)for(let i=0;i<6;i++)q.box(0,3.66+i*.062,.026,.731,.037,.087,slate,M.PLANK)
 // The southern gable continues from the high wing to the chimney.
 gableX(f,l,{...villa,inset:.367},186.999,2053.239,194.134,2062.329,3.182,4.553,187.349,null)
 hipX(f,l,villa,188.215,2060.014,192.162,2062.961,3.13,3.719,1.438,1.421)
 hipX(f,l,villa,192.437,2052.403,201.112,2062.468,3.059,4.458,3.231,2.169)
 hipZ(f,l,villa,195.407,2047.047,201.279,2056.549,3.049,3.975,2.388,1.793)
 // The central spine drops considerably lower on its garden side.
 const hall={...villa,roof:0xb77454}
 hipX(f,l,hall,193.964,2043.124,214.541,2055.867,2.252,4.369,4.681,6.172)
 hipZ(f,l,hall,210.826,2044.24,219.161,2054.689,2.344,3.492,2.433,1.354)
 hipX(f,l,hall,212.817,2043.078,227.686,2049.422,2.554,3.513,3.451,2.651)
 hipX(f,l,hall,223.796,2043.696,235.035,2053.336,2.644,4.132,3.519,2.851)
 tallWing(f,l)
}
function elevations(f,l){
 const shop=f.sub(185.652,2046.748,W)
 garage(shop,l,5.071,2.012,0xe7e5da,0xdfd8c6,0,true)
 shop.box(0,2.264,.084,5.535,.117,.198,white,M.STUCCO)
 for(const u of both)drain(shop,l,u*3.103,2.321,0x9d8e77)
 const base=f.sub(187.349,2057.771,W)
 lights(base,l,2.381,1.677,.837,1.289,2,3,cream)
 base.box(2.381,.956,.133,1.032,.079,.268,0xc49c78,M.STUCCO)
 for(const [z,list]of [[2062.646,[190.267]],[2063.086,[195.024]],[2062.069,[198.891]],
  [2054.92,[205.453,208.158,211.714]],[2053.893,[215.799]],[2048.844,[219.434,222.375]],
  [2053.218,[227.518]],[2053.166,[232.321]]]){
  for(const x of list)lights(f.sub(x,z,S),l,0,1.466,x===195.024?2.31:1.67,1.211,2,3,cream)
 }
 for(const x of [188.817,192.422,196.669,199.754,203.432,206.913,210.484,214.624,217.002,226.54,230.217,232.743]){
  const z=x<201?2043.476:x<218?2044.469:2044.183
  lights(f.sub(x,z,N),l,0,1.531,1.314,.922,2,2,cream)
 }
 const rear=f.sub(234.595,2048.433,E)
 entry(rear,l,.171,walnut,cream,1.265,2.121,3)
 for(const u of both)lights(rear,l,u*2.721,1.463,1.757,1.428,2,3,cream)
 // The long gallery returns toward the sheltered court.
 const garden=f.sub(200.661,2058.739,E)
 entry(garden,l,.149,walnut,cream,1.227,2.145,3)
 for(const side of both){
  lights(garden,l,side*1.867,1.451,1.593,1.506,2,3,cream)
  garden.box(side*1.867,.633,.116,1.869,.083,.238,0xba956d,M.STONE)
 }
 porchLight(garden,l,.891,2.063)
 const hall=f.sub(193.786,2051.672,W)
 entry(hall,l,.431,0x5d3e29,0xbd946b,1.14,2.151,1)
 for(const t of both)porchLight(hall,l,t*1.112,2.017)
 // A low vaulted breezeway sits between the garage and the tower.
 const passage=f.sub(190.981,2051.726,W)
 for(const t of both){
  passage.box(t*1.394,1.438,0,.298,2.646,.346,chalk,M.STUCCO,15)
  passage.box(t*1.39,2.641,0,.357,.173,.426,cream,M.STUCCO)
 }
 for(let j=0;j<16;j++){
  const p=k=>[-1.394*cos(pi*k/16),2.67+.436*sin(pi*k/16),0]
  passage.beam(p(j),p(j+1),.251,.278,chalk,M.STUCCO)
 }
 gableX(f,l,villa,190.574,2050.032,194.049,2053.424,2.956,3.537,190.981,null)
}

function wicket(f,l){
 const q=f.sub(187.829,2051.739,W)
 const black=0x3c3532
 for(const s of both){
  q.box(s*.911,1.081,0,.425,1.89,.482,chalk,M.STUCCO,15)
  q.box(s*.912,2.012,0,.477,.093,.538,cream,M.STUCCO)
  q.box(s*.911,2.092,0,.524,.072,.596,0xcc916a,M.STONE)
  porchLight(q.sub(0,.222),l,s*.911,1.627,iron)
 }
 number(q.sub(0,.114),l,-.911,1.238,1955,0x4e4037)
 for(const y of [.269,.564,1.691])q.box(0,y,.042,1.425,.029,.054,black,M.IRON)
 for(let i=-6;i<=6;i++){
  const x=i*.107,y=2.346-.585*(x/.716)**2
  q.box(x,(y+.193)/2,.043,.019,y-.193,.023,black,M.IRON)
  if(i!==6)q.beam([x,y-.124,.043],[x+.107,2.222-.585*((x+.107)/.716)**2,.043],.027,.038,iron,M.IRON)
  if(l){
   q.pole(x,.046,y-.008,.095,.025,black,M.IRON,.001,4)
   if(i%2===0)continue
   // Open scrolls between the pickets, mirrored around the centre.
   const shape=j=>[x+.103*cos(j*pi/6),.981+.215*sin(j*pi/6),.054]
   for(let j=0;j<12;j++)q.beam(shape(j),shape(j+1),.019,.021,iron,M.IRON)
   for(const s of both){
    const curl=j=>[x+s*(.053-.048*cos(j*.863)),1.192+.029*j+.086*sin(j*.863),.061]
    for(let j=0;j<7;j++)q.beam(curl(j),curl(j+1),.017,.02,iron,M.IRON)
   }
  }
 }
}
const pergola=[]
for(const x of [201.942,206.759,211.669])for(const z of [2060.588,2063.773])pergola.push([x,z,.123])
function trellis(f,l){
 const cedar=0xb89971
 for(const [x,z]of pergola)f.box(x,1.307,z,.194,2.397,.179,cedar,M.PLANK,15)
 for(const z of [2060.588,2063.773])f.box(206.876,2.41,z,10.885,.206,.153,cedar,M.PLANK)
 for(let i=0;i<19;i++)f.box(201.629+i*.582,2.529,2062.164,.088,.126,3.993,0xcbb793,M.PLANK)
 if(!l)return
 const R=rng(24377)
 for(let i=0;i<82;i++){
  const x=R.b(202.419,210.947),z=R.b(2060.841,2063.811),y=R.b(2.507,2.927)
  f.b.spray([x,y,z],R.b(0,pi),R.b(-1.476,-.181),1.15,.862,R.b(-1.096,1.32),
   tint(0x717638,R.b(.742,1.293)),M.SHRUB,[0,1,0],1,i%2)
 }
}
function garden(f,l){
 const R=rng(113478)
 for(let i=0;i<24;i++){
  const x=i<16?R.b(183.689,186.341):R.b(179.387,182.157)
  const z=i<16?R.b(2054.553,2061.371):R.b(2049.985,2050.419)
  lily(f,l,x,z,R.b(.243,.551),R.b(.312,.693),tint(0x486527,R.b(.799,1.313)),i%6===0)
 }
}
const cars=parked([181.914,2045.278,S-.012,0,0xf1f0ed,.146],[182.354,2048.187,S+.031,6,0xa1a7aa,.146])
const paving=0xc7ae90
const water=[244.27,2045.636,244.27,2059.317,249.837,2059.317,249.837,2056.714,
 250.241,2055.629,250.591,2054.72,250.841,2053.582,250.958,2052.63,250.799,2051.185,
 250.219,2049.162,249.788,2048.515,249.788,2045.636]

export const monitor=property({
 id:47854,extent:[178.741,2042.025,255.15,2064.442],siding:villa,plan,top:heights,
 grounds:[
  strip(178.813,2042.076,255.071,2064.455,loam,M.SOIL,.111),
  strip(178.765,2051.669,186.61,2064.42,grass,M.GRASS,.123),
  strip(178.86,2049.661,183.746,2051.673,grass,M.GRASS,.122),
  strip(176.084,2050.48,177.253,2064.205,0x849146,M.GRASS,.122),
  drive(true,185.681,2046.748,5.565,paving),
  ...[179.844,182.581,185.382].map(x=>strip(x,2043.97,x+.149,2049.516,brick,M.BRICKWALK,.15)),
  ...[2043.734,2049.563].map(z=>strip(178.827,z,185.674,z+.216,brick,M.BRICKWALK,.149)),
  ribbon(1.43,[178.677,2053.163,180.373,2052.942,182.479,2052.311,184.056,2051.921,
   185.652,2051.749,187.939,2051.743,193.791,2051.715],brick,M.BRICKWALK,.152),
  ...stoop(193.786,2051.672,W,2.724,2.164,.431,2.302,.316,0xa36849,M.BRICKWALK,.152),
  strip(200.607,2054.887,217.774,2063.988,0xb78d6e,M.TRAVERTINE,.142),
  strip(216.791,2054.039,235.007,2063.674,0x708b43,M.GRASS,.121),
  strip(234.353,2045.293,243.333,2051.384,0xceae8c,M.TRAVERTINE,.144),
  strip(235.327,2051.279,242.866,2063.964,0x7b8e45,M.GRASS,.12),
  strip(241.977,2043.417,251.952,2061.413,0xcaba96,M.TRAVERTINE,.136),
  slab(water,0x528b90,M.CREEK_WATER,.138)
 ],
 fences:[
  [178.883,2043.33,185.642,2043.352,.731,M.STUCCO,0xe2c6a8,.193],
  [179.63,2042.086,255.058,2042.086,1.831,'cedar',0x91684b],
  [255.066,2042.105,255.068,2064.372,1.817,'cedar',0x87624d],
  [248.355,2064.363,255.063,2064.365,1.782,'cedar',0x886345],
  [187.826,2050.029,187.826,2050.689,1.634,M.STUCCO,chalk,.246],
  [187.819,2052.782,187.823,2053.637,1.647,M.STUCCO,chalk,.248],
  [183.517,2061.289,187.412,2061.477,.94,M.STUCCO,0xd9c6a8,.219]
 ],
 beds:[
  ...row(179.754,2042.787,185.213,2042.761,5,.964,1.487,0x87a344),
  ...row(179.677,2050.23,183.718,2050.368,5,.606,.672,0x627835),
  ...row(184.791,2050.103,186.515,2050.453,3,.555,.676,0x859243),
  [184.176,2050.443,.674,1.828,0x84903a],[186.657,2050.452,.579,1.294,0x455e26],
  ...row(181.978,2053.34,185.919,2052.988,6,.489,.439,0x637c3d),
  ...row(184.933,2054.405,186.088,2057.067,4,.969,1.832,0x537136),
  ...row(184.211,2058.152,185.52,2061.012,4,.864,1.589,0x5c732f),
  [186.51,2058.741,.779,1.438,0x466633],[184.941,2055.464,.734,1.44,0x45552d],
  ...row(181.146,2061.223,183.237,2061.185,5,.473,.552,0x617931),
  ...row(184.102,2062.495,191.634,2063.739,6,.835,1.627,0x487132),
  ...row(195.132,2063.814,200.648,2063.688,5,.778,1.184,0x425628),
  ...row(201.442,2043.036,234.337,2043.023,14,1.141,2.408,0x466127),
  ...row(238.141,2043.072,252.836,2043.097,7,.878,1.751,0x5e7333),
  ...row(253.743,2044.331,253.747,2063.561,9,1.191,1.964,0x4b5e32),
  ...row(216.914,2063.411,251.786,2063.311,15,1.201,1.958,0x486226)
 ],
 posts:[...pergola,[187.826,2050.828,.27],[187.826,2052.65,.27],[190.981,2050.332,.188],[190.981,2053.12,.188]],
 extra:cars.extra,
 barriers(g){
  cars.barriers(g)
  g.poly(water)
  g.wall(187.829,2050.839,187.829,2052.628,.069)
  g.wall(186.902,2056.832,186.902,2058.354,.093)
 },
 build(f,l){
  tileWork(f,l)
  elevations(f,l)
  wicket(f,l)
  trellis(f,l)
  garden(f,l)
 }
})
