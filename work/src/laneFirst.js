import {Frame} from './mesh.js'
import {pi,cos,sin,tint,rng,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {pane,door} from './millwork.js'
import {room,counter} from './display.js'
import {pots} from './garden.js'
import {arcade} from './ramona.js'

import {display,ribbon} from './laneGlass.js'

// 420 and 430 Cowper. Four freestanding brick arches sit in front of
// the original office slab. The first and last lead to different lobbies.
const tower=0xe6d7bf,stone=0xd7c5a8,coping=0xf0e2ca,edge=0xafa08c,
 ginger=0xc59e72,brass=0xb7945f,espresso=0x423d37,satin=0xbdb8a7,
 ink=0x203f5c,ivory=0xf2eee4,cap=0x787a74
const entryFront=b=>new Frame(b,503.006,-84.291,-pi/2-.00256)
const bay=5.572
function firstLogo(){
 return pic('lanes-first-citizens',486,80,(g,w,h)=>{
  g.fillStyle='#173951';g.fillRect(0,0,w,h)
  textFit(g,'First Citizens Bank',263,42,398,48,'Fraunces',629,'#fff',1)
  g.lineWidth=4;g.strokeStyle='#df9d58'
  g.beginPath();g.moveTo(39,12);g.lineTo(18,25);g.lineTo(21,52);g.lineTo(39,68);g.lineTo(57,52);g.lineTo(60,25);g.closePath();g.stroke()
  g.beginPath();g.moveTo(19,27);g.lineTo(39,38);g.lineTo(59,27);g.stroke()
 })
}
function brickBand(v,l,w,y){
 let a=w*.5+.022,r=.298,n=l===2?41:l?21:11
 let p=(i,k)=>v.p((a+k)*cos(i*pi/n),y+(a+k)*sin(i*pi/n),.051)
 if(!l){v.ring(0,y,.054,a+.142,a+.142,.286,ginger,M.BRICK,22);return}
 for(let j=0;j<n;j++){
  let c=tint(ginger,.942+.067*(j%3))
  v.b.quad(p(j+.041,.022),p(j+.041,r),p(j+.959,r),p(j+.959,.022),c,M.STONE)
 }
}
function arches(q,l){
 for(let j=0;j<4;j++){
  const x=(j-1.5)*bay,w=j===0?3.416:j===3?3.637:3.801
  let f=q.sub(x,0),spring=3.117
  let v=arcade(f,w,.142,spring,w*.5,6.317,.578,l,tower,true)
  arcade(v,w-.177,.107,spring-.028,w*.5-.087,6.223,.198,l,stone,true)
  for(let s of [-1,1])f.box(s*(w+bay)*.25,3.205,-.281,(bay-w)/2,6.256,.574,tower,M.BRICK,s>0?55:59)
  f.box(0,7.592,-.288,bay-.002,2.565,.558,tower,M.BRICK)
  f.box(0,8.918,-.298,bay+.013,.163,.711,coping,M.STONE)
  f.box(0,6.317,.018,bay-.112,.126,.094,tower,M.STONE)
  brickBand(f,l,w,spring)
  if(j!==1&&j!==2){
   let n=j===0?430:420
   sign(f,0,5.388,.086,.979,.391,String(n),brass,'Fraunces',586,2)
   let a=f.sub(j?-2.312:-2.153,.085)
   a.box(0,1.563,0,.614,.738,.084,espresso,M.METAL)
   sign(a,0,1.737,.061,.46,.207,String(n),0xe8c082,'Fraunces',491,1)
   sign(a,0,1.453,.061,.507,.081,'COWPER',0xe8c082,'Sans',519,4)
   sign(a,0,1.342,.061,.472,.062,'STREET',0xe8c082,'Sans',514,4)
  }
  if(j===3){
   let a=f.sub(.073,.101)
   a.box(0,6.724,0,3.876,.722,.114,ink,M.METAL)
   sign(a,0,6.726,.077,3.799,.636,firstLogo())
  }
  f.box(0,6.169,-1.293,bay-.021,.193,1.526,0x9d8d75,M.STUCCO)
  let behind=f.sub(0,-2.121)
  behind.box(0,4.966,-.017,bay+.01,2.493,.063,edge,M.STUCCO)
  let n=j===0?430:j===3?420:0
  if(n){
   behind.box(0,3.198,-.076,bay,.989,.168,0xdac9b3,M.STUCCO)
   for(let s of [-1,1])behind.box(s*1.841,1.438,-.086,1.873,2.579,.187,stone,M.STUCCO)
   let d=display(behind,l,0,1.916,2.763,0,1.834,'',{trim:satin,cross:2.351,depth:.134,d:4.972,wall:n===420?0xcab69c:0xcbbfa8})
   counter(d.sub(.187,-3.081),1.373,1.26,.574,0x856946,0xb0a496)
   if(l){
    let a=behind.sub(-1.376,.164)
    a.box(0,1.648,0,.563,.709,.063,n===420?ink:espresso,M.METAL)
    sign(a,0,1.797,.051,.466,.089,n===420?'First Citizens':'DORSEY',ivory,'Fraunces',529,1)
    if(n===430)sign(a,0,1.612,.051,.348,.062,'SUITE 250',0xe9d6ae,'Sans',614,2)
    else sign(a,0,1.618,.051,.392,.061,'BANK',ivory,'Sans',518,3)
    for(let k=0;k<3;k++)a.box(0,1.52-k*.063,.044,.313,.016,.018,satin,M.METAL)
    behind.box(1.247,1.176,.141,.116,.246,.065,espresso,M.METAL)
    f.box(0,3.781,-1.693,w+.124,.117,1.187,stone,M.STUCCO)
    for(let s of [-1,1])f.pole(.825*s,-1.427,3.663,.06,.093,0xffe5a9,M.GLOW,.099,8)
    pots(f,2.21,-1.36,rng(420+j),l,j===3?1.416:1.813)
   }
  }else{
   pane(behind,0,bay-.31,.294,3.711,4,espresso,23,l,.056,2.691,.052,0x978873)
   behind.box(0,.188,.093,bay-.045,.244,.221,0xcab39b,M.STONE)
   if(j===2){
    behind.box(-.322,1.679,.149,2.484,.519,.096,ink,M.METAL)
    sign(behind,-.328,1.682,.219,2.412,.418,firstLogo())
   }
  }
  if(l){
   behind.box(-2.694,1.973,.103,.193,3.739,.113,stone,M.STONE)
   f.box(0,5.284,-1.143,.073,1.621,.072,espresso,M.METAL)
   f.pole(0,-1.157,4.501,.351,.176,0xffe9b6,M.GLOW,.129,8)
  }
 }
 for(let j=0;j<5;j++){
  let p=q.sub((j-2)*bay,.041)
  p.box(0,7.248,-.694,.527,3.381,1.676,tower,M.BRICK)
  p.box(0,8.991,-.701,.582,.137,1.79,coping,M.STONE)
  p.box(0,6.126,-.244,.358,.907,1.314,stone,M.BRICK)
  if(j===0||j===4)p.box(0,2.971,-1.178,.34,5.694,1.774,tower,M.BRICK)
 }
 q.box(0,.112,-1.044,22.433,.107,2.527,0xb19d88,M.TILE)
}
function shell430(b,r,l){
 let q=entryFront(b),f=new Frame(b)
 arches(q,l)
 f.box(482.599,4.377,-86.278,24.672,8.612,27.987,tower,M.BRICK)
 f.box(497.932,6.31,-86.278,5.601,4.734,27.987,tower,M.BRICK)
 f.box(497.954,2.106,-97.876,5.953,4.037,4.818,tower,M.BRICK)
 f.box(497.933,2.113,-72.712,5.914,4.036,.917,tower,M.BRICK)
 f.box(495.03,4.317,-86.26,.213,8.508,27.952,tower,M.BRICK)
 f.box(497.842,1.982,-100.047,5.721,3.744,.433,tower,M.BRICK)
 f.box(500.864,6.225,-97.89,.442,4.817,4.836,tower,M.BRICK)
 f.box(485.706,8.659,-86.297,30.941,.147,28.243,coping,M.STONE)
 f.box(485.656,8.752,-86.297,30.574,.109,27.832,0x9e9288,M.GRAVEL)
 // The deep upper room at the back is raised well above the roof.
 f.box(480.096,10.281,-76.338,19.762,3.119,8.24,0xcdbfa9,M.STUCCO)
 f.box(480.067,11.923,-76.338,19.891,.196,8.377,coping,M.STONE)
 f.box(473.761,9.887,-98.035,6.93,2.508,4.236,tower,M.STUCCO)
 f.box(473.742,11.129,-98.016,7.129,.211,4.397,coping,M.STONE)
 f.box(481.713,9.817,-84.16,5.748,2.237,3.012,0xbdb4a8,M.METAL)
 for(let [face,w,n,open]of [[f.sub(485.621,-100.331,pi),29.011,7,1],[f.sub(485.657,-72.188),28.163,7,0],[f.sub(470.216,-86.372,pi/2),24.773,6,1]]){
  for(let i=0;i<n;i++){
   let x=w*((i+.5)/n-.5)
   let v=face.sub(x,0)
   for(let k=0;k<2;k++){
    if(i===0&&k===0&&open){
     v.box(0,1.387,.037,1.358,2.463,.161,0x766957,M.METAL)
     door(v,0,.147,1.161,2.382,0x403f3b,l,'',false,23)
     continue
    }
    if(!k&&i>=n-2&&open)continue
    let a=1.16+k*3.879
    v.box(0,a+1.046,.034,2.863,2.285,.117,0xbba58e,M.STONE)
    pane(v,0,2.733,a,a+2.097,3,0x585249,23,l,.118,0,.065,k?0x989388:0x887862)
    v.box(0,a-.079,.156,2.985,.124,.271,stone,M.STONE)
   }
  }
 }
 let back=f.sub(480.122,-72.154)
 ribbon(back,l,17.347,9.267,11.23,12,espresso,0x8c8076)
 let side=q.sub(13.576,-1.751)
 pane(side,0,3.101,1.428,3.354,3,espresso,23,l,.07)
 pane(side,0,3.101,5.366,7.114,3,espresso,23,l,.07)
 if(l){
  for(let s of [-1,1])f.pole(481.69+s*1.257,-84.23,10.931,.147,1.054,0x77746a,M.METAL,.972,12)
  for(let j=0;j<9;j++)f.box(473.857,9.121+.194*j,-100.204,4.433,.067,.156,cap,M.METAL)
  let v=f.sub(486.256,-100.331,pi)
  for(let x of [-5.374,4.091])v.pole(x,.119,.08,8.482,.059,0x73675a,M.METAL,.066,8)
 }
}
export const firstBank={57580:shell430}
export function firstBarriers(g,r){
 if(r[0]!==57580)return false
 g.rect(new Frame(null,485.632,-86.243),0,0,30.836,28.159)
 let q=entryFront(null)
 for(let j=0;j<=4;j++){
  let x=(j-2)*bay
  g.rect(q,x,-.367,j===0?2.103:j===4?1.916:1.948,.737)
  if(j===0||j===4)g.rect(q,x,-1.236,.437,1.831)
 }
 for(let x of [-6.139,10.571])g.post(q,x,-1.342,.357)
 return true
}
