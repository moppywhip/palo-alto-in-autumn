// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail,Placement,Span} from '../types/geometry.js' */
/** @import {Patio} from '../types/patios.js' */
// The adjoining tiled roofs step in elevation as well as projection.
// Their low flat rear sections have separate exhaust stacks and doors.
import {requireMesh} from './mesh.js'
import {M,pi,tint,sin} from './palette.js'
import {sign} from './atlas.js'
import {room,counter,tablet,displayCase} from './display.js'
import {shade,tiles,archBand} from './millwork.js'
import {shelter,sushiRoof} from './calAshShade.js'
import {patio,chair} from './calAshPatios.js'
import {site,apron,deck,solids,wall} from './calAshPlan.js'
import {cedar,ink,enamel,sash,aluminum,shell,service,downpipe,shutter,units} from './calAshMasonry.js'
import {bay,pendant,edgeLights,chalk} from './calAshShop.js'

const porcelain=0xece7dc,canopy=0x26272b,navy=0x243246,oyster=0xe2dacf
const honey=0xe4d399,cream=0xf1dfb5,sand=0xc09961,mortar=0xc3ab84
const split=-97.591,left=-108.427,right=-88.888,face=-13.944,back=-32.218
const walk=apron()
walk.slab(left,right,-14.437,-13.797,0xc0ac93,M.TRAVERTINE)
walk.slab(-108.309,-98.096,-9.951,-4.088,0x968679,M.AGGREGATE,deck)
walk.slab(-97.619,-82.07,-9.951,-4.087,0xb79e86,M.AGGREGATE,deck)
walk.slab(-108.419,-88.914,-32.809,-32.211,0xab9d8b,M.CONCRETE,.171)
/** @type {Patio[]} */
export const terrazza=[
 {name:'Jin Sho',
 style:{course:'sushi',table:0x454744,chairs:[0x393b39,0x41403c],seat:'weave',legs:0x84847f,meal:0xdf774f},
 rows:[[-106.844,-5.979,.021,15,5],[-103.851,-5.986,-.08,5,0],
  [-101.189,-6.106,.032,15,10],[-99.318,-8.516,pi/2,5,0],
  [-106.755,-8.469,1.604,5,5],[-104.288,-8.521,1.548,5,5],[-101.797,-8.53,1.597,5,0]],
 flowers:[[-108.022,-6.911,1.757,0x4a443a,pi/2,1],[-98.579,-5.496,.726,0x54362a,0,1,0xffe1ce,true]]},
 {name:'Terún',
 style:{course:'pizza',cloth:true,marble:true,table:porcelain,chairs:[oyster,0xc3c2bc,oyster,0xc3c2bc],legs:0x777774,seat:'weave',meal:0xbb542d},
 rows:[[-95.847,-6.37,-.035,15,0],[-92.979,-6.417,.014,15,5],[-89.294,-6.205,.017,11,10],
  [-86.542,-6.317,.037,5,0],[-84.112,-6.256,.048,11,0],[-93.447,-8.718,1.551,5,0]],
 flowers:[[-96.593,-4.472,1.642,canopy],[-93.242,-4.479,1.727,canopy],[-89.611,-4.487,1.788,canopy],
  [-86.711,-4.471,.488,canopy,0,1,0xd34446],[-82.586,-5.088,.557,canopy,0,1]],
 heaters:[[-96.86,-8.492,1],[-91.641,-8.72,1],[-88.189,-8.581,1],[-85.362,-7.982,1],[-83.297,-4.602,1]]}
]
const shades=[[-95.104,-5.169,1.495,-.094],[-91.262,-5.134,1.41,.031],[-87.885,-5.102,1.386,.098],[-84.824,-5.056,1.35,.124]]

// Square cantilever parasol. The diagonal seams meet at the apex.
// Stripes run around all four sides, with a slim ivory piping.
/** @param {Frame} q @param {Detail} l @param {number} r */
function striped(q,l,r){
 q.box(0,.081,0,.868,.149,.812,porcelain,M.CONCRETE,31)
 q.pole(0,0,.123,2.981,.053,sash,M.METAL,.047,7,'end')
 q.beam([0,3.093,0],[0,2.964,-r*.992],.061,.061,ink,M.METAL)
 if(l===2){
  q.pole(0,0,.167,.049,.141,sash,M.METAL,.139,8,'end')
  q.beam([0,2.343,0],[0,3.029,-r*.598],.036,.033,sash,M.METAL)
 }
 const n=l===2?13:l?7:1
 for(let i=0;i<4;i++){
  const f=q.sub(0,-r*.992,i*pi/2)
  /** @param {number} s @param {number} j */
  const p=(s,j)=>f.p(s*r*j/n,2.969-.528*j/n,r*j/n)
  f.b.tri(p(0,0),p(-1,1),p(1,1),ink,M.FABRIC)
  for(let j=1;j<n;j++)f.b.quad(p(-1,j+1),p(1,j+1),p(1,j),p(-1,j),j%2?porcelain:canopy,M.FABRIC)
  f.front(0,2.416,r,r*2,.05,porcelain,M.FABRIC)
  if(l===2)f.pipe([0,2.923,0],[r,2.419,r],.017,ink,M.METAL,.014,4,false)
 }
}
/** @param {Placement} f @param {Detail} l @param {Obstacles} [g] */
function street(f,l,g){
 shelter(f,l,g,sushiRoof)
 if(!g&&!l)return
 for(let p of terrazza)patio(p,f,l,g)
 for(let [x,z,r,a]of shades){
  const v=f.sub(x,z,a,deck)
  if(g)g.rect(v,0,0,.881,.819,.038)
  else{requireMesh(v);striped(v,l,r)}
 }
 // Blue belt barrier with weighted stainless feet at Jin Sho.
 if(g){wall(g,f,-108.053,-4.45,-99.574,-4.45,.089);return}
 requireMesh(f)
 const a=f.sub(-103.815,-4.45,0,deck)
 a.box(0,.941,0,8.484,.082,.022,0x34638e,M.FABRIC,31)
 for(let i=-2;i<=2;i++){
  const q=a.sub(2.121*i,0)
  q.pole(0,0,.01,.987,.024,aluminum,M.CHROME,.022,6,false)
  q.pole(0,0,.008,.052,.161,0x8d8e88,M.CHROME,.139,7,'end')
  if(l)q.pole(0,0,.881,.134,.043,sash,M.METAL,.043,7,'end')
 }
}
/**
 * @param {Span} q @param {Detail} l @param {number} eave @param {number} ridge @param {number} edge
 * @param {number} c @param {number} w
 */
function tileFront(q,l,eave,ridge,edge,c,w){
 const width=q.len,z=-4.519,d=4.519+edge
 tiles(q,0,eave,z,width-.008,d,ridge-eave,w,l===2)
 q.box(0,eave-.161,edge-.088,width+.054,.195,.171,c,M.STUCCO,61)
 q.box(0,eave-.127,edge/2,width,.089,edge+.01,tint(c,.82),M.STUCCO,32)
 // Tightly fitted parapet at the side of each pitch.
 for(let s of [-1,1]){
  const u=s*(width/2-.136),g=q.sub(u,0,s*pi/2)
  const a=g.p(0,eave-.201,0),b=g.p(s*z,ridge,0),d=g.p(s*z,eave-.201,0)
  q.b.tri(a,s===1?d:b,s===1?b:d,c,M.STUCCO)
  q.beam([u,eave+.114,edge-.041],[u,ridge+.112,z],.204,.302,c,M.STUCCO)
  q.box(u,eave-.51,edge-.204,.307,.948,.382,c,M.STUCCO,13)
  q.box(u,eave-.208,edge-.21,.429,.173,.491,tint(c,1.151),M.STUCCO,61)
 }
 const rearY=eave+.419,R=width/2
 q.b.quad(q.p(-R,ridge,z),q.p(R,ridge,z),q.p(R,rearY,-9.027),q.p(-R,rearY,-9.027),0xc0b39d,M.ROOF)
 q.box(0,eave+.124,-11.416,width,.592,13.709,c,M.STUCCO,14)
 for(let s of [-1,1]){
  const x=s*R
  q.b.tri(q.p(x,rearY,z),q.p(x,s>0?rearY:ridge,s>0?-9.027:z),q.p(x,s>0?ridge:rearY,s>0?z:-9.027),c,M.STUCCO)
 }
 q.flat(0,rearY,-13.646,width,9.244,0xafa797,M.ROOF)
 if(!l)return
 for(let i=0,n=Math.round(width/.437);i<n;i++){
  const x=width*((i+.5)/n-.5)
  q.box(x,eave-.339,edge-.167,.146,.267,.241,tint(c,.841),M.STUCCO,45)
  q.box(x,eave-.511,edge-.243,.101,.093,.199,tint(c,.779),M.STUCCO,45)
 }
}
/** @param {Frame} q @param {Detail} l @param {number} d @param {number} tone @param {boolean} [white] */
function dining(q,l,d,tone,white=false){
 const r=q.sub(0,-d,0,.162)
 r.box(0,.733,0,.913,.067,.763,tone,white?M.FABRIC:M.PLANK,31)
 r.box(0,.334,0,.154,.693,.179,ink,M.METAL,31)
 if(l===2){
  for(let s of [-1,1]){
   chair(r.sub(s*.633,0,s*pi/2),1,white?0x6b5044:ink)
   r.pole(.248*s,0,.768,.021,.114,enamel,M.GLAZE,.132,8,'end')
  }
  r.pole(0,.17,.768,.173,.067,0x7b643c,M.GLAZE,.055,6,'end')
 }
}
/** @param {Span} q @param {Detail} l */
function sushi(q,l){
 const z=-.231
 q.box(0,3.618,-.107,q.len,1.481,.225,honey,M.STUCCO,45)
 for(let x of [-5.271,-2.399,2.323,5.239]){
  q.box(x,1.548,-.144,.311,3.106,.336,honey,M.STUCCO,13)
  q.box(x,.492,-.129,.337,1.065,.371,sand,M.STUCCO,29)
 }
 for(let x of [-3.819,3.788])bay(q.sub(x,0),l,2.614,2.992,.231,honey,sash,.692,0,1,2,2.399)
 const v=bay(q,l,4.504,2.994,.231,honey,ink,.226,1.921,0,1,2.399,'454')
 shade(q,0,3.436,10.248,0,1.348,navy,l,'','Sans',0,.398,.398)
 if(!l)return
 for(let x of [-3.843,0,3.843])archBand(q,x,3.268,.024,x?2.226:3.521,.409,.057,sand,M.STUCCO,l,12)
 sign(q,-.402,2.722,1.357,2.257,.287,'JIN SHO',0xdd5346,'Serif',670,8)
 sign(q,1.294,2.724,1.358,.861,.297,'陣 匠',0xe46049,'Heiti TC',610,3)
 room(v,q.len-.283,3.018,8.611,0xc59769,0x74503a,0x604838)
 const bar=v.sub(2.204,-5.161,pi/2)
 counter(bar,5.937,1.109,.896,0x725144,0xd5b88c)
 displayCase(bar,0,-.103,4.419,.369,.464,1.109,l,0x786d5c)
 for(let i=-2;i<=2;i++){
  const b=bar.sub(i*1.083,.902)
  b.pole(0,0,.194,.603,.044,sash,M.METAL,.039,6,false)
  b.pole(0,0,.791,.081,.19,ink,M.MATTE,.212,7,'end')
  if(l===2)for(let k=0;k<3;k++)bar.box(i*.793+k*.237-.221,1.186,-.074,.191,.062,.211,[0xcd7252,0xae4b40,0xebc6a0][k],M.MATTE,29)
 }
 for(let d of [1.331,3.541,5.779,7.163]){
  dining(v.sub(-2.744,0),l,d,0x916342)
  const p=v.sub(-2.714,-d)
  p.pole(0,0,2.518,.484,.014,sash,M.METAL,.011,4,false)
  p.pole(0,0,2.176,.379,.191,0xffdab1,M.GLOW,.191,9,'end')
  if(l===2)for(let k=0;k<=5;k++)p.pole(0,0,2.18+.073*k,.012,.195,0xb48b5f,M.METAL,.195,8,false)
 }
 if(l===2)for(let i=0;i<23;i++)v.box(-4.981,1.597,-1.183-i*.319,.114,2.768,.078,cedar,M.PLANK,29)
}
/** @param {Frame} v @param {Detail} l */
function forno(v,l){
 // Wood-fired oven behind an open counter, with a shallow black mouth
 // and the glowing band of coals set in under the brick springers.
 const a=v.sub(2.141,-6.717)
 a.box(0,.667,0,2.48,1.142,1.645,0xb98657,M.BRICK,31)
 a.box(0,1.258,.006,2.773,.171,1.816,0xe1cc9e,M.TRAVERTINE,31)
 a.ball(0,1.26,-.076,1.213,0xc99759,M.TILE,1.286,1.011,10)
 a.pole(0,-.072,2.286,.721,.277,sash,M.METAL,.277,8,false)
 a.arch(0,1.343,.998,1.261,.658,0x3f2a25,M.BRICK,10)
 a.arch(0,1.352,1.011,1.012,.544,0x271e19,M.MATTE,10)
 a.box(0,1.396,1.047,.858,.058,.116,0xe47638,M.GLOW,31)
 if(l===2)for(let k=-3;k<=3;k++)
  a.box(k*.112,1.432,1.05,.094,.106+.039*sin(k),.073,0xfcba58,M.GLOW,31)
}
/** @param {Span} q @param {Detail} l */
function pizza(q,l){
 q.box(0,3.392,-.174,q.len,1.058,.378,cream,M.STUCCO,45)
 const v=bay(q,l,q.len-.348,2.928,.188,cream,canopy,.277,1.867,-1,5,2.481)
 for(let s of [-1,1]){
  q.box(s*(q.len/2-.111),1.592,-.11,.219,3.188,.226,sand,M.STUCCO,13)
  q.box(s*(q.len/2-.134),.498,-.131,.301,1.102,.316,mortar,M.STONE,29)
 }
 q.box(0,3.124,.307,q.len-.111,.692,.791,canopy,M.METAL,61)
 if(!l)return
 sign(q,-.528,3.151,.711,2.198,.423,'Terún',porcelain,'Serif',640,6,false,true)
 sign(q,1.029,3.103,.713,.601,.184,'448',porcelain,'Sans',430,4)
 edgeLights(q,l,0,.558,2.838,7.427,4)
 room(v,q.len-.232,3.041,8.169,0xb28a65,0x8a755e,0x6c5141)
 const bar=v.sub(1.917,-3.126)
 counter(bar,3.527,1.166,.984,0xad794d,0xe7dfc9)
 tablet(bar,1.056,0,1.171,l)
 forno(v,l)
 for(let d of [1.574,3.756,5.983]){
  dining(v.sub(-1.311,0),l,d,porcelain,true)
  pendant(v,-1.311,-d,3.052,2.031,canopy,.246)
 }
 for(let i=0;i<4;i++){
  v.box(1.141,1.937+i*.299,-7.937,2.097,.069,.247,cedar,M.PLANK,29)
  if(l===2)for(let k=0;k<9;k++)v.box(.352+k*.214,2.061+i*.299,-7.933,.11,.188,.101,k%2?0x456540:0x763733,M.GLASS,29)
 }
 // Black cord suspended under the leading edge of the tile.
 for(let i=-4;i<=4;i++){
  const x=i*.908,y=3.116+.024*i*i,X=x+.908,Y=3.116+.024*(i+1)*(i+1)
  if(i<4)q.pipe([x,y,1.29],[X,Y,1.29],.013,ink,M.METAL,.013,4,false)
  q.pole(x,1.29,y-.075,.073,.031,ink,M.METAL,.031,6,false)
  q.pole(x,1.29,y-.148,.077,.043,0xffe8b9,M.GLOW,.027,6,true)
 }
 for(let s of [-1,1])q.pipe([s*3.632,3.5,1.29],[s*3.632,3.863,1.29],.017,ink,M.METAL,.017,5,false)
}
/** @param {Frame} f @param {Detail} l */
function build(f,l){
 const a=shell(f,left,split,face,back,4.448,honey,M.STUCCO,0),
 b=shell(f,split,right,face,back,4.079,cream,M.STUCCO,0)
 tileFront(a,l,4.448,6.39,.411,honey,0xb15b39)
 tileFront(b,l,4.079,5.771,1.427,cream,0xa84d31)
 sushi(a,l)
 pizza(b,l)
 street(f,l)
 if(!l)return
 const r=f.sub(-98.653,back,pi)
 for(let i of [-7.228,5.207]){
  service(r,l,i,0,i>0?0x837060:0x807a60)
  shutter(r,l,i+1.845,2.299,.067,1.423,1.007,aluminum)
 }
 downpipe(r,l,1.285,4.666)
 units(a,l,4.881,[[-1.703,-13.786,2.418,1.691,.793],[3.223,-12.731,1.638,2.103,.853]])
 units(b,l,4.523,[[-1.357,-11.058,2.414,2.063,1.103],[2.884,-15.232,1.502,1.041,.728]])
 for(let [x,z,y]of [[-96.522,-25.22,4.51],[-92.249,-29.19,4.51],[-103.61,-26.625,4.881]]){
  f.pole(x,z,y,1.492,.256,sash,M.METAL,.256,8,false)
  f.pole(x,z,y+1.487,.239,.434,aluminum,M.METAL,.369,8,'end')
 }
 if(l===2){
  chalk(f.sub(-98.514,-13.017,-.235,.14),l,'Jin Sho',['Sushi','Sashimi','Lunch'])
  chalk(f.sub(-89.324,-13.164,.234,.14),l,'Terún',['Pizza','Pasta','Vino'],ink)
 }
}
/** @param {Frame<null>} f @param {Obstacles} g */
function walls(f,g){
 solids(g,f,[[left,right,face-.112,back],[-98.834,-98.184,-13.317,-12.706],[-89.653,-88.996,-13.44,-12.855]])
 street(f,0,g)
}
export const tileRestaurants=site(44748,build,walls,walk)
