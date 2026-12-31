// The long private garden at 1635 Bryant. Only the entrance wall,
// garage and tops of the two high hips read clearly from the street.
import {M,rng} from './palette.js'
import {E,N,S,W,both,rect,walls,hipX,hipZ,gableX,chimney} from './bryantNeighborsRoof.js'
import {lights,entry,fan,garage,porchLight,drain,balustrade} from './bryantNeighborsTrim.js'
import {loam,row,strip,slab,ribbon,stoop} from './bryantNeighborsYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {cart} from './eastHomeParts.js'
import {portableGoal} from './bryantRinconadaCottage.js'
import {property} from './bryantRinconadaYard.js'
import {drive,verge} from './bryantRinconadaColeridge.js'

const chalk=0xe7dcca,trim=0xe4ddce,sandstone=0xc8b598,siding=0x978376
const iron=0x393a34,roof=0x79685a,gravel=0x918571,stone=0xb69075
const paint={color:siding,material:M.SHAKE,roof,trim,skirt:.495,foundation:0xb29e85,stone:M.STONE}
const west=205.828,gate=1611.563,door=1614.577
const plan=[187.857,1599.412,187.857,1608.557,west,1608.557,west,1615.934,
 203.654,1615.934,203.654,1623.296,207.413,1623.296,207.413,1627.569,223.163,1627.569,
 223.163,1619.057,220.153,1619.057,220.153,1617.65,222.739,1617.65,222.739,1610.647,
 218.479,1610.647,218.479,1607.773,219.767,1606.017,219.767,1603.482,218.158,1602.136,
 201.457,1602.136,201.457,1605.397,195.967,1605.397,195.967,1599.412]
const top=[3.074,3.033,3.618,3.875,3.85,3.897,3.664,3.682,3.672,3.697,
 3.712,3.717,3.68,3.667,3.657,3.644,3.631,3.622,3.614,3.779,3.027,3.033,3.102]
const upper=[207.136,1610.297,207.136,1623.541,215.291,1623.541,215.291,1619.89,219.026,1619.89,
 219.026,1610.307]
function rooflines(f,l){
 walls(f,upper,6.966,paint,3.252)
 hipX(f,l,paint,206.643,1609.564,219.563,1621.113,6.863,8.747,4.992,4.762)
 hipZ(f,l,paint,206.614,1609.396,216.013,1624.449,6.89,8.606,4.693,4.021)
 gableX(f,l,{...paint,spring:6.831,inset:.412},206.505,1615.221,211.277,1619.822,6.903,7.874,207.131,null)
 // The north projection has a nearly level area along its crown.
 // The short ends break steeper than the long north pitch.
 const run=[207.344,1602.171,207.344,1611.269,219.131,1611.269,219.131,1602.171]
 const flat=rect(210.472,1606.475,215.702,1610.221)
 for(let i=0;i<8;i+=2){
  const j=(i+2)%8
  f.b.quad(f.p(run[i],3.751,run[i+1]),f.p(run[j],3.751,run[j+1]),
   f.p(flat[j],5.132,flat[j+1]),f.p(flat[i],5.132,flat[i+1]),roof,M.ROOF)
 }
 f.flat(213.087,5.134,1608.348,5.229,3.77,0x8b8175,M.TIN)
 hipX(f,l,paint,201.038,1601.811,220.254,1609.389,3.527,4.643,4.269,3.496)
 hipX(f,l,paint,187.398,1598.98,196.402,1608.982,3.046,4.616,4.377,4.454)
 hipX(f,l,paint,195.351,1604.917,207.762,1609.114,2.979,3.581,1.931,1.876)
 hipX(f,l,paint,207.011,1618.373,223.651,1628.037,3.591,5.571,4.517,4.334)
 hipX(f,l,paint,216.138,1610.138,223.157,1618.073,3.573,4.865,1.49,3.175)
 hipZ(f,l,paint,205.554,1608.618,210.153,1616.071,3.56,4.213,2.081,1.886)
 f.box(205.655,3.822,1619.664,4.213,.166,7.527,0x847969,M.TIN)
 for(const s of both)f.box(205.588,3.899,1619.631+s*3.675,4.181,.171,.191,trim,M.PLANK)
 f.box(203.643,3.948,1619.627,.167,.163,7.507,trim,M.PLANK)
 chimney(f,l,207.886,1610.75,.866,.91,8.154,0xd4c5ac,M.STUCCO,3.233)
 chimney(f,l,217.727,1610.187,.845,.961,8.118,0xbfaa94,M.STUCCO,3.411)
}
function facade(f,l){
 const first=f.sub(west-.004,door,W)
 entry(first,l,.456,0x594336,trim,1.117,2.332,2)
 lights(first,l,-.999,1.597,.452,1.699,1,2,trim)
 porchLight(first,l,.913,2.339)
 lights(first,l,-3.782,1.993,2.404,1.781,3,2,trim)
 const upper=f.sub(207.129,1617.527,W)
 for(const u of [-5.994,-3.636,3.856])lights(upper,l,u,5.577,1.473,1.527,2,3,trim)
 lights(upper,l,0,5.385,2.511,1.045,4,2,trim)
 fan(upper,l,0,5.954,2.601,1.003,trim,5)
 for(const s of both)upper.box(s*1.332,5.36,.031,.087,1.262,.137,trim,M.PLANK)
 const bay=f.sub(203.647,1619.687,W)
 for(const u of [-2.199,0,2.188])lights(bay,l,u,2.01,1.618,1.694,2,3,trim)
 balustrade(bay.sub(0,-.064),l,7.093,4.042,4.684,iron,.047,true)
 drain(bay,l,3.379,3.931,0x9a8a73)
 for(const [x,z,a,n,d]of [[213.151,1610.29,N,4,2.728],[219.033,1615.11,E,3,3.011],[211.132,1623.548,S,3,2.72]]){
  const q=f.sub(x,z,a)
  for(let i=0;i<n;i++)lights(q,l,(i-(n-1)/2)*d,5.659,1.527,1.618,2,3,trim)
 }
 for(const [x,z,a,n,d]of [[209.846,1602.13,N,5,3.157],[215.172,1627.576,S,4,3.865],[223.167,1623.316,E,2,3.542],[222.746,1614.122,E,2,3.352]]){
  const q=f.sub(x,z,a)
  for(let i=0;i<n;i++)lights(q,l,(i-(n-1)/2)*d,1.937,1.927,1.754,2,2,trim)
 }
}
function bays(f,l){
 const front=f.sub(187.853,1603.962,W)
 for(const i of [-1,0,1]){
  const q=front.sub(i*2.792,0)
  garage(q,l,2.446,2.411,0xb29d83,trim,0,true)
  // The stucco spandrels form very shallow arches above the panels.
  const n=l===2?11:6
  for(let j=0;j<n;j++){
   const u=j*2/n-1,v=(j+1)*2/n-1
   const x=1.263*u,X=1.263*v,y=2.544-.21*u*u,Y=2.544-.21*v*v
   q.b.quad(q.p(x,y,.212),q.p(X,Y,.212),q.p(X,2.847,.212),q.p(x,2.847,.212),chalk,M.STUCCO)
   q.b.quad(q.p(x,y,.061),q.p(X,Y,.061),q.p(X,Y,.212),q.p(x,y,.212),0xb5a18a,M.STUCCO)
  }
 }
 for(const s of [-1.5,-.5,.5,1.5])front.box(s*2.792,1.5,.155,.269,2.706,.166,chalk,M.STUCCO,29)
 front.box(0,2.871,.135,8.939,.172,.264,0xd5c6ac,M.PLANK)
 for(const z of [1599.419,1608.409])drain(f.sub(187.854,z,W),l,0,2.899,0x9d8871)
 lights(f.sub(192.561,1608.562),l,0,1.91,3.174,1.316,3,2,trim)
 lights(f.sub(198.872,1608.562),l,0,1.984,2.741,1.383,3,2,trim)
 portableGoal(f.sub(184.128,1600.956,W-.622),l)
}

function ironwork(f,l){
 const q=f.sub(180.851,gate,W)
 for(const s of both){
  q.box(s*.907,.873,0,.401,1.534,.462,sandstone,M.STONE,15)
  q.box(s*.907,1.693,0,.488,.124,.547,0xac9677,M.STONE)
  q.box(s*.907,1.768,0,.417,.055,.463,0xbbaa8c,M.STONE)
  q.box(s*.695,.902,0,.049,1.52,.062,iron,M.IRON)
  q.box(s*.034,.917,0,.044,1.534,.055,iron,M.IRON)
 }
 q.box(-.903,1.232,.256,.296,.159,.124,0x534634,M.IRON)
 q.box(-.903,1.293,.331,.337,.058,.079,iron,M.METAL)
 for(const y of [.253,1.284])q.box(0,y,.034,1.427,.038,.036,iron,M.IRON)
 q.box(.096,.894,.079,.147,.046,.043,iron,M.IRON)
 const n=l?12:8
 for(let i=0;i<n;i++){
  const u=i*2/n-1,v=(i+1)*2/n-1
  const y=1.625-.11*u*u,Y=1.625-.11*v*v
  q.beam([u*.726,y,.028],[v*.726,Y,.028],.038,.038,iron,M.IRON)
  if(!l||i===0||i===n/2)continue
  q.box(u*.726,(y+.23)/2,0,.022,y-.23,.029,iron,M.IRON)
  if(l===2)q.ball(u*.726,1.415,.02,.041,0x7b7059,M.METAL,.066,.044,6)
 }
 for(const z of [1610.086,1609.318]){
  const p=f.sub(179.801,z,W+.118)
  p.box(0,.574,0,.736,.871,.417,0x8c8b78,M.METAL,31)
  p.box(0,1.021,0,.774,.079,.448,0xa39f85,M.METAL,31)
  if(!l)continue
  for(const y of [.526,.882])p.box(0,y,.207,.71,.024,.027,0x655f50,M.METAL)
  if(l===2)p.front(0,.759,.215,.127,.043,0xbeb08e,M.MATTE)
 }
 cart(f.sub(175.782,1599.213,W-.106,-.137),l,0x354438,.916)
}
const grounds=[
 strip(179.019,1596.47,199.637,1629.875,loam,M.SOIL,.118),
 strip(199.617,1599.5,240.594,1629.882,0x604935,M.SOIL,.119),
 strip(184.128,1609.187,203.891,1625.508,0x768848,M.GRASS,.126),
 strip(223.154,1601.249,237.725,1627.517,0x839541,M.GRASS,.123),
 strip(179.045,1612.343,182.917,1629.692,0x735036,M.SOIL,.13),
 strip(179.113,1596.627,186.912,1601.431,0x634b38,M.SOIL,.128),
 drive(true,185.436,1604.796,6.054,gravel,M.HERRINGBONE),
 slab([182.233,1601.793,184.183,1599.74,187.943,1599.671,187.971,1608.469,
  185.557,1608.455,181.932,1607.711],0x978671,M.HERRINGBONE,.148),
 strip(178.843,1601.771,179.257,1607.773,0xac7553,M.BRICKWALK,.15),
 strip(186.498,1599.77,187.921,1608.41,0xa8967f,M.HERRINGBONE,.149),
 ribbon(1.416,[178.873,gate,181.671,gate,185.516,1612.149,191.831,1612.915,196.313,1613.075,
  200.996,1614.473,202.414,door,204.916,door],stone,M.BRICKWALK,.152),
 ribbon(1.064,[193.273,1613.053,193.837,1610.276,199.573,1610.572,201.12,1614.138],0xb09a7e,M.STONE,.147),
 ...stoop(west,door,W,2.221,1.537,.456,1.998,.369,0xb59e84,M.STONE,.152),
 verge(true,1596.653,1601.235),verge(true,1608.267,1629.984),
 strip(176.341,1610.779,177.608,1612.347,0xa16d50,M.BRICKWALK,.147)
]
const fences=[
 [179.964,1596.664,187.886,1596.682,1.776,'cedar',0x6e5444,.103],
 [179.617,1598.42,179.993,1601.113,2.257,'hedge',0x3e5828,.924],
 [180.864,1607.951,180.832,1610.737,.698,M.STONE,sandstone,.304],
 [180.869,1612.577,180.844,1622.853,.753,M.STONE,sandstone,.281],
 [181.114,1613.15,181.163,1623.084,2.055,'hedge',0x384c23,1.966],
 [181.152,1623.085,181.094,1629.797,1.762,'cedar',0x70503e,.102],
 [179.845,1623.487,179.885,1629.619,1.847,'hedge',0x445b31,.769],
 [187.412,1629.831,207.107,1629.718,1.731,'cedar',0x815b42,.09],
 [207.157,1629.824,240.526,1629.808,1.773,'cedar',0x7b5843,.104],
 [240.461,1599.689,240.499,1629.805,1.758,'cedar',0x825438,.109],
 [199.684,1599.661,240.512,1599.696,1.817,'cedar',0x885f44,.099],
 [187.816,1596.645,187.799,1599.451,1.847,'cedar',0x74503f,.093]
]
const beds=[
 ...row(180.624,1600.579,184.261,1600.061,6,.914,2.154,0x48602b),
 ...row(181.632,1608.787,185.891,1609.737,7,.85,2.196,0x42572a),
 ...row(181.889,1613.586,180.789,1622.676,10,.871,1.854,0x405d31),
 ...row(181.717,1623.026,186.836,1623.614,7,.699,1.757,0x435624),
 ...row(188.318,1609.686,193.925,1609.806,9,.516,.614,0x43602c),
 ...row(194.631,1627.082,200.517,1627.545,8,.557,.848,0x536532),
 ...row(203.738,1610.096,203.988,1612.053,3,.7,1.145,0x4c5524),
 ...row(202.488,1616.814,202.511,1622.865,8,.698,1.111,0x3c5027),
 ...row(224.128,1625.574,224.006,1623.409,4,.716,1.043,0x516833),
 ...row(238.327,1602.461,239.544,1627.181,15,1.097,2.117,0x516637)
]
function borders(f,l){
 const R=rng(50818)
 for(let i=0;i<11;i++)bunch(f,l,R.b(176.587,177.211),R.b(1597.115,1599.918),R.b(.391,.489),R.b(.638,.927),R.pick([0x9c833c,0xb49752,0xa48942]))
 for(let i=0;i<17;i++)bunch(f,l,R.b(179.281,180.841),R.b(1608.473,1610.412),R.b(.181,.278),R.b(.207,.42),R.pick([0x6b722f,0x83903e,0x695d26]))
 for(let i=0;i<12;i++)bunch(f,l,R.b(179.269,179.606),R.b(1613.14,1619.282),.282,R.b(.277,.551),0x535d2d)
 if(l){
  f.pole(176.593,1615.227,.123,.033,.173,0x54493c,M.IRON,.171,11,true)
  f.pole(176.593,1615.227,.159,.014,.126,0x796d5a,M.IRON,.126,11,true)
 }
}
export const fanHouse=property({
 id:50818,extent:[178.933,1596.432,240.724,1629.908],siding:paint,plan,top,grounds,fences,beds,
 posts:[[179.803,1609.318,.355],[179.801,1610.086,.337],[175.782,1599.213,.374],[184.128,1600.956,.473]],
 barriers(g){g.wall(180.849,1610.516,180.851,1612.607,.083)},
 build(f,l){
  rooflines(f,l)
  facade(f,l)
  bays(f,l)
  ironwork(f,l)
  borders(f,l)
 }
})
