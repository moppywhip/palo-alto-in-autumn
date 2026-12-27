import {Frame} from './mesh.js'
import {pi,abs,floor,tint,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {pane,door,barnLamp,shade,blade} from './millwork.js'
import {glazing,entry,counter,tablet} from './display.js'
import {chair} from './props.js'
import {pots} from './garden.js'
import {oak,walls,emblem,menu,pendants,bottle,bottleRack} from './laneDetails.js'

import {display} from './laneGlass.js'

import {steamRail} from './laneTailor.js'

// 482–496 Hamilton Avenue, the one-story building of 1956. Exposed
// corner brick, a return display on Cowper and a continuous flying hood.
const brick=0xaa7155,base=0x92624d,sill=0xccac8e,stucco=0xdbd4c4,cap=0xc7bfb2,ink=0x302c29,
 pine=0x493129,wood=0x835231,light=0xebe6da,tan=0xcea265,steel=0x9d9990,bark=0x64432f,
 amber=0xb8823c,white=0xf3f0e5,red=0x942e26,brickRed=0x8e4638,aqua=0x26606f,
 bath=0x6d7c79,olive=0x40544a,ochre=0xb88f5c
const ground=b=>new Frame(b,502.632,154.507,pi+.0199)
function bowlMark(f,l){
 // Painted circular blade, with a whiskered kitten and a bowl of broth.
 return pic('lanes-kitty-cowper',190,190,(g,w,h)=>{
  g.fillStyle='#faf3e6';g.strokeStyle='#7d4223';g.lineWidth=3
  g.beginPath();g.arc(95,95,92,0,2*pi);g.fill();g.stroke()
  g.save()
  g.translate(95,95)
  for(let [text,r,a,d]of [['KITTY',-66,.94,1],['NOODLE HOUSE',70,1.131,-1]]){
   for(let j=0;j<text.length;j++){
    g.save();g.rotate((j/(text.length-1)-.5)*a*2*d)
    textFit(g,text[j],0,r,d===1?26:16,d===1?24:16,'Sans',751,'#593222',1)
    g.restore()
   }
  }
  g.fillStyle='#d89956';g.lineWidth=2.1
  g.beginPath();g.moveTo(-34,-15);g.lineTo(-32,-43);g.lineTo(-15,-31);g.lineTo(18,-31);g.lineTo(34,-46);g.lineTo(37,-11)
  g.bezierCurveTo(54,33,-51,36,-34,-15);g.fill();g.stroke()
  g.beginPath();g.moveTo(-5,2);g.lineTo(0,6);g.lineTo(6,1);g.stroke()
  for(let s of [-1,1]){
   g.beginPath();g.arc(s*17,-2,7,.12*pi,.84*pi);g.stroke()
   for(let i=-1;i<=1;i++){g.beginPath();g.moveTo(26*s,6+i*4);g.lineTo(46*s,6+i*8);g.stroke()}
  }
  g.fillStyle='#b46a31';g.beginPath();g.ellipse(0,34,27,13,0,0,pi);g.fill();g.stroke()
  g.fillStyle='#f7dec0';g.beginPath();g.ellipse(0,34,29,8,0,0,2*pi);g.fill();g.stroke()
  for(let j=0;j<3;j++){
   g.beginPath();g.moveTo(j*4-5,12);g.bezierCurveTo(j*4+9,21,j*4-15,25,j*4+1,32);g.stroke()
  }
  g.restore()
 })
}
function table(v,l,index){
 v.box(0,.949,0,1.201,.071,.786,wood,M.PLANK)
 v.pole(0,0,.175,.754,.063,ink,M.METAL)
 v.box(0,.217,0,.543,.081,.537,ink,M.METAL)
 for(let s of [-1,1]){
  chair(v.sub(.012,s*.63,s===1?pi:0,.153),l,pine,ink)
  v.box(s*.033,.997,s*.216,.331,.021,.232,white,M.FABRIC)
  v.pole(-.351*s,.208*s,.99,.148,.047,0xb2b9b0,M.GLASS,.046,8)
  if(l===2){
   for(let a of [-1,1])v.box(s*.026,1.019,s*.274+a*.016,.276,.012,.009,tan,M.PLANK)
   if((index+s)%3===0){
    v.pole(.071,.226*s,1.014,.081,.082,white,M.STONE,.118,10)
    v.pole(.071,.226*s,1.098,.006,.103,0xa56539,M.FABRIC,.107,10)
    v.ring(.071,1.101,.231*s,.049,.018,.012,0xb67334,M.FABRIC,7)
   }
  }
 }
 if(l){
  bottle(v,l,.433,1.012,0,red,.033,.171,white)
  bottle(v,l,.329,1.012,0,pine,.03,.186,white)
 }
}
function noodles(f,l){
 const side=f.sub(.042,-3.519,pi/2)
 let t=3.233
 // There is a real line of sight through the two sets of corner panes.
 f.box(4.019,.111,-3.821,7.991,.103,7.708,0xb99776,M.PLANK)
 f.box(4.127,3.322,-3.739,8.153,.145,7.783,light,M.STUCCO)
 f.box(4.171,1.761,-7.41,8.13,3.289,.219,brick,M.BRICK)
 f.box(8.139,1.693,-3.659,.183,3.178,7.717,0xcbaf8c,M.BRICK)
 let q=f.sub(0,-.12)
 q.box(3.679,.243,.009,7.441,.238,.253,base,M.BRICK)
 q.box(4.044,3.011,-.113,8.009,.113,.273,wood,M.PLANK)
 f.box(.192,1.826,-.198,.466,3.414,.502,brick,M.BRICK)
 for(let [x,z,w]of [[1.841,-.205,.42],[4.974,-.126,.274],[7.896,-.115,.46]])f.box(x,1.852,z,w,3.497,.458,brick,M.BRICK)
 for(let [x,w]of [[3.468,2.689],[6.413,2.506]]){
  glazing(q,x,w,.341,t,1,ink,l,.042,2.703,.053,.304)
  q.box(x,.333,.093,w,.117,.195,sill,M.STONE)
  q.box(x,2.805,-.134,w+.02,.241,.291,0xb68656,M.PLANK)
 }
 entry(q,1.027,.072,1.218,t,ink,l,'496',false,2.579)
 side.box(0,.251,-.09,6.344,.246,.254,base,M.BRICK)
 for(let [x,w]of [[-1.587,2.875],[1.521,2.949]])glazing(side,x,w,.353,t,1,ink,l,-.042,2.711,.048,.308)
 side.box(-.021,1.765,-.168,.273,3.109,.446,brick,M.BRICK)
 side.box(0,.346,.035,6.217,.138,.207,sill,M.STONE)
 side.box(0,3.979,-.048,6.858,1.466,.538,brick,M.BRICK)
 side.box(0,3.263,.636,6.834,.204,1.682,0x776456,M.PLANK)
 side.box(0,3.328,1.454,6.991,.279,.176,0x54493f,M.METAL)
 f.box(4.001,4.146,.014,7.456,.545,.119,0xf1ddba,M.PLANK)
 sign(f,4.011,4.162,.094,6.047,.33,'KITTY NOODLE HOUSE',pine,'Sans',722,4)
 sign(q,3.392,1.698,.113,1.642,.172,'KITTY NOODLE',white,'Sans',623,3)
 sign(side,-1.547,1.662,.071,1.799,.219,'KITTY NOODLE',white,'Sans',622,3)
 let stamp=bowlMark()
 for(let v of [q.sub(6.392,.134),side.sub(1.492,.089)]){
  v.disk(0,1.748,0,.537,.536,white,M.STONE,25)
  sign(v,0,1.748,.021,1.058,1.059,stamp,white)
 }
 let b=f.sub(.18,1.161,-pi/2)
 b.pipe([0,3.05,0],[0,3.196,0],.047,pine,M.METAL)
 b.disk(0,2.671,0,.386,.386,pine,M.PLANK,22)
 for(let a of [b,b.sub(0,0,pi)])sign(a,0,2.67,.021,.767,.767,stamp)
 counter(f.sub(5.576,-5.884),4.284,1.31,1.087,bark,0xe1d8bd)
 bottleRack(f,l,5.379,-7.069,4.018,1.113,3,bark)
 for(let [j,[x,z,a]]of [[3.259,-1.484,pi/2],[5.867,-1.403,pi/2],[1.219,-3.32,0],[1.24,-5.817,0],[6.309,-3.689,0]].entries())table(f.sub(x,z,a),l,j)
 if(l){
  tablet(f,4.219,-5.692,1.341,l)
  let R=rng(496)
  for(let x of [.757,3.23,5.898])pendants(f,l,x,-2.683,2.348,3.251,.01,1,0xbd7e3d)
  for(let i=0;i<9;i++){
   let x=4.967+i*.202
   for(let j=0;j<R.b(1,5);j++)f.pole(x,-5.896,1.32+j*.058,.073,.066,white,M.STONE,.089,7)
  }
  menu(q,.897,1.427,.147,.444,.652,'KITTY',l,wood)
 }
}
function wash(f,l){
 let v=display(f,l,0,4.291,3.141,-1.417,1.038,'486',{depth:.292,spacing:1.658,trim:steel,wall:0xe3ded2,d:6.23,sill:.554,lower:base,m:M.BRICK})
 let tag=emblem('emerson-cleaners',435,91,[
  ['EMERSON',217,27,337,42,'Sans',727,5],['LAUNDRY CLEANERS',217,67,406,29,'Narrow',643,8]
 ],'#163e57')
 f.box(0,4.119,.108,4.228,.689,.173,white,M.METAL)
 sign(f,0,4.118,.228,3.783,.664,tag,white)
 v.box(.647,1.239,.019,2.929,.446,.064,white,M.METAL)
 sign(v,.636,1.283,.069,2.663,.182,'DRY CLEANING',aqua,'Sans',623,4)
 sign(v,.636,1.111,.076,2.59,.113,'ALTERATIONS   •   LAUNDRY',red,'Narrow',658,3)
 counter(v.sub(.45,-1.891),2.675,1.246,.687,0xe5d8ba,0x839ca0)
 steamRail(v.sub(-1.638,-3.423,-pi/2),l,4.921,486,steel)
 steamRail(v.sub(.088,-5.641),l,3.682,48611,steel)
 steamRail(v.sub(1.81,-3.014,pi/2),l,4.223,48612,steel)
 if(l){
  v.box(-1.41,1.632,.089,.421,.423,.021,white,M.FABRIC)
  for(let i=0;i<5;i++)v.box(-1.418,1.75-i*.049,.107,.312,.017,.011,aqua,M.FABRIC)
  v.box(.289,1.991,-.19,1.209,.37,.061,0x23313a,M.METAL)
  sign(v,.286,1.992,-.123,.897,.286,'OPEN',0xff6243,'Sans',645,5,true)
  tablet(v,-.377,-1.811,1.257,l)
  for(let j=0;j<7;j++)v.box(1.061+.125*(j%2),1.289+floor(j/2)*.103,-1.663,.45,.074,.318,j%3?white:0xb5cada,M.FABRIC)
  for(let x of [-.847,.668])v.box(x,3.047,-2.96,.193,.086,4.236,0xfff1d9,M.GLOW)
 }
}
function massage(f,l){
 let v=display(f,l,0,5.989,3.144,.968,1.041,'482',{depth:.16,trim:ink,frame:sill,lower:brick,sill:.544,m:M.BRICK,cross:2.437,d:4.174,wall:0xd6bea1,spacing:1.643})
 let name=emblem('win-yep',384,91,[
  ['Win & Yep',192,29,296,44,'Fraunces',558,1],['M A S S A G E',192,68,313,22,'Sans',601,4]
 ],'#40544a')
 f.box(0,4.138,.076,4.891,.632,.136,olive,M.PLANK)
 sign(f,0,4.136,.166,3.112,.597,name)
 // Matte privacy screening sits inside the panes.
 for(let [x,w]of [[-1.278,3.319],[2.237,1.434]]){
  v.box(x,1.376,-.144,w,1.653,.016,0x919f99,M.MATTE)
  for(let y of [2.028,2.147])v.box(x,y,-.122,w,.028,.018,0xdadbd2,M.METAL)
 }
 v.box(-1.347,1.445,.042,1.567,.364,.062,olive,M.PLANK)
 sign(v,-1.351,1.448,.091,1.322,.17,'MASSAGE',white,'Sans',596,6)
 counter(v.sub(.31,-2.933),2.382,1.186,.61,bark,sill)
 if(l){
  for(let x of [-.751,.211,1.177])pendants(v,l,x,-1.461,2.22,3.09,.011,1,0xe7c79f)
  pots(v,-1.422,-2.396,rng(482),l,1.478)
  pots(v,1.986,-2.834,rng(484),l,1.174)
  v.front(1.014,1.393,.066,.698,.143,ink,M.METAL)
  sign(v,1.011,1.397,.098,.547,.086,'HOURS',white,'Sans',651,1)
 }
}

function hamiltonRow(b,r,l){
 let f=ground(b)
 // Fill the narrow gaps between the older pavement data and the thresholds.
 for(let i=0;i<12;i++)f.box(.694+i*1.634,.101,.916,1.629,.063,2.073,0xbab5ad,M.CONCRETE)
 // The corner is open in two directions. The rear wall steps around
 // the sidewalk and the frontage canopy turns onto Cowper.
 walls(f,8.044,19.453,.108,4.462,[[10.408,4.291,.159,3.142],[16.033,5.989,.159,3.141]],brick,M.BRICK)
 f.box(4.073,3.909,-.006,8.123,1.378,.204,brick,M.BRICK)
 f.box(9.772,3.981,-6.403,19.386,.641,12.207,0xab927e,M.STUCCO)
 f.box(9.719,4.314,-6.263,19.409,.137,12.501,0xbcb5aa,M.GRAVEL)
 f.box(19.344,2.263,-6.39,.234,4.482,12.836,brick,M.BRICK)
 f.box(19.321,4.524,-6.317,.318,.086,12.736,cap,M.METAL)
 f.box(9.733,4.559,-.028,19.522,.123,.266,cap,M.METAL)
 f.box(9.734,4.461,.033,19.452,.066,.229,sill,M.STONE)
 f.box(10.57,1.826,-9.941,17.625,3.623,5.469,brick,M.BRICK)
 f.box(1.083,2.281,-9.846,1.438,4.332,5.555,base,M.BRICK)
 f.box(.294,2.261,-7.214,.625,4.434,.593,brick,M.BRICK)
 f.box(10.466,4.127,-12.631,17.761,.827,.267,brick,M.BRICK)
 f.box(10.555,4.555,-12.657,17.959,.087,.31,cap,M.METAL)
 f.box(.07,4.683,-3.556,.328,.111,7.175,cap,M.METAL)
 f.box(9.019,3.319,.834,20.712,.211,1.813,0xb0aaa3,M.METAL)
 f.box(9.034,3.364,1.743,20.904,.277,.163,0x54493f,M.METAL)
 f.box(9.009,3.227,1.772,20.884,.035,.205,0xb79c81,M.METAL)
 f.box(19.319,3.352,.871,.159,.241,1.811,0x54493f,M.METAL)
 f.box(-1.395,3.329,.868,.153,.252,1.877,0x54493f,M.METAL)
 if(l){
  for(let i=0;i<14;i++){
   f.box(-1.238+i*1.561,3.168,.827,.059,.099,1.722,steel,M.METAL)
   f.box(-.581+i*1.461,3.177,.991,.201,.058,.954,i%2?0xede8dc:0xffefd5,i%2?M.STUCCO:M.GLOW)
  }
  for(let x of [.43,7.937,12.81,19.181])f.pipe([x,3.471,1.49],[x,4.356,.064],.023,steel,M.CHROME)
  for(let [x,z,s]of [[6.189,-10.042,1.223],[2.718,-9.037,.968],[17.991,-11.726,.698]]){
   f.box(x,4.444+s*.5,z,1.121,s,1.913,cap,M.METAL)
   f.pole(x,z,4.457+s,.051,.442,ink,M.METAL,.428,9)
  }
  let west=f.sub(19.473,-6.228,-pi/2)
  for(let j=0;j<4;j++)pane(west,-4.684+j*3.094,2.075,2.125,3.311,4,steel,23,l,.028,2.806,.057,0x867b6f)
  west.box(-4.538,1.322,.08,.736,.837,.278,cap,M.METAL)
  for(let x of [4.062,4.133,4.252])west.pole(x,.105,.156,2.851,.032,steel,M.METAL)
  for(let x of [3.133,9.406,15.643])door(f.sub(x,-12.876,pi),0,.045,1.034,2.28,ink,l)
 }
 noodles(f,l)
 wash(f.sub(10.408,0),l)
 massage(f.sub(16.033,0),l)
}

const beauty=b=>new Frame(b,461.121,153.836,pi+.0054)
function beautyTrim(v,l,x,b,t,w,c){
 let y=(b+t)/2,h=t-b
 v.box(x,y,.071,w,h,.163,c,M.PLANK)
 v.box(x,y,.147,w-.146,h-.127,.079,0x806965,M.PLANK)
 v.box(x,y,.188,w-.202,h-.195,.034,c,M.PLANK)
 if(l){
  for(let j of [-1,1])v.box(x+j*(w/2-.121),y,.209,.032,h-.242,.047,tint(c,.799),M.PLANK)
  for(let j of [t-.122,b+.122])v.box(x,j,.203,w-.244,.042,.052,tint(c,1.072),M.PLANK)
 }
}
function parasol(b,r,l){
 let f=beauty(b),plaster=0xe7d7c9,molding=0xe7dcd3,shadeCloth=0xa87a66,trim=0x503d38
 for(let i=-2;i<=2;i++)f.box(i*1.523,.106,.629,1.518,.057,1.35,0xbab5ad,M.CONCRETE)
 walls(f,-3.798,3.798,.121,4.747,[[0,4.788,.156,2.997]],plaster,M.STUCCO)
 f.box(0,1.546,-9.493,7.603,2.917,7.134,0xc6ac9b,M.STUCCO)
 f.box(0,3.171,-6.529,7.624,.137,13.039,0xd8d2c3,M.ROOF)
 for(let s of [-1,1]){
  f.box(3.729*s,1.724,-6.496,.192,3.452,12.981,plaster,M.STUCCO)
  f.box(3.732*s,3.461,-6.473,.229,.074,12.958,molding,M.STONE)
  f.box(3.727*s,4.084,-.378,.188,1.252,.746,plaster,M.STUCCO)
  f.box(3.716*s,4.73,-.411,.247,.117,.816,molding,M.STONE)
  for(let [b,t]of [[.158,.652],[.694,2.917],[3.082,4.522]])beautyTrim(f,l,s*3.045,b,t,1.254,plaster)
  let side=f.sub(s*3.812,-.428,-pi/2*s)
  beautyTrim(side,l,0,.263,2.97,.791,plaster)
  beautyTrim(side,l,0,3.138,4.584,.797,plaster)
 }
 beautyTrim(f,l,0,3.105,4.527,4.797,plaster)
 for(let [y,h,d]of [[3.019,.117,.334],[4.539,.087,.473],[4.613,.079,.536],[4.716,.144,.628],[4.816,.064,.694]])
  f.box(0,y,d*.5-.172,7.728+.207*d,h,d,tint(molding,1+(y-4.73)*.044),M.STUCCO)
 sign(f,0,3.907,.267,2.934,.384,'PARASOL',trim,'Fraunces',602,11)
 sign(f,0,3.556,.256,1.863,.104,'BEAUTY ATELIER',trim,'Sans',635,2)
 for(let j=-2;j<=2;j++)barnLamp(f,j*.689,4.274,.19,l,ink)
 for(let s of [-1,1]){
  let a=f.sub(1.593*s,0)
  a.box(0,.413,.056,1.573,.509,.402,molding,M.PLANK)
  beautyTrim(a,l,0,.173,.656,1.491,plaster)
  glazing(a,0,1.536,.657,2.964,1,trim,l,.029,2.412,.067,.368)
  a.box(0,.682,.128,1.687,.067,.433,0x91847a,M.STONE)
  shade(a,0,2.959,1.622,.099,.731,shadeCloth,l,'','Sans',0,.496,.183)
  if(l)for(let i=0;i<8;i++)a.disk(-.708+i*.202,2.424,.839,.102,.065,shadeCloth,M.FABRIC,9)
  a.box(-.804*s,1.58,.032,.144,2.88,.294,molding,M.PLANK)
  let turn=f.sub(s*.776,-.392,s*pi/2)
  glazing(turn,0,.797,.188,2.997,1,trim,l,.018,2.383,.059,.411)
 }
 entry(f,0,-.823,1.474,2.948,trim,l,'470',false,2.415)
 f.box(0,.147,-3.109,5.011,.038,6.289,0xd5bca0,M.PLANK)
 f.box(0,3.047,-2.921,5.107,.103,5.831,0xf0ede6,M.STUCCO)
 for(let s of [-1,1])f.box(2.53*s,1.551,-3.058,.221,2.933,6.033,plaster,M.STUCCO)
 f.box(0,1.536,-5.911,5.059,3.029,.171,0xb89981,M.PLANK)
 counter(f.sub(-.611,-4.263),2.466,1.187,.662,0xd5c8b4,white,M.LIMESTONE)
 sign(f,-.443,2.011,-5.805,2.311,.268,'P A R A S O L',white,'Fraunces',601,1)
 for(let s of [-1,1]){
  let a=f.sub(s*1.572,-.677)
  a.pole(0,0,.156,.958,.264,white,M.STUCCO,.242,12)
  a.pole(0,0,1.12,.051,.404,ochre,M.METAL,.397,14)
  for(let j=-2;j<=2;j++)bottle(a,l,j*.117,1.173,.015,j%2?0xe3bba2:0xfcf2e0,.044,.178+abs(j)*.063,white)
 }
 if(l){
  tablet(f,-.312,-4.189,1.207,l)
  pendants(f,l,-.676,-4.023,2.235,3.012,1.78,3,0xb38763)
  for(let a of [-.21,.21])chair(f.sub(1.966,-3.631+a*1.572,pi/2+a,.162),l,0x976f61,oak)
  bottleRack(f.sub(-2.215,-2.874,-pi/2),l,0,0,1.976,.841,3,wood,[0xf7d7b0,0xf1e6db,0xc89d79,0xc08466])
  f.box(.341,3.614,-7.428,1.744,.823,2.917,steel,M.METAL)
  f.pole(.347,-7.559,4.043,.113,.614,ink,M.METAL,.601,11)
  f.box(.33,3.572,-8.995,.243,.448,.118,cap,M.METAL)
  let side=f.sub(-3.847,-6.403,pi/2)
  for(let j of [-2.348,4.154])pane(side,j,1.287,1.215,2.602,2,trim,23,l,.023,2.111)
  door(side,1.361,.068,1.195,2.334,trim,l)
 }
}
export const cowperRetail={51758:hamiltonRow,51731:parasol}
export function cowperRetailBlocks(g,r){
 if(r[0]===51731)g.rect(beauty(null),0,-6.501,7.613,13.71)
 else if(r[0]===51758){
  let f=ground(null)
  g.rect(f,9.733,-3.639,19.476,7.298)
  g.rect(f,10.532,-9.924,17.851,5.723)
 }else return false
 return true
}

