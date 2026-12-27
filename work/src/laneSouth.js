import {Frame} from './mesh.js'
import {pi,TAU,cos,sin,atan2,hypot,min,max,abs,round,ceil,floor,tint,blend,rng,M,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,bronze,paper,silver,shell,course,reveal,pane,door,barnLamp,tiles,shade,blade,smallPrint} from './millwork.js'
import {glass,glazing,entry,room,tracklights,counter,tablet,displayCase} from './display.js'
import {chair,hoop} from './props.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lime,wash,oak,aged,gild,panel,walls,sash,bracket,redTile,balcony,lantern,emblem,menu,cups,pendants,bottle,bottleRack} from './laneDetails.js'

import {display,rake,suspended,ribbon} from './laneGlass.js'

const pearl=0xf4f2e8,slate=0x434546,ebony=0x282624,teak=0x735340
// Permanent finishes on the office row are more legible than the small
// tenant plates. Entry numbers distinguish the two plainer frontages.
function directory(q,l,x,y,z,w,h,title){
 q.box(x,y,z,w,h,.112,ebony,M.METAL)
 sign(q,x,y+h*.382,z+.067,w*.82,h*.114,title,paper,'Sans',500,7)
 if(l)for(let j=0;j<6;j++){
  q.box(x,y+h*(.229-j*.113),z+.06,w-.09,.069,.013,slate,M.METAL)
  q.front(x-.067,y+h*(.229-j*.113),z+.069,w*.41,.019,paper)
 }
}
function sixteen(b,r,l){
 let c=0xded8ce,f=new Frame(b,77.369,189.994,-pi/2),w=15.302
 shell(b,[r[0],3,5.91,0,r[4]],l,c,M.STUCCO,['E'])
 walls(f,-w/2,w/2,0,5.937,[[.358,4.448,.139,4.976]],c)
 f.box(0,5.746,.292,w,.339,.743,slate,M.METAL)
 f.box(0,5.914,.375,w+.032,.091,.791,ebony,M.METAL)
 let q=reveal(f,.358,4.448,.136,4.981,.566,0x68574a,M.STONE)
 pane(q,0,4.427,.164,4.959,4,ebony,23,l,0,3.089,.068,0x8a8073)
 door(q,0,.145,2.041,2.978,ebony,l,0,true)
 f.box(.359,3.159,.563,4.731,.183,1.654,0x988e81,M.METAL)
 f.box(.359,3.183,1.438,4.764,.249,.141,0xc8c6ba,M.STONE)
 sign(f,.359,3.178,1.514,1.883,.181,'616  RAMONA',iron,'Sans',575,12)
 directory(f,l,-2.696,1.809,.07,.851,1.113,'616')
 let r0=rng(616)
 for(let x of [-6.339,6.227,-1.731,2.445]){
  f.box(x,2.134,.129,.188,.642,.192,ebony,M.METAL)
  f.box(x,2.134,.236,.105,.523,.034,0xffebbd,M.GLOW)
 }
 for(let x of [-4.83,5.137]){
  f.box(x,.198,.283,4.208,.098,.632,0x55453a,M.SOIL)
  f.box(x,.177,.633,4.309,.135,.086,slate,M.CONCRETE)
  if(l)for(let j=0;j<8;j++)tuft(f,x+.54*(j-3.5),.204,.324,r0.b(.271,.617),.239,r0.pick([0x628048,0x4c6638,0x739056]),r0)
 }
 if(l){
  let a=f.sub(-3.551,.829)
  for(let i=0;i<6;i++)a.box(0,.549,.065*i,1.552,.054,.052,teak,M.PLANK)
  for(let x of [-.633,.633])a.box(x,.339,.204,.059,.398,.358,iron,M.METAL)
 }
}
// Fill the two spandrels over a recessed arch. Actual glazing sits
// behind the pier line and casts into the arched opening at an angle.
function archivolt(q,l,w,y,h,d,c,trim,cnt,doorway=false){
 let n=l?16:7,r=w/2
 for(let i=0;i<n;i++){
  let a=i*pi/n,A=(i+1)*pi/n
  let p=(a,z)=>q.p(cos(a)*r,y+sin(a)*h,z)
  q.b.quad(p(A,0),p(a,0),q.p(cos(a)*r,y+h+.004,0),q.p(cos(A)*r,y+h+.004,0),c,M.STUCCO)
  q.b.quad(p(a,0),p(A,0),p(A,-d),p(a,-d),tint(c,.832),M.STUCCO)
 }
 for(let s of [-1,1])q.sub(s*r,-d/2,s*pi/2).front(0,(y+.16)/2,0,d+.012,y-.155,c,M.STUCCO)
 q.flat(0,.156,-d/2,w,d,0xa5957a,M.CONCRETE)
 pane(q,0,w,.162,y+h,cnt,trim,23,l,-d,y,.053,0xa6aaa4)
 q.ring(0,y,.024,r,h,.081,c,M.STUCCO,n)
 if(doorway)door(q,0,-d+.082,1.883,2.535,trim,l,0,true)
}
function curlRailing(q,l,w,d,y){
 q.box(0,y-.1,d/2,w,.195,d,pearl,M.STUCCO)
 q.box(0,y+.014,d/2,w+.111,.046,d+.067,tint(pearl,.9),M.STONE)
 for(let f of [q.sub(0,d),q.sub(-w/2,d/2,pi/2),q.sub(w/2,d/2,-pi/2)]){
  let L=f.a===q.a?w:d
  for(let h of [.085,.972])f.box(0,y+h,0,L,.053,.049,ebony,M.METAL)
  if(!l)continue
  let n=max(3,round(L/.147))
  for(let j=0;j<=n;j++)f.box(L*(j/n-.5),y+.539,0,.026,.922,.025,ebony,M.METAL)
  if(l===2&&L>1)for(let s of [-1,1]){
   f.ring(.162*s,y+.584,.019,.111,.207,.027,ebony,M.METAL,10,0,TAU)
   f.ring(.203*s,y+.306,.017,.113,.11,.024,ebony,M.METAL,9,0,TAU)
  }
 }
}
function threshold(b,r,l){
 let f=new Frame(b,77.363,205.085,-pi/2),w=15.019
 shell(b,[r[0],3,7.412,0,r[4]],l,pearl,M.STUCCO,['E'])
 let xs=[-5.867,-2.56,.751],pale=0xe7e4da
 let main=f.sub(-2.56,0)
 walls(f,-w/2,2.404,0,4.307,xs.map(x=>[x,2.903,.149,3.803]),pearl)
 walls(f,-w/2,2.404,4.304,7.474,xs.map(x=>[x,1.107,4.47,6.745]),pearl)
 for(let [i,x] of xs.entries()){
  let q=f.sub(x,0)
  archivolt(q,l,2.907,2.354,1.452,.521,pearl,0x42322d,3,i===1)
  sash(q,l,0,1.109,4.477,6.745,pearl,0x493327,2,0,.214,.043,0xb9b4ac)
  curlRailing(q,l,1.623,.547,4.37)
  if(l)for(let s of [-1,1])q.beam([s*.601,4.131,.061],[s*.601,4.286,.503],.121,.131,pearl,M.STUCCO)
 }
 for(let x of [-4.216,-.917]){
  f.pole(x,.006,.148,2.215,.156,pearl,M.STUCCO,.139,10)
  for(let y of [.267,2.248,2.344])f.box(x,y,.058,.396,.117,.367,pale,M.STONE)
 }
 f.box(-.925,2.629,.129,.393,.19,.064,paper,M.STUCCO)
 sign(f,-.923,2.623,.162,.341,.152,'630',0x29476b,'Fraunces',640,7)
 f.box(-2.553,2.839,.21,.594,.222,.52,ebony,M.METAL)
 sign(f,-2.553,2.839,.474,.53,.094,'THRESHOLD',paper,'Narrow',620)
 course(main,0,7.292,0,9.932,pearl,[[0,.141,.102],[.092,.105,.213],[.157,.078,.294]])
 tiles(main,0,7.487,-.572,9.99,.94,.362,0x735036,l)
 let bay=f.sub(4.948,0)
 walls(bay,-2.564,2.563,0,3.972,[[0,3.587,.626,3.293]],pearl)
 panel(bay,-1.786,1.786,.134,.636,0xaa6241,M.BRICK,.012)
 sash(bay,l,0,3.587,.626,3.293,pearl,0x887959,3,0,.147,.045)
 for(let s of [-1,1])bay.disk(s*1.794,3.288,.034,.326,.364,pearl,M.STUCCO,18)
 bracket(bay,l,5.107,3.977,.365,.492,pearl,.098)
 bay.box(0,3.996,.168,5.217,.086,.459,pearl,M.STUCCO)
 walls(bay,-2.564,2.563,3.97,7.184,[[-.58,.804,4.712,6.612],[.58,.804,4.712,6.612]],pearl)
 for(let x of [-.58,.58]){
  let q=bay.sub(x,0,0,4.562)
  archivolt(q,l,.805,1.647,.403,.158,pearl,ebony,2)
  q.box(0,.111,.045,.974,.103,.231,pale,M.STONE)
 }
 tiles(bay,0,7.183,-.436,5.133,.713,.314,0x714938,l)
}
function thirtySix(b,r,l){
 let f=new Frame(b,77.456,220.351,-pi/2),w=14.806,c=0xdcc9a6,trim=0x4f5b59
 shell(b,[r[0],3,4.843,0,r[4]],l,c,M.STUCCO,['E'])
 let openings=[[-4.004,5.413,.648,4.484],[.263,2.163,.163,3.54],[4.251,5.15,.648,4.484]]
 walls(f,-w/2,w/2,0,5.095,openings,c)
 f.box(0,.382,.016,w,.447,.06,0xb9b4aa,M.CONCRETE)
 f.box(0,4.911,.081,w,.121,.169,0xd5c9ac,M.STONE)
 for(let [i,[x,W,y,t]] of openings.entries()){
  let q=f.sub(x,0)
  if(i===1){
   q.box(0,1.553,.046,2.237,3.113,.139,trim,M.METAL)
   door(q,0,.097,1.907,3.103,trim,l,636,true)
   q.box(0,3.579,.45,2.453,.176,.93,trim,M.METAL)
   continue
  }
  let a=reveal(q,0,W,y,t,.123,trim)
  pane(a,0,W,y,t,6,trim,23,l,0,0,.056,0xc5cdc6)
  for(let j=1;j<4;j++)a.box(0,y+(t-y)*j/4,.051,W,.067,.106,trim,M.METAL)
  if(l)for(let j=0;j<6;j++)if(i===0||j%2===0)a.front(((j+.5)/6-.5)*W,1.572,.025,W/6-.086,1.775,0xa2aaa5,M.BLINDS)
  for(let s of [-1,1]){
   a.b.tri(a.p(s*W/2,t,.13),a.p(s*(W/2-.683),t,.13),a.p(s*W/2,t-.739,.13),c,M.STUCCO)
   a.beam([s*W/2,t-.739,.139],[s*(W/2-.667),t,.139],.071,.087,trim,M.METAL)
  }
 }
 let a=f.sub(0,.029)
 a.b.quad(a.p(-w/2,5.101,.172),a.p(w/2,5.101,.172),a.p(w/2,5.819,-1.137),a.p(-w/2,5.819,-1.137),0x686862,M.METAL)
 if(l)for(let j=0;j<=26;j++){
  let x=w*(j/26-.5)
  a.beam([x,5.109,.164],[x,5.834,-1.123],.036,.025,0x363b38,M.METAL)
 }
}
function palmShade(){
 return pic('coconuts palm fronds',774,104,(g,w,h)=>{
  g.fillStyle='#df9d70';g.fillRect(0,0,w,h)
  for(let s of [-1,1]){
   g.save();g.translate(387-s*296,88);g.scale(s,1)
   g.strokeStyle='#f3dcc1';g.lineWidth=4;g.beginPath();g.moveTo(-34,4);g.quadraticCurveTo(-4,-19,-6,-55);g.stroke()
   for(let k=0;k<8;k++){
    g.save();g.translate(-6,-55);g.rotate((k-4)*.614)
    g.fillStyle=k%2?'#63927f':'#6e9b86';g.beginPath();g.moveTo(0,0)
    g.bezierCurveTo(28,-17,48,-6,52,16);g.bezierCurveTo(40,3,24,5,0,0);g.fill()
    g.restore()
   }
   g.restore()
  }
  for(let i=0;i<8;i++){
   let x=387+51*(i-3.5)
   if(i!==1&&i!==3){textFit(g,'COCONUTS'[i],x,40,45,48,'Sans',405,'#f5efe4');continue}
   g.save();g.translate(x,41);g.rotate(.219)
   g.beginPath();g.ellipse(0,1,24,21,0,0,TAU);g.fillStyle='#74483b';g.fill()
   g.beginPath();g.ellipse(0,-8,23,12,0,0,TAU);g.fillStyle='#f2e6cf';g.fill()
   g.beginPath();g.ellipse(1,-6,19,8,0,0,TAU);g.fillStyle='#fff5de';g.fill()
   g.restore()
  }
  textFit(g,'CARIBBEAN RESTAURANT',386,82,366,20,'Sans',480,'#ffedc4',8)
 })
}
function coconuts(b,r,l){
 let f=new Frame(b,78.128,237.194,-pi/2),w=11.735,c=0x17654a,wheat=0xd7ad46
 shell(b,[r[0],3,6.856,0,r[4]],l,0xe6dfd6,M.STUCCO,['E'])
 walls(f,-w/2,w/2,0,3.653,[[-4.921,1.195,.164,2.733],[.065,8.222,.637,3.133],[4.975,1.178,.164,2.731]],c)
 for(let s of [-1,1]){
  let opening=reveal(f,4.946*s,1.176,.143,2.731,.26,c)
  room(opening,1.177,2.74,3.001,0x695039,0x846d58,0x623a29)
  entry(opening,0,.038,1.146,2.699,s>0?teak:ebony,l,s>0?642:'',false)
  if(s<0&&l)for(let j=0;j<22;j++)opening.box(.099,.423+j*.086,-.167,.904,.029,.049,0x956339,M.PLANK)
  f.box(5.628*s,1.753,.043,.411,3.527,.148,c,M.STUCCO)
 }
 let q=display(f,l,.065,8.222,3.117,0,0,0,{frame:c,trim:0x312c28,sill:.659,lower:c,depth:.188,wall:0xe5b778,paving:0x755744,spacing:1.361,beam:.062})
 f.box(.047,.669,.063,8.413,.134,.178,wheat,M.STONE)
 for(let x of [-3.996,-1.246,1.457,4.107])f.box(x,1.677,.018,.092,2.102,.096,wheat,M.METAL)
 pendants(q,l,0,-1.567,2.241,3.116,7.016,7,0xb18a56)
 if(l){
  for(let x of [-2.903,0,2.879]){
   let v=q.sub(x,-1.321)
   v.box(0,.87,0,1.191,.072,.796,0x98653b,M.PLANK)
   v.pole(0,0,.162,.683,.047,ebony,M.METAL)
   for(let s of [-1,1]){
    chair(v.sub(s*.813,0,s*pi/2,.167),l,0x855731)
    cups(v,l,.308*s,.915,-.109)
   }
  }
  bottleRack(q,l,.254,-5.011,5.088,1.034,4,teak)
  counter(q.sub(.214,-3.673),6.562,1.243,.785,teak,0x292621)
 }
 for(let x of [-3.834,-.009,3.877])sash(f,l,x,1.142,4.309,6.077,pearl,0x392e2a,1,5.432,.158,.073)
 walls(f,-w/2,w/2,3.644,6.877,[-3.834,-.009,3.877].map(x=>[x,1.14,4.308,6.078]),pearl)
 f.box(0,6.751,.129,w,.377,.323,0x523531,M.PLANK)
 f.box(0,6.897,.238,w+.183,.101,.661,0x262726,M.METAL)
 let W=w-.336,z=1.129,y=3.787
 f.b.quad(f.p(-W/2,2.646,z),f.p(W/2,2.646,z),f.p(W/2,y,0),f.p(-W/2,y,0),0xffffff,M.SIGN,null,palmShade())
 f.box(0,2.637,z,W,.098,.095,0xe1a574,M.FABRIC)
 for(let s of [-1,1]){
  f.beam([W/2*s,y,0],[W/2*s,2.646,z],.051,.036,0x86644a,M.METAL)
  let v=f.sub(5.891*s,-6.098,-s*pi/2)
  panel(v,-6.141,6.141,.1,3.223,c,M.STUCCO,.072)
 }
 // A short picket gate across the recess leads to a screened side patio.
 let g=f.sub(7.66,-.701)
 for(let x of [-1.781,.643,1.809])g.box(x,1.016,0,.082,1.892,.083,ebony,M.METAL)
 for(let h of [.343,1.532])g.box(0,h,0,3.647,.062,.066,ebony,M.METAL)
 if(l){
  for(let j=0;j<25;j++){
   let x=3.544*(j/24-.5)
   g.pole(x,0,.227,1.513,.016,ebony,M.METAL)
   g.pole(x,0,1.74,.108,.037,ebony,M.METAL,.003,5)
  }
  for(let [x,t] of [[-.959,1.226],[1.016,1.879]]){
   let r0=rng(x*832)
   g.pole(x,-.484,.144,.479,.148,0x9c4934,M.STUCCO,.258,10)
   g.pole(x,-.484,.618,t,.043,0x55723c,M.BARK,.024,7)
   for(let j=0;j<12;j++){
    let a=TAU*j/12,q=g.sub(x,-.484,a,t+.623-.189*(j%3))
    q.b.tri(q.p(-.08,0,0),q.p(.08,0,.047),q.p(.08,r0.b(-.28,.4),r0.b(.374,.699)),r0.pick([0x347138,0x75904a,0x937737]),M.MATTE)
   }
  }
 }
}
export function ramonaSouthWalls(g,r){
 if(r[0]===51665){
  g.poly(r[4],.117)
  g.wall(77.427,227.725,77.427,231.346,.097)
  return true
 }
 if(r[0]===59691){
  g.poly(r[4],.107)
  g.wall(78.396,192.746,78.396,194.352,.253)
  for(let z of [184.862,194.824])g.wall(77.958,z-2.135,77.958,z+2.135,.156)
  return true
 }
 return false
}
export const ramonaSouth={59691:sixteen,59690:threshold,59689:thirtySix,51665:coconuts}

