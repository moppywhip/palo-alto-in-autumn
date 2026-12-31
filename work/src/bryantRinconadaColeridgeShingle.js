// 301 Lowell. Three unequal peaks and a veranda face the side street.
// The two projecting cross gables and the garage face Bryant.
import {M,rng} from './palette.js'
import {E,N,S,W,both,rect,walls,hipX,gableX,gableZ,shed} from './bryantNeighborsRoof.js'
import {lights,entry,garage,column,drain,porchLight,number} from './bryantNeighborsTrim.js'
import {row,loam,strip,ribbon,stoop} from './bryantNeighborsYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {solar} from './bryantNeighborsNorth.js'
import {post,sag} from './lineHardware.js'
import {property} from './bryantRinconadaYard.js'
import {drive,verge} from './bryantRinconadaColeridge.js'

const shingles=0x87715f,ivory=0xe2d8bf,shade=0x6e5745,roof=0x635a52,glazing=0x667573
const paint={color:shingles,material:M.SHAKE,trim:0x6a513f,roof,skirt:.614,foundation:0x805a45}
const door=193.928,front=1662.578,veranda=1665.459
const plan=[186.081,1646.319,186.081,1663.451,187.861,1663.451,187.861,front,
 198.973,front,198.973,veranda,200.238,veranda,200.238,1658.738,207.113,1658.738,
 207.113,1650.893,200.224,1650.893,200.224,1649.272,197.888,1649.272,197.888,1645.64,
 191.788,1645.64,191.788,1649.265,189.552,1649.265,189.552,1646.319]
const heights=[3.691,3.591,4.017,4.267,3.561,3.543,3.557,2.216,2.231,2.214,3.726,3.775,3.545,3.495,3.578,3.841,3.545,3.681]
function bracedPeak(q,l,d,peak,eave){
 const p=q.sub(0,.097)
 for(const s of both){
  const rise=(peak-eave)*.328
  const x=s*d*.661,y=eave+rise-.129
  p.box(x,y-.37,.19,.137,.182,.672,shade,M.PLANK)
  p.box(x,y-.429,-.029,.138,.846,.119,ivory,M.PLANK)
  p.beam([x,y-.746,-.028],[x,y-.277,.401],.098,.128,ivory,M.PLANK)
  if(!l)continue
  p.beam([x,y-.72,-.027],[x+s*.532,y-.217,-.027],.084,.098,ivory,M.PLANK)
  p.box(x,y-.367,.529,.124,.147,.032,0x8b705a,M.PLANK)
  for(let i=0;i<4;i++){
   const u=s*d*(i+.42)/4
   p.box(u,peak-(peak-eave)*Math.abs(u)/d-.218,.161,.089,.12,.55,shade,M.PLANK)
  }
 }
 p.box(0,peak-.276,.204,.142,.152,.627,shade,M.PLANK)
}
function shingleRoof(f,l){
 const upper=[186.962,1649.274,186.962,front,191.961,front,191.961,1664.219,
  195.915,1664.219,195.915,front,200.35,front,200.35,1649.274]
 walls(f,upper,6.702,paint,3.312)
 const main={...paint,spring:6.64,inset:.475}
 for(const [x,h,d,y]of [[190.087,7.87,3.682,6.669],[197.829,7.892,3.725,6.681],[193.941,7.675,2.387,6.918]]){
  const center=x===193.941,Z=center?1664.774:1663.115,wall=center?1664.219:front
  gableZ(f,l,main,x-d,1648.698,x+d,Z,y,h,1649.274,wall)
  const q=f.sub(x,wall+.003)
  bracedPeak(q,l,d,h,y)
  lights(q,l,0,5.642,center?1.846:2.136,1.527,2,2,ivory,0,glazing)
  if(!center)lights(f.sub(x,1649.27,N),l,0,5.609,2.214,1.48,2,2,ivory)
  if(!l)continue
  const hood=f.sub(x,wall+.484)
  shed(hood,l,paint,center?2.226:2.515,.491,6.468,6.573)
  for(const s of both)hood.beam([s*.794,6.159,-.417],[s*.794,6.351,-.143],.077,.089,ivory,M.PLANK)
 }
 for(const [z,D,h]of [[1652.468,2.898,7.628],[1660.141,2.863,7.601]]){
  gableX(f,l,{...main,inset:.437},186.235,z-D,201.653,z+D,6.71,h,186.962,200.35)
  for(const [x,a]of [[186.959,W],[200.353,E]]){
   const side=f.sub(x,z,a)
   bracedPeak(side,l,D,h,6.71)
   lights(side,l,0,5.609,2.177,1.658,2,2,ivory,0,glazing)
  }
 }
 for(const [x,a]of [[186.959,W],[200.353,E]])lights(f.sub(x,1656.45,a),l,0,5.585,1.719,1.341,2,2,ivory)
 // A long photovoltaic field rides the two eastern pitches. A much
 // shorter array steps down the south end of the western one.
 solar(f.sub(197.863,1661.996,E),l,0,0,12.086,1.394,8.018,.277,11)
 solar(f.sub(197.797,1649.91,W),l,0,0,12.088,1.671,8.021,.278,11)
 solar(f.sub(190.312,1662.187,E),l,0,0,4.479,1.477,8.102,.221,4)
 for(const z of [1654.484,1662.834]){
  f.box(193.891,7.546,z,1.58,.618,1.978,0xb7ae95,M.METAL)
  f.flat(193.89,7.864,z,1.433,1.889,0x96a2a1,M.GLASS)
  if(l)f.flat(193.89,7.871,z,1.472,.066,0xd6c8ae,M.METAL)
 }
 shed(f.sub(194.093,1665.974),l,paint,13.009,3.821,3.584,4.603)
 shed(f.sub(194.692,1645.332,N),l,paint,6.897,4.181,3.511,4.04)
 shed(f.sub(185.833,1655.145,W),l,paint,17.919,1.683,3.516,4.219)
 shed(f.sub(187.808,1645.983,N),l,paint,4.041,4.47,3.584,4.012)
 shed(f.sub(200.577,1656.188,E),l,paint,15.051,.774,3.444,4.11)
 const side={...paint,spring:2.154,skirt:.315}
 gableZ(f,l,side,202.326,1650.573,206.823,1659.026,2.316,3.028,1650.89,1658.742)
 shed(f.sub(204.678,1659.003),l,side,5.465,8.379,2.252,2.294)
}

function lowellDoor(f,l){
 const q=f.sub(door,front+.004)
 entry(q,l,.757,0x573526,ivory,1.017,2.284,2)
 for(const s of both){
  lights(q,l,s*.994,1.963,.502,1.751,1,2,ivory)
  if(l)porchLight(q,l,s*1.58,2.413)
 }
 for(const [u,w]of [[-3.978,2.424],[3.371,2.593]])lights(q,l,u,2.118,w,1.888,2,2,ivory,0,glazing)
 const porch=f.sub(door,veranda)
 for(const u of [-5.783,-2.068,2.081,4.728]){
  porch.box(u,1.058,0,.571,.739,.564,0x734535,M.BRICK,15)
  porch.box(u,1.433,0,.624,.139,.625,0xb7a48a,M.CONCRETE)
  column(porch,l,u,0,1.468,3.424,.318,ivory)
  for(const s of both)if(Math.abs(u+s)<5.421)
   porch.beam([u+s*.059,2.764,0],[u+s*.705,3.381,0],.161,.157,ivory,M.PLANK)
  if(l)porch.beam([u,2.792,-.095],[u,3.451,-.682],.15,.171,ivory,M.PLANK)
 }
 porch.box(-.401,3.421,.022,11.618,.249,.282,ivory,M.PLANK)
 for(const [x,w]of [[-3.957,3.182],[3.414,2.131]]){
  const r=porch.sub(x,0)
  r.box(0,1.093,0,w,.68,.312,shingles,M.SHAKE,15)
  r.box(0,1.458,0,w+.06,.086,.385,ivory,M.PLANK)
 }
 f.box(193.318,3.49,1664.12,11.132,.085,2.942,0x73553e,M.PLANK)
 // The small enclosure at the eastern end and the two gable returns.
 for(const [x,a]of [[200.241,E],[186.077,W]]){
  const r=f.sub(x,1659.99,a)
  for(const z of [1652.427,1656.542,1660.331])if(a===W||z>1659)
   lights(r,l,a===E?1659.99-z:z-1659.99,2.062,2.033,1.679,2,2,ivory)
  if(a===W){
   drain(r,l,3.103,3.532,shade)
   lights(r,l,-11.682,2.086,1.671,1.162,2,1,ivory)
  }else{
   lights(r,l,-3.413,2.121,1.527,1.71,2,1,ivory)
   drain(r,l,-5.118,3.477,shade)
  }
 }
 for(const u of [-1.62,1.719])lights(f.sub(194.743,1645.637,N),l,u,2.077,2.131,1.562,2,2,ivory)
 lights(f.sub(204.474,1658.741),l,0,1.472,2.553,1.213,3,1,ivory)
 for(const z of [1652.892,1656.801])lights(f.sub(207.116,z,E),l,0,1.417,1.841,1.273,2,1,ivory)
}
function line(f,l){
 // The three-band Lowell post is shorter than its neighbour on Bryant.
 // The original return positions give a span of just under 29 metres.
 const x=205.534,z=1678.602
 post(f.b,[[x,z,11.288,3,10.269],0],l)
 for(const a of [-1.117,-.214,1.128]){
  sag(f.b,[176.62-a,12.464,1675.67],[x,11.561,z+a],.012,.513,0x3c3632,l)
  if(l)sag(f.b,[176.711,10.42,1675.67+a*.213],[x,10.543,z+a],.011,.654,0x45372c,l)
 }
 for(const [H,d]of [[8.029,1.173],[6.796,1.107]]){
  sag(f.b,[176.62,H+.61,1675.67],[x,H,z],.026,d,0x292522,l)
 }
 if(l){
  for(const h of [8.028,6.796])f.box(x,h,z,.097,.119,.622,0x493e37,M.METAL)
  sag(f.b,[x,7.829,z],[200.317,6.578,1662.552],.014,.675,0x433a33,l)
 }
}
const grounds=[
 strip(179.132,1630.027,207.225,1675.812,0x6a4d36,M.SOIL,.117),
 strip(179.096,1645.012,187.246,1663.836,0x819448,M.GRASS,.123),
 strip(179.128,1663.792,201.75,1675.751,loam,M.SOIL,.128),
 strip(194.176,1666.631,205.76,1675.874,0x7d9440,M.GRASS,.132),
 strip(179.109,1640.148,181.535,1673.718,0x635039,M.SOIL,.133),
 strip(199.991,1635.32,205.609,1646.84,0x89857c,M.AGGREGATE,.14),
 ribbon(1.28,[188.946,1676.778,189.327,1674.723,191.186,1672.516,193.906,1670.797,door,1666.717],0xb6a794,M.CONCRETE,.148),
 ...stoop(door,front,S,10.621,3.003,.757,3.424,.364,0xa4917d,M.CONCRETE,.148),
 strip(180.044,1678.278,207.663,1679.245,loam,M.SOIL,.121),
 strip(188.173,1678.165,189.704,1679.266,0xaa9d8b,M.CONCRETE,.146),
 ...[196.611,202.446].map(x=>strip(x-.741,1678.245,x+.713,1679.284,0x9a8e79,M.GRAVEL,.144)),
 verge(true,1637.229,1675.342)
]
const beds=[
 ...row(181.974,1642.443,183.84,1642.978,4,.745,1.372,0x394a23),
 ...row(179.619,1640.776,179.892,1648.631,11,.621,1.267,0x455832),
 ...row(185.057,1648.294,185.31,1662.964,14,.642,.814,0x324925),
 ...row(179.873,1654.491,180.372,1669.819,11,.928,1.744,0x334824),
 ...row(181.64,1663.374,185.441,1663.588,6,.874,1.427,0x304325),
 ...row(187.842,1666.413,191.187,1666.52,5,.716,1.179,0x3a4d23),
 ...row(196.741,1666.294,200.179,1666.653,6,.588,1.141,0x40532c),
 [199.337,1670.693,1.291,1.768,0x384f26],
 ...row(205.521,1662.091,205.697,1674.718,12,.918,1.666,0x476139),
 ...row(197.33,1668.692,197.734,1671.971,5,.438,.559,0x647b34),
 ...row(184.493,1672.663,187.017,1674.118,6,.617,.767,0x425832)
]
export const shingle=property({
 id:50820,extent:[179.101,1630.027,207.24,1675.849],plan,top:heights,siding:paint,grounds,beds,
 posts:[[205.534,1678.602,.202],[188.145,1665.431,.276],[191.854,1665.46,.29],
  [196.009,1665.46,.27],[198.656,1665.43,.27]],
 fences:[
  [189.39,1630.223,207.132,1630.12,1.842,'cedar',0x78513e,.104],
  [207.129,1630.12,207.189,1650.892,1.858,'cedar',0x895e43,.114],
  [207.151,1658.785,207.177,1675.635,1.876,'cedar',0x905d42,.117],
  [179.389,1639.957,179.447,1646.691,1.535,'cedar',0x664230,.093],
  [179.751,1646.697,179.748,1655.188,1.151,'hedge',0x384826,.644],
  [179.653,1659.561,179.824,1666.041,1.681,'hedge',0x283820,.814]
 ],
 barriers(g){
  g.poly(rect(187.917,1665.31,191.686,1665.614))
  g.poly(rect(196.329,1665.31,198.99,1665.614))
 },
 build(f,l){
  shingleRoof(f,l)
  lowellDoor(f,l)
  line(f,l)
  // White digits fixed to the garden redwood at the bend of the path.
  f.box(186.117,1.454,1675.494,.398,.225,.137,0x64432f,M.BARK,31)
  number(f.sub(186.117,1675.423),l,0,1.463,'301',0xefe1bf)
  const R=rng(1656031)
  for(const [x,z,X,Z,n]of [[177.056,1638.774,177.101,1659.792,48],[177.136,1664.633,177.153,1673.782,15],
   [191.952,1678.746,195.653,1678.633,11],[197.893,1678.719,201.323,1678.687,11],
   [185.166,1678.611,187.812,1678.619,8],[195.865,1667.281,195.99,1669.074,6]]){
   for(let i=0;i<n;i++){
    const u=x+(X-x)*i/n+R.b(-.269,.26),v=z+(Z-z)*i/n+R.b(-.16,.162)
    bunch(f,l,u,v,R.b(.239,.437),R.b(.389,.727),R.pick([0x6e8032,0x748734,0x4f6930,0x5c7327,0x998945]))
   }
  }
 }
})

const carport={...paint,trim:0x846a4e,color:0x68503f}
export const shingleGarage=property({
 id:50819,extent:[179.13,1630.071,189.517,1640.212],siding:{...paint,skirt:.329},
 plan:rect(180.116,1630.177,189.457,1637.476),top:2.39,
 grounds:[
  drive(true,180.145,1633.749,5.193,0xbcb4a5,M.AGGREGATE),
  strip(180.109,1637.497,187.247,1640.058,0x807466,M.CONCRETE,.143),
  strip(179.109,1636.325,180.132,1637.361,0xb9af9a,M.CONCRETE,.147),
  verge(true,1630.248,1630.746)
 ],
 beds:[
  ...row(179.639,1630.136,179.771,1630.731,3,.382,.752,0x465a25),
  ...row(179.723,1637.849,179.667,1640.208,5,.418,1.195,0x455124)
 ],
 fences:[
  [179.914,1637.371,179.915,1640.194,1.858,'cedar',0x704f3c,.073],
  [179.953,1640.211,186.751,1640.213,1.79,'cedar',0x725343,.08]
 ],
 build(f,l){
  hipX(f,l,paint,179.702,1629.763,189.877,1637.792,2.446,4.286,4.495,3.765)
  const door=f.sub(180.109,1633.749,W)
  garage(door,l,4.935,2.184,0xb08d71,0x695448,0,true)
  if(l)for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   const u=(i-1.5)*1.214,v=.414+j*.548
   door.front(u,v,.087,1.109,.428,0x87674e,M.PLANK)
   door.front(u,v,.09,1.067,.391,0xc79f7b,M.PLANK)
   door.front(u,v-.011,.093,1.038,.356,0xac896e,M.PLANK)
  }
  if(l)for(const u of [-1.554,1.568])door.box(u,.192,.734,.188,.099,1.132,0xbeb4a5,M.CONCRETE)
  for(const z of [1631.963,1635.674])lights(f.sub(189.461,z,E),l,0,1.426,1.215,.869,1,2,ivory)
  const q=f.sub(179.618,1638.786,W)
  gableX(f,l,carport,179.444,1637.215,186.904,1640.443,2.745,3.245,null,186.81)
  for(const s of both){
   q.box(1.35*s,1.439,-.388,.128,2.651,.132,shade,M.PLANK)
   if(!l)continue
   q.box(1.31*s,1.326,-2.277,.148,2.51,.151,shade,M.PLANK)
   for(let j=0;j<9;j++)q.box(1.417*s,2.551,-j*.743-.177,.171,.116,.097,0x9a7452,M.PLANK)
  }
  if(l){
   q.box(0,1.812,-.213,2.781,.075,.081,shade,M.PLANK)
   for(let j=-3;j<=3;j++)q.beam([.39*j-.16,1.574,-.177],[.39*j+.164,1.833,-.177],.042,.041,shade,M.PLANK)
  }
 }
})
