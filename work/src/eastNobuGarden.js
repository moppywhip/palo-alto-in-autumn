// 620 Emerson. The gate frames a second, more distant garden entrance.
// A low stone ledge and tall, very thin bars leave the planting visible.
import {Frame} from './mesh.js'
import {M,pi,rng,tint,sin,cos} from './palette.js'
import {glazing} from './display.js'
import {gardenTree,bush,tuft} from './garden.js'
import {name,ashlar,spots} from './eastNobuStreet.js'
import {gardenDining} from './eastNobuDining.js'
const base=0xdacdb7,pale=0xe2d6bf,lamp=0xffdeb0,coal=0x302e2e,bronze=0x4a3528
const grey=0x736955,cedar=0xa0714d,dark=0x4b443c,cap=0xa79d8b
const W=12.991,xMid=8.196
function street(f,l){
 const q=f.sub(W/2,0)
 q.box(0,5.016,-.715,W,.896,1.445,0xc5bba8,M.LIMESTONE)
 q.box(0,5.537,-.124,W,.837,.243,pale,M.AGGREGATE)
 q.box(0,5.963,-.208,W,.065,.485,cap,M.STONE)
 q.box(0,4.637,-.202,W,.973,.549,coal,M.METAL)
 q.box(0,4.159,-1.501,W,.125,3.112,0x6a5c51,M.METAL)
 q.front(0,5.122,.083,W-.079,.042,lamp,M.GLOW)
 for(let a of [1.489,4.631,7.773,10.915])f.front(a,4.642,.077,.011,.947,0x201d1c,M.METAL)
 // The entrance slot is substantially deeper than the width of the wings.
 for(let [x,w,h]of [[.502,1.001,1.792],[3.887,.913,1.823],[12.494,.993,1.658]]){
  const t=f.sub(x,0)
  t.box(0,2.177,-h/2,w,4.063,h-.096,base,M.TRAVERTINE)
  ashlar(t,l,w,.151,4.154,1,base)
  if(l)for(let j=1;j<5;j++)t.box(0,.144+.8*j,-h/2,w+.006,.011,h-.059,0x86786b,M.STONE)
 }
 if(l){
  for(let i=0;i<10;i++)q.box((i-4.5)*1.293,4.082,-1.49,1.284,.037,3.077,i%2?0x62513d:0x725f49,M.METAL)
  spots(q.sub(0,-1.121),l,7,11.713,4.054)
 }
 const slab=f.sub(3.889,0)
 slab.box(0,2.214,.041,.686,.189,.067,0x786346,M.METAL)
 name(slab,l,0,2.214,.064,.631,true)
 // Shoji-inspired bronze gate. A fine inner pair of frames with a bolder
 // surround and a raised horizontal rail at the top.
 const door=f.sub(2.219,-1.309)
 f.flat(2.219,.157,-.569,2.479,1.742,0xc4b5a4,M.TRAVERTINE)
 f.flat(2.228,.16,-1.154,2.435,.069,0x54483c,M.METAL)
 for(let s of [-1,1]){
  const p=door.sub(.593*s,0)
  p.box(0,.453,0,1.143,.436,.033,0x4a4337,M.METAL)
  for(let d of [-1,1])p.box(d*.571,1.701,0,.061,2.881,.066,coal,M.METAL)
  for(let y of [.331,.644,2.949,3.217])p.box(0,y,.004,1.181,.057,.055,coal,M.METAL)
  if(l){
   for(let j=-2;j<=2;j++){
    p.box(j*.203,1.733,-.016,.026,2.837,.037,bronze,M.METAL)
    p.box(j*.203+.037,2.198,-.027,.013,1.524,.021,0x604637,M.METAL)
   }
   p.box(-.442*s,1.336,.097,.039,.543,.042,bronze,M.METAL)
   for(let y of [1.132,1.543])p.box(-.445*s,y,.057,.034,.036,.123,bronze,M.METAL)
  }
 }
 const seat=f.sub(xMid,-.378)
 seat.box(0,.448,0,7.691,.602,.751,base,M.TRAVERTINE)
 seat.box(0,.828,-.011,7.686,.114,.849,pale,M.STONE)
 seat.box(0,.765,.374,7.681,.019,.032,lamp,M.GLOW)
 seat.flat(0,.899,0,7.652,.634,0x5a482f,M.SOIL)
 for(let j=-1;j<=1;j++)seat.front(j*1.941,.462,.384,.014,.595,0xa89b88,M.STONE)
 const lattice=f.sub(xMid,-.811)
 for(let y of [.743,2.893,3.178])lattice.box(0,y,0,7.673,.025,.033,bronze,M.METAL)
 for(let j=0;j<=22;j++){
  const x=(j-11)*.343
  lattice.box(x,1.972,0,j%5?.018:.028,2.456,.026,bronze,M.METAL,15)
  if(l&&j%3===1)lattice.box(x+.039,2.189,-.013,.008,1.974,.019,0x735739,M.METAL,15)
 }
 const R=rng(620)
 if(l)for(let j=0;j<31;j++){
  const x=(j-15)*.241
  tuft(seat,x,.863,R.b(-.17,.11),R.b(.384,.531),R.b(.293,.482),R.pick([0xb2b173,0xb3af6c,0xa99e59,0x999d58]),R)
 }
}

// Pruned, asymmetrical crowns on crooked pine stems. The sprays follow
// each secondary branch and sit clear of the lower trunks.
function pine(f,l,h,seed){
 const R=rng(seed)
 const a=[0,.211,0],b=[.091*h,.32*h,-.037*h],c=[-.051*h,.69*h,.049*h]
 const d=[.033*h,.93*h,.061*h],bark=0x594638
 f.pipe(a,b,h*.031,bark,M.BARK,h*.026,7)
 f.pipe(b,c,h*.026,bark,M.BARK,h*.014,7)
 f.pipe(c,d,h*.014,bark,M.BARK,h*.009,6)
 for(let j=0;j<9;j++){
  const t=2.41*j+seed,r=R.b(.177,.399)*h*(j<7?1:.474)
  const p=[r*sin(t),(.37+j*.065)*h,r*cos(t)]
  const v=[p[0]*.723,p[1]-.177,p[2]*.842]
  const start=j<5?b:j<8?c:d
  f.pipe(start,v,h*.013,bark,M.BARK,h*.007,6)
  f.pipe(v,p,h*.007,bark,M.BARK,.015,5)
  const w=R.b(.137,.231)*h
  for(let k=0;k<2;k++){
   const x=p[0]+(k-.5)*w,z=p[2]+R.b(-.177,.129)
   bush(f,x,p[1]-.059,z,w,R.b(.296,.579)*w,R.pick([0x466439,0x3c5237,0x607243]),R,l)
  }
 }
}
function lantern(f,l){
 const stone=0x98927b
 f.pole(0,0,.181,.149,.327,stone,M.STONE,.269,9)
 f.pole(0,0,.328,.502,.136,stone,M.STONE,.123,8)
 f.box(0,.825,0,.493,.104,.483,stone,M.STONE)
 f.box(0,1.004,0,.303,.269,.301,0xb89358,M.GLOW)
 for(let i of [-1,1])for(let j of [-1,1])f.box(.159*i,.999,.167*j,.054,.291,.052,grey,M.STONE)
 f.pole(0,0,1.117,.207,.44,stone,M.STONE,.123,7)
 f.ball(0,1.333,0,.087,stone,M.STONE,.139,.087,6)
 if(l)for(let j of [-1,1])f.box(.063*j,1.005,.172,.013,.232,.016,dark,M.METAL)
}
function softscape(f,l){
 // The garden turns around a gravel path between successive stone groups.
 const R=rng(45161)
 f.flat(6.477,.203,-9.751,12.54,18.213,0x756757,M.SOIL)
 const path=(x,z)=>f.p(6.348+x+1.123*sin(z*.569),.212,-z)
 for(let i=1;i<36;i++){
  const a=i*.496,b=a+.499
  f.b.quad(path(-.831,a),path(.842,a),path(.842,b),path(-.831,b),0xd9c5ac,M.PEBBLE)
 }
 for(let [x,z,r,h,c]of [[8.557,-3.343,.474,1.076,0x797466],[6.333,-2.683,.312,.393,grey],[4.118,-5.276,.592,.867,0x93847b],[7.491,-7.79,.681,1.265,0x676855],[8.071,-9.176,.744,.437,0x988775],[4.423,-14.369,.912,.833,grey]]){
  const q=f.sub(x,z,R.b(-1,1))
  q.ball(0,.123+h*.43,0,r,c,M.AGGREGATE,h*.687,r*.817,8)
  if(l)for(let j=0;j<4;j++){
   let d=R.b(.129,.418),u=R.b(-r,r)
   q.ball(u,.149,d,d,tint(c,R.b(.757,1.199)),M.AGGREGATE,d*.744,d*1.269,6)
  }
 }
 if(!l)return
 for(let j=0;j<69;j++){
  const x=j<49?(j%2?R.b(.612,4.716):R.b(7.482,9.318)):R.b(1.548,11.831)
  let z=j<49?R.b(-15.981,-1.863):R.b(-3.021,-.768)
  if(x<4.152&&z> -2.501)z-=2.177
  const radius=R.b(.337,.72)
  bush(f,x,.19,z,radius,R.b(.367,.896),R.pick([0x356137,0x55633c,0x819142,0x526435,0x6f6b27]),R,l,j%9===2?0xa3303c:0)
  if(l===2)tuft(f,x+.178,.211,z+.419,.545,.511,R.pick([0xa8a766,0x72742f,0x8a8a48]),R)
 }
 for(let [x,z,h,r,c,k]of [[1.589,-3.714,4.131,1.163,0x829345,222],[6.151,-4.411,3.975,1.378,0x9a3e2c,175],[8.092,-8.748,3.098,1.228,0x777d3a,381],[3.469,-10.807,4.462,1.736,0xa53e2a,329],[8.281,-13.592,3.783,1.173,0xb7512c,631]]){
  gardenTree(f,x,z,h,r,c,k,l,0,true)
 }
 pine(f.sub(4.493,-7.884),l,3.756,498)
 pine(f.sub(10.621,-2.494),l,2.222,64)
 pine(f.sub(3.008,-14.207),l,2.641,151)
 lantern(f.sub(7.089,-5.311,.353),l)
 lantern(f.sub(3.129,-2.749,.421),l)
}
function walls(f,l){
 const outer=f.sub(.066,-8.641,-pi/2)
 outer.box(0,2.629,-.057,17.467,5.077,.117,base,M.STUCCO)
 outer.box(0,5.207,-.061,17.486,.102,.184,cap,M.METAL)
 const returnWall=f.sub(.19,-8.931,pi/2)
 ashlar(returnWall,l,16.288,.209,5.113,10,pale)
 const p=f.sub(W/2,-17.521)
 p.box(0,2.446,-2.059,W-.062,4.671,3.886,0xcbc0ab,M.STONE)
 p.box(0,5.668,-.209,W-.025,1.912,.429,base,M.SPLITFACE)
 p.box(0,6.673,-.259,W+.035,.081,.661,cap,M.STONE)
 ashlar(p,l,W-.071,.193,4.608,8)
 p.box(0,4.699,.115,W,.202,.541,coal,M.METAL)
 p.box(0,4.829,.309,W-.114,.039,.051,lamp,M.GLOW)
 const room=f.sub(W-.038,-8.653,-pi/2)
 room.box(0,2.787,-.243,17.413,5.367,.384,pale,M.STUCCO)
 room.front(0,2.236,-.038,16.868,3.988,0x90745a,M.WINDOW)
 glazing(room,0,16.776,.279,4.108,14,bronze,l,.007,3.476,.048,.387)
 room.box(0,4.662,.048,17.06,1.051,.308,base,M.SPLITFACE)
 if(l){
  room.box(0,4.088,.154,16.208,.04,.077,lamp,M.GLOW)
  for(let i=0;i<4;i++)room.box((i-1.5)*4.114,1.676,.168,.118,3.083,.127,0x967045,M.PLANK)
 }
 f.flat(11.154,.22,-9.278,3.439,16.506,0xb5a292,M.TRAVERTINE)
 // Deep skylit covers and the narrow, stowed strips of shade cloth.
 f.box(W/2,4.599,-1.679,W,.69,3.201,0x97836f,M.STONE)
 f.box(W/2,5.11,-.888,W,.134,1.689,cap,M.STONE)
 for(let s of [1,-1]){
  const r=f.sub(s>0?11.242:1.612,-9.831)
  r.box(0,4.213,0,3.047,.102,14.527,0xd9d0b4,M.FABRIC)
  for(let t of [-1,1])r.box(t*1.531,4.173,0,.107,.223,14.577,bronze,M.METAL)
  if(l)for(let k=-3;k<=3;k++)r.box(0,4.109,k*2.113,3.116,.083,.063,cedar,M.PLANK)
 }
 for(let k=1;k<=6;k++){
  const p=f.sub(W/2,-3.375-k*1.994)
  p.box(0,4.226,0,7.119,.096,.092,bronze,M.METAL)
  if(l&&k>=5)p.box(0,4.252,-.936,7.176,.049,1.91,base,M.FABRIC)
 }
 // Narrow echo of the footprint visible near the rear passage.
 const rear=f.sub(6.501,-25.847)
 rear.box(0,2.819,0,W-.091,5.561,9.371,0xbda37f,M.STUCCO)
 rear.box(0,5.639,0,W+.025,.112,9.403,cap,M.METAL)
 rear.box(0,5.757,0,W-.421,.162,8.961,0xab9b89,M.GRAVEL)
 for(let x of [-3.129,2.608]){
  rear.box(x,6.014,1.259,2.659,.654,3.214,cap,M.METAL)
  if(l)rear.pole(x,1.247,6.339,.11,.769,coal,M.METAL,.798,13)
 }
 const west=f.sub(6.593,-30.563,pi)
 west.box(4.319,1.486,0,2.496,2.685,.115,grey,M.TIN)
 if(l)for(let k=0;k<3;k++)west.box(k*2.389-3.944,3.561,.086,1.341,.381,.135,coal,M.METAL)
}
export function nobu(b,r,l){
 const q=new Frame(b,-9.211,190.493,-pi/2)
 street(q,l)
 walls(q,l)
 softscape(q,l)
 gardenDining(b,l)
}
