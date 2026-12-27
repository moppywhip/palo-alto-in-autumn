import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'
import {roadBike,race,gravel} from './roadbike.js'
const beige=0xc9bba9,terracotta=0xbe7053,white=0xf3ece0,linen=0xe6e0d4,brown=0x725348,moss=0x57664e
export function forestOffice(b,r,l){
 // 700 Emerson. Corner is cut at the old lot line and shaded by a high
 // projecting concrete roof carried on two angled steel braces.
 shell(b,r,l,beige,M.STUCCO,'ES')
 const h=r[2],R=rng(700)
 perimeter(b,r,(q,w,i)=>{
  if(i<1||i>3)return
  if(i===2){
   let v=reveal(q,0,w,.15,4.076,.789,beige)
   pane(v,0,w-.058,.169,4.051,4,silver,23,l,0,2.499)
   door(v,0,.114,2.11,2.569,silver,l,'',true)
   q.box(0,(h+4.037)/2,-.263,w+.098,h-4.017,.553,beige,M.STUCCO)
   q.box(0,h-.284,.132,w+.861,.378,1.332,linen,M.CONCRETE)
   q.box(0,4.088,.52,w+.775,.157,1.599,linen,M.METAL)
   if(l){
    for(let d of [-1,1])q.pipe([d*1.512,h-1.064,.022],[d*1.512,4.087,1.177],.031,silver,M.METAL)
    sign(q,0,4.944,.041,1.49,.44,'700',bronze,'Sans',430,8)
   }
   return
  }
  const n=i===1?4:3,unit=w/n
  q.front(0,h/2,-.043,w+.054,h,beige,M.STUCCO)
  cap(q,w,h,linen)
  q.box(0,h-.178,.041,w+.106,.098,.196,silver,M.STONE)
  q.box(0,(h+3.764)/2-.082,-.011,w,h-3.72,.311,beige,M.STUCCO)
  for(let k=0;k<=n;k++)q.box((k/n-.5)*w,h/2,.062,k&&k<n?.571:.438,h+.164,.435,0xc1b3a5,M.STUCCO)
  for(let k=0;k<n;k++){
   let v=q.sub(((k+.5)/n-.5)*w,0),doorway=!k&&i===1
   grating(v,0,unit-1.13,doorway?.326:.652,3.643,4,linen,23,l,0,4)
   if(doorway)door(v,-1.931,.107,1.258,3.577,linen,l)
   if(l===2)for(let a of [-1,1])v.box(a*(unit/2-.525),1.487,.016,.112,2.986,.146,beige,M.CONCRETE)
   if(!l)continue
   const X=doorway?1.122:0,W=doorway?3.366:unit-.37
   v.box(X,.242,.475,W,.288,.873,0x978579,M.STONE)
   bed(v,X,.391,.475,W-.031,.82,l,R)
   for(let m=0;m<round(W/.675);m++)bush(v,X+W*((m+.5)/round(W/.675)-.5),.369,.477,.493,.796,m%3?0x485032:0x573c37,R,l)
  }
 })
}

const skin=b=>new Frame(b,27.117,304.636,2.355)
const monument=b=>new Frame(b,9.507,292.83,2.337)
function spaName(f,x,y,z,w,c){
 sign(f,x,y,z,w,w*.148,'SKINSPIRIT',c,'Sans',460,9)
 sign(f,x,y+w*.177,z,w*.261,w*.218,'S',c,'Didot',420,0)
}
function foyer(q,l){
 room(q,4.804,3.334,6.227,0xe3d4be,0xb7a591,linen)
 q.front(0,1.973,-6.204,2.415,2.01,moss,M.PLANK)
 spaName(q,0,1.948,-6.175,1.426,white)
 counter(q.sub(0,-4.032),3.044,1.169,.754,linen,white,M.TRAVERTINE)
 tablet(q,.719,-4.101,1.17,l)
 for(let d of [-1,1]){
  const x=d*1.683
  q.box(x,1.823,-5.944,.791,2.128,.318,0xffeccb,M.STUCCO)
  q.box(x,2.896,-5.698,.768,.039,.026,0xfffbe4,M.GLOW)
  for(let j=0;j<5;j++){
   q.box(x,1.054+j*.367,-5.682,.78,.026,.277,white,M.METAL)
   if(l===2)for(let k=0;k<6;k++){
    const a=x+(k-2.5)*.112,h=.139+((k+j)%4)*.028
    q.pole(a,-5.612,1.073+j*.367,h,.04,j%3?white:0x527b89,M.STONE,.04,5)
    q.pole(a,-5.612,1.073+j*.367+h,.036,.035,silver,M.METAL,.035,5)
   }
  }
  q.box(x,.449,-5.747,.81,.882,.54,beige,M.PLANK)
  q.pole(d*.987,-4.292,2.722,.642,.01,silver,M.METAL)
  q.pole(d*.987,-4.292,2.374,.352,.104,0xffe5bc,M.GLOW,.093)
 }
 entry(q,0,0,2.137,3.279,linen,l,'',true,2.573,.16)
 for(let d of [-1,1]){
  glazing(q,d*1.722,1.29,.164,3.279,1,linen,l,0,2.573)
  q.front(d*1.722,1.382,-.064,1.246,2.355,0x8f8b83,M.METAL)
  for(let k=0;k<15;k++){
   let a=(k/15-.5)*pi
   q.pipe([d*(.071+.184*cos(a)),1.275+.184*sin(a),.217],[d*(.071+.184*cos(a+pi/15)),1.275+.184*sin(a+pi/15),.217],.016,silver,M.CHROME)
  }
 }
 spaName(q,1.723,1.672,.028,.868,white)
}
export function skinSpirit(b,r,l){
 const q=skin(b),sand=0xc8bbae
 // 701 is back from both roads across its own parking lot. The Forest
 // frontage turns diagonally into the parking court around the doors.
 b.poly([r[4]],4.766,sand,M.GRAVEL)
 perimeter(b,r,(v,w,i)=>{
  if(i===0||i===20||i===21)return
  const h=i===19?5.071:4.733
  v.front(0,h/2,0,w+.026,h,sand,M.STUCCO)
  cap(v,w,h,linen)
  if(w<5.996)return
  const n=round(w/5.555)
  for(let k=0;k<n;k++){
   const x=((k+.5)/n-.5)*w
   grating(v,x,w/n-1.504,.741,2.876,3,paper,23,l,.049,3)
   if(i===19||i===2||i===3)v.box(x,3.022,.241,w/n-.241,.129,.785,linen,M.METAL)
  }
 })
 let wings=[segment(b,30.598,293.992,30.39,301.37),segment(b,23.858,307.888,24.451,314.873)]
 const roof=[30.598,293.992,30.39,301.37,23.858,307.888,24.451,314.873,33.28,313.801,34.53,295.311]
 b.poly([roof],4.827,0x968e83,M.GRAVEL)
 for(let [i,v] of wings.entries()){
  const w=v.len
  v.front(0,2.425,0,w+.084,4.873,sand,M.STUCCO)
  cap(v,w,4.865,white)
  v.box(0,3.024,.613,w+.193,.135,1.378,linen,M.METAL)
  grating(v,0,w-1.363,.447,2.862,3,linen,23,l,.057,3)
  if(l){
   v.front(.192,1.766,.198,2.802,1.999,0x44604e,M.FABRIC)
   spaName(v,.192,1.932,.216,2.116,linen)
   sign(v,.192,1.29,.217,2.091,.187,i?'LASER   ·   FACIALS':'BOTOX   ·   FILLER',linen,'Sans',470,1)
  }
 }
 for(let d of [-1,1]){
  q.box(d*3.512,2.428,-.117,2.331,4.86,.233,sand,M.STUCCO)
  q.box(d*2.554,1.838,.041,.144,3.541,.145,white,M.METAL)
  q.beam([0,4.22,1.424],[d*4.996,3.494,1.424],.231,.168,linen,M.STONE)
  q.beam([0,4.082,.589],[d*4.959,3.365,.589],.103,1.669,sand,M.STUCCO)
  q.beam([0,4.171,1.416],[d*4.976,3.445,1.416],.178,.14,silver,M.METAL)
  q.box(d*2.948,2.636,.1,.176,.456,.159,0xffefd3,M.GLOW)
 }
 q.front(0,4.052,0,9.37,1.629,sand,M.STUCCO)
 cap(q,9.31,4.857,white)
 q.flat(0,.147,4.152,5.535,7.059,0xacaaa1,M.CONCRETE)
 q.flat(0,.17,1.77,6.264,3.701,linen,M.CONCRETE)
 if(l)foyer(q,l)
 else pane(q,0,4.724,.154,3.289,3,paper,23,l)
 const m=monument(b)
 m.box(0,.837,0,1.998,1.644,.258,0xdcd7cb,M.STONE)
 m.box(0,1.641,0,2.046,.124,.316,white,M.METAL)
 m.box(0,.894,.141,1.951,1.316,.018,white,M.STUCCO)
 if(!l)return
 spaName(m,0,.837,.159,1.556,0x435649)
 sign(m,0,.542,.164,.43,.129,'701',bronze)
 let R=rng(701)
 for(let d of [-1,1]){
  const x=d*4.29
  const v=q.sub(x,2.113,d*.431)
  v.box(0,.194,0,2.622,.241,4.843,0xb6ada2,M.CONCRETE)
  bed(v,0,.29,0,2.478,4.724,l,R,0xe3beb1)
  gardenTree(v,.063,-.528,d>0?3.491:2.822,1.442,d>0?0x743443:0x719048,701+d,l)
  for(let i=0;i<5;i++)tuft(v,i%2-.63,.33,-1.89+i*.764,.539,.593,0x63713c,R)
 }
}

export const medicalCourts={51683:forestOffice,51715:skinSpirit,59647:carriageCourt,59391:speedometer,59392:cycles,59650:upham,59648:decoOffices,59653:decoOffices}
export function spaWalls(g){
 const q=skin(null)
 g.wall(-12.67,322.641,-11.465,322.641,.162)
 g.wall(-12.67,337.231,-11.465,337.231,.162)
 g.rect(q,0,-.044,9.37,.128)
 for(let d of [-1,1])g.rect(q.sub(d*4.29,2.113,d*.431),0,0,2.608,4.8)
 g.wall(30.598,293.992,30.39,301.37,.06)
 g.wall(23.858,307.888,24.451,314.873,.06)
 g.rect(monument(null),0,0,1.997,.271)
 g.wall(-8.69,295.69,-8.69,317.864,.156)
 g.wall(-8.69,319.436,-8.69,322.213,.156)
 g.wall(-32.121,292.161,-11.964,292.161,.146)
}

// Pale rolled-metal garage windows at the 721–723 driveway. A matching
// rhythm of rails continues around the three sides visible from the walk.
export function carriageCourt(b,r,l){
 const stone=0xbeb29a
 b.poly([r[4]],4.024,0x8a8171,M.GRAVEL)
 perimeter(b,r,(v,w,i)=>{
  v.front(0,2.016,0,w+.028,4.04,stone,M.STUCCO)
  cap(v,w,4.036,0xdcd4c4)
  if(i===3||i===2){
   const d=i===2
   grating(v,d?1.23:0,d?2.198:5.083,.31,3.119,d?2:3,paper,23,l,.058,4)
   if(d){
    door(v,-.66,.129,1.422,3.126,linen,l)
    if(l)sign(v,-.66,2.749,.224,.528,.213,'721',white,'Sans',660,3)
   }
   v.box(0,3.39,.566,w+.929,.141,1.233,linen,M.METAL)
   if(l)for(let d of [-1,1])v.pipe([d*w*.393,3.911,.045],[d*w*.393,3.406,.983],.019,silver,M.METAL)
  }
  if(i===4&&l){
   const R=rng(721.1)
   for(let k=0;k<19;k++)bush(v,(k-9)*.781,1.391,.073,.544,R.b(1.277,1.864),R.pick([0x254f24,0x41693a,0x315d2e]),R,l)
  }
 })
}
function instrument(q,x,y,z,r,face,needle,l){
 q.pipe([x,y,z],[x,y,z+.039],r,silver,M.CHROME,r,19)
 q.disk(x,y,z+.042,r*.88,r*.88,face,M.MATTE,21)
 if(l<2)return
 const ink=face===iron?white:iron
 for(let k=0;k<=20;k++){
  const a=pi*(1.261-k*.077),r0=(k%2?.704:.609)*r
  q.pipe([x+r0*cos(a),y+r0*sin(a),z+.044],[x+r*.79*cos(a),y+r*.79*sin(a),z+.044],r*.014,ink,M.METAL,r*.015,4)
 }
 q.pipe([x,y,z+.046],[x+r*.67*cos(needle),y+r*.67*sin(needle),z+.046],r*.026,0xf0683e,M.METAL,r*.012,5)
 q.disk(x,y,z+.048,r*.095,r*.095,silver,M.METAL,7)
}
export function speedometer(b,r,l){
 // The period speedometer lettering sits on a deep red bent sheet-metal
 // fascia spanning the motor court. Garage tall doors behind the overhang.
 let h=4.382,red=0x9e4532,p=r[4]
 shell(b,[r[0],r[1],h,r[3],p],l,0x9e5442,M.BRICK,'E')
 const q=segment(b,p[6],p[7],p[0],p[1]),w=q.len
 q.box(0,3.841,.632,w,1.084,1.596,red,M.METAL)
 q.box(0,4.363,.857,w+.094,.119,1.362,0xac5035,M.METAL)
 q.box(0,3.288,.586,w+.059,.069,1.775,0x72352a,M.METAL)
 q.box(0,3.196,-.65,w,.181,4.173,0xae8770,M.PLANK)
 for(let d of [-1,1]){
  q.box(d*(w/2-.149),1.612,-.685,.348,3.388,3.928,red,M.BRICK)
  q.box(d*(w/2-.224),1.619,1.258,.273,3.357,.226,0x9f4933,M.METAL)
 }
 q.flat(0,.145,-.252,w,6.813,0xb3a496,M.CONCRETE)
 q.box(0,1.561,-2.709,w,3.409,.247,0x8d6453,M.BRICK)
 for(let d of [-1,1]){
  const v=q.sub(d*3.148,-2.513)
  v.box(0,1.387,0,3.624,2.727,.152,0xb7ab96,M.METAL)
  if(l)for(let i=0;i<6;i++)v.box(0,.238+i*.42,.071,3.645,.037,.069,0x71685a,M.CHROME)
  pane(v,0,3.22,1.693,2.089,5,0x786b5c,23,l,.083)
  v.box(0,3.041,.137,1.381,.029,.063,0xffedbe,M.GLOW)
 }
 door(q,5.816,-2.511,1.14,2.702,0x6a4c3f,l)
 if(!l)return
 let flaked=0xf6f1de
 sign(q,-4.923,4.019,1.452,1.276,.305,'PALO',flaked,'Sans',560,3)
 sign(q,-4.915,3.718,1.453,1.304,.305,'ALTO',flaked,'Sans',560,3)
 sign(q,1.054,3.857,1.452,9.853,.754,'SPEEDOMETER',flaked,'Futura',610,1,false,true)
 sign(q,5.815,2.485,-2.371,.418,.157,'718',white)
 const v=q.sub(0,-1.816)
 v.box(0,1.525,-.324,2.127,2.462,.751,0x6b493a,M.PLANK)
 v.front(0,1.596,.063,1.935,1.906,0x383633,M.MATTE)
 for(let j=0;j<3;j++)for(let i=0;i<4;i++)instrument(v,i*.443-.666,1.156+j*.502,.077,.179,i%2===j%2?iron:0xd8c9a1,(i+j*3)*.551,l)
 v.box(0,2.377,.192,1.726,.046,.031,0xffe7c6,M.GLOW)
 glass(v,0,1.904,.735,2.377,.217,.293)
}
const ink=0x232933,navy=0x273149
function velotech(f,w,l){
 // The windows here present differently from 728 and 730. Bikes on
 // individual block plinths face parallel to the street behind the glass.
 room(f,w,4.617,5.319,0x525558,0x90776a,0xd1cfc7)
 const trim=0x2d3237
 for(let d of [-1,1]){
  let q=f.sub(d*1.594,-.728)
  q.box(0,.251,0,1.998,.178,.544,0x665c56,M.PLANK)
  roadBike(q.sub(0,0,.054*d,.351),l,d===1?gravel:race,d<0?1:3,d===1?0x2e7584:0xbc2a2a)
  for(let k=0;k<2;k++){
   let v=f.sub(d*(w*.5-.257),-1.343-k*1.911,d*pi/2)
   v.box(0,1.149,-.189,1.894,.056,.3,silver,M.METAL)
   if(l===2)roadBike(v.sub(0,-.003,0,1.179),1,race,k+1+(d===1?2:0))
   else v.box(0,1.713,-.163,1.614,.489,.293,redFrame,M.METAL)
  }
 }
 counter(f.sub(.541,-3.628),2.787,1.189,.718,0xaa714e,white)
 tablet(f,.464,-3.679,1.192,l)
 tracklights(f,0,-.81,3.154,w-.176,4,l)
 tracklights(f,0,-3.448,3.488,w-.383,4,l)
 glazing(f,0,w,2.65,4.387,7,trim,l,0,3.088,.041,.509)
 entry(f,0,.03,1.217,2.657,trim,l,'',false,2.304,.163)
 for(let d of [-1,1])glazing(f,d*(w/4+.304),w/2-.607,.347,2.65,1,trim,l,0,0,.048,.374)
 f.box(0,.153,-.074,w,.355,.148,trim,M.METAL)
 sign(f,0,2.467,.114,.404,.177,'732',white,'Sans',440,8)
 sign(f,-1.591,1.698,.015,1.681,.29,'VeloTech',white,'Sans',710,0)
 sign(f,-1.591,1.466,.017,.859,.104,'CYCLES',white,'Sans',410,11)
 f.box(-1.601,1.547,.018,1.357,.024,.016,0xbc4236,M.METAL)
}
const redFrame=0xb63b28
export function cycles(b,r,l){
 let h=5.642,putty=0xd9d9c8
 shell(b,[r[0],r[1],h,r[3],r[4]],l,putty,M.STUCCO,'E')
 let e=edge(r[4],2),f=new Frame(b,e.cx,e.cz,e.a),w=e.w
 cap(f,w,h,linen)
 f.box(0,h-.237,.038,w,.098,.202,putty,M.STONE)
 f.box(0,h-.739,-.06,w,1.218,.194,putty,M.STUCCO)
 for(let i=0;i<3;i++){
  let q=f.sub(w*(i-1)/3,0),W=w/3-.363
  q.box(0,4.603,-.044,W+.237,.31,.255,putty,M.STUCCO)
  if(!i&&l)velotech(q,W,l)
  else{
   const flip=i===1?1:-1
   q.box(0,1.929,-.163,W+.26,4.012,.175,0x898575,M.STUCCO)
   pane(q,-flip*.627,W-1.254,.388,2.742,2,ink,23,l)
   door(q,flip*(W/2-.65),.018,1.255,2.816,ink,l)
   pane(q,0,W,2.759,4.417,6,ink,23,l,.017,0,.041)
   if(l)sign(q,flip*(W/2-.65),2.443,.162,.379,.177,i===1?'730':'728',white)
   if(i&&l){
    let x=flip*-.901
    q.box(x,.363,.246,.969,.431,.443,0x525b56,M.CONCRETE)
    bush(q,x,.548,.255,.33,.385,0x426532,rng(i*149),l)
   }
  }
  shade(q,0,3.02,W+.04,.093,.959,navy,l,'','Sans',0,.328,.171)
 }
 for(let i=0;i<4;i++)f.box((i/3-.5)*w,2.308,.041,.365,4.815,.304,putty,M.STUCCO)
}


function blueSash(q,x,y,w,h,l){
 q.box(x,y,.02,w+.319,h+.286,.171,0xede5ce,M.PLANK)
 q.front(x,y,.111,w+.113,h+.124,0x434b56,M.PLANK)
 grating(q,x,w,y-h/2,y+h/2,1,0x404d61,23,l,.13,2,.039)
 q.box(x,y-h/2-.129,.109,w+.367,.068,.214,linen,M.PLANK)
 q.box(x,y+h/2+.117,.106,w+.391,.094,.208,0xeddcc7,M.PLANK)
}
export function upham(b,r,l){
 // 731, the Upham house. The survey starts at the front fence. Place the
 // actual house behind that line, retaining its driveway and little garden.
 const f=new Frame(b,9.896,348.544,pi/2),R=rng(731)
 const siding=0xd6cdb6,blue=0x475361,roof=0x73584b
 f.box(0,3.286,-8.24,7.501,6.521,7.927,siding,M.CLAP)
 f.box(1.94,3.276,-3.938,3.589,6.545,2.761,siding,M.CLAP)
 f.box(1.941,1.924,-2.598,3.236,3.849,.813,siding,M.CLAP)
 f.box(1.941,3.801,-2.55,3.461,.188,.901,linen,M.PLANK)
 f.box(-1.783,.361,-3.463,4.021,.713,2.389,siding,M.CLAP)
 f.box(-1.783,.718,-3.413,4.118,.113,2.449,blue,M.PLANK)
 f.box(-1.796,3.585,-3.452,4.064,.215,2.982,linen,M.PLANK)
 f.box(-1.831,3.789,-3.452,4.267,.154,3.147,white,M.PLANK)
 f.box(-1.941,3.877,-3.521,4.272,.041,3.265,roof,M.METAL)
 // Hip over the porch, tall perpendicular gable and side-facing ridge.
 const p=(x,y,z)=>f.p(x,y,z),a=p(-4.077,3.875,-1.803),j=p(.349,3.875,-1.803),v=p(-1.88,5.101,-4.201)
 b.tri(a,j,v,roof,M.ROOF)
 b.tri(a,v,p(-4.077,3.875,-4.38),roof,M.ROOF)
 b.tri(v,j,p(.349,3.875,-4.38),roof,M.ROOF)
 b.quad(p(-4,6.429,-3.943),p(4,6.429,-3.943),p(4,8.897,-8.372),p(-4,8.897,-8.372),roof,M.ROOF)
 b.quad(p(-4,8.897,-8.372),p(4,8.897,-8.372),p(4,6.429,-12.476),p(-4,6.429,-12.476),roof,M.ROOF)
 const face=f.sub(1.932,-2.56)
 b.tri(face.p(-1.787,6.513,0),face.p(1.787,6.513,0),face.p(0,8.594,0),siding,M.CLAP)
 for(let d of [-1,1]){
  let side=f.sub(d*3.764,-8.237,-d*pi/2)
  b.tri(side.p(-3.986,6.493,0),side.p(3.986,6.493,0),side.p(0,8.913,0),siding,M.CLAP)
  for(let y of [2.162,5.191])for(let x of [-2.41,.13,2.264])blueSash(side,x,y,1.001,1.721,l)
  const e=face.p(d*2.147,6.251,.399),ee=face.p(d*2.147,6.251,-4.956),t=face.p(0,8.784,.399),tt=face.p(0,8.784,-4.956)
  if(d<0)b.quad(e,t,tt,ee,roof,M.ROOF)
  else b.quad(t,e,ee,tt,roof,M.ROOF)
  face.beam([d*2.141,6.207,.409],[0,8.751,.409],.241,.209,white,M.PLANK)
  face.beam([d*2.241,6.169,.463],[0,8.865,.463],.073,.121,roof,M.PLANK)
  face.box(d*1.752,6.162,.222,.482,.134,.452,linen,M.PLANK)
  face.box(d*1.773,5.991,.14,.311,.196,.354,white,M.PLANK)
  blueSash(face,d*.453,5.159,.757,1.639,l)
 }
 grating(face,0,.697,6.941,7.388,3,blue,23,l,.114,3,.035)
 blueSash(face.sub(0,.373),0,2.283,1.796,1.972,l)
 face.front(0,1.826,.535,1.72,.906,0xc5c1b4,M.FABRIC)
 if(l===2)for(let k=0;k<17;k++)face.box((k-8)*.101,1.866,.543,.034,.824,.037,0xc3c4bb,M.FABRIC)
 const doors=f.sub(-1.462,-4.254)
 for(let d of [-1,1]){
  let x=d*.494
  doors.box(x,1.856,.067,.962,2.233,.109,blue,M.PLANK)
  grating(doors,x,.69,1.142,2.809,3,0x394855,23,l,.134,5,.036)
  doors.disk(d*.081,1.638,.192,.039,.075,gold,M.CHROME)
 }
 if(l){
  sign(doors,0,3.207,.035,.462,.142,'731',bronze,'Serif',560,6)
  doors.disk(1.418,2.202,.04,.164,.106,0x694127,M.METAL)
 }
 f.flat(0,.148,-1.064,7.603,2.369,0x627546,M.GRASS)
 f.flat(-1.364,.159,-.928,1.379,2.051,0xb5aca2,M.CONCRETE)
 for(let k=0;k<3;k++)f.box(-1.363,.232+k*.177,-1.691-k*.249,1.415,.19,.263,0xa24637,M.BRICK)
 for(let d of [-1,1]){
  let x=-1.843+d*1.797
  f.pole(x,-2.319,.776,2.771,.108,white,M.PLANK,.081,12)
  f.box(x,1.198,-2.319,.276,.881,.276,white,M.PLANK)
  for(let y of [1.619,3.393])f.box(x,y,-2.319,.314,.126,.314,white,M.PLANK)
  const xx=d>0?-.336:-2.892,w=d>0?.704:1.505
  f.box(xx,1.548,-2.319,w,.063,.122,linen,M.PLANK)
  if(l)for(let i=0;i<round(w/.115);i++)f.box(xx-w/2+i*.115,1.115,-2.324,.056,.719,.073,white,M.PLANK)
 }
 for(let [x,w] of [[-3.016,1.651],[1.656,4.297]]){
  f.box(x,.514,.004,w,.064,.068,linen,M.PLANK)
  f.box(x,.977,.004,w,.058,.068,linen,M.PLANK)
  const n=round(w/.134)
  for(let i=0;i<n;i++){
   let a=x+w*((i+.5)/n-.5)
   f.box(a,.662,.046,.079,.992,.041,white,M.PLANK)
   if(l)b.tri(p(a-.04,1.157,.068),p(a+.04,1.157,.068),p(a,1.31,.068),white,M.PLANK)
  }
  for(let d of [-1,1]){
   const a=x+d*w/2
   f.box(a,.77,0,.116,1.243,.138,white,M.PLANK)
   f.box(a,1.387,0,.176,.048,.182,white,M.PLANK)
   f.ball(a,1.493,0,.083,white,M.STONE)
  }
  if(!l)continue
  bed(f,x,.146,-1.167,w-.104,1.426,l,R,0xc72626)
  bush(f,x,.381,-1.599,.526,.731,0x496a24,R,l,0xd84432)
 }
 if(l)gardenTree(f,.387,-1.656,3.637,.911,0x526749,731,l)
}

export function decoOffices(b,r,l){
 const right=r[0]===59653
 const h=r[2]-(right?.581:0),color=right?0xa9a997:0xddcbb6
 shell(b,[r[0],r[1],h,r[3],r[4]],l,color,M.STUCCO,right?'W':'WE')
 if(!right)indianBowl(b,r,l)
 const e=edge(r[4],0),f=new Frame(b,e.cx,e.cz,e.a),w=e.w
 f.front(0,h/2,-.041,w+.031,h,color,M.STUCCO)
 f.box(0,.237,.014,w,.479,.166,0xa2937f,M.AGGREGATE)
 cap(f,w,h,beige,M.STONE,.167)
 if(right){
  // 745. The shallow steps rise up to a shield-shaped central parapet.
  for(let k=0;k<4;k++){
   let span=w-(k+1)*1.684
   f.box(0,h+.135+k*.302,.022,span,.357,.328,color,M.STUCCO)
   cap(f,span,h+.334+k*.301,0xbdbba6,M.METAL,.384)
  }
  const green=0x2c4636
  for(let j=-1;j<=1;j++){
   let q=f.sub(j*w/3,0),W=w/3-.593
   pane(q,0,W,4.134,4.885,3,0x797971,23,l,.046,0,.024,0x756d68)
   q.box(0,2.262,.048,W+.078,2.593,.134,green,M.METAL)
   if(j)pane(q,0,W-.117,.923,3.334,2,green,23,l,.137)
   else{
    pane(q,0,W-.117,.202,3.347,3,green,23,l,.137,2.597)
    door(q,0,.227,1.621,2.742,green,l,'',true)
    if(l)sign(q,0,2.941,.243,.673,.242,'745',paper,'Futura',500,8)
   }
   shade(q,0,3.793,W+.149,.156,1.175,green,l,'','Sans',0,.491,.206)
   if(l)for(let x of [-W*.545,W*.545])q.box(x,4.296,.078,.082,.186,.116,iron,M.METAL)
  }
 }else{
  for(let i=0;i<4;i++){
   let q=f.sub(w*((i+.5)/4-.5),0),W=w/4-.52
   q.box(0,1.965,.016,W+.013,3.574,.123,0x837e78,M.METAL)
   pane(q,0,W-.082,.231,3.642,3,silver,23,l,.115,2.867)
   q.box(0,2.821,.318,W+.278,.088,.635,0xc5c2b6,M.METAL)
   if(i===3){
    door(q,0,.142,2.032,2.814,0x495058,l,'',true)
    if(l)sign(q,0,3.237,.172,.792,.286,'735',paper,'Sans',580,7)
   }else if(i===0&&l){
    q.front(0,1.565,.119,W-.078,2.557,0x948a7f,M.FABRIC)
    for(let j=0;j<21;j++)q.box((j-10)*.139,1.566,.141,.041,2.557,.046,beige,M.FABRIC)
   }
  }
  for(let i=0;i<=4;i++){
   const x=(i/4-.5)*w
   f.box(x,3.476,.063,.417,6.969,.283,color,M.STUCCO)
   f.box(x,4.696,.096,.601,.098,.337,0xbcab92,M.STONE)
  }
 }
}

function indianBowl(b,r,l){
 // The Ramona half still carries the classical pilasters and dentils of
 // Follmer's garage. Six-light transoms sit above three matching shop bays.
 const e=edge(r[4],2),q=new Frame(b,e.cx,e.cz,e.a),w=e.w
 const buff=0xd8c8ad,field=0xc8b799,relief=0xe3d5bc
 q.front(0,3.46,-.037,w+.014,6.927,buff,M.STUCCO)
 q.box(0,5.838,.139,w,.137,.344,field,M.STONE)
 q.box(0,6.379,.211,w+.207,.184,.625,relief,M.STONE)
 q.box(0,6.586,.248,w+.311,.268,.691,buff,M.STUCCO)
 q.box(0,6.782,.248,w+.377,.122,.729,relief,M.STONE)
 cap(q,w,6.938,field)
 if(l)for(let k=0;k<49;k++)q.box((k-24)*(w-.311)/48,6.202,.336,.123,.183,.279,relief,M.STONE)
 for(let k=0;k<=3;k++){
  let x=w*(k/3-.5)
  q.box(x,2.857,.078,.553,5.74,.441,buff,M.STUCCO)
  q.box(x,5.673,.18,.798,.208,.378,field,M.STONE)
  q.box(x,5.796,.213,.953,.089,.421,relief,M.STONE)
  q.box(x,.397,.147,.688,.796,.39,field,M.STONE)
  q.box(x,.856,.159,.72,.09,.461,relief,M.STONE)
 }
 for(let i=-1;i<=1;i++){
  let f=q.sub(i*w/3,0),W=w/3-.852
  pane(f,0,W,.295,3.858,3,steelBowl,23,l,.041,2.757)
  grating(f,0,W,2.956,3.846,6,0x757b7b,23,l,.08,2,.026)
  f.box(0,2.842,.149,W+.029,.265,.225,steelBowl,M.METAL)
  if(!i){
   door(f,0,.132,2.208,2.787,0x666961,l,'',true)
   if(l)sign(f,0,2.448,.287,.584,.262,'734',paper,'Sans',550,8)
  }else{
   for(let j of [-1,0,1])f.front(j*W/3,.894,.104,W/3-.061,1.191,0x99abae,M.GLASS)
  }
 }
}
const steelBowl=0xa9aeaa
