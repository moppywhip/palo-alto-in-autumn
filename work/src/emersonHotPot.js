// 443 Emerson. The existing masonry and stepped piers are shared with
// Rangoon Ruby. Two window bays with red tile bases flank a short reveal.
import {ivy} from './eastBank.js'
import {Frame} from './mesh.js'
import {M,pi,cos,sin,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {reveal,iron,silver,paper} from './millwork.js'
import {entry,glazing,room,tablet,counter} from './display.js'

const h=pi/2,umber=0x574032,cedar=0x8f5431,oak=0xb67a42,white=0xeee3cd
const saffron=0xd78830,slate=0x353638,black=0x222221,red=0xc84222
const start=-53.287,floor=.162,wide=7.061,deep=12.331,yTop=3.197
// x, distance, occupants facing front and back. The two-top seats near
// the window have their backs turned to the higher wall of booths.
const booths=[
 [-2.476,1.511,25,32],[-2.476,3.584],[-2.476,5.657,21,23],
 [-2.476,7.73,30,28],[-2.476,9.803]
]
const pairs=[[1.882,3.808,22,34],[1.882,5.949],[1.882,8.091,27,31],[1.882,10.232]]
export function potGuests(at){
 const f=new Frame(null,9.15,start,h,floor)
 for(let [x,d,a,b]of [...booths,...pairs])if(a){
  at(f,x,-d-.687,h+.017,0,a)
  at(f,x,-d+.687,-h-.056,0,b)
 }
 at(f,2.402,-2.318,h+.146,1,29)
}
function vinyl(f,l,w,loose=false){
 const base=f.sub(0,0,0,floor)
 base.box(0,.401,0,w,.116,.476,saffron,M.FABRIC)
 if(loose)for(let x of [-.211,.211])for(let z of [-.191,.192])base.box(x,.19,z,.036,.366,.037,black,M.METAL)
 else base.box(0,.19,-.012,w-.053,.371,.451,umber,M.PLANK)
 base.box(0,.687,-.223,w,.576,.108,saffron,M.FABRIC)
 if(l===2){
  const n=loose?4:9
  for(let i=0;i<n;i++){
   let x=w*((i+.5)/n-.5)
   base.box(x,.721,-.218,w/n-.01,.539,.119,0xe29535,M.FABRIC)
   base.front(x,.718,-.154,.009,.523,0xefaa4a,M.FABRIC)
  }
  base.box(0,.996,-.223,w-.015,.022,.083,0xf2ac50,M.FABRIC)
 }
}
function pot(f,l,r){
 const y=.927,c=r.pick([0xa63c20,0xe7b465,0xca7040,0xb0683b])
 f.box(0,y+.042,0,.389,.077,.331,black,M.METAL)
 f.pole(0,0,y+.078,.053,.117,0x8b4521,M.METAL,.131,9)
 f.pole(0,0,y+.126,.079,.118,slate,M.METAL,.157,11)
 f.pole(0,0,y+.197,.01,.156,silver,M.CHROME,.156,14)
 f.pole(0,0,y+.207,.006,.142,c,M.MATTE,.143,14)
 if(l===2){
  for(let s of [-1,1]){
   f.box(.167*s,y+.177,0,.061,.021,.061,iron,M.METAL)
   f.box(.171+s*.007,y+.008,.122,.006,.006,.219,0x522a20,M.PLANK)
  }
  for(let i=0;i<17;i++){
   const a=i*2.4,d=.121*Math.sqrt(i/17),u=d*cos(a),z=d*sin(a)
   const c=r.pick([0x56772b,0xf4cf72,white,0xde6f38,0x7c5145,0xa33621,0x618c41])
   f.box(u,y+.227+r.b(-.007,.013),z,r.b(.021,.058),.025,.035,c,M.MATTE)
  }
  f.pole(-.253,.043,y,.063,.049,black,M.STONE,.07,9)
  f.pole(-.253,.043,y+.058,.009,.052,paper,M.STONE,.052,8)
  f.pole(-.244,-.16,y,.124,.033,0xaeb0ad,M.GLASS,.041,8)
 }
}
function table(f,l,loose,r,j){
 const w=loose?1.202:1.494
 f.box(0,.874,0,w,.105,.839,oak,M.PLANK)
 f.box(0,.498,0,.224,.697,.178,black,M.METAL)
 f.box(0,.183,0,.669,.04,.612,iron,M.METAL)
 for(let s of [-1,1]){
  const chair=f.sub(0,s*.687,s===1?pi:0)
  vinyl(chair,l,loose?.513:w-.032,loose)
  if(j)pot(f.sub(-.167*s,.186*s,s===1?0:pi),l,r)
 }
 f.box(w*.439,1.011,0,.129,.164,.172,iron,M.METAL)
 f.front(w*.439,1.032,.089,.091,.064,white)
 if(!j)return
 const x=w*.321
 f.pole(x,.141,.931,.263,.072,0xa17848,M.GLASS,.059,10)
 f.pole(x,.141,1.167,.104,.058,silver,M.CHROME,.042,9)
}
function panelling(f,l){
 const p=f.sub(-wide/2,-deep/2,-h)
 p.front(0,2.019,.012,deep-.073,2.345,0xb07b59,M.BRICK)
 p.box(0,.619,.063,deep-.059,.925,.118,umber,M.PLANK)
 if(l===2)for(let j=0;j<9;j++)p.box(0,.221+j*.103,.124,deep-.181,.034,.027,0x694735,M.PLANK)
 p.box(0,1.069,.097,deep-.018,.055,.206,cedar,M.PLANK)
 p.box(-4.04,2.384,.114,3.266,1.099,.136,0xba6929,M.STONE)
 if(l){
  sign(p,-4.042,2.406,.197,2.806,.52,'Tasty Pot',0xffc54c,'Sans',720,5,true,true)
  p.box(-4.04,2.069,.205,2.617,.024,.024,0xffae21,M.GLOW)
 }
 // Freestanding vertical planting and a row of tiled insets opposite.
 const v=f.sub(wide/2,-deep/2,h)
 v.box(0,1.686,.022,deep-.048,3.016,.029,0xb56629,M.STUCCO)
 v.box(1.611,1.571,.076,7.361,2.549,.143,0x354829,M.STUCCO)
 if(l){
  ivy(v.sub(-1.874,.046),l,6.943,2.684,()=>.506,4413)
  for(let i=0;i<3;i++)v.box(-4.106+i*.885,1.716,.07,.712,2.384,.08,0x766b60,M.TILE)
 }
}
function backArt(){
 // An original East Bay and Pacific skyline in two inks. No source
 // artwork is embedded. The local dining room has a graphic rear wall.
 return pic('443 over the bay',480,167,(g,w,h)=>{
  const dark='#232322',white='#eadfcf'
  g.fillStyle=white;g.fillRect(0,0,w,h)
  g.fillStyle=dark
  for(let i=0;i<9;i++){
   let a=pi*(i+.25)/9
   g.beginPath();g.moveTo(256,125)
   for(let u of [a,a+.137])g.lineTo(256+401*cos(u),125-401*sin(u))
   g.closePath();g.fill()
  }
  for(let [x,t]of [[54,101],[319,73],[420,55]]){
   g.fillStyle=dark;g.strokeStyle=white;g.strokeRect(x,80-t/2,17,t)
   g.fillRect(x,80-t/2,17,t)
   g.fillStyle=white
   for(let j=0;j<5;j++)g.fillRect(x+4,81-t/2+7+j*t/6,9,t/10)
  }
  g.fillStyle=dark
  g.fillRect(0,122,w,h)
  g.strokeStyle=dark;g.lineWidth=2
  g.beginPath();g.moveTo(228,104);g.quadraticCurveTo(287,105,326,47);g.quadraticCurveTo(359,131,428,53);g.quadraticCurveTo(452,84,480,88);g.stroke()
  g.strokeStyle=white;g.lineWidth=4
  g.beginPath();g.moveTo(221,117);g.lineTo(480,89);g.stroke()
  g.fillStyle=dark;g.beginPath();g.moveTo(69,138);g.lineTo(161,53);g.lineTo(276,139);g.fill()
  g.fillStyle=white;g.beginPath();g.moveTo(137,78);g.lineTo(161,53);g.lineTo(202,86);g.lineTo(169,77);g.lineTo(159,87);g.lineTo(150,74);g.fill()
  for(let j=0;j<12;j++){
   g.beginPath();g.arc(j*42,113,25,pi*.219,pi*.78);g.stroke()
  }
  textFit(g,'PALO ALTO',240,149,139,17,'Narrow',660,white,10)
 })
}
function dining(f,l){
 room(f,wide,yTop,deep,0xd6c7b7,0x716664,0x313031,floor,.073)
 const v=f.sub(0,-deep+.012)
 v.front(0,1.965,.029,wide-.22,2.29,paper,M.SIGN,backArt())
 v.box(0,.566,.044,wide,.826,.092,0x45352d,M.PLANK)
 if(!l)return
 panelling(f,l)
 let r=rng(443)
 for(let seat of [...booths,...pairs]){
  const [x,d,k]=seat
  table(f.sub(x,-d),l,x>0,r,k)
 }
 const register=f.sub(2.356,-1.49)
 counter(register,1.507,1.073,.744,umber,slate)
 tablet(register,.16,.066,1.077,l)
 register.front(0,.735,.375,1.404,.444,0x784123,M.BRICK)
 for(let i=0;i<6;i++)for(let j=0;j<3;j++){
  const x=(j-1)*2.211,z=-1.046-1.903*i
  f.pole(x,z,3.116,.083,.124,black,M.METAL,.159,9)
  f.pole(x,z,3.103,.021,.097,0xffedcf,M.GLOW,.108,8)
 }
}

function dishes(){
 return pic('443 pot menu',206,231,(g,w,t)=>{
  g.fillStyle='#321d21';g.fillRect(0,0,w,t)
  let r=rng(3201)
  for(let j=0;j<4;j++){
   let x=54+j%2*97,y=49+(j>>1)*111
   g.fillStyle='#dfceb3';g.fillRect(x-45,y-43,90,106)
   for(let [R,c]of [[42,'#221e19'],[36,'#b8a893'],[33,'#b74620']]){
    g.fillStyle=c;g.beginPath();g.arc(x,y,R,0,2*pi);g.fill()
   }
   for(let k=0;k<31;k++){
    const a=k*2.39,d=28*Math.sqrt(k/31)
    g.fillStyle=r.pick(['#5a8231','#a1391a','#f4d087','#f0dfc8','#763928','#678543','#e49c3a'])
    g.beginPath();g.ellipse(x+d*cos(a),y+d*sin(a),r.b(5,10),r.b(2,5),a,0,2*pi);g.fill()
   }
   textFit(g,['Beef','Lamb','Sichuan','Taiwan'][j],x,y+52,77,13,'Narrow',750,'#382e20',3)
  }
 })
}
function lamp(f,x,l){
 let q=f.sub(x,.289)
 q.pole(0,0,2.367,.648,.187,red,M.FABRIC,.192,14)
 q.pole(0,0,2.993,.116,.144,0xceb16e,M.METAL,.097,12)
 q.pole(0,0,3.089,.199,.019,iron,M.METAL)
 q.pole(0,0,2.339,.043,.139,0xfbaf41,M.GLOW,.143,10)
 if(l===2){
  for(let j=0;j<7;j++)q.pole(0,0,2.393+j*.094,.013,.194,0xde6930,M.METAL,.194,14,false)
  for(let s of [-1,1])q.pole(.021*s,0,2.181,.142,.011,0xbd532a,M.FABRIC,.008,5)
 }
}
export function tastyPot(q,l){
 let f=q.sub(start-q.z,0)
 dining(f,l)
 let gap=2.037,p=(wide-gap)*.5
 for(let s of [-1,1]){
  let t=f.sub(s*(gap+p)/2,0)
  t.box(0,.436,-.031,p,.609,.242,0x683831,M.TILE)
  t.box(0,.733,.018,p,.078,.268,umber,M.STONE)
  glazing(t,0,p-.131,.77,3.125,1,iron,l,-.038,2.73,.057,.367)
  t.box(s*(p/2-.049),1.964,-.046,.142,2.411,.224,cedar,M.STONE)
  if(l)for(let j=0;j<14;j++)t.front(.181*(j-6.5),.439,.094,.013,.516,0x4a2927)
  lamp(f,s*2.906,l)
 }
 let t=reveal(f,0,gap,.157,3.168,.429,0x7c4032,M.STONE)
 entry(t,0,.027,gap-.105,3.135,iron,l,443,true,2.493,.165,true)
 f.box(0,3.508,.103,wide,.779,.354,0x38312a,M.PLANK)
 f.box(0,3.142,.299,wide-.093,.052,.056,0xb17b46,M.METAL)
 sign(f,.363,3.513,.291,3.587,.593,'TASTY POT',0xffecbf,'Sans',777,5,true,true)
 const b=f.sub(-1.773,.316)
 b.disk(0,3.513,.001,.292,.296,red,M.MATTE,24)
 const logo=pic('443 pot',112,106,(g,w,H)=>{
  g.fillStyle='#fff6db';g.beginPath();g.arc(56,51,47,.03,pi-.03);g.fill()
  g.fillRect(33,88,46,9);g.strokeStyle='#fff6db';g.lineWidth=6
  for(let j=0;j<3;j++){
   const x=37+j*20
   g.beginPath();g.moveTo(x,42);g.bezierCurveTo(x+15,30,x-16,26,x+1,11);g.stroke()
  }
 })
 b.front(0,3.531,.006,.507,.499,paper,M.LIT,logo)
 if(!l)return
 // Menu in the left window and a single set of cut vinyl letters in
 // the right, so diners and their individual pots are still legible.
 f.front(-1.634,1.367,-.043,1.002,1.119,paper,M.SIGN,dishes())
 f.front(-1.634,1.367,-.046,1.02,1.137,0x4c2e1f,M.METAL)
 sign(f,2.09,1.541,-.026,1.357,.226,'Tasty Pot',paper,'Sans',710,4)
 sign(f,2.09,1.374,-.024,1.24,.11,'TAIWANESE HOT POT',0xffe5bc,'Narrow',620,7)
}
