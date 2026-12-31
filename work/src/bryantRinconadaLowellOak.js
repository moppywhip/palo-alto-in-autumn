// 1749 Bryant. The formal front and the garage face different streets.
// A small gable on white columns stands between paired trellises,
// overlooking Tennyson. Two gated approaches meet at the west wing.
import {M,rng,tint} from './palette.js'
import {E,N,S,W,both,rect,walls,gableZ,hipX,hipZ,shed} from './bryantNeighborsRoof.js'
import {lights,entry,garage,drain,fan,number,column,porchLight} from './bryantNeighborsTrim.js'
import {strip,slab,stoop,row,loam} from './bryantNeighborsYard.js'
import {bunch} from './bryantNeighborsGrass.js'
import {cart} from './eastHomeParts.js'
import {property} from './bryantRinconadaYard.js'
import {drive,verge,postRail,brickGate} from './bryantRinconadaLowell.js'

const trim=0x495447,cream=0xd9ceb5,iron=0x39382e,glass=0x84969b,red=0xb27256
const paint={color:cream,material:M.CLAP,trim,roof:0x838275,skirt:.31,foundation:0x937f6b}
const front=1801.476,doorX=195.391
const plan=[
 184.617,1781.394,184.617,1791.326,188.523,1791.326,188.523,front,
 202.721,front,202.721,1797.313,208.313,1797.313,208.313,1791.446,
 202.409,1791.446,202.409,1789.553,201.592,1789.553,201.592,1782.122,
 193.285,1782.122,193.285,1781.394]
const top=[3.307,3.528,3.343,3.343,3.343,2.672,3.302,3.24,3.228,3.128,3.272,3.369,3.186,3.227]
const west=rect(185.351,1791.299,188.54,1798.686)
const upper=[
 188.523,1790.823,188.523,front,202.721,front,202.721,1796.337,
 206.952,1796.337,206.952,1789.543,195.833,1789.543,195.833,1786.999,
 191.481,1786.999,191.481,1790.848]

function roofs(f,l){
 walls(f,upper,6.009,paint,3.343)
 walls(f,west,3.367,paint)
 hipX(f,l,paint,188.056,1789.843,203.816,1801.688,5.955,8.422,6.087,5.702)
 hipX(f,l,paint,194.11,1789.12,207.395,1797.071,5.89,7.37,3.19,1.966)
 hipZ(f,l,paint,191.073,1786.038,197.247,1792.816,5.932,7.198,3.164,.896)
 hipX(f,l,paint,184.216,1781.159,202.17,1792.964,3.059,5.105,5.341,5.188)
 hipZ(f,l,paint,184.812,1792.636,189.852,1799.268,3.131,3.957,2.014,2.321)
 hipX(f,l,paint,201.181,1790.92,208.778,1797.468,2.951,3.646,2.586,2.647)
 shed(f.sub(204.616,1800.477),l,paint,4.059,3.643,2.546,2.912)
 shed(f.sub(195.972,1778.764,N),l,paint,7.718,3.561,3.422,3.188)
 f.box(195.979,2.923,1780.704,7.696,.409,3.815,0x97957e,M.STUCCO)
 for(const x of [192.493,196.236,199.417])column(f,l,x,1779.168,.134,3.011,.112,trim)
 for(const p of [[196.046,1794.635,8.154],[196.817,1794.618,8.163],[199.181,1791.72,6.874],
  [195.996,1787.558,6.472],[198.02,1783.321,3.886]]){
  f.pole(p[0],p[1],p[2],.452,.071,0x73736b,M.METAL,.068,6,true)
  if(l)f.pole(p[0],p[1],p[2]+.449,.063,.108,0x575858,M.METAL,.088,6,true)
 }
}
function flowerBox(q,l,x,y,w,green){
 q.box(x,y,.187,w,.306,.285,cream,M.CLAP,29)
 q.box(x,y+.149,.195,w+.071,.075,.335,trim,M.PLANK)
 q.box(x,y-.138,.183,w+.071,.054,.325,trim,M.PLANK)
 if(l)for(const s of both)q.box(x+s*(w*.5-.143),y-.193,.126,.061,.17,.156,trim,M.PLANK,29)
 if(green&&l){
  const R=rng(x*17+641)
  for(let i=0;i<19;i++){
   const u=x+w*((i+.5)/19-.5),a=y+R.b(.182,.288)
   q.b.spray(q.p(u,a,.25),q.a,-.305,.371,.305,R.b(-.201,.312),
    tint(0x556230,R.b(.825,1.235)),M.SHRUB,[-.822*q.v,.558,.822*q.u])
  }
 }
}
function trellis(q,l){
 // A shallow timber brow over a wide leaded light. The two thin
 // posts at the outside corners stand in the brick border.
 q.box(0,3.082,.649,3.589,.176,.124,trim,M.PLANK)
 q.box(0,3.294,.396,3.714,.055,.891,0x686858,M.METAL)
 for(const s of both){
  column(q,l,s*1.573,.64,.122,3.011,.09,trim)
  q.beam([1.558*s,2.685,.631],[1.299*s,3.075,.631],.059,.076,trim,M.PLANK)
 }
 if(l)for(let j=0;j<11;j++)q.box((j-5)*.335,3.192,.429,.072,.133,.98,trim,M.PLANK)
 q.front(0,2.138,.004,2.808,1.65,trim,M.PLANK)
 for(const s of both)lights(q,l,s*1.091,2.124,.374,1.342,1,2,trim)
 lights(q,l,0,2.027,1.518,1.132,1,1,trim,0,glass)
 lights(q,l,0,2.751,1.51,.197,3,1,trim)
 flowerBox(q,l,0,1.16,2.871,true)
}
function facade(f,l){
 const q=f.sub(doorX,front+.006)
 entry(q,l,.58,0x425041,trim,1.197,2.098,3)
 fan(q,l,0,2.778,1.413,.256,trim,5)
 gableZ(f,l,{...paint,inset:.196},193.624,1801.259,197.158,1803.237,3.496,4.159,null,1802.992)
 q.box(0,3.341,1.603,3.323,.126,.131,trim,M.PLANK)
 q.box(0,3.419,1.643,3.423,.044,.212,cream,M.PLANK)
 for(const s of both){
  q.box(s*.945,1.888,.082,.088,2.151,.194,trim,M.PLANK)
  q.front(s*.844,1.688,.083,.204,1.841,0x859398,M.GLASS)
  for(const p of [.683,1.158,1.616,2.023,2.603])q.box(s*.832,p,.108,.232,.029,.102,trim,M.PLANK,29)
  q.pole(s*1.349,1.493,.548,2.772,.086,trim,M.PLANK,.071,l===2?10:6,true)
  q.box(s*1.349,.709,1.492,.229,.314,.239,0xc9bca8,M.STONE)
  for(const y of [3.258,3.297])q.box(s*1.349,y,1.493,.243,.042,.231,trim,M.PLANK)
  porchLight(q,l,s*1.094,2.248,iron)
  for(let j=0;j<3;j++)q.box(s*1.027,1.317+j*.499,.21,.056,.104,.182,0x4f523f,M.PLANK)
  const x=s*4.018
  trellis(q.sub(x,0))
  lights(q,l,x,4.767,2.298,1.453,2,3,trim)
  flowerBox(q,l,x,3.819,2.564,false)
 }
 number(q.sub(0,1.536),l,.001,3.344,'1749',cream)
 lights(q,l,0,4.778,1.448,1.331,2,3,trim)
 for(const x of [-6.746,7.18])drain(q,l,x,5.876,trim)
 const west=f.sub(188.518,1796.226,W)
 for(const u of [-3.741,-.862,2.38,4.185])lights(west,l,u,4.731,1.151,1.434,1,3,trim)
 lights(f.sub(185.344,1796.23,W),l,0,1.871,2.226,1.472,3,3,trim)
 lights(f.sub(186.825,1798.692),l,0,1.773,1.847,1.577,2,3,trim)
 lights(f.sub(204.803,1796.343),l,0,4.638,2.066,1.374,2,3,trim)
 for(const z of [1784.252,1787.438])lights(f.sub(201.599,z,E),l,0,1.862,1.628,1.316,2,3,trim)
 lights(f.sub(196.587,1782.117,N),l,0,1.733,2.647,1.635,3,2,trim)
 lights(f.sub(193.616,1786.993,N),l,0,4.912,1.689,1.449,2,3,trim)
 const g=f.sub(184.611,1786.334,W)
 garage(g.sub(-1.521,0),l,4.348,2.211,0xd9d1c1,trim,0,true)
 garage(g.sub(2.031,0),l,2.396,2.211,0xd9d1c1,trim,0,true)
 for(const x of [-3.962,.707,3.682])porchLight(g,l,x,2.356,trim)
 const side=f.sub(205.321,1797.317)
 entry(side,l,.607,0x657455,trim,1.487,1.983,3)
 for(const s of both){
  side.box(s*1.674,1.368,2.938,.161,2.362,.164,trim,M.PLANK,15)
  side.box(s*1.718,.983,2.126,.088,.896,.088,trim,M.PLANK,15)
  side.box(s*1.721,1.473,1.557,.073,.074,3.12,trim,M.PLANK)
 }
}

const bryantGate=1784.942,tennysonGate=204.918,westFoot=1806.123
const ironPiers=[[179.793,westFoot,W,1.279],[tennysonGate,1815.911,S,2.763]]
const carts=[[205.566,1820.265,0x497896],[206.427,1820.274,0x44799a],[207.502,1820.22,0x373d39]]
const rails=[[179.761,1787.265,179.761,1805.094],[179.76,1807.102,179.76,1815.773],
 [179.76,1815.773,203.16,1815.773],[206.691,1815.78,210.046,1815.78]]
const grounds=[
 verge(true,1770.371,1782.235),verge(true,1787.67,1805.445),verge(true,1806.737,1815.567),
 strip(179.037,1770.463,184.591,1782.272,0x68442c,M.SOIL,.119),
 strip(179.054,1787.651,184.676,1816.811,0x724b32,M.SOIL,.121),
 strip(183.052,1801.56,208.983,1815.773,0x789444,M.GRASS,.123),
 strip(179.091,1815.688,210.102,1816.789,loam,M.SOIL,.124),
 strip(179.951,1818.351,202.323,1819.432,0x8c6343,M.SOIL,.121),
 strip(207.376,1818.342,210.142,1819.427,loam,M.SOIL,.122),
 drive(true,184.628,bryantGate,4.593,0xc3b597),
 strip(180.266,1787.233,184.628,1790.313,0xc3b597,M.AGGREGATE,.146),
 strip(176.326,1805.499,177.539,1806.745,0xb2a387,M.AGGREGATE,.14),
 strip(178.879,1805.481,195.917,1806.76,red,M.BRICKWALK,.148),
 strip(194.211,1802.688,196.633,1806.593,red,M.BRICKWALK,.15),
 ...stoop(doorX,front-.014,S,3.171,1.664,.58,2.787,.309,red,M.BRICKWALK,.15),
 {...strip(203.35,1815.051,206.557,1816.877,0xc4b8a7,M.AGGREGATE,.146),
  crossing:[tennysonGate,1819.543,S,3.961]},
 strip(205.031,1801.368,206.731,1815.11,0xae6246,M.HERRINGBONE,.149),
 strip(201.967,1804.386,206.512,1806.021,0xb56c4f,M.BRICKWALK,.147),
 strip(202.706,1799.234,207.312,1804.437,0xb56c4f,M.BRICKWALK,.148),
 ...stoop(205.321,1797.302,S,3.627,3.035,.607,3.191,.291,red,M.BRICKWALK,.148)
]
const fences=[
 [179.748,1770.46,179.748,1782.513,1.945,'hedge',0x425424,.729],
 [179.738,1782.53,179.738,1787.315,1.885,'cedar',0x65845b,.141],
 [179.753,1770.35,210.157,1770.35,1.78,'cedar',0x84634c,.157],
 [210.157,1770.424,210.157,1815.731,1.691,'cedar',0x87624d,.143]
]
const beds=[
 ...row(179.338,1788.356,179.332,1804.647,17,.46,.965,0x547033),
 ...row(179.378,1807.873,179.431,1815.283,8,.412,.899,0x567131),
 ...row(180.378,1816.286,202.811,1816.281,23,.474,.946,0x567234),
 ...row(207.103,1816.272,209.87,1816.324,4,.439,.827,0x597735),
 ...row(181.144,1770.973,181.314,1780.921,8,.886,1.788,0x4a632f),
 ...row(203.928,1772.686,209.071,1772.629,5,.918,2.377,0x607033)
]
export const tenOak=property({
 id:50295,plan,top,siding:paint,
 extent:[176.237,1770.209,210.239,1819.527],grounds,fences,beds,
 posts:carts.map(([x,z])=>[x,z,.301]),
 barriers(g){
  for(const [x,z,X,Z]of rails)g.wall(x,z,X,Z,.059)
  for(const [x,z,a,width]of ironPiers){
   const d=width/2+.226
   g.wall(x-Math.cos(a)*d,z-Math.sin(a)*d,x+Math.cos(a)*d,z+Math.sin(a)*d,.157)
  }
  g.poly(west)
 },
 build(f,l){
  roofs(f,l)
  facade(f,l)
  const gate=f.sub(179.739,bryantGate,W)
  for(const s of both){
   gate.box(2.326*s,1.112,.016,.193,2.015,.192,0x53704e,M.IRON,31)
   gate.box(2.326*s,2.145,.016,.223,.066,.223,0x65815f,M.IRON)
   if(l)gate.box(1.109*s,.179,.051,2.241,.052,.034,0x4c6046,M.IRON)
  }
  gate.box(0,1.076,.06,.033,1.842,.036,0x51684e,M.IRON)
  for(const [x,z,X,Z]of rails)postRail(f,l,x,z,X,Z)
  for(const [x,z,a,w]of ironPiers)brickGate(f.sub(x,z,a),l,w)
  const R=rng(1749)
  for(const [x,z,c]of carts)cart(f.sub(x,z,S,-.133),l,c,.914)
  const green=0x7f9243
  for(const [z,Z]of [[1770.876,1781.996],[1789.565,1805.061],[1807.213,1815.313]]){
   for(let v=z;v<Z;v+=R.b(.712,1.172))bunch(f,l,176.846+R.b(-.101,.141),v,R.b(.395,.563),R.b(.371,.792),tint(green,R.b(.802,1.112)))
  }
  for(let x=181.832;x<202.47;x+=R.b(.822,1.443))
   bunch(f,l,x,1818.894+R.b(-.113,.122),R.b(.314,.481),R.b(.312,.537),tint(0x848b49,R.b(.761,1.149)))
 }
})
