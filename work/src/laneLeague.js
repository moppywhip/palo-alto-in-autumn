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

// Winsor Cabinet Shop / Pacific Art League, 668 Ramona at Forest.
// The twin gables are not identical. The narrow pane group replaced a
// door on the north. The south wing retains an inset store entry.
const chalk=0xf0e9da,merlot=0x5a3735,wood=0x71413b,frame=0x533630
const gray=0xaba99c,terracotta=0x925240,soft=0xe5deca
function print(q,l,j,x,y,z,w,h){
 // Original little landscape and color studies. The colonnade is glass
 // on both axes, so show the backs of the easels through the returns.
 q.box(x,y,z,w+.058,h+.058,.074,oak,M.PLANK)
 q.front(x,y,z+.041,w,h,paper)
 if(!l)return
 let p=pic('academy-study-'+j,155,118,(a,W,H)=>{
  const c=['#253945','#328686','#ccad76','#987663','#bf714e','#ddbf4c','#763e55','#77a6aa','#f7e1b3']
  const R=rng(3431+j)
  a.fillStyle=c[j%2?8:7];a.fillRect(0,0,W,H)
  a.fillStyle=c[j%2?4:2];a.beginPath();a.arc(R.b(22,132),31,16,0,TAU);a.fill()
  for(let k=0;k<5;k++){
   a.fillStyle=c[(2*j+3*k)%8];a.beginPath();a.moveTo(0,H)
   let Y=H*.344+k*15
   a.lineTo(0,Y);a.quadraticCurveTo(52,Y-33*sin(j+k),85,Y-6);a.lineTo(W,Y-17)
   a.lineTo(W,H);a.fill()
  }
  if(j%3!==1)for(let i=0;i<4;i++){
   a.fillStyle=c[i%2];a.beginPath();let x=R.b(30,122);a.moveTo(x,105)
   a.quadraticCurveTo(x-14,76,x+2,R.b(16,58));a.quadraticCurveTo(x+7,89,x,105);a.fill()
  }
 })
 q.front(x,y,z+.045,w-.112,h-.112,paper,M.SIGN,p)
}
function easel(q,l,v){
 let c=0x9c703e
 q.beam([-.356,.156,0],[0,1.864,-.211],.052,.043,c,M.PLANK)
 q.beam([.356,.156,0],[0,1.864,-.211],.052,.043,c,M.PLANK)
 q.beam([0,.156,-.728],[0,1.764,-.216],.044,.052,c,M.PLANK)
 q.box(0,.799,-.087,.854,.058,.202,c,M.PLANK)
 print(q,l,v,0,1.138,-.074,.736,.561)
}
function star(q,y){
 for(let j=0;j<7;j++){
  let a=TAU*j/7
  q.b.tri(q.p(.059*cos(a-1),y+.059*sin(a-1),0),q.p(.234*cos(a),y+.234*sin(a),.041),q.p(.059*cos(a+1),y+.059*sin(a+1),0),j%2?paper:0xe5d7bb,M.MATTE)
 }
 q.pole(0,0,y,2.418-y,.004,silver,M.METAL,.004,4)
}
function shop(q,l,w,n,brown=true){
 let c=brown?merlot:gray
 q.box(0,.245,-.081,w,.489,.175,wood,M.PLANK)
 glazing(q,0,w,.451,2.362,n,c,l,-.119,1.448,.048,.523)
 q.box(0,2.683,-.067,w,.666,.159,wood,M.PLANK)
 q.box(0,2.43,-.019,w,.145,.203,frame,M.PLANK)
 q.box(0,2.968,-.033,w,.083,.261,tint(wood,1.08),M.PLANK)
 glazing(q,0,w,3.02,3.922,n,frame,l,-.106,0,.048,.616)
}
function corner(q,l){
 // Small canted wrought-iron rails carried by a central stone console.
 q.box(0,4.952,.262,1.873,.125,.542,soft,M.STONE)
 q.box(0,4.826,.193,.342,.154,.382,soft,M.STONE)
 q.beam([0,4.564,.023],[0,4.919,.387],.223,.219,soft,M.STONE)
 for(let [x,z,a,W] of [[0,.534,0,.994],[-.681,.387,.669,.543],[.681,.387,-.669,.543],[-.891,.12,pi/2,.331],[.891,.12,-pi/2,.331]]){
  let v=q.sub(x,z,a)
  for(let h of [5.038,5.69])v.box(0,h,0,W,.036,.047,merlot,M.METAL)
  if(!l)continue
  for(let s of [-1,1]){
   v.box(s*W/2,5.372,0,.031,.687,.031,merlot,M.METAL)
   v.beam([s*W/2,5.103,0],[-s*W/2,5.631,0],.024,.022,merlot,M.METAL)
  }
  v.disk(0,5.371,.03,.049,.054,terracotta,M.METAL,8)
 }
 for(let s of [-1,1])q.beam([s*.965,7.043,.076],[s*.965,7.57,.615],.096,.074,wood,M.PLANK)
 q.box(0,7.554,.339,2.331,.086,.751,wood,M.PLANK)
 tiles(q,0,7.627,-.013,2.344,.812,.247,terracotta,l)
}
function hood(q,l){
 q.box(0,7.349,.067,1.252,.064,.154,merlot,M.PLANK)
 for(let j=0;j<10;j++)q.box(0,7.352+j*.063,.049,1.116,.031,.071,merlot,M.PLANK)
}
function gable(f,l,s){
 const a=5.274,off=s*7.632,q=f.sub(off,0)
 const spans=[[-3.349,3.173],[0,2.506],[3.349,3.173]]
 walls(q,-a,a,0,4.45,spans.map(([x,w])=>[x,w,0,3.918]),chalk)
 for(let [j,[x,w]] of spans.entries()){
  let v=q.sub(x,0)
  if(s<0&&j===1){
   let doorQ=arcade(v,w,.145,2.191,1.442,3.916,.988,l,merlot,true)
   q.flat(0,.155,-.49,2.504,1.041,0x9f6750,M.TILE)
   lantern(doorQ,0,2.659,.442,l,.739)
   entry(doorQ,0,.009,2.424,3.671,merlot,l,0,true,2.52)
   doorQ.box(0,3.806,.037,w,.232,.158,chalk,M.STUCCO)
   continue
  }
  shop(v,l,w,j===1?4:5,s<0)
 }
 const E=8.198,h=1.957
 let holes=[[3.947*s,1.629,5.018,7.367],[.664*s,1.012,5.731,7.429],[-1.577*s,1.061,5.748,7.536],[-3.878*s,.662,5.512,6.694]]
 walls(q,-a,a,4.444,E,holes,chalk)
 for(let [i,[x,w,b,t]] of holes.entries()){
  let v=q.sub(x,0)
  if(i<2){
   sash(q,l,x,w,b,t,chalk,frame,i?2:3,6.992,.116,.046)
   if(i===0)corner(v,l)
  }else{
   let r=arcade(v,w,b,t-w*.5,w*.5,t,.127,l,chalk)
   if(i===2)pane(r,0,w,b,t,2,merlot,23,l,0,t-.553,.053,0xaca797)
   else r.front(0,(t+b)/2,0,w,t-b,0xbab092,M.STUCCO)
  }
 }
 q.b.tri(q.p(-a,E,0),q.p(a,E,0),q.p(0,E+h,0),chalk,M.STUCCO)
 for(let x of [-.448,0,.448]){
  let H=.826-abs(x)*.631
  q.front(x,8.761+H*.446,.017,.373,H,merlot)
  if(l)for(let j=0;j<9;j++)q.front(x,8.761+j*H/9,.023,.369,.029,0x926456)
 }
 for(let j of [-1,1]){
  let v=q.sub(j*a/2,-7.464,-j*pi/2)
  tiles(v,0,E+.027,-a/2,15.597,a+.159,h+.025,0x975849,l>1?1:0)
  q.beam([.015*j,E+h+.048,.163],[(a+.248)*j,E-.021,.164],.158,.274,merlot,M.PLANK)
  q.beam([.015*j,E+h+.142,.279],[(a+.248)*j,E+.071,.28],.063,.054,0x996654,M.PLANK)
 }
 if(l)q.beam([0,E+h+.12,.266],[0,E+h+.12,-15.459],.204,.212,0x994b37,M.TILE)
 if(s>0){
  sign(q,-2.059,4.803,.14,5.813,.718,'pal  Pacific Art League',0x392627,'Sans',670,2)
  let banner=pic('668 banner',141,256,(a,W,H)=>{
   let c=['#777d41','#ac704c','#d99455','#c8903d','#b6a55b','#719a72','#6e989c']
   for(let k=0;k<c.length;k++){
    a.fillStyle=c[k];a.fillRect(0,H*k/7,W,H/7+1)
    for(let i=1;i<4;i++){a.fillStyle='#fcdfa0';a.fillRect(i*23,H*k/7+5,3,22)}
   }
   a.translate(101,127);a.rotate(-pi/2)
   a.fillStyle='#fff6df';a.fillRect(-128,-14,256,29)
   textFit(a,'PACIFIC ART LEAGUE',0,0,239,19,'Sans',600,'#473831',7)
  })
  let flag=q.sub(-2.786,0)
  for(let y of [5.45,7.875])flag.box(0,y,.73,.074,.047,1.628,iron,M.METAL)
  for(let r of [-1,1])flag.sub(r*.033,.761,r*pi/2).front(0,6.663,0,1.343,2.394,paper,M.SIGN,banner)
 }
 // Open gallery glazing returns the corner. Place the rear walls well
 // behind them, with three rows of freestanding artwork and plinths.
 let back=q.sub(0,-6.637)
 back.front(0,2.029,0,10.629,4.049,0xe8ddcc,M.STUCCO)
 q.box(0,4.068,-3.313,10.548,.24,6.676,soft,M.STUCCO)
 q.flat(0,.161,-3.332,10.554,6.705,0xb79b77,M.PLANK)
 if(l){
  for(let k=-2;k<=2;k++){
   print(back,l,(s>0?3:7)+k,2.141*k,1.972,.061,1.494,1.199)
   if(k||s>0)easel(q.sub(k*1.948,-1.272-.361*cos(k*17),k*.088),l,(s<0?7:4)+k)
   if(!k)continue
   let p=q.sub(k*1.579,-3.164,-.079*s*k)
   p.box(0,.683,0,.669,1.026,.659,paper,M.STONE)
   p.pole(0,0,1.213,.396,.112,k>0?0xa36841:0x948976,M.METAL,.179,9)
   p.ring(0,1.796,0,.176,.212,.065,0xb87b39,M.METAL,16,0,TAU)
  }
  for(let z of [-2.229,-5.224])tracklights(q,0,z,3.927,8.93,7,l,iron)
 }
}
function tower(f,l){
 let w=4.752,H=11.148
 let holes=[[-1.482,.563,2.239,3.359],[-.523,.594,2.598,3.699],[.817,1.532,.146,2.919]]
 walls(f,-w/2,w/2,0,4.315,holes,chalk)
 for(let [x,W,y,t] of holes){
  let v=f.sub(x,0),d=x>0?.879:.224
  let q=arcade(v,W,y,t-W*.5,W*.5,t,d,l,chalk)
  if(x>0){
   door(q,0,.009,W,2.937,merlot,l,'668',true,23,true,.543)
   v.flat(0,.157,-.419,W,.925,0xb48a6e,M.TILE)
  }else pane(q,0,W,y,t,1,wood,23,l)
 }
 walls(f,-w/2,w/2,4.313,8.473,[[-.038,1.163,5.205,7.338]],chalk)
 let q=arcade(f.sub(-.038,0),1.163,5.205,6.761,.579,7.338,.231,l,chalk)
 pane(q,0,1.163,5.205,7.326,2,merlot,23,l,0,6.767,.063)
 for(let s of [-1,1]){
  let a=f.sub(s*.637,.165,s*.229)
  a.box(s*.268,5.984,0,.561,1.565,.117,merlot,M.PLANK)
  if(l)for(let k=0;k<12;k++)a.front(s*.287,5.41+k*.106,.063,.405,.059,wood,M.PLANK)
 }
 walls(f,-w/2,w/2,8.471,H,[[-1.124,1.742,8.613,10.318],[1.124,1.742,8.613,10.318]],chalk)
 for(let s of [-1,1]){
  let v=sash(f,l,1.124*s,1.742,8.612,10.323,chalk,merlot,2,0,.143,.052)
  if(l)for(let j=0;j<12;j++)v.box(0,8.642+j*.142,.039,1.601,.062,.068,wood,M.PLANK)
  f.sub(s*w/2,-7.481,-s*pi/2).front(0,9.042,0,15.015,4.254,chalk,M.STUCCO)
 }
 f.flat(0,H,-7.548,4.83,15.164,0x89756a,M.GRAVEL)
 course(f,0,H,.015,w,soft,[[-.023,.102,.23],[.062,.076,.328,.839]])
 f.box(0,11.264,.028,3.269,.225,.319,chalk,M.STUCCO)
 f.box(0,11.409,.074,3.351,.094,.516,0xa57f65,M.STONE)
}
function forestSide(f,l,s){
 let w=15.146,cornerX=s*5.207
 const windows=[[s*3.091,8.015,0,3.918]]
 walls(f,-w/2,w/2,0,4.463,windows,chalk)
 // Long transom/sash group and painted steel-cased windows around the
 // corner, with the hanging stars closest to the Forest shop window.
 shop(f.sub(s*3.091,0),l,8.016,8,true)
 if(s===1){
  sign(f,1.946,4.288,.057,4.102,.502,'pal  Pacific Art League',iron,'Sans',715,2)
  if(l)for(let k=0;k<4;k++)star(f.sub(1.213+k*1.449,-.419),1.926+.083*cos(k))
 }
 let panes=s===1?[[cornerX,1.647,5.021,7.371],[-3.153,7.444,5.777,7.438]]:[[-5.266,1.019,5.196,7.301],[-1.309,1.036,5.838,7.277],[2.824,1.041,5.879,7.263],[5.639,.968,5.879,7.263]]
 walls(f,-w/2,w/2,4.461,8.288,panes,chalk)
 for(let [x,W,y,t] of panes){
  let v=sash(f,l,x,W,y,t,chalk,merlot,W>2?12:W>1.5?3:2,6.949,.119,.051)
  if(W>2&&l)for(let i=0;i<6;i++)v.box((i-2.5)*W/6,6.183,.061,.047,.801,.048,merlot,M.METAL)
 }
 if(s===1)corner(f.sub(cornerX,0),l)
 f.box(0,8.082,.116,w,.151,.344,merlot,M.PLANK)
 f.pole(-6.934*s,.082,.158,7.986,.046,0x634a3e,M.METAL,.046,8)
}
export function artLeague(b,r,l){
 let f=new Frame(b,78.014,260.387,-pi/2)
 for(let s of [-1,1]){
  gable(f,l,s)
  forestSide(f.sub(-s*12.91,-7.538,s*pi/2),l,s)
 }
 tower(f,l)
 f.box(0,2.256,-7.49,4.726,4.48,11.624,chalk,M.STUCCO)
 // The addition steps inward from both alleys and is a full story taller.
 let back=new Frame(b,57.854,260.323,pi/2)
 back.box(0,5.933,-2.533,19.896,11.862,5.226,0xe9e1d7,M.STUCCO)
 back.box(0,11.928,-2.529,20.067,.203,5.312,0xcfc2b3,M.STONE)
 f.sub(0,-15.127,pi).front(0,4.107,0,25.797,8.208,chalk,M.STUCCO)
 for(let s of [-1,1]){
  let v=back.sub(s*9.968,-2.548,-s*pi/2)
  for(let j of [0,1])for(let k of [0,1]){
   let x=(k*2-1)*1.351,y=5.357+j*3.569
   v.box(x,y,.007,.871,1.947,.123,gray,M.STONE)
   pane(v,x,.779,y-.929,y+.929,1,merlot,23,l,.087)
  }
 }
 for(let j of [0,1,2])for(let k=0;k<7;k++){
  let x=(k-3)*2.681,y=1.706+j*3.79
  pane(back,x,1.335,y-.894,y+.989,2,merlot,23,l,.133,y+.441)
 }
}

