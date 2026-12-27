import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,round,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,shell,pane,door} from './millwork.js'
import {room} from './display.js'
import {pots,bush,tuft} from './garden.js'
import {walls,redTile,lantern} from './laneDetails.js'

import {woodenSash} from './laneCottage.js'

// 530 Webster, 1928. The 16 units are entered from the inside of the U.
// Three small light courts articulate the outer walls. The east ends
// have two different sizes of arched lights with exposed rafters above.
const east=-pi/2,west=pi/2,A=667.762,Z=72.519,inner=4.304,
 shellTone=0xecd495,recess=0xd3b47c,leather=0x573a2e,pale=0xf5e4b6,
 earth=0xa75a36,clay=0xa25132,shadow=0x79593b,dark=0x40352a,brass=0xa18153,
 jade=0x344d4a,warm=0xc0a782,wood=0x704935,mortar=0xb6a694
const q0=b=>new Frame(b,A,Z,east)

function lights(q,l,w,b,t,n,grille){
 let r=w/2,h=t-b-r
 q.arch(0,b-.067,.017,w+.148,t-b+.149,recess,M.STUCCO,15)
 q.arch(0,b,.029,w,t-b,dark,M.PLANK,17)
 q.arch(0,b+.052,.038,w-.111,t-b-.109,0x858679,M.GLASS,19)
 pane(q,0,w-.09,b+.046,b+h,n,dark,23,l,.061,b+.476*h,.047,0xb4ac95)
 q.ring(0,b+h,.089,r-.047,r-.047,.057,dark,M.PLANK,17)
 q.box(0,b+h,.074,w,.063,.116,dark,M.PLANK)
 q.box(0,b-.046,.119,w+.204,.116,.272,shadow,M.STONE)
 if(!l)return
 for(let j=1;j<5;j++){
  let a=j*pi/5
  q.beam([0,b+h,.112],[(r-.032)*cos(a),b+h+(r-.032)*sin(a),.112],.023,.024,dark,M.PLANK)
 }
 q.disk(0,b+h,.153,.094,.091,wood,M.PLANK,9)
 if(l===2){
  for(let j=0;j<n;j++)q.box(w*((.5+j)/n-.5),b+h*.733,.121,.023,.489*h,.039,dark,M.PLANK)
  q.box(0,b+h*.746,.119,w-.048,.03,.037,dark,M.PLANK)
 }
 if(!grille)return
 let f=q.sub(0,.206)
 for(let y of [b+.049,b+.462])f.box(0,y,0,w+.253,.043,.062,jade,M.METAL)
 let m=round(w/.117)
 for(let j=0;j<=m;j++){
  let x=(j/m-.5)*w
  f.box(x,b+.253,0,.027,.424,.025,jade,M.METAL)
  if(l===2&&j%2)f.ring(x,b+.317,.032,.079,.079,.018,jade,M.METAL,12,0,TAU)
 }
}
function ornaments(q,l){
 if(!l)return
 q.disk(0,0,.008,.172,.171,0xc1ab85,M.STONE,9)
 q.disk(0,0,.021,.121,.122,jade,M.TILE,9)
 if(l===2)for(let j=0;j<6;j++)q.disk(.064*cos(j*TAU/6),.064*sin(j*TAU/6),.033,.023,.023,brass,M.TILE,7)
}
function endFace(q,l,s){
 let v=q.sub(s*8.411,.003)
 for(let t of [-1,1]){
  v.box(t*3.711,6.277,-.491,.793,1.876,1.034,shellTone,M.STUCCO)
  v.box(t*3.715,7.278,-.456,.806,.157,1.115,pale,M.STUCCO)
  ornaments(v.sub(t*3.719,.031,0,6.765),l)
 }
 redTile(v,l,6.71,6.417,-1.128,1.42,.642,clay,.329)
 for(let x of [-2.599,-1.891,1.891,2.599]){
  v.box(x,6.218,.042,.138,.235,.581,wood,M.PLANK)
  if(l)v.box(x,6.171,.335,.16,.071,.063,leather,M.PLANK)
 }
 for(let k=0;k<2;k++){
  let h=k?4.081:1.034
  lights(v.sub(-1.392*s,.011),l,2.144,h,k?6.157:3.147,3,k===1)
  lights(v.sub(1.987*s,.013),l,1.123,h,k?5.908:2.835,2,false)
 }
 if(l){
  for(let x of [-3.106,3.116])v.front(x,3.684,.016,.201,.202,jade,M.TILE)
  for(let i=-2;i<=2;i++)v.front(-1.386*s+i*.428,3.632,.031,.121,.142,recess,M.STUCCO)
 }
}
function entryLight(q,l,center){
 let w=center?1.898:1.267,t=center?2.747:2.578
 q.arch(0,.168,.047,w+.372,t+.023,shadow,M.PLANK,21)
 q.arch(0,.191,.056,w,t-.154,0x5b6a60,M.GLASS,21)
 let v=q.sub(0,.064)
 // Paneled wood border and brass rail around the glazed doors.
 door(v,0,.011,w-.154,2.123,leather,l,'',center,23,true,.472)
 q.box(0,2.136,.134,w-.102,.091,.105,wood,M.PLANK)
 q.box(0,.181,.341,w+.311,.105,.722,mortar,M.CONCRETE)
 if(!l)return
 if(center){
  // Alternating recessed and projecting clay voussoirs around the portal.
  let r=w*.5+.033,y=t-r
  for(let j=0;j<17;j++){
   let a=j*pi/17,d=j%2?.205:.24,z=j%2?.148:.198
   q.ring(0,y,z,r,r,d,j%2?shadow:earth,M.STONE,4,a+.006,a+pi/17-.006)
  }
  for(let s of [-1,1])for(let j=0;j<8;j++){
   q.box(s*1.071,.26+j*.201,.112,.229,.194,j%2?.132:.188,j%2?earth:shadow,M.STONE)
  }
  for(let s of [-1,1])lantern(q,s*1.484,2.189,.164,l,false,leather)
 }else{
  q.box(0,2.684,.136,w+.317,.149,.35,pale,M.STUCCO)
  lantern(q,-.927,2.126,.157,l,false,leather)
 }
 for(let i=-2;i<=2;i++){
  let x=i*w*.135
  q.box(x,1.388,.153,.039,1.438,.048,wood,M.PLANK)
 }
 for(let y of [1.282,1.878])q.box(0,y,.163,w-.172,.038,.036,wood,M.PLANK)
}
function court(q,l){
 let v=q.sub(0,-17.056)
 for(let s of [-1,1]){
  for(let i of [0,1]){
   let p=v.sub(s*(1.998+i*1.137),.022)
   lights(p,l,.926,4.067,5.727,1,false)
   lights(p,l,.889,.944,2.694,1,false)
  }
  v.box(s*2.567,3.926,.138,2.346,.137,.378,wood,M.PLANK)
 }
 lights(v,l,1.905,4.053,5.943,3,true)
 entryLight(v,l,true)
 redTile(v,l,6.578,6.459,-.773,1.124,.521,clay,.317)
 for(let s of [-1,1]){
  let side=q.sub(s*inner,-8.516,s*west)
  for(let k of [0,1]){
   let b=k?4.17:1.086
   for(let u of [-1,1]){
    woodenSash(side,l,u*6.994,b,1.514,1.611,2,-2,wood)
    woodenSash(side,l,u*3.432,b,2.478,1.612,3,-2,wood)
   }
   if(k)woodenSash(side,l,0,b,1.493,1.611,2,-2,wood)
  }
  entryLight(side,l,false)
 }
}
function outside(q,l){
 let f=q.sub(0,-26.705,pi)
 for(let s of [-1,1]){
  // North and south light wells, then unornamented double-hung windows
  // facing the private drives.
  let v=q.sub(12.528*s,-13.373,-s*pi/2)
  for(let k of [0,1]){
   let b=k?4.347:1.145
   for(let i of [-11.912,-8.314,-5.519,-1.917,1.733,8.142,11.238]){
    woodenSash(v,l,-s*i,b,i===1.733?.841:1.616,1.497,i===1.733?1:2,0,wood)
   }
   woodenSash(v.sub(-s*4.894,-1.924),l,0,b,.774,1.046,1,0,wood)
   for(let x of [3.044,6.069,9.497])woodenSash(f,l,s*x,b,1.616,1.531,2,0,wood)
  }
  if(l){
   for(let i of [-12.741,-6.056,2.97,12.847])v.box(-s*i,3.431,.051,.086,6.509,.076,0xb8a681,M.METAL)
   f.box(s*11.661,3.572,.054,.089,6.941,.081,mortar,M.METAL)
  }
 }
}

const footprint=[
 [-12.528,0],[-inner,0],[-inner,-17.056],[inner,-17.056],[inner,0],[12.528,0],
 [12.528,-7.171],[10.604,-7.171],[10.604,-9.684],[12.528,-9.684],
 [12.528,-26.705],[1.242,-26.705],[1.242,-24.939],[-1.242,-24.939],
 [-1.242,-26.705],[-12.528,-26.705],[-12.528,-9.684],[-10.604,-9.684],
 [-10.604,-7.171],[-12.528,-7.171]
].flatMap(([x,z])=>[A+z,Z-x])
function roof(q,l){
 // Rounded terra-cotta coping, interruptions at the three light courts
 // and short stepped parapets at each end.
 for(let s of [-1,1]){
  for(let [u,v,x] of [[0,7.171,12.528],[9.684,26.705,12.528],[0,17.056,inner]]){
   q.pipe([s*x,7.113,-u],[s*x,7.113,-v],.094,clay,M.STUCCO,.094,8)
   if(l===2)for(let k=u+.342;k<v;k+=.473){
    q.pipe([s*x,7.113,-k],[s*x,7.113,-k-.043],.102,earth,M.STUCCO,.102,7)
   }
  }
  q.pipe([s*1.241,7.108,-26.705],[s*12.539,7.108,-26.705],.104,earth,M.STUCCO,.102,9)
  if(l){
   let R=rng(530+s)
   for(let u of [4.942,11.753,14.337,18.901,22.735]){
    let x=R.b(6.734,9.847)*s
    q.pole(x,-u,6.931,R.b(.329,.554),.091,0x928f8a,M.METAL,.095,8)
   }
  }
 }
 q.box(-1.184,7.53,-22.522,1.682,1.211,1.712,mortar,M.STUCCO)
 q.box(-1.184,8.143,-22.522,1.805,.149,1.816,pale,M.STUCCO)
 q.box(2.345,7.366,-26.461,2.191,.905,.452,shellTone,M.STUCCO)
 q.box(-2.349,7.36,-26.459,2.199,.912,.454,shellTone,M.STUCCO)
}
const fountain=[660.365,72.492]
// Birdbath with a shallow lower bowl and glazed tile edge. Leave the
// perimeter path uninterrupted around the planted island.
function basin(q,l){
 q.pole(0,0,.168,.097,.724,0x8d8068,M.STONE,.722,17)
 q.pole(0,0,.272,.182,.711,mortar,M.STONE,.795,17)
 q.pole(0,0,.452,.087,.824,0xc4b6a2,M.STONE,.83,21)
 q.pole(0,0,.542,.009,.739,0x578788,M.GLASS,.741,21)
 q.pole(0,0,.544,.336,.139,0xb5a58b,M.STONE,.092,11)
 q.pole(0,0,.874,.163,.104,0xc6b49c,M.STONE,.418,17)
 q.pole(0,0,1.036,.035,.428,0xceb79a,M.STONE,.429,19)
 q.pole(0,0,1.073,.013,.381,0x658d87,M.GLASS,.382,19)
 if(l){
  for(let j=0;j<26;j++)q.sub(0,0,j*TAU/26).box(0,.423,.776,.164,.135,.053,j%2?jade:0xab7f46,M.TILE)
  for(let j=0;j<8;j++)q.sub(0,0,j*TAU/8).box(0,1.074,.423,.024,.027,.036,brass,M.METAL)
  q.pole(0,0,1.081,.084,.039,brass,M.METAL,.051,9)
 }
}
function garden(q,l){
 let f=new Frame(q.b)
 // Lawns terminate on the public sidewalk. Narrow dark beds contain
 // the two existing trees near the rear doorway.
 f.box(662.208,.053,Z,22.941,.177,25.117,0x81914f,M.GRASS,31)
 let R=rng(53058)
 f.box(659.273,.082,Z,17.144,.128,8.512,0x738144,M.GRASS,31)
 f.box(670.888,.087,Z,12.818,.137,1.316,0xbba991,M.CONCRETE)
 f.box(652.704,.083,Z,4.168,.155,1.376,0xcbb898,M.CONCRETE)
 f.box(674.912,.139,Z,1.912,.056,1.584,0xc4b098,M.CONCRETE)
 f.box(675.852,.161,Z,.287,.106,1.849,0x987f67,M.STONE)
 sign(f.sub(676.011,Z,east),0,.188,.007,.272,.083,'530',paper,'Sans',632,9)
 let a=656.873,b=663.515,r=2.736,t=.556
 for(let s of [-1,1]){
  let x=s<0?a:b
  f.box((a+b)/2,.096,Z+s*r,b-a,.142,t*2,0xbbaa95,M.CONCRETE)
  f.box(659.217,.084,Z+s*3.815,16.855,.137,.956,0x715539,M.SOIL)
  f.box(668.679,.083,Z+s*8.219,1.544,.169,8.379,0x7e614a,M.SOIL,31)
  if(l)for(let t of [-1,1]){
   let v=f.sub(t<0?652.46:666.333,Z+s*3.496)
   pots(v,0,0,R,l,.93,R.pick([0xe7b89e,0xbc6e77,0xedd8be]),.151)
  }
  let v=f.sub(x,Z,s<0?pi:0)
  let n=l?24:12
  let p=(i,g)=>v.p((r+g)*sin(i*pi/n),.167,(r+g)*cos(i*pi/n))
  for(let j=0;j<n;j++){
   v.b.quad(p(j,-t),p(j,t),p(j+1,t),p(j+1,-t),0xbbaa95,M.CONCRETE,[0,1,0])
   if(l===2&&j%3===0)v.sub(0,0,-j*pi/n).flat(0,.171,r,.017,2*t,0x816b56,M.STONE)
  }
  // Keep a spur from the ring to each paired door.
  f.box(659.221,.091,Z+s*3.531,1.305,.159,1.532,0xbbaa94,M.CONCRETE)
  if(l){
   for(let i=0;i<14;i++){
    let x=651.558+i*1.179
    if(x>658.002&&x<660.484)continue
    bush(f,x,.143,Z+s*3.963,R.b(.296,.514),R.b(.493,.939),R.pick([0x4f6931,0x405d2c,0x688044]),R,l,R()<.194?0xe6c292:0)
   }
   for(let i=0;i<9;i++){
    let z=Z+s*(4.903+.851*i)
    bush(f,668.648,.151,z,R.b(.447,.662),R.b(.687,1.031),R.pick([0x54792f,0x476634,0x556e39]),R,l,i%3===2?0xd59a95:0)
    if(l===2)tuft(f,669.246,.159,z,.366,.578,0x778547,R)
   }
   if(s>0)for(let i=0;i<8;i++)f.flat(665.229+i*1.441,.162,Z,.016,1.296,0x816b56,M.STONE)
  }
 }
 let c=f.sub(...fountain)
 c.pole(0,0,.147,.022,1.419,0x795942,M.SOIL,1.422,22)
 basin(c,l)
 if(l)for(let k=0;k<12;k++){
  let v=c.sub(0,0,k*TAU/12)
  bush(v,0,.167,1.171,R.b(.221,.381),R.b(.312,.527),R.pick([0x566834,0x596625,0x738947]),R,l,k%2?0xd5948c:0)
 }
}
function homes(b,r,l){
 let q=q0(b)
 shell(b,[57585,2,6.991,0,footprint],0,shellTone,M.STUCCO,[])
 for(let s of [-1,1])endFace(q,l,s)
 court(q,l)
 outside(q,l)
 roof(q,l)
 garden(q,l)
}

// The detached board-and-batten service wing screens the public garage.
// Eight doors open toward the two drives, with a narrower laundry/storage
// room to the north beneath the same shallow roof.
const bays=[633.741,74.774,east],wing=27.184
function garages(b,r,l){
 let q=new Frame(b,...bays)
 q.box(0,1.338,-2.745,wing,2.671,5.53,0xc9b887,M.PLANK)
 q.box(0,2.696,-2.749,wing+.272,.136,5.794,0xb0ae9d,M.ROOF)
 q.box(0,2.517,.031,wing+.112,.252,.248,warm,M.PLANK)
 if(l){
  let f=q.sub(0,-5.534,pi)
  for(let i=0;i<87;i++)f.box((i-43)*.311,1.329,.027,.039,2.425,.053,warm,M.PLANK)
  for(let s of [-1,1]){
   let v=q.sub(s*wing*.5,-2.75,-s*pi/2)
   for(let i=-8;i<=8;i++)v.box(i*.307,1.302,.016,.047,2.531,.052,warm,M.PLANK)
   v.box(0,2.538,.011,5.556,.261,.128,wood,M.PLANK)
  }
 }
 for(let i=0;i<8;i++){
  let v=q.sub(-12.041+2.863*i,.018)
  v.box(0,1.305,.047,2.715,2.329,.117,leather,M.PLANK)
  v.box(0,1.272,.108,2.541,2.131,.055,i%3?0xb3a780:0xb8ab86,M.PLANK)
  if(l){
   for(let j=0;j<8;j++)v.box((j-3.5)*.309,1.266,.147,.037,2.127,.045,warm,M.PLANK)
   v.box(0,2.175,.159,2.51,.096,.078,recess,M.PLANK)
   v.box(0,.847,.183,.163,.177,.052,dark,M.METAL)
   v.box(0,.848,.212,.209,.044,.065,brass,M.METAL)
  }
 }
 q.box(10.441,1.272,.094,1.154,2.264,.136,wood,M.PLANK)
 q.box(10.443,1.266,.165,1.036,2.139,.041,0x877b56,M.PLANK)
 q.front(10.441,1.797,.192,.813,.491,0x474b49,M.GLASS)
 if(l){
  q.ball(10.062,1.062,.214,.05,brass,M.METAL)
  for(let x of [12.526,12.91])q.box(x,1.204,.147,.321,.482,.28,0x8b8b80,M.METAL)
 }
 q.box(0,.067,3.654,wing,.147,7.168,0xb2aa9a,M.CONCRETE)
 for(let s of [-1,1]){
  let f=q.sub(s>0?16.456:-12.349,21.061)
  f.box(0,.083,0,3.036,.134,42.102,0xb1a795,M.CONCRETE)
  if(l)for(let j=-7;j<=7;j++)f.flat(0,.155,j*2.828,3.028,.016,shadow,M.STONE)
 }
}
export const spanishCourt={57585:homes,57618:garages}
export function spanishGrade(x,z){
 if(x>650.639&&x<673.713&&Math.abs(z-Z)<inner)return .155
 if(x>=634&&x<675.8&&(Math.abs(z-58.287)<1.499||Math.abs(z-86.872)<1.499))return .15
 return null
}
export function spanishWalls(g,r){
 if(r[0]===57585){
  g.poly(footprint,.171)
  g.disc(...fountain,.912)
  return true
 }
 if(r[0]!==57618)return false
 g.rect(new Frame(null,...bays),0,-2.665,wing,5.735,.074)
 return true
}

