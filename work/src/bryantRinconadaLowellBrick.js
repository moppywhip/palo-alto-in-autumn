// 1703 Bryant. Two red brick wings and a recessed entrance stand
// beneath three interlocking hips. The porch gable is much lower.
// The deep side drive tapers to 2.5 metres alongside the north wing.
import {M,rng,tint} from './palette.js'
import {E,N,W,both,rect,hipX,hipZ,gableX,chimney} from './bryantNeighborsRoof.js'
import {lights,porchLight,entry,number,drain,garage} from './bryantNeighborsTrim.js'
import {strip,loam,grass,row,stoop} from './bryantNeighborsYard.js'
import {property} from './bryantRinconadaYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {drive,verge} from './bryantRinconadaLowell.js'

const trim=0xefe8d9,red=0xa26552,ink=0x47302a
const paint={color:0xcf9e93,trim,roof:0x4b4841,material:M.BRICK,skirt:.312,foundation:0xa07257}
const two={...paint,material:M.CLAP,color:0xb9ac91}
const wallX=191.917,doorZ=1760.106
const plan=[
 187.984,1752.617,187.984,1758.087,wallX,1758.087,wallX,1762.371,
 188.063,1762.371,188.063,1767.996,206.021,1767.914,206.018,1766.531,
 206.933,1765.891,206.933,1763.847,205.838,1763.357,205.838,1761.152,
 199.233,1761.152,199.233,1758.361,202.153,1758.361,202.153,1752.572]
const heights=[5.807,5.912,5.89,5.938,5.908,5.867,5.819,3.194,3.162,3.284,5.92,
 5.864,5.778,3.571,3.424,3.672]
function roofline(f,l){
 // Stop the north masonry wing at its low rear return. The projecting
 // bay at the opposite end has a separate low cap.
 f.sub(193.989,1752.595,N).front(0,4.741,0,12.019,2.15,paint.color,M.BRICK)
 f.sub(200.012,1755.46,E).front(0,4.718,0,5.78,2.257,paint.color,M.BRICK)
 f.sub(199.603,1758.366).front(0,4.698,0,.839,2.29,paint.color,M.BRICK)
 f.sub(205.866,1764.843,E).front(0,4.283,0,3.543,3.28,paint.color,M.BRICK)
 hipX(f,l,paint,187.751,1752.259,200.579,1758.447,5.661,7.572,3.327,2.933)
 hipX(f,l,paint,187.71,1761.834,206.326,1768.139,5.773,7.639,3.698,2.799)
 hipX(f,l,paint,193.929,1760.673,206.163,1768.306,5.604,7.931,.861,3.131)
 hipZ(f,l,paint,191.249,1752.255,199.931,1768.136,5.648,8.218,4.2,4.175)
 hipZ(f,l,two,199.174,1752.104,202.621,1758.644,3.416,4.28,2.063,1.345)
 hipX(f,l,two,205.332,1763.054,207.213,1766.787,3.113,4.051,.203,1.167)
 chimney(f,l,196.217,1755.522,.779,1.518,9.105,red,M.BRICK,6.443)
 chimney(f,l,190.719,1767.963,1.136,.659,8.378,red,M.BRICK,.137)
 for(const [x,z,h]of [[196.886,1759.964,7.493],[198.077,1764.688,7.647],[203.986,1763.339,6.738]]){
  f.pole(x,z,h,.524,.094,0x766f65,M.METAL,.084,7,true)
  f.pole(x,z,h+.519,.05,.128,0x4b4943,M.METAL,.112,7,true)
 }
}
const portico={...paint,color:trim,material:M.PLANK,spring:4.157,inset:.162}
function front(f,l){
 const q=f.sub(wallX-.007,doorZ,W)
 gableX(f,l,portico,186.041,1757.808,192.086,1762.404,4.308,5.506,186.316,null)
 q.box(0,4.113,5.519,4.398,.362,.393,trim,M.PLANK,15)
 q.box(0,4.265,5.551,4.576,.112,.471,0xd1c6ad,M.PLANK)
 q.box(0,3.951,5.478,4.434,.075,.473,0xddd1ba,M.PLANK)
 q.box(0,3.981,2.693,4.134,.041,5.331,0xcfc1aa,M.PLANK)
 for(const s of both){
  q.box(s*1.871,4.132,2.662,.215,.357,5.472,trim,M.PLANK,15)
  for(const u of [1.381,1.882]){
   const x=u*s
   q.box(x,.692,5.256,.412,.577,.422,trim,M.STUCCO,31)
   q.pole(x,5.256,.974,2.944,.157,trim,M.STUCCO,.126,l===2?14:8,true)
   for(const [y,r]of [[.944,.208],[1.009,.189],[3.79,.163],[3.819,.186]])
    q.pole(x,5.256,y,.049,r,trim,M.STONE,r,10,true)
   q.box(x,3.902,5.256,.391,.081,.391,trim,M.PLANK)
  }
 }
 entry(q,l,.472,0x442b22,0xe4d7bf,1.526,2.489,3)
 lights(q,l,0,3.38,2.672,.486,4,1,trim)
 for(const s of both){
  lights(q,l,s*1.107,1.69,.412,2.223,1,4,trim)
  porchLight(q,l,1.573*s,2.316,ink)
 }
 number(q,l,0,3.824,'1703',trim)
 for(const [x,z]of [[187.978,1755.246],[188.055,1765.221]]){
  const bay=f.sub(x,z,W)
  for(const v of [-1.715,0,1.715]){
   lights(bay,l,v,1.647,.983,2.291,1,-3,trim)
   lights(bay,l,v,4.451,1.003,1.821,1,-3,trim)
   if(l){
    bay.box(v,.443,.105,1.211,.091,.203,0xd8cdb8,M.STONE)
    bay.box(v,2.918,.098,1.223,.085,.151,0xd4baa2,M.STONE)
    bay.box(v,3.434,.077,1.233,.117,.187,0xd7cbb8,M.STONE)
   }
  }
  drain(bay,l,z<1760?-2.439:2.464,5.718,0x795549)
 }
 const side=f.sub(193.692,1752.571,N)
 for(const v of [-4.885,-1.768,1.224,4.28]){
  lights(side,l,v,1.493,1.023,1.658,1,3,trim)
  lights(side,l,v,4.448,1.129,1.722,1,3,trim)
 }
 for(const x of [189.131,192.535,195.156,198.377,201.444,204.463]){
  const bay=f.sub(x,1768.002-(x-188.063)*.00456,-.00456)
  lights(bay,l,0,1.639,1.247,1.879,1,3,trim)
  lights(bay,l,0,4.33,1.168,1.656,1,3,trim)
 }
 lights(f.sub(206.938,1764.871,E),l,0,1.607,1.663,1.934,2,3,trim)
 lights(f.sub(205.891,1764.522,E),l,0,4.429,3.734,1.657,3,3,trim)
 entry(f.sub(202.166,1756.045,E),l,.171,0x4e4337,trim,1.082,2.193,3)
}
const garageSide=209.493
export const brickGarage=property({
 id:50318,plan:rect(garageSide,1751.172,217.02,1754.847),top:2.348,
 siding:two,extent:[209.23,1751.021,217.198,1757.941],
 grounds:[strip(209.37,1754.826,217.112,1757.865,0xb1a695,M.STONE,.141)],
 build(f,l){
  hipX(f,l,two,209.246,1750.826,217.229,1755.056,2.275,3.274,1.122,1.314)
  garage(f.sub(garageSide-.008,1753.039,W),l,2.981,2.038,0xcdc6b2,trim,5)
  const q=f.sub(213.33,1754.855)
  entry(q,l,.141,0x63432c,trim,.954,1.954,3)
  for(const s of both)lights(q,l,s*2.152,1.391,.926,.887,1,2,trim)
 }
})

const curbZ=1752.339
const grounds=[
 strip(179.063,1749.764,188.932,1769.872,grass,M.GRASS,.118),
 strip(199.328,1758.61,230.658,1769.813,loam,M.SOIL,.116),
 strip(188.314,1768.03,208.112,1769.81,loam,M.SOIL,.117),
 strip(180.164,1749.952,182.86,1750.386,0x794e32,M.SOIL,.124),
 strip(179.018,1766.433,185.881,1769.867,0x5b3d2c,M.SOIL,.122),
 // The red soldier courses continue along the narrower path beside
 // the drive, then turn to form a frame around the central planting.
 drive(true,187.709,curbZ,3.912,0xceb599),
 strip(182.989,1750.118,209.541,1752.527,0xc0a78d,M.AGGREGATE,.149),
 strip(202.221,1752.52,209.564,1758.519,0xbea388,M.AGGREGATE,.147),
 strip(202.137,1758.411,207.611,1760.994,0xba9d7c,M.HERRINGBONE,.151),
 strip(179.066,1750.01,207.108,1750.493,red,M.BRICKWALK,.151),
 strip(179.044,1754.227,184.857,1754.433,red,M.BRICKWALK,.149),
 strip(178.954,1752.951,183.272,1753.118,red,M.BRICKWALK,.149),
 strip(180.001,1750.15,180.189,1754.379,red,M.BRICKWALK,.153),
 strip(183.133,1750.193,183.376,1754.393,red,M.BRICKWALK,.153),
 strip(184.074,1754.769,187.796,1756.919,loam,M.SOIL,.125),
 strip(184.604,1762.234,187.809,1767.916,0x744832,M.SOIL,.127),
 strip(183.525,1752.481,183.954,1762.564,0xab765b,M.BRICKWALK,.152),
 strip(183.834,1753.913,185.13,1762.719,0xcab196,M.STONE,.147),
 strip(185.08,1759.013,187.411,1761.417,0xcab196,M.STONE,.151),
 strip(182.165,1756.711,183.478,1765.265,0x896847,M.SOIL,.121),
 ...stoop(wallX+.005,doorZ,W,4.088,5.572,.472,2.438,.342,0xbba07f,M.LIMESTONE,.147),
 strip(219.11,1759.472,229.373,1767.538,0xa49b84,M.STONE,.134),
 strip(219.527,1759.78,228.979,1767.061,0x464640,M.GRAVEL,.136),
 verge(true,1754.614,1769.944),strip(179.913,1764.133,182.218,1766.711,grass,M.GRASS,.125)
]
const runs=[[181.581,1754.701,181.569,1759.238],[181.569,1759.238,181.561,1766.13],
 [181.643,1754.691,183.554,1754.691],[181.587,1766.211,183.584,1766.22]]
const fences=[
 [179.635,1749.92,209.931,1749.936,1.547,'clipped',0x43552f,.41],
 [179.669,1768.229,186.368,1768.23,1.742,'hedge',0x384421,.876],
 [182.219,1755.404,182.229,1765.955,.405,'clipped',0x344c24,.493],
 [182.209,1766.285,186.097,1766.281,.461,'clipped',0x405529,.491],
 [186.623,1755.511,187.91,1755.511,.458,'clipped',0x324523,.444],
 [187.041,1768.895,207.029,1768.893,1.542,'hedge',0x38521d,.556],
 [218.248,1750.289,218.248,1758.752,1.827,'cedar',0x825941,.134],
 [218.25,1758.846,230.566,1758.845,2.188,'hedge',0x365420,.913],
 [230.634,1758.754,230.634,1769.736,1.689,'cedar',0x885c44,.172],
 [183.388,1758.092,183.388,1762.407,.971,'clipped',0x364f26,.436],
 ...runs.map(([x,z,X,Z])=>[x,z,X,Z,.453,'clipped',0x41522c,.518])
]
const beds=[
 [185.681,1757.881,.432,.714,0x5a7734,0xcb5a76],[185.644,1762.493,.464,.667,0x4a6228,0xc85b73],
 [186.073,1756.794,.577,.651,0x617431],[187.147,1753.599,.554,.767,0x4b5222],
 ...row(182.842,1756.039,182.823,1764.555,14,.426,.239,0x57732d),
 ...row(182.016,1768.639,187.285,1768.645,6,.883,1.83,0x395023),
 ...row(218.117,1751.215,218.045,1757.664,6,.816,1.457,0x41632f),
 ...row(218.704,1768.512,229.94,1768.921,12,.854,1.994,0x385124),
 ...row(212.201,1761.027,212.323,1766.113,7,.684,1.252,0x3c5c26,0xeab9cf),
 ...row(185.972,1763.267,186.459,1765.817,4,.399,.567,0x53662d,0xbd6178),
 [176.995,1755.084,.525,.634,0x638139],
 ...row(177.011,1757.293,176.924,1758.636,2,.431,.484,0x526832)
]
export const brickPortico=property({
 id:50294,plan,top:heights,siding:paint,extent:[176.212,1749.757,230.676,1770.091],
 grounds,fences,beds,
 build(f,l){
  const gate=f.sub(188.524,1751.331,W)
  for(const s of both){
   gate.box(1.208*s,1.049,0,.097,1.991,.093,0x383930,M.IRON,31)
   gate.beam([1.184*s,1.954,0],[0,1.687,0],.055,.045,0x383930,M.IRON)
  }
  gate.box(0,.241,0,2.389,.054,.052,0x34372e,M.IRON)
  const bars=l?22:10
  for(let j=0;j<bars;j++){
   const u=2.322*((j+.5)/bars-.5),h=1.441+.218*Math.abs(u)
   gate.box(u,.221+h/2,0,.031,h,.034,0x383930,M.IRON,15)
  }
  roofline(f,l)
  front(f,l)
  const R=rng(1703)
  for(let z=1763.851;z<1769.962;z+=R.b(.88,1.246)){
   bunch(f,l,176.872+R.b(-.163,.181),z,R.b(.319,.501),R.b(.291,.537),tint(0x687634,R.b(.8,1.116)))
  }
 },
 barriers(g){
  g.wall(188.524,1750.111,188.524,1752.541,.048)
  g.wall(186.686,1758.133,186.686,1758.923,.24)
  g.wall(186.686,1761.316,186.686,1762.116,.24)
 }
})
