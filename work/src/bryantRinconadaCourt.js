// North side of Santa Rita. At Bryant the corner is defined by the
// wide garage and two independent curb cuts on either side of a plane.
// Around the corner, only the courtyard gateway breaks the privet wall.
import {M,rng,tint,cos,sin} from './palette.js'
import {E,W,N,S,both,walls,rect,gableX,gableZ,shed,profileZ,chimney} from './bryantNeighborsRoof.js'
import {entry,lights,number,garage,vent,porchLight,reveal} from './bryantNeighborsTrim.js'
import {grass,brick,strip,slab,ribbon,row,loam,stoop} from './bryantNeighborsYard.js'
import {property} from './bryantRinconadaYard.js'
import {rolls} from './bryantApproachTile.js'

const snow=0xede3cb,roof=0xad5e46,iron=0x423c32,oak=0x674338,plank=0x64443a
const body={color:snow,roof,trim:0x754838,finish:M.TILE}
const olive=0x4a5e30,pebble=0xa39784,buff=0xcfb28b

function tiled(f,l){
 const s={...body,spring:5.721}
 gableX(f,l,{...body,inset:.303,spring:2.705},185.598,2177.181,193.006,2183.702,2.726,3.645,185.938,null)
 gableX(f,l,{...body,spring:2.99},191.451,2180.797,200.641,2187.107,2.978,3.889,191.832,null)
 rolls(f.sub(196.049,2187.107,S),l,body,9.077,2.978,.291)
 // The long T has different eave heights at its southern end.
 gableX(f,l,s,195.583,2176.946,210.871,2182.779,5.748,6.672,195.932,210.417)
 walls(f,rect(195.932,2177.392,210.417,2182.016),5.721,body,2.688)
 profileZ(f,l,s,2179.827,2189.767,null,2189.438,200.611,206.821,5.329,
  [[200.233,5.347],[204.301,6.683],[207.163,5.729]])
 walls(f,rect(200.611,2181.97,206.821,2189.438),[5.356,5.329,5.656,5.443],body,3.002)
 rolls(f.sub(200.233,2184.981,W),l,body,8.958,5.347,.329)
 chimney(f,l,196.619,2181.182,.779,.628,7.646,snow,M.STUCCO,4.071)
 const end=f.sub(195.932,2179.912,W)
 lights(end,l,0,4.809,1.154,1.315,2,2,iron)
 vent(end,l,0,6.009,.308,.211,oak)
 const back=f.sub(210.417,2179.944,E)
 lights(back,l,0,4.678,1.266,1.359,2,2,oak)
 for(const t of both)lights(f.sub(204.22,2189.438,S),l,t*1.317,4.697,1.062,1.304,2,2,iron)
 for(const x of [197.973,201.666,205.231,208.292]){
  lights(f.sub(x,2177.392,N),l,0,4.669,1.353,1.389,2,2,iron)
  if(x<206)lights(f.sub(x,2177.369,N),l,0,1.727,1.261,1.391,2,2,iron)
 }
 for(const z of [2183.51,2186.052,2188.272]){
  lights(f.sub(200.611,z,W),l,0,4.42,1.179,1.313,2,2,iron)
  lights(f.sub(206.821,z,E),l,0,4.615,1.232,1.503,2,2,iron)
 }
 // Two short roofs fill the gaps on either side of the tall volume.
 f.box(194.158,2.837,2180.218,3.514,.165,3.269,0x958574,M.ROOF)
 shed(f.sub(215.218,2179.251,E),l,body,6.085,4.991,2.746,3.526)
 rolls(f.sub(215.218,2179.251,E),l,body,6.049,2.746,.156)
 f.box(214.048,1.393,2179.222,1.759,2.607,5.336,snow,M.STUCCO,15)
 for(const z of [2177.98,2180.579])lights(f.sub(214.927,z,E),l,0,1.601,1.439,1.147,2,2,iron)
 const portal=f.sub(201.364,2192.698,S)
 gableZ(f,l,{...body,spring:2.639},198.967,2186.141,203.812,2193.007,2.664,3.459,null,2192.698)
 entry(portal,l,.397,0x77513d,plank,1.206,2.074,3)
 for(const s of both)porchLight(portal,l,s*.99,2.051)
 for(const x of [193.036,195.548,198.204])lights(f.sub(x,2186.513,S),l,0,1.771,1.691,1.594,3,2,iron)
 const tiledCourt=f.sub(199.621,2187.817,W)
 lights(tiledCourt,l,0,1.614,1.386,1.575,2,2,iron)
}

function climber(q,l,R,w,h,depth,thickness,c){
 const n=Math.round(w*(l===2?16:l?8:4))
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5),s=x/w*2
  const t=cos(12.47*s)+sin(5.83*s),y=h+.197*t
  const col=tint(c,R.b(.835,1.204))
  const k=R.b(.316,.847)
  q.b.spray(q.p(x,y,depth+.06*t),q.a,-.37,.474+k*.557,thickness*k,R.b(-1.694,1.593),
   col,M.SHRUB,[-q.v,0,q.u],.982,i%2)
  if(l&&i%4===2)q.b.spray(q.p(x,y-.23,depth+.047*t),q.a-.093,.094,.344,thickness*.793,
   R.b(-.372,.444),col,M.LEAF,[-q.v,0,q.u],.826,i%2)
 }
}

function west(f,l){
 const q=f.sub(185.938,2180.474,W)
 garage(q,l,5.049,2.338,0x5c4033,plank,0,true)
 const R=rng(32819)
 q.box(0,2.622,.157,5.861,.215,.417,0x523a32,M.PLANK)
 for(let j=0;j<13;j++)q.box((j-6)*.422,2.701,.321,.119,.142,.842,oak,M.PLANK)
 if(l){
  for(let j=0;j<24;j++)q.front((j-11.5)*.206,1.32,.088,.013,2.316,0x483126)
  for(const t of both)q.box(t*2.775,1.399,.042,.434,2.673,.161,snow,M.STUCCO)
 }
 q.front(0,3.071,.038,.194,.151,0x524033,M.PLANK)
 climber(q,l,R,5.076,2.723,.568,.711,olive)
 for(const z of [2184.628,2186.871,2188.302,2190.73,2194.994]){
  const vine=f.sub(179.633,z,W)
  const mid=[-.271,.676,.085]
  vine.pipe([0,.074,.113],mid,.037,0x83654c,M.BARK,.027,5,false)
  vine.pipe(mid,[.191,1.524,.161],.032,0x7e654b,M.BARK,.019,4,false)
  vine.pipe(mid,[-.746,1.326,.221],.034,0x765444,M.BARK,.019,5,false)
  climber(vine,l,R,1.484,1.433,.146,.719,0x60692d)
 }
 for(let j=0;j<4;j++)f.flat(179.805+j*1.76,.148,2180.753,.012,8.286,0x8b8276,M.CONCRETE)
 for(let j=0;j<3;j++)f.flat(182.385,.1487,2178.679+j*2.041,7.143,.015,0x918374,M.CONCRETE)
}

// Clay coping narrows above the rounded courtyard door. The gate
// stands about 2.4 metres inside the public sidewalk on Santa Rita.
function gate(f,l){
 const q=f.sub(197.627,2197.371,S)
 const r=.681,h=1.916,n=l===2?18:10
 reveal(q,l,2*r,h,2.742,.248,snow,r,0xd6bea0)
 for(const t of both){
  q.box(t*(r+.392),1.414,-.124,.784,2.668,.248,snow,M.STUCCO,15)
  q.box(t*(r+.036),1.046,.037,.098,1.752,.076,0xd6bea0,M.STUCCO)
 }
 q.box(0,2.788,-.118,3.083,.131,.416,0xe7cfac,M.STUCCO)
 for(let j=0;j<n;j++){
  const a=r*(2*j/n-1),b=a+2*r/n
  const up=x=>h+Math.sqrt(Math.max(0,r*r-x*x))
  const p=t=>q.p(t,up(t),-.084)
  q.b.quad(q.p(a,.143,-.084),q.p(b,.143,-.084),p(b),p(a),
   tint(0x895f45,.938+.052*(j%3)),M.MATTE,[0,0,1])
  if(l)q.front(a,(.162+up(a))/2,-.073,.011,up(a)-.167,0x4e372b,M.MATTE)
 }
 q.box(.467,1.176,-.043,.069,.332,.064,iron,M.IRON)
 q.ball(.459,1.145,.044,.048,0xb38143,M.METAL,.055,.039,6)
 for(const y of [.479,1.654])q.box(-.338,y,-.047,.656,.042,.04,iron,M.IRON)
 number(q,l,-.998,1.634,'301',iron)
 if(l)for(let j=-7;j<=7;j++)q.pipe([.209*j,2.851,.135],[.209*j,2.851,-.382],.077,roof,M.TILE,.075,6)
}
function court(f,l){
 const q=f.sub(212.259,2188.608)
 for(const t of both){
  q.box(t*3.195,1.373,1.024,.192,2.616,.192,oak,M.PLANK)
  q.box(t*3.195,1.373,-1.024,.192,2.616,.192,oak,M.PLANK)
  q.box(0,2.483,t*1.04,7.045,.129,.153,oak,M.PLANK)
 }
 for(let j=0;j<25;j++)q.box((j-12)*.273,2.615,0,.115,.139,2.513,0x82624f,M.PLANK)
 f.flat(211.415,.159,2193.262,14.683,2.684,0x438d8d,M.MILLPOND)
 for(const t of both){
  f.box(211.414,.174,2193.262+t*1.492,15.254,.084,.333,0xc0af97,M.TRAVERTINE,31)
  f.box(211.414+t*7.486,.171,2193.262,.313,.073,2.716,0xcbbba3,M.TRAVERTINE,31)
 }
 if(l){
  const R=rng(7724)
  for(let j=0;j<137;j++){
   const x=R.b(181.033,215.415)
   if(x>195.695&&x<198.711)continue
   const z=2201.384+(x-181.0)*.017+R.b(-.407,.376)
   const c=R.pick([0x8a8177,0xb1a79a,0x776f62,0xc3b69f])
   f.ball(x,.155,z,R.b(.057,.086),c,M.STONE,.049,R.b(.05,.076),4)
  }
 }
}

export const tileCourt=property({
 id:48288,extent:[178.664,2175.241,221.64,2199.729],siding:body,
 plan:[185.938,2177.516,185.938,2183.496,191.832,2183.496,191.832,2186.513,
  199.621,2186.513,199.621,2192.698,203.024,2192.698,203.024,2191.051,
  206.821,2191.051,206.821,2182.039,213.416,2182.039,213.416,2176.151,
  206.535,2176.151,206.535,2177.369,195.932,2177.369,195.932,2178.657,192.914,2178.657,192.914,2177.516],
 top:[2.706,2.682,2.96,2.995,2.755,2.655,2.763,3.32,3.297,2.861,2.884,2.997,2.788,2.753,2.743,2.863,2.726,2.696],
 access:[[176.039,2177.973,W,2.922],[176.036,2183.993,W,4.188]],
 grounds:[
  strip(179.134,2175.297,221.58,2199.229,loam,M.SOIL,.113),
  strip(178.688,2176.552,185.99,2184.948,0xc9bba5,M.AGGREGATE),
  strip(185.984,2176.544,195.931,2177.55,0xc2af95,M.AGGREGATE,.142),
  strip(184.51,2187.316,196.128,2197.591,grass,M.GRASS,.123),
  strip(206.381,2182.057,219.754,2195.711,0xc0aa8a,M.STONE,.145),
  ribbon(1.412,[197.347,2199.618,197.458,2198.433,197.627,2197.371,198.433,2195.891,
   199.927,2195.017,201.365,2194.674,201.365,2192.753],buff,M.TRAVERTINE,.149),
  ...stoop(201.364,2192.698,S,1.914,.849,.397,1.761,.307,buff,M.TRAVERTINE,.149),
  slab([181.033,2200.812,195.83,2201.048,195.83,2202.199,181.033,2201.925],pebble,M.PEBBLE,.128),
  slab([195.83,2201.048,198.629,2201.095,198.629,2202.253,195.83,2202.199],brick,M.BRICKWALK,.13),
  slab([198.629,2201.095,216.685,2201.342,216.685,2202.569,198.629,2202.253],pebble,M.PEBBLE,.128)
 ],
 fences:[
  [179.788,2175.474,213.816,2175.476,1.683,'cedar',0x885938],
  [179.837,2175.476,179.843,2176.438,1.803,'hedge',0x597136,.856],
  [179.768,2184.903,179.78,2195.351,1.083,M.STUCCO,snow,.283],
  [179.78,2195.351,180.767,2197.792,1.224,M.STUCCO,snow,.269],
  [180.767,2197.792,183.013,2198.833,1.606,M.STUCCO,snow,.266],
  [183.013,2198.833,196.724,2198.743,1.834,M.STUCCO,snow,.298],
  [182.11,2198.899,189.533,2199.018,2.161,'clipped',0x587136,.513],
  [189.533,2199.018,196.647,2199.102,1.312,'clipped',0x697e35,.557],
  [196.727,2198.743,196.656,2197.233,1.927,M.STUCCO,snow,.281],
  [196.613,2197.161,198.624,2197.161,1.417,'cedar',0x84624c,.117],
  [198.657,2197.196,198.942,2198.834,1.926,M.STUCCO,snow,.281],
  [198.941,2198.83,221.589,2198.866,1.921,M.STUCCO,snow,.278],
  [198.784,2199.101,202.231,2199.109,3.028,'clipped',0x637334,.773],
  [202.231,2199.109,206.856,2199.22,2.391,'clipped',0x61742f,.795],
  [206.856,2199.22,221.229,2199.28,1.856,'clipped',0x516732,.811],
  [221.543,2175.382,221.543,2198.876,1.904,'cedar',0x85674e],
  [213.776,2175.471,221.488,2175.37,1.768,'cedar',0x835d44]
 ],
 posts:[[209.063,2187.584,.104],[215.454,2187.584,.104],[209.063,2189.632,.104],[215.454,2189.632,.104]],
 barriers(g){g.poly(rect(204.07,2191.899,218.759,2194.64))},
 beds:[
  ...row(180.276,2175.825,185.531,2175.849,7,.986,2.091,0x596533),
  ...row(179.404,2185.854,179.401,2195.678,7,.693,.529,0x40552a),
  ...row(180.648,2185.152,180.681,2196.982,7,1.734,2.576,0x516d2e),
  ...row(181.164,2184.877,185.243,2184.639,5,.947,1.452,0x496936),
  ...row(180.636,2193.717,181.555,2197.595,3,1.721,3.587,0x435733),
  ...row(181.262,2198.542,186.449,2198.911,5,1.365,2.385,0x5d7436),
  ...row(185.632,2198.766,193.61,2198.663,11,1.133,2.316,olive),
  ...row(184.33,2197.53,195.968,2197.606,8,1.298,3.178,0x475e29),
  ...row(193.611,2198.786,196.225,2198.86,3,.897,1.266,0x506435),
  ...row(199.417,2198.423,203.982,2198.51,5,1.153,2.941,0x687a36),
  ...row(204.537,2198.57,220.976,2198.279,15,1.403,2.419,0x557233),
  ...row(220.376,2176.684,220.164,2197.273,11,1.138,1.751,0x4d6934),
  ...row(182.334,2187.272,190.672,2187.271,5,1.187,2.161),
  ...row(191.379,2187.542,198.584,2187.536,5,.971,1.067),
  [197.216,2195.679,.942,1.726,olive],[195.982,2195.437,.867,1.803,olive],
  [195.684,2197.342,1.249,2.881,0x44512d],[212.876,2175.682,1.018,1.321]
 ],
 build(f,l){
  tiled(f,l)
  west(f,l)
  gate(f,l)
  court(f,l)
 }
})
