// 1750 Bryant. The paired redwoods frame a short drive at the north
// edge. The walk swings south past pink flowering shrubs to an inset
// front door under a separate, much smaller hip.
import {M,tint,rng,pi,sin,cos} from './palette.js'
import {W,E,N,S,rect,both,hipX,hipZ,shed,chimney} from './bryantNeighborsRoof.js'
import {lights,column,garage,porchLight,entry,number,drain} from './bryantNeighborsTrim.js'
import {strip,slab,row,ribbon,stoop,loam} from './bryantNeighborsYard.js'
import {bunch,sedge} from './bryantNeighborsGrass.js'
import {parked} from './bryantApproachTile.js'
import {property} from './bryantRinconadaYard.js'
import {verge,drive} from './bryantRinconadaLowell.js'

const cream=0xeee8d8,dark=0x542d28,peach=0xe1c7aa
const paint={color:peach,material:M.CLAP,trim:cream,roof:0x806658,skirt:.266,foundation:0x997152}
const garageX=143.368,doorZ=1760.464
const plan=[
 128.496,1741.685,128.496,1747.731,122.389,1747.761,122.414,1754.846,
 132.556,1754.834,132.581,1767.262,143.492,1767.228,143.492,1762.502,
 143.419,1762.502,143.419,1758.558,garageX,1758.558,garageX,1741.654]
const tops=[2.807,2.792,2.667,2.628,2.62,2.661,2.848,2.901,3.081,3.024,2.92,2.867]
function roofline(f,l){
 hipZ(f,l,paint,132.014,1741.037,143.976,1767.743,2.451,4.879,5.931,6.271)
 hipX(f,l,paint,128.013,1741.236,143.868,1752.887,2.692,4.87,5.648,5.616)
 hipX(f,l,paint,122.001,1747.224,135.031,1754.843,2.423,3.677,3.068,.867)
 hipX(f,l,paint,140.691,1758.198,145.563,1762.731,2.694,3.576,.381,2.445)
 chimney(f,l,140.343,1759.113,.771,1.119,5.657,0xd4c6b5,M.STUCCO,3.642)
 // Two low rectangular roof lights run down the west pitch.
 for(const z of [1753.188,1757.444]){
  const q=f.sub(136.443,z,W)
  const glass=q.p(-.514,4.572,-.692),other=q.p(.514,4.572,-.692)
  q.b.quad(glass,q.p(-.514,4.028,.692),q.p(.514,4.028,.692),other,0xa4b0af,M.GLASS)
  for(const s of both){
   q.beam([s*.517,4.585,-.728],[s*.517,4.007,.728],.102,.09,cream,M.METAL)
   q.box(0,4.289-.288*s,.725*s,1.127,.104,.098,cream,M.METAL)
  }
 }
 for(const [x,z,h]of [[132.975,1747.456,4.634],[126.91,1751.063,3.667],[137.965,1751.519,4.813]]){
  f.pole(x,z,h-.161,.463,.079,0xc6bca9,M.METAL,.069,7,true)
  f.pole(x,z,h+.307,.069,.102,0xb1a795,M.METAL,.091,7,true)
 }
 shed(f.sub(127.406,1757.427),l,{...paint,roof:0xd8c9b0},10.311,3.611,2.249,2.726)
 for(const x of [122.424,125.751,129.248,132.471])
  column(f,l,x,1757.183,.147,2.223,.098,cream)
}
function elevation(f,l){
 const wall=f.sub(garageX+.009,1753.729,E)
 lights(wall,l,0,1.369,4.179,1.77,4,1,cream,dark)
 lights(wall,l,4.023,1.405,1.106,1.569,1,2,cream,dark)
 garage(wall.sub(8.584,0),l,4.78,2.174,0xd8bb96,0xefe4d2,0,true)
 drain(wall,l,11.781,2.708,cream)
 lights(f.sub(143.501,1764.831,E),l,0,1.393,2.069,1.524,2,2,cream,dark)
 const porch=f.sub(143.426,doorZ,E)
 entry(porch,l,.347,0x4e2e21,cream,1.047,2.103,3)
 for(const s of both){
  porch.front(s*.75,1.395,.034,.313,1.907,cream,M.PLANK)
  porch.front(s*.75,1.421,.056,.185,1.773,0x787669,M.WINDOW)
  if(l)for(let j=0;j<5;j++)porch.front(s*.75,.743+.335*j,.079,.191,.029,cream,M.PLANK)
  porchLight(porch,l,1.128*s,1.846,dark)
  column(porch,l,s*1.777,1.578,.35,2.567,.125,cream)
  porch.box(s*1.772,2.552,.796,.142,.14,1.621,cream,M.PLANK)
 }
 porch.box(0,2.565,1.524,3.739,.126,.185,cream,M.PLANK)
 number(porch.sub(0,1.48),l,-1.331,2.551,'1750',dark)
 const north=f.sub(135.68,1741.653,N)
 for(const u of [-4.769,-1.868,2.267,5.112])lights(north,l,u,1.468,1.516,1.209,2,3,cream)
 const back=f.sub(132.55,1760.326,W)
 for(const x of [-3.256,.537,4.256])lights(back,l,x,1.33,2.166,1.53,2,2,cream)
 for(const x of [125.548,129.275])lights(f.sub(x,1754.849),l,0,1.418,2.383,1.271,2,2,cream)
 for(const x of [135.126,140.379])lights(f.sub(x,1767.261),l,0,1.501,2.146,1.258,2,1,cream,dark)
 lights(f.sub(122.397,1751.148,W),l,0,1.387,4.12,1.516,3,2,cream)
 lights(f.sub(125.174,1747.731,N),l,0,1.414,2.155,1.381,2,2,cream)
}
function whiteFence(f,l,z,Z,style=false){
 const width=Z-z,q=f.sub(161.318,(z+Z)*.5,E)
 const n=style?1:Math.ceil(width/2.111)
 for(let j=0;j<=n;j++){
  const u=width*(j/n-.5),w=style?.151:.108
  q.box(u,.611,0,w,1.015,w,cream,M.PLANK,31)
  if(l)q.box(u,1.139,0,w+.031,.061,w+.031,0xe6dec9,M.PLANK,31)
  if(style)q.pole(u,0,1.171,.118,.121,cream,M.PLANK,.012,4,true)
 }
 for(const y of [.351,.877])q.box(0,y,0,width,.081,.061,0xe7e0cd,M.PLANK,31)
 const count=Math.round(width/.168)
 if(!l){
  q.front(0,.589,.045,width,.837,cream,M.FENCE)
  return
 }
 for(let j=0;j<count;j++){
  const x=width*((j+.5)/count-.5)
  const y=style?.983+.126*Math.abs(2*x/width):1.037
  q.box(x,(y+.163)/2,.049,.101,y-.163,.037,cream,M.PLANK,l===2?15:3)
  q.b.tri(q.p(x-.05,y,.067),q.p(x+.05,y,.067),q.p(x,y+.074,.067),cream,M.PLANK,[1,0,0])
  if(l===2)q.b.tri(q.p(x+.05,y,.031),q.p(x-.05,y,.031),q.p(x,y+.074,.031),cream,M.PLANK,[-1,0,0])
 }
 if(style)for(const y of [.312,.862]){
  q.box(-.558,y,.083,.153,.048,.026,0x4d483c,M.IRON,29)
  q.box(.558,y,.083,.16,.048,.026,0x4d483c,M.IRON,29)
 }
}
const gateZ=1755.351,driveZ=1742.067
const pool=[106.612,1761.195,113.517,1756.292,117.161,1757.139,118.57,1760.234,112.642,1765.419,107.963,1765.551,106.029,1764.917]
const grounds=[
 strip(100.771,1739.861,162.191,1770.167,0x778e45,M.GRASS,.112),
 strip(142.554,1748.316,161.374,1767.17,0x765036,M.SOIL,.121),
 strip(144.092,1747.663,148.584,1750.542,0x968966,M.GRAVEL,.123),
 strip(148.988,1745.114,161.064,1752.986,0x68432c,M.SOIL,.124),
 strip(147.07,1762.211,160.011,1769.546,0x886344,M.SOIL,.123),
 drive(false,143.347,driveZ,3.764,0xc4b49c),
 strip(143.34,1743.941,152.015,1748.978,0xc4b49c,M.AGGREGATE,.144),
 strip(154.932,1754.608,162.345,1756.115,0xe2cca7,M.CONCRETE,.148),
 strip(163.861,1754.629,164.976,1756.18,0xc1ad94,M.CONCRETE,.14),
 ribbon(1.55,[155.315,1755.349,154.076,1755.47,152.861,1755.827,151.469,1756.629,
  148.971,1758.731,147.154,1759.893,145.605,1760.449,144.679,1760.479],0xdcc7ab,M.CONCRETE,.149),
 ribbon(.742,[148.471,1759.434,148.776,1757.94,150.286,1757.348,152.016,1757.366,152.97,1756.612,
  152.959,1755.501,151.663,1754.947,150.331,1754.566,149.926,1753.706,149.984,1752.814,150.747,1751.382,
  151.301,1750.847,151.233,1749.684,150.865,1748.779],0xc0b193,M.PEBBLE,.143),
 ...stoop(143.423,doorZ,E,3.889,1.731,.347,2.418,.326,0xcbab86,M.STONE,.149),
 strip(121.727,1754.814,132.877,1763.113,0xc2af95,M.STONE,.141),
 strip(119.349,1742.136,128.323,1755.811,0xafa591,M.CONCRETE,.139),
 strip(110.584,1754.626,121.759,1755.983,0xafa698,M.STONE,.144),
 slab(pool,0x418383,M.CREEK_WATER,.137),
 verge(false,1744.221,1754.559),verge(false,1756.279,1769.978)
]
const fences=[
 [100.762,1739.799,142.776,1739.799,1.729,'cedar',0x855c45,.127],
 [100.761,1739.88,100.761,1770.046,1.853,'cedar',0x8c6a4c,.149],
 [100.759,1770.046,115.819,1770.046,1.84,'cedar',0x88563e,.158],
 [145.623,1739.867,161.708,1739.867,1.913,'clipped',0x455c2a,.477]
]
const beds=[
 ...row(105.369,1768.493,143.925,1768.828,23,1.172,1.774,0x3e5b2d),
 ...row(109.318,1740.869,141.738,1740.878,19,.966,1.676,0x527234),
 ...row(144.018,1751.672,144.334,1757.889,7,.584,.623,0x697d3f),
 ...row(145.104,1751.681,145.313,1755.592,4,.676,.717,0x728248,0xe8adba),
 ...row(148.992,1750.333,149.095,1753.097,3,.588,.522,0x8d7734,0xedcf97),
 ...row(146.547,1756.565,148.127,1757.18,3,.607,.697,0x8e684a,0xd390b1),
 ...row(153.207,1758.177,158.281,1757.727,6,.478,.456,0x8c6843,0xd6989c),
 ...row(158.032,1768.774,161.381,1768.961,4,.877,1.763,0x883c37),
 ...row(147.972,1769.032,157.92,1768.61,10,.859,1.681,0x5c673b),
 ...row(160.297,1749.63,160.382,1754.126,5,.439,.497,0x5b722b),
 ...row(160.322,1756.615,160.309,1767.642,11,.543,.593,0x4d672d),
 ...row(164.424,1744.505,164.401,1754.42,10,.553,.561,0x918b57,0xf3d5b3),
 ...row(164.419,1756.501,164.473,1769.81,13,.496,.527,0xaf965c,0xf3d6be),
 [150.211,1760.224,.729,.718,0x63573d,0xeba2bc],[154.024,1761.366,1.014,.856,0x84946d],
 [150.278,1750.436,.516,.493,0x967335,0xddadbd],[147.205,1756.997,.347,.364,0x86623c,0xe29cba]
]
const cars=parked([147.269,1745.899,W-.037,1,0xdad9d3,.144],
 [166.547,1763.713,W-.003,0,0xe8e6e3,0],[166.555,1771.173,W-.002,6,0x244881,0])
export const redwoodRanch=property({
 id:50310,plan,top:tops,siding:paint,
 extent:[100.502,1739.711,165.039,1770.162],grounds,fences,beds,extra:cars.extra,
 barriers(g){
  cars.barriers(g)
  g.poly(pool)
  g.wall(161.318,1744.231,161.318,1769.661,.074)
  g.wall(143.462,1758.687,145.101,1758.687,.083)
  g.wall(143.462,1762.241,145.101,1762.241,.083)
 },
 build(f,l){
  roofline(f,l)
  elevation(f,l)
  whiteFence(f,l,1744.223,1754.632)
  whiteFence(f,l,1754.629,1756.077,true)
  whiteFence(f,l,1756.091,1769.672)
  f.b.poly([rect(105.78,1755.989,118.943,1765.868),pool],.154,0xcbb596,M.STONE)
  const R=rng(1750)
  for(const [z,Z]of [[1744.259,1754.421],[1756.491,1769.941]]){
   for(let v=z;v<Z;v+=.784){
    const x=164.153+R.b(-.073,.137)
    bunch(f,l,x,v,.419,R.b(.338,.584),v%2>1?0x813a2b:0x977241)
    if(l)sedge(f,x+.492,v+.114,.561,.389,0xc4ab6e,R)
   }
  }
  if(l)for(const [x,z]of [[146.464,1749.408],[145.534,1751.31],[145.416,1756.879],[151.628,1761.411]])
   for(let j=0;j<14;j++){
    const a=pi*j/7,u=cos(a),v=sin(a)
    f.b.spray(f.p(x+.37*u,.567+R.b(-.12,.09),z+.353*v),a-pi/2,.341,.527,.349,
     R.b(-.156,.144),tint(0xe399ad,R.b(.84,1.13)),M.FLOWER,[u*.7,.714,v*.7])
   }
  for(const x of [113.607,118.027,121.739])for(const z of [1754.861,1755.783])
   f.box(x,1.244,z,.131,2.21,.136,0xa28d6b,M.PLANK,15)
  for(const z of [1754.873,1755.766])f.box(117.971,2.316,z,9.518,.193,.162,0x9c8769,M.PLANK)
  if(l)for(let i=0;i<21;i++)f.box(113.357+i*.446,2.494,1755.352,.128,.177,1.63,0xbfa67f,M.PLANK)
 }
})
