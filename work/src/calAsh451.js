// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail,Placement,Span} from '../types/geometry.js' */
/** @import {Patio,PatioStyle} from '../types/patios.js' */
// Recessed west salon and narrow blue and white counter-service kitchen.
import {requireMesh} from './mesh.js'
import {M,pi,rng,tint} from './palette.js'
import {sign} from './atlas.js'
import {room,counter,tablet,displayCase} from './display.js'
import {tiles} from './millwork.js'
import {strand} from './props.js'
import {apron,site,deck,solids,frontage} from './calAshPlan.js'
import {shell,cap,service,shutter,units,downpipe,sash,ink,enamel,aluminum,cedar} from './calAshMasonry.js'
import {patio,chair} from './calAshPatios.js'
import {station,waiting} from './calAshSalon.js'
import {bay,slope,pendant,edgeLights} from './calAshShop.js'
const a=-108.094,b=-98.023,z=13.578,end=35.152,join=-103.35
const ivory=0xede6d5,marble=0xe9e4da,plaster=0xe1d3be,wood=0x836347,marine=0x294c96
const white=0xf0eee7,blue=0x849ab3,tab=0x4b6c9a,navy=0x253757,terra=0xa35a38
const pad=apron()
pad.slab(a,b,13.235,14.797,0xbab09e,M.CONCRETE,.156)
pad.slab(-107.87,-97.444,1.276,9.998,0x928575,M.AGGREGATE,deck)
pad.slab(-108.113,-98.094,35.059,36.944,0xb4a695,M.CONCRETE,.147)
/** @type {PatioStyle} */
const style={table:marble,chairs:[0x8b9ebc,0x7f98b7,0x5978a3],seat:'steel',legs:aluminum,marble:true,meal:0xab6935,canopy:2.539}
/** @type {Patio[]} */
export const greek=[{
 name:'Kali Greek Kitchen',style,
 // Pairs of small marble tables pulled together next to the white lattice.
 rows:[[-106.386,2.978,.012,5,5],[-105.564,2.989,.012,5,4],
  [-103.208,2.907,-.033,5,5],[-102.387,2.881,-.033,5,5],
  [-100.075,3.011,.019,5,0],[-99.25,3.027,.019,5,0],
  [-106.164,5.739,.02,5,0],[-103.335,5.772,.028,5,5],[-100.511,5.677,-.047,5,0],
  [-105.964,8.415,-.093,5,5],[-103.126,8.411,.047,5,0],[-100.199,8.462,.089,5,0]],
 flowers:[[-107.511,3.235,2.732,white,pi/2,1,0xe59b40],[-97.794,3.283,2.716,white,pi/2,1,0x9fbc4a],
  [-107.511,6.639,3.726,white,pi/2,1,0xba813a],[-97.794,6.831,3.709,white,pi/2,1,0xc6a14d]],
 parasols:[[-104.736,6.888,navy,1.727,2.689],[-101.677,7.233,navy,1.654,2.697]]
},{
 name:'Kali Greek Kitchen',style,base:.139,
 rows:[[-100.435,12.523,pi/2+.042,5,0]],
 flowers:[[-98.53,12.712,.983,white,pi/2,1],[-107.406,13.081,.459,sash,0,1,0,true],[-105.639,13.039,.422,sash,0,1,0,true]]
}]
/** @param {Placement} f @param {Detail} l @param {Obstacles} [g] */
function lattice(f,l,g){
 for(let x of [-107.673,-97.632]){
  if(g){
   g.rect(f,x,5.216,.121,6.944,.032)
   continue
  }
  requireMesh(f)
  const q=f.sub(x,5.089,pi/2,deck)
  for(let u of [-3.302,.369,3.553]){
   q.box(u,.86,0,.089,1.741,.094,white,M.PLANK,31)
   q.pole(u,0,1.724,.123,.081,white,M.METAL,.004,4,'end')
   if(l){
    q.box(u,1.713,0,.118,.043,.118,white,M.PLANK,31)
    q.box(u,1.691,.051,.059,.069,.014,aluminum,M.METAL,31)
   }
  }
  for(let y of [.761,1.017,1.524])q.box(.126,y,0,6.839,.071,.081,white,M.PLANK,31)
  if(l)for(let i=-18;i<=19;i++){
   q.box(.176*i,.889,0,.036,.341,.048,white,M.PLANK,31)
   if(l===2)q.box(.176*i,.888,0,.175,.035,.038,white,M.PLANK,31)
  }
 }
 if(g)return
 requireMesh(f)
 // Black cable between the high points of the two side screens.
 const q=f.sub(-102.652,1.787,0,deck)
 for(let side of [-1,1]){
  q.pole(side*5.02,0,1.708,.684,.023,sash,M.METAL,.021,6,'end')
 }
 strand(q,10.043,l,.176,2.385)
}
/** @param {Span} q @param {Detail} l */
function kitchen(q,l){
 const v=bay(q,l,q.len,3.832,.164,ivory,0x253037,1.001,1.212,1,4,3.106,'451')
 q.box(0,2.853,.208,q.len-.113,.083,.522,navy,M.METAL,29)
 slope(q.sub(-.213,.017),l,q.len-.484,3.113,1.315,.491,marine,'',enamel,'Sans',.226,.181)
 q.box(-.213,2.635,1.337,q.len-.477,.036,.029,0xd7e3e8,M.METAL,29)
 if(!l)return
 sign(q,-.391,4.346,.054,1.704,.731,'Kali',0x233c72,'Sans',550,-2,false,true)
 for(let [i,text]of ['GREEK','KITCHEN'].entries())sign(q,.927,4.345-i*.133,.067,.608,.154,text,navy,'Sans',800,2)
 room(v,q.len-.117,3.943,8.414,ivory,0xc9b59b,0xe2d8c6)
 const bar=v.sub(-.397,-5.091,.069)
 counter(bar,3.903,.963,1.083,marine,marble,M.JADE_CHECKS)
 displayCase(bar,-.532,.127,2.556,.457,.746,.982,l)
 tablet(bar,1.337,.047,.994,l)
 for(let i=0;i<7;i++){
  const x=-1.608+i*.359
  bar.box(x,1.046,.201,.313,.114,.406,aluminum,M.CHROME,31)
  if(l===2){
   bar.box(x,1.107,.216,.289,.02,.38,[0x669543,0xc2633e,0xdac273,0xb19167,0xe3e2d0,0x768437,0xba8352][i],M.MATTE,31)
   bar.pipe([x,1.107,.188],[x+.056,1.289,.096],.015,aluminum,M.CHROME,.019,4,false)
  }
 }
 for(let [i,t]of ['PITA','SALADS','RICE'].entries()){
  const x=(i-1)*1.361
  v.box(x,2.679,-8.211,1.224,.928,.089,navy,M.METAL,29)
  v.front(x,2.672,-8.161,1.142,.846,0xf4e8d4,M.GLOW)
  if(l===2)sign(v,x,2.974,-8.155,.847,.138,t,marine,'Sans',660,3)
  for(let j=0;j<6;j++)v.front(x,2.803-j*.083,-8.156,.938-j*.061,.017,0x795d41)
  pendant(v,x,-4.659,3.922,2.385,0xf5f3ef,.206)
 }
 for(let i=0;i<2;i++){
  const p=v.sub(-1.469,-.946-i*2.211,.107*i,.159)
  p.box(0,.751,0,1.074,.056,.687,marble,M.TRAVERTINE,31)
  p.pole(0,0,0,.735,.057,sash,M.METAL,.058,6,false)
  for(let x of [-.687,.734])chair(p.sub(x,0,x>0?pi/2:-pi/2),1,tab,'steel')
 }
 v.box(-q.len/2+.064,2.063,-4.191,.163,1.312,8.194,0x456496,M.JADE_CHECKS,13)
 edgeLights(v,l,-1.434,-1.943,3.817,1.547,3)
}
/** @param {Span} q @param {Detail} l */
function salon(q,l){
 const v=bay(q,l,q.len,2.633,.22,ivory,0xbab8ae,.941,1.071,-1,2,2.315,'453')
 if(!l)return
 sign(q,0,3.359,.047,q.len-.129,.358,"HAIRSHAPER’S CLUB",0x582f30,'Serif',670,1,false,true)
 sign(v,.627,2.116,-.098,.806,.147,'OPEN',0xf84936,'Sans',700,3,true)
 room(v,q.len-.117,3.296,7.863,0xc6b198,0xa99b88,0xe1d1c3)
 const left=v.sub(-q.len*.5+.116,-3.157,-pi/2),right=v.sub(q.len*.5-.142,-2.373,pi/2)
 for(let i=0;i<2;i++)station(right.sub(-i*2.131,.017),l,0x453633,false,false,.154-i*.37)
 waiting(left,l,1.968,0x4a382f)
 counter(v.sub(.249,-6.486,.121),1.926,1.147,.879,0x794f36,0xc7aa84)
 tablet(v,.507,-6.396,1.182,l)
 for(let i=0;i<3;i++)v.box(.073,3.107,-1.028-i*2.174,2.098,.082,.312,0xfff0ce,M.GLOW,47)
}
/** @param {Frame} f @param {Detail} l */
function building(f,l){
 const q=shell(f,a,b,z,end,4.143,0xe7dcbd),w=q.len
 const k=frontage(f,join+.069,b-.264,z),s=frontage(f,a+.348,join-.06,z)
 q.box(0,4.512,-.13,w,1.338,.307,plaster,M.STUCCO,61)
 s.box(0,3.316,-.11,s.len+.321,1.447,.263,plaster,M.STUCCO,13)
 q.box(.242,1.932,-.011,.21,3.841,.101,ivory,M.STUCCO,13)
 tiles(q,0,5.212,-.969,w-.373,1.094,.132,terra,l)
 for(let u of [-1,1]){
  const x=u*(w*.5-.313)
  q.box(x,4.084,-.411,1.073,3.54,.902,tint(plaster,.963),M.STUCCO,31)
  q.box(x+u*.155,1.517,-.105,.311,3.056,.477,plaster,M.STUCCO,13)
  cap(q.sub(x,0),1.157,5.907,1.021,0xd2b795,.098,-.418)
  if(l){
   q.box(x,5.234,.041,.237,.237,.056,0xa09070,M.STUCCO)
   q.disk(x,5.234,.073,.078,.081,wood,M.STONE,10)
  }
 }
 kitchen(k,l)
 salon(s,l)
 if(l){
  const rear=f.sub((a+b)/2,end)
  service(rear,l,-2.733,.062,0xab9e88)
  service(rear,l,2.473,.062,0x876f61)
  shutter(rear,l,-.075,2.248,.038,1.383,1.042,0x907d66)
  downpipe(rear,l,-4.742,4.061)
  downpipe(rear,l,4.753,4.089)
  const side=f.sub(a,0,pi/2)
  shutter(side,l,29.817,2.936,.056,1.669,.873,0x997656)
  service(side,l,26.547,.034,0xcbb99f)
  downpipe(side,l,22.913,4.121)
  units(f,l,4.2,[[-106.123,17.663,1.211,2.289,1.016],[-102.123,18.714,2.188,1.614,1.441],
   [-104.673,22.819,2.334,2.17,1.418],[-100.757,24.117,1.855,2.623,1.191],
   [-105.189,29.228,1.379,1.734,.469],[-101.69,30.549,2.403,1.646,1.212]])
 }
 for(let p of greek)patio(p,f,l)
 lattice(f,l)
}
/** @param {Frame<null>} f @param {Obstacles} g */
function walls(f,g){
 solids(g,f,[[a,b,z,end]])
 for(let p of greek)patio(p,f,0,g)
 lattice(f,0,g)
}
export const kali=site(44742,building,walls,pad)
