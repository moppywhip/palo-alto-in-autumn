// @ts-check
// Heather Young Architects' south elevation uses both a deeply recessed
// two-storey curtain wall and a much shallower row of projecting frames.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,rng,tint} from './palette.js'
import {glass,glazing,entry,room} from './display.js'
import {castSans} from './casting.js'
import {sign} from './atlas.js'
import {service} from './calAshMasonry.js'
import {piers,width} from './calWheatleyForecourt.js'

export const height=10.828,head=5.713,threshold=-5.827
const upper=6.087,sill=7.073,top=9.682
const silver=0xbfc4c1,shadow=0x5b5b58,frame=0x67665d,lime=0xd8d4ce,face=0xbdaea1
const wall=0xcbc2b7,ink=0x443e36,base=0xafa598,bronze=0x514e48
/** @param {Frame} p @param {Detail} l @param {number} a @param {number} b @param {number} n */
function ribbon(p,l,a,b,n){
 const x=(a+b)/2,w=b-a
 // The glazing is set in from the front of the projecting trim.
 p.front(x,(top+sill)/2,-.443,w+.063,top-sill+.054,0x717c74,M.MATTE)
 if(l){
  const k=rng(Math.floor(x*337))
  for(let i=0;i<n;i++){
   const dd=(i+.5)*w/n+a,d=k()<.25?k.b(.333,.721):k.b(.081,.164)
   p.front(dd,top-d*.5,-.341,w/n-.022,d,0x98988d,M.FABRIC)
   if(k()<.6)p.front(dd-.107,sill+.237,-.272,.524,.28,ink,M.METAL)
  }
 }
 glazing(p,x,w,sill,top,n,silver,l,-.129,0,.045,.206)
 for(let z of [a,b])p.box(z,(top+sill)/2,-.126,.081,top-sill+.082,.551,shadow,M.METAL,13)
 for(let h of [sill-.01,top+.01])p.box(x,h,-.128,w+.088,.065,.553,shadow,M.METAL,49)
}
/** @param {Frame} p @param {Detail} l */
function third(p,l){
 // Left pair over the porch. The three thin joints continue around
 // the corner to the side window over the municipal lot.
 const j=14.351
 for(let [a,b,c,y] of [[0,j,face,head],[j,width,lime,upper]]){
  p.box((a+b)/2,(height+top)/2,-.198,b-a,height-top,.396,c,M.MATTE,1)
  p.box((a+b)/2,(y+sill)/2,-.212,b-a,sill-y,.424,c,M.MATTE,1)
 }
 for(let [a,b]of [[0,.735],[5.881,6.737],[13.674,j]])
  p.box((a+b)/2,(top+sill)/2,-.263,b-a,top-sill,.526,face,M.MATTE,a===0?5:9)
 ribbon(p,l,.735,5.881,4)
 ribbon(p,l,6.737,13.674,5)
 for(let h of [7.04,9.748])p.front(7.185,h,.009,14.328,.021,0x736c60,M.MATTE)
 if(l)for(let x of [3.301,6.271,9.208,12.143]){
  p.front(x,10.255,.011,.018,1.136,0x776556,M.METAL)
  p.front(x,6.393,.011,.018,1.345,0x786755,M.METAL)
 }
 // Three pairs and a pair of singles adjacent to the garage.
 const cuts=[[15.82,17.396,1],[18.075,21.118,2],[22.026,25.068,2],
  [25.792,28.873,2],[29.653,32.711,2],[33.437,36.479,2],[37.33,38.91,1],
  [39.619,42.593,2],[43.356,44.922,1]]
 let prev=j
 for(const [a,b,n]of cuts){
  p.box((a+prev)/2,(top+sill)/2,-.272,a-prev,top-sill,.544,lime,M.MATTE,13)
  ribbon(p,l,a,b,n)
  prev=b
 }
 p.box((prev+width)/2,(top+sill)/2,-.281,width-prev,top-sill,.562,lime,M.MATTE,13)
 if(l)for(let x of [14.358,17.864,21.655,25.465,29.275,33.085,36.895,39.29,42.997,45.283])
  p.front(x,8.474,.006,.016,4.703,0x998e7c,M.MATTE)
}
/** @param {Frame} q @param {Detail} l */
function entrance(q,l){
 // The lintel spans between two piers. The lettering is exposed
 // against the glass and remains legible through the opening.
 const p=q.sub(9.129,threshold)
 q.box(10.041,4.344,-.419,6.871,.284,.279,frame,M.METAL)
 for(const y of [4.183,4.514])q.box(10.041,y,-.419,6.899,.039,.341,bronze,M.METAL)
 castSans(q,'250 CAMBRIDGE',10.014,4.787,-.431,5.973,.491,0xe8d8bc,l?.089:0,0,.08)
 room(p,5.356,5.582,6.21,0x928270,0x8a7a6b,0xcfb99e,.161,.097)
 entry(p,0,0,1.995,2.658,silver,l,null,true,2.397,.164,true)
 for(const s of [-1,1])glazing(p,s*1.786,1.504,.167,2.663,1,silver,l,-.046,2.385,.061,.273)
 glazing(p,0,5.187,2.703,head,5,silver,l,-.074,3.266,.052,.282)
 p.box(0,3.138,-.18,5.114,.373,.123,0x8e897e,M.METAL,49)
 p.box(0,.198,-1.315,2.841,.026,1.558,0x3b3831,M.FABRIC)
 p.front(0,2.274,-6.278,4.362,4.146,0x565754,M.MATTE)
 if(l){
  p.box(-1.879,.672,-3.518,1.013,1.019,2.981,0x73513b,M.HEARTWOOD)
  p.box(-1.875,1.216,-3.517,1.042,.082,3.03,0xddc9a8,M.LIMESTONE)
  p.box(-1.733,1.451,-3.039,.093,.334,.481,0x33302e,M.METAL)
  for(let i=-2;i<=2;i++)p.box(i*.854,2.282,-6.217,.054,4.129,.07,frame,M.METAL,13)
  for(const x of [-1.922,1.939])for(const z of [-.976,-2.694,-4.432])
   p.box(x,5.513,z,.069,.078,1.416,0xffeabc,M.GLOW)
  p.box(-1.234,1.163,.006,.121,.201,.052,0x373733,M.METAL)
  p.front(-1.234,1.216,.035,.065,.021,0x61b89b,M.GLOW)
 }
 // The gallery meets a solid stair wall at the left, then opens to
 // the parking side through the gap between the pier and the bench.
 q.box(3.31,2.87,-4.699,6.623,5.693,2.164,wall,M.MATTE,13)
 q.box(3.266,.509,-3.588,6.533,.965,.097,base,M.STONE,29)
 if(l){
  for(let x of [1.532,3.699,5.899])q.front(x,3.352,-3.604,.015,4.703,0x7e7366,M.METAL)
  for(let y of [1.245,1.996,3.411,4.899])q.front(3.312,y,-3.601,6.611,.014,0x83756d,M.METAL)
  for(let y of [1.666,2.78,4.427])q.sub(6.626,-4.728,-pi/2).front(0,y,0,2.211,.014,0x83756d,M.METAL)
 }
 const ret=q.sub(11.682,threshold,pi/2)
 glazing(ret,2.211,4.375,.897,head,3,silver,l,0,2.639,.061,.273)
 ret.box(2.238,.483,.009,4.509,.781,.279,0xb8afa2,M.STONE,29)
 ret.box(2.266,.903,.017,4.57,.081,.371,0xe0d6c7,M.LIMESTONE)
 q.box(7.179,head+.049,-1.842,14.359,.097,3.604,0x8e714f,M.HEARTWOOD,32)
 q.box(9.142,head+.058,-4.752,5.059,.117,2.344,0x927455,M.HEARTWOOD,32)
 for(let x of [1.676,4.811,7.715,10.421]){
  const z=x>6?-2.664:-1.472
  q.pole(x,z,5.682,.045,.094,ink,M.METAL,.096,l?10:6)
  q.pole(x,z,5.674,.02,.071,0xffefcb,M.GLOW,.072,l?10:6)
 }
}
/** @param {Frame} p @param {Detail} l */
function workrooms(p,l){
 const rear=11.771,end=34.655
 // Full-depth window bays. Desks and partitions under the double-height
 // glazing continue behind the return beside the entrance.
 for(let j=0;j<2;j++){
  const y=j?3.532:.164,h=j?5.901:2.859
  const q=p.sub((end+rear)/2,-1.545)
  room(q,end-rear,h,5.317,0xa79987,0x776451,0xc5b398,y,.003,-1)
  for(let i=-2;i<=2;i++){
   const x=i*4.177
   q.front(x,y+1.271,-5.271,3.906,2.239,i%2?0x4f4d42:0x374344,M.MATTE)
   if(!l)continue
   q.box(x,h-.071,-2.111,3.11,.084,.054,0xffecc8,M.GLOW)
   q.box(x-.583,y+.757,-1.674,2.461,.117,.893,0xb88451,M.PLANK)
   for(let s of [-1,1])
    q.box(x-.583+s*.881,y+.342,-1.693,.079,.705,.772,silver,M.METAL,13)
   q.box(x-.537,y+1.014,-1.743,.063,.455,.192,shadow,M.METAL)
   q.box(x-.537,y+1.206,-1.707,.732,.418,.053,0x333331,M.METAL)
   q.box(x-.537,y+.762,-2.282,.607,.664,.193,0x665440,M.FABRIC,13)
   if(l===2)q.box(x+1.891,(h+y)/2,-4.148,.142,h-y,2.291,i%2?0x987354:0xb8a891,M.PLANK,13)
  }
 }
}
/** @param {Frame} p @param {Detail} l */
function curtain(p,l){
 workrooms(p,l)
 for(const [a,b,n]of [[11.693,14.035,2],[14.035,21.655,5],[21.655,29.275,5],[29.275,34.559,4]]){
  const x=(a+b)/2,w=b-a
  glass(p,x,w,.876,upper,-1.307,.348)
  p.box(x,.466,-1.356,w,.827,.205,base,M.LIMESTONE,1)
  p.box(x,.921,-1.337,w,.091,.327,0xd3cabc,M.LIMESTONE,17)
  p.box(x,3.198,-1.439,w,.769,.145,0x777f75,M.METAL,1)
  for(let i=1;i<=n;i++)p.box(a+i*w/n,3.451,-1.294,.058,5.173,.121,silver,M.METAL,13)
  for(let h of [2.694,3.558,5.996])p.box(x,h,-1.263,w,.063,.117,silver,M.METAL,49)
  if(l)p.front(x,.567,-1.247,w,.014,0x817970,M.METAL)
 }
 const end=p.sub(35.681,-1.295)
 end.box(0,1.473,-.182,2.223,2.934,.198,0xb6a79a,M.STONE,1)
 entry(end,0,0,1.207,2.612,silver,l,null,false,2.284,.163)
 glazing(end,.016,2.227,2.682,upper,2,silver,l,-.012,3.567,.048,.304)
 end.front(0,4.267,-.393,2.394,3.812,0x5e615a,M.MATTE)
}
/** @param {Frame} q @param {Detail} l */
function garage(q,l){
 const end=37.255,X=42.726
 const p=q.sub((end+X)/2,-1.533)
 // Open loggia above the recessed grille, recessed stair door to the right.
 q.box(41.398,3.103,-.944,8.706,.765,1.848,lime,M.MATTE,49)
 q.box(42.996,1.369,-.72,.594,2.736,1.401,lime,M.MATTE,13)
 q.box(44.258,1.406,-1.524,2.91,2.79,.233,0xaa9b8b,M.STUCCO,13)
 service(q,l,44.45,-1.356,0x8e8174,.956,2.139)
 if(l){
  q.box(43.617,.861,-1.351,.593,1.182,.192,0x6c6861,M.FLUTED_METAL)
  sign(q,44.456,1.616,-1.288,.334,.111,'EXIT',0xc8bfa4)
 }
 p.flat(0,.166,-1.472,X-end+.147,3.079,0x4d4b42,M.ROAD)
 p.front(0,1.373,-2.992,X-end+.147,2.777,0x2d2b28,M.MATTE)
 p.box(0,2.586,-.029,5.521,.238,.236,0x4b4c49,M.METAL)
 p.box(0,.201,.029,5.573,.109,.093,0x5c5c56,M.METAL)
 for(let s of [-1,1]){
  p.box(s*2.721,1.395,.024,.115,2.526,.133,frame,M.METAL,13)
  p.box(s*2.758,1.43,-1.439,.131,2.769,3.046,0x786e5d,M.MATTE,13)
 }
 if(l){
  const rows=l===2?24:13
  for(let i=0;i<=rows;i++)
   p.box(0,.242+2.238*i/rows,.019,5.471,.019,.024,0x817e6f,M.METAL,17)
  for(let i=0;i<=46;i++){
   p.box(-2.646+i*.115,1.369,-.014,.017,2.236,.023,0x777264,M.METAL,13)
  }
 }else p.front(0,1.394,.03,5.427,2.367,0x4c4843,M.FLUTED_METAL)
 const u=q.sub(39.998,-.111)
 u.box(0,3.501,-1.365,5.536,.1,2.634,0x92846f,M.STONE,17)
 u.box(0,5.975,-1.368,5.547,.148,2.648,0x9a774f,M.HEARTWOOD,33)
 u.front(0,4.711,-2.817,5.594,2.459,0x404038,M.MATTE)
 for(let s of [-1,1])u.box(s*2.745,4.727,-1.283,.135,2.394,2.698,lime,M.MATTE,13)
 glazing(u,0,5.422,3.574,5.866,5,silver,l,-2.554,0,.061,.25)
 glass(u,0,5.36,3.549,4.603,-.066,.354)
 for(const y of [3.582,4.627])u.box(0,y,-.065,5.411,.052,.084,silver,M.METAL)
 for(let i=-1;i<=1;i++)u.box(i*1.346,4.104,-.058,.022,1.047,.045,silver,M.METAL,13)
 q.box(43.011,4.767,-.473,.627,2.616,.946,lime,M.MATTE,13)
 q.front(44.157,4.709,-.52,1.717,2.72,0x474840,M.MATTE)
 glazing(q,44.164,1.577,3.53,6.019,1,silver,l,-.152,0,.054,.33)
}
/** @param {Frame} q @param {Detail} l */
export function wheatleyFront(q,l){
 third(q,l)
 for(let [i,[x,w,d]]of piers.entries()){
  const y=i<2?head:upper
  q.box(x,(y+.268)/2,-d/2-.047,w,y-.268,d,i===1?shadow:i<3?face:lime,i===1?M.METAL:M.MATTE,15)
  q.box(x,.192,-d/2-.05,w+.037,.215,d+.041,base,M.CONCRETE,31)
  if(i>1&&i!==6&&l)for(let h of [1.675,3.191,4.698])q.front(x,h,-.041,w-.007,.014,0x978a7c,M.METAL)
 }
 entrance(q,l)
 curtain(q,l)
 garage(q,l)
 q.box(29.962,6.059,-.723,31.191,.041,1.407,0xb89b79,M.PLANK,32)
}
