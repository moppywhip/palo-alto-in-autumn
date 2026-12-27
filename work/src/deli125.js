// 125 University, the shallow sandwich shop on the left on the way
// to High. The clerestory and brass returns follow the same bay widths
// upstairs. Keep the office lobby behind its own locked line of glass.
import {Frame} from './mesh.js'
import {M,pi,TAU,tint,rng} from './palette.js'
import {glass,glazing,entry,counter,tablet} from './display.js'
import {iron,silver,paper} from './millwork.js'
import {sign,pic,textFit} from './atlas.js'
const X=-113.5,Z=-11.45,F=.162,B=2.339,H=3.28,left=-2.02,right=2.644,back=-4.862
const oak=0xc39262,wood=0x9a6438,toast=0xe2b476,start=0x39271e,brown=0x3b2926,fascia=0xece7d6
const ivory=0xeeeadc,steel=0xbab8ad,black=0x1a1b1b,peach=0xcca37c,light=0xfff6d9
const soda=[0x2e4031,0x2d5b32,0x1f4565,0xa56832,0x6ea1b6,0x39251e]
const inks=[0xbf271d,0xe5d2aa,0xa43023,0x166e80,0x376837,0x394775,0xea9d2d,0xeee1c8]
const wrap=[0xb52c24,0xfc9a1f,0x327f55,0xd6ca9b,0x478dbe,0xe25828,0xe7d156,0x434487]
export const inDeli=(x,z)=>x-X>left&&x-X<right&&z-Z>back&&z-Z<-.2&&((x-X)<1.49||z-Z<-1.1)
export function deliWalls(g){
 const f=new Frame(null,X,Z)
 // Recess behind the full-height stone pilaster. Leave the east
 // half of the opening clear for the office front door.
 g.rect(f,left+.004,-2.45,.13,4.935)
 g.rect(f,right+.058,-3.03,.133,4.02)
 g.rect(f,-.283,-.224,3.488,.093,.022)
 g.rect(f,1.503,-.54,.518,1.084,.011)
 g.rect(f,3.984,-1.163,2.607,.166,.034)
 g.rect(f,.272,-3.983,4.594,1.858)
 g.rect(f,-1.629,-2.579,1.106,1.861,.038)
 g.rect(f,.959,-2.836,1.905,.876,.034)
 g.rect(f,2.256,-2.929,.887,1.645,.032)
 g.rect(f,-1.74,-.8,.581,.881,.025)
 g.rect(f,.49,-.788,.93,.424,.037)
 for(let x of [-1.349,.48]){
  g.post(f,x,.713,.299)
  for(let s of [-1,1])g.post(f,x+s*.533,.748,.181)
 }
}
const board=()=>pic("125 University counter",492,212,(p,w,h)=>{
 p.fillStyle='#fbf3df';p.fillRect(0,0,w,h)
 let sections=[
 ['DELI CLASSICS','Genuine Pastrami','Roast Turkey','Corned Beef','Tuna Salad','Turkey & Avocado','Chicken Salad'],
 ['ITALIAN SANDWICHES','The Mafioso','The Calabrese','Italian Salami','Mortadella','Prosciutto','Caprese'],
 ['BEVERAGES','House Coffee','Espresso','Cappuccino','Latte','Iced Tea','Soft Drinks']]
 for(let j=0;j<3;j++){
  let [head,...items]=sections[j],x=82+164*j
  textFit(p,head,x,22,144,12,'Serif',700,'#9c261b')
  p.fillStyle='#bf7452';p.fillRect(x-68,36,136,1)
  for(let i=0;i<items.length;i++){
   textFit(p,items[i],x,52+i*24,144,10,'Sans',530,'#433224')
   p.fillStyle='#e6d9c4';p.fillRect(x-40,63+24*i,80,1)
  }
 }
 textFit(p,'NEW YORK NEW YORK    •    PALO ALTO',246,196,226,9,'Serif',660,'#943420',4)
})
function coldDrinks(f,x,w,h,l,seed){
 f=f.sub(x,0);f.box(0,h/2+F,0,w,h,.723,black,M.METAL)
 f.front(0,F+h*.504,.373,w-.094,h-.179,0x353c3c)
 if(!l)return
 const R=rng(seed)
 for(let k=0;k<5;k++){
  let Y=F+.123+(h-.165)*k/5
  f.box(0,Y,.457,w-.087,.034,.221,steel,M.METAL)
  for(let j=0;j<6;j++){
   let q=f.sub((j-2.5)*(w-.156)/6,.456),c=R.pick(soda),color=R.pick(inks)
   let H=(h-.165)/5-.063
   q.pole(0,0,Y+.021,H*.731,.049,c,M.METAL,.049,7)
   q.pole(0,0,Y+H*.752,H*.248,.049,c,M.METAL,.02,7)
   q.pole(0,0,Y+H,H*.105,.023,color,17,.023,7)
   q.pole(0,0,Y+H*.209,H*.4,.05,color,15,.05,7)
   q.front(0,Y+H*.42,.05,.043,.022,paper)
  }
 }
 glazing(f,0,w-.07,F+.073,F+h-.048,1,iron,l,.56,0,.032,.284)
 f.pole(w/2-.082,.623,F+h*.474,.398,.015,silver,19)
 f.box(0,h+.096,.506,w-.12,.019,.027,light,M.GLOW)
}
// In the counter display, bread and produce are visible from the street.
// Tucked behind the till sit the under-counter drawers and slicer.
function snacks(f,l){
 let R=rng(521)
 f.box(0,.731,0,1.822,1.154,.534,0x756451,17)
 for(let i=0;i<=3;i++){
  let y=.229+i*.286
  f.box(0,y,.359,1.839,.026,.28,steel,17)
  f.box(0,y+.045,.492,1.843,.028,.024,iron,17)
  if(!l)continue
  for(let j=0;j<11;j++){
   let x=(j-5)*.158,u=f.sub(x,.385,R.b(-.14,.14)),color=R.pick(wrap)
   u.box(0,y+.149,0,.13,.218,.087,color,15)
   if(l!==2)continue
   let h=y+.14
   u.beam([0,h+.109,0],[0,h+.13,.016],.046,.136,color,15)
   u.disk(0,h,.047,.058,.041,R.pick([paper,toast,0xfecc7e]),15,8)
   for(let s of [-1,1])u.front(0,h+s*.083,.049,.107,.014,tint(color,.67))
   u.front(0,h-.04,.048,.088,.018,tint(color,.87))
   if(i%2)u.front(0,h,.052,.072,.017,brown)
  }
 }
 f.box(0,1.36,.091,1.931,.106,.828,0xd59649,M.PLANK)
 f.box(.276,1.421,-.178,1.24,.013,.241,ivory,M.STONE)
 if(!l)return
 breadCase(f.sub(-.291,.362,0,1.413),l)
 let bowl=f.sub(-.588,-.056,-.55)
 bowl.pole(0,0,1.425,.071,.102,wood,M.PLANK,.196,10)
 for(let j=0;j<5;j++){
  let x=(j-2)*.053,h=1.53+R.b(-.008,.012),u=bowl.sub(x,0,R.b(-.1,.1))
  let c=j===4?0xd4ba44:0xeec433
  u.pipe([0,h+.061,-.147],[0,h,-.019],.02,c,1,.033,7)
  u.pipe([0,h,-.019],[0,h+.03,.103],.033,c,1,.026,7)
  u.pipe([0,h+.03,.103],[0,h+.061,.167],.026,c,1,.014,7)
  u.ball(0,h+.059,.163,.014,start,1,.014,.013,5)
 }
 tablet(f,.634,.011,1.419,l)
 f.box(.451,1.566,.363,.189,.297,.027,iron)
 f.front(.451,1.566,.38,.168,.276,ivory)
 sign(f,.451,1.601,.381,.15,.076,'PICK UP',iron,'Sans',680,2)
}
function worktop(f,l){
 let q=f.sub(-.077,back)
 q.box(0,1.15,.099,3.978,1.94,.216,0xe0dccf,M.STUCCO)
 for(let i=0;i<6;i++){
  let y=1.113+i*.177
  q.front(0,y,.212,3.968,.003,0xaba499)
  for(let j=0;j<11;j++)q.front(-1.823+j*.347+(i%2?.166:0),y+.087,.212,.003,.173,0xaba499)
 }
 counter(q.sub(0,.369),4.04,1.081,.662,iron,steel,M.METAL)
 q.box(.246,2.266,.249,2.442,1.043,.092,oak,M.PLANK)
 sign(q,.246,2.266,.304,2.382,.983,board())
 if(!l)return
 // Frosted New York skyline prints, with a glass over the matte.
 for(let s of [-1,1]){
  let p=q.sub(s<0?-1.497:1.984,.239),R=rng(s*14)
  p.box(0,2.282,0,.854,.878,.068,black)
  p.front(0,2.282,.036,.795,.827,ivory)
  p.front(0,2.281,.04,.689,.727,0x908e8b)
  for(let i=0;i<13;i++){
   let h=R.b(.185,.555),x=i*.05-.3
   p.front(x,1.933+h/2,.041,.049,h,R.pick([iron,0x4d4946,0x514b47]))
   if(l===2)for(let y=1.967;y<1.9+h;y+=.061)p.front(x,y,.042,.023,.024,R.pick([ivory,0x878783]))
  }
  p.front(s*.179,2.358,.044,.009,.478,iron)
  glass(p,0,.798,1.851,2.697,.047,.2)
 }
 let v=q.sub(.051,.486,.164)
 v.box(0,1.142,0,.6,.118,.465,silver,M.METAL)
 v.box(.219,1.259,-.024,.184,.248,.434,iron,M.METAL)
 v.box(.058,1.274,-.021,.35,.236,.41,steel,17)
 v.pipe([.086,1.415,.211],[.086,1.415,.256],.172,silver,19,.151,25)
 v.pipe([.086,1.415,.255],[.086,1.415,.269],.055,iron,17,.055,12)
 v.beam([-.161,1.364,.252],[.185,1.622,.252],.027,.071,silver,19)
 v.box(.172,1.629,.259,.112,.041,.078,black,17)
 // Torani bottles, coffee machine, paper cups
 let c=q.sub(-1.225,.36)
 c.box(0,1.286,0,.787,.41,.54,black,17)
 c.box(0,1.444,.004,.782,.137,.677,iron,17)
 c.box(0,1.108,.241,.783,.061,.394,steel,19)
 for(let j=0;j<5;j++){
  let a=c.sub(-.24+j*.113,-.055)
  a.pole(0,0,1.52,.19,.045,[0x5a341f,0x892414,0x9a6234,0xb57945,0x4c261e][j],17,.046,9)
  a.pole(0,0,1.709,.077,.046,steel,17,.017)
  a.pole(0,0,1.787,.071,.017,0xb4ad77,19)
  a.pole(0,0,1.8,.064,.021,ink(j),17)
  a.pole(0,0,1.565,.09,.047,ink(j),15)
  a.front(0,1.607,.048,.059,.012,paper)
 }
 for(let s of [-1,1]){
  c.pole(s*.167,.312,1.3,.14,.054,silver,19)
  c.pipe([s*.167,1.332,.319],[s*.167,1.317,.501],.017,black,17)
  for(let i=0;i<2;i++)c.pole(s*.167,.323,1.14+i*.014,.113,.041,ivory,1,.055,8)
 }
 for(let j=0;j<2;j++){
  let x=1.326+j*.371
  q.box(x,1.19,.364,.321,.214,.454,steel,17)
  q.box(x,1.318,.371,.333,.035,.453,iron,17)
  q.box(x,1.36,.364,.331,.049,.454,silver,19)
  q.box(x,1.419,.574,.227,.027,.057,black)
 }
}
const ink=j=>j===4?0xbc2724:0x264586
function display(f,l){
 // Drinks left, register away from the door, a little table in the window.
 const p=f.sub(left+.402,-2.587,pi*-.5)
 coldDrinks(p,-.461,.872,1.993,l,3)
 coldDrinks(p,.468,.839,1.273,l,5)
 if(l){
  for(let k=0;k<3;k++){
   p.box(.479,1.52+k*.36,.11,.761,.039,.414,oak,M.PLANK)
   let R=rng(k*5+10)
   for(let i=0;i<5;i++){
    let q=p.sub(.186+i*.145,.161)
    q.box(0,1.681+k*.36,0,.128,.271,.161,R.pick(wrap),M.FABRIC)
    q.front(0,1.675+k*.36,.083,.101,.092,ivory)
   }
  }
  for(let x of [-.837,-.074,.853])p.box(x,1.176,.142,.038,1.991,.047,iron,17)
  for(let i=0;i<2;i++){
   let u=f.sub(right,-3.643,pi/2)
   u.box(0,1.944+i*.374,.14,1.997,.048,.35,iron,17)
   for(let j=0;j<3;j++)u.box(-.636+.6*j,2.041+i*.374,.139,.526,.143,.319,i?steel:ivory,1)
   for(let s of [-1,1])u.box(s*.867,1.994,.04,.053,.966,.056,black,17)
  }
 }
 let t=f.sub(-1.724,-.787,.0)
 t.box(0,.927,0,.55,.084,.839,wood,M.PLANK)
 if(l){
  for(let s of [-1,1])for(let r of [-1,1])t.box(s*.189,.542,r*.332,.061,.698,.064,start,M.PLANK)
  for(let i=0;i<4;i++)t.box(.045,.977+.013*i,.151,.278,.013,.213,i===3?paper:fascia,15)
  t.flat(.102,1.023,.185,.106,.13,0x457359)
 }
 let v=f.sub(.459,-.77)
 v.box(0,.548,0,.866,.764,.385,0x45312c,M.PLANK)
 v.box(0,.967,0,.928,.069,.456,wood,M.PLANK)
 v.box(0,1.374,.032,.851,.721,.316,0x3f3935,M.METAL)
 for(let i=0;i<3;i++){
  let y=1.024+i*.221
  v.box(0,y,.246,.879,.019,.147,steel,M.METAL)
  for(let j=0;j<5;j++){
   let X=(j-2)*.151
   let a=2+i*5+j,c=wrap[((a>>1)+1)%wrap.length],p=v.sub(X,.234,.108*Math.sin(a*.35))
   p.box(0,y+.099,0,.12,.153,.065,c,15)
   p.box(0,y+.177,.006,.132,.023,.025,tint(c,.856),15)
   p.disk(0,y+.105,.037,.055,.039,0xf9db9c,15,8)
   p.front(0,y+.127,.041,.107,.039,ivory)
   p.front(0,y+.127,.046,.093,.015,ink(i))
   if(l===2)p.disk(.008,y+.078,.043,.033,.029,0xe5b35d,15,9)
   v.front(X,y+.016,.322,.121,.035,ivory)
  }
 }
 glazing(v,0,.884,1.011,1.713,1,iron,l,.333,0,.027,.39)
 v.box(0,1.683,.266,.806,.021,.042,light,20)
 snacks(f.sub(.91,-2.971),l)
 counter(f.sub(2.229,-2.902),.795,1.269,1.61,brown,steel,M.METAL)
 let s=f.sub(2.306,-2.625,pi*.5)
 for(let i=0;i<4;i++){
  let X=-.489+.234*i
  s.pole(X,.03,1.255,.123,.094,i===1?peach:ivory,1,.107)
  for(let k=0;k<3;k++)s.pole(X,.03,1.352+k*.015,.026,.107,ivory)
 }
 if(l){
  for(let i=0;i<4;i++){
   let v=f.sub(2.423,-2.937+i*.184)
   v.box(0,1.554,0,.141,.524,.166,inks[i])
   v.front(0,1.53,.086,.113,.161,ivory)
  }
 }
}
function cafeSeat(f,l){
 f.pole(0,0,.607,.042,.194,steel,19,.194,14)
 f.pole(0,0,.649,.035,.19,0x6a4a32,15,.191,14)
 for(let s of [-1,1]){
  f.pipe([s*.193,.15,.192],[s*.163,.628,.135],.015,steel,19)
  f.pipe([s*.193,.15,-.198],[s*.163,.628,-.119],.015,steel,19)
  f.pipe([s*.163,.604,-.126],[s*.163,1.039,-.22],.016,steel,19)
  f.pipe([s*.163,.64,-.125],[s*.163,.645,.157],.015,steel,19)
 }
 f.pipe([-.161,1.038,-.22],[.161,1.038,-.22],.017,steel,19)
 if(l)for(let j=-3;j<=3;j++)f.beam([j*.041,.749,-.167],[j*.041,1.031,-.225],.038,.03,(j%2?0x9d7a59:0x947151),15)
}
function sidewalk(f,l){
 for(let x of [-1.349,.48]){
  let p=f.sub(x,.713)
  p.pole(0,0,.149,.033,.236,iron,17,.164,12)
  p.pole(0,0,.171,.728,.03,silver,19)
  p.pole(0,0,.876,.048,.342,silver,19,.345,24)
  p.pole(0,0,.923,.013,.326,ivory,17,.326,24)
  for(let s of [-1,1])cafeSeat(p.sub(s*.533,.035,s*(pi/2-.095)),l)
 }
}
function entrance(f,l){
 for(let s of [-1,1]){
  let x=2.224+s*.483
  f.box(x,1.678,-1.122,.055,3.176,.137,brown,17)
 }
 const x=2.224,z=-1.112
 glazing(f,x,.914,B,H,1,brown,l,z)
 f.box(x,.167,z,.979,.051,.161,steel,M.STONE)
 const v=f.sub(x,z),a=v.b.vi,h=v.sub(.459,0)
 glazing(v,0,.896,.185,B-.049,1,brown,l,0,0,.043,.321)
 v.box(0,.266,.021,.911,.184,.087,brown,17)
 v.box(0,1.152,-.091,.921,.046,.041,steel,19)
 for(let y of [1.013,1.418])v.pipe([-.327,y,.029],[-.327,y,.143],.017,steel,19)
 v.pole(-.327,.141,.978,.461,.019,steel,19)
 v.box(.221,2.179,-.058,.362,.089,.072,brown,17)
 for(let i=a;i<v.b.vi;i++){
  v.b.v[i*5+3]=-(4096+h.x);v.b.v[i*5+4]=4096+h.z
 }
 const w=f.sub(-.234,-.209)
 glazing(w,0,2.997,.327,H,3,brown,l,0,2.511,.049,.279)
 w.box(0,.206,0,3.057,.248,.147,brown,17)
 w.box(0,.362,.042,3.022,.042,.112,steel,17)
 for(let i of [-1,1]){
  w.box(i*1.48,1.734,.046,.082,3.169,.167,brown,17)
  if(l)w.pipe([i*1.056,3.13,.107],[i*1.077,2.711,.11],.007,iron,17)
 }
 w.box(0,2.511,.114,2.398,.431,.025,ivory,M.FABRIC)
 sign(w,0,2.566,.13,2.339,.201,'New York New York',0x3f2826,'Fraunces',538,5,false,true)
 sign(w,0,2.403,.131,2.193,.077,'SANDWICHES     •     COFFEE     •     ESPRESSO',0x422722,'Narrow',605,12)
 sign(w,-.118,1.947,-.146,.739,.275,'OPEN',0xff2747,'Narrow',513,2,true)
 w.ring(-.117,1.941,-.154,.412,.168,.013,0x4870ff,20,38,0,TAU)
 for(let i of [-1,1])w.box(-.11+i*.264,2.162,-.157,.012,.404,.013,brown)
 sign(w,.941,1.99,-.112,.613,.121,'ESPRESSO',0xff4628,'Narrow',528,2,true)
 sign(w,.941,1.862,-.112,.5,.124,'COFFEE',0x27edc7,'Narrow',564,2,true)
}
export function newYork(b,l){
 const f=new Frame(b,X,Z)
 const mid=(right+left)*.5,w=right-left
 f.box(mid,.066,back*.5,w,.18,-back,0x855544,14)
 f.box(mid,3.375,back*.5,w,.229,-back,fascia,1)
 f.box(mid,1.719,back,w,3.366,.157,peach,M.STUCCO)
 f.box(left,1.72,back*.5,.122,3.36,-back,0xece4d6,1)
 f.box(right+.041,1.72,(back-1.12)*.5,.103,3.36,-back-1.115,0xe3d3b8,1)
 f.box(-1.885,1.726,-.248,.317,3.317,.443,ivory,14)
 f.box(1.501,1.725,-.527,.496,3.372,1.153,0xe3c19a,M.LIMESTONE)
 for(let i=1;i<6;i++)f.front(1.501,.119+i*.522,.051,.496,.007,0xb69679)
 f.box(3.474,.155,-.391,3.468,.021,1.403,0xa58d76,M.STONE)
 entry(f,3.891,-1.126,2.301,H,brown,l,'125',true,2.374)
 f.front(3.891,1.769,-1.232,2.39,3.341,0xafa28c,M.WINDOW,[0,0,1,1])
 if(!l){
  f.front(mid,1.714,-1.731,w,3.21,0x6d604e)
  f.front(-.234,1.787,-.21,2.985,2.923,0x65544a,M.GLASS)
  return
 }
 for(let i=0;i<16;i++)for(let j=0;j<16;j++){
  let x=left+(i+.5)*w/16,z=back*(j+.5)/16
  if(z>-1.12&&x>1.5)continue
  f.flat(x,F,z,w/16-.005,-back/16-.005,tint(0xac7052,.878+((i*53+j*17+i*j)%27)/119),M.STONE)
 }
 entrance(f,l)
 sidewalk(f,l)
 for(let z of [-1.18,-2.67,-4.055])for(let x of [-.78,1.316]){
  f.box(x,3.223,z,1.248,.096,.389,ivory,17)
  for(let s of [-1,1])f.box(x,3.166,z+.097*s,1.187,.025,.102,light,M.GLOW)
 }
 worktop(f,l)
 display(f,l)
}

// A slightly flattened, irregular ring. Share normals around the crust
// so the tiny reflected highlight travels across it as the player walks.
const flavors=[
 ['Onion',0xc07637,2],['Garlic',0xbb6e32,3],['Plain',0xde9d58,5],
 ['Everything',0xad692e,5],['Cheese',0xe2a154,4],['Raisin',0x985635,1],
 ['Blueberry',0x86543e,2],['Sesame',0xd0914f,4],['Poppy',0xb8763e,2]
]
function bagel(q,style,seed,l){
 const R=rng(seed),{sin,cos}=Math,c=tint(flavors[style][1],R.b(.876,1.119)),b=q.b
 if(l!==2){q.ball(0,.02,0,.057,c,15,.026,.058,7);return}
 let n=13,m=7,k=b.vi
 b.space(n*m,6*n*m)
 for(let i=0;i<n;i++){
  let a=TAU*i/n,w=R.b(.0241,.0262),r=R.b(.034,.0353),h=R.b(.022,.0247)
  for(let j=0;j<m;j++){
   let t=TAU*j/m,u=cos(t),v=sin(t),d=r+w*u,x=cos(a),z=sin(a)
   const dir=[u*(x*q.u-z*q.v),v,u*(x*q.v+z*q.u)]
   b.vert(q.p(d*x,.0235+h*v,d*z),dir,tint(c,[.909,1.021,1.12,1.05,1,.767,.792][j]),15,d*x,d*z)
  }
 }
 for(let i=0;i<n;i++)for(let j=0;j<m;j++){
  let a=k+i*m,d=k+(i+1)%n*m,t=(j+1)%m
  b.idx(a+j,a+t,d+j);b.idx(d+j,a+t,d+t)
 }
 if(style===2)return
 for(let j=0;j<(style===3||style>=7?23:11);j++){
  let a=R.b(0,TAU),r=R.b(.023,.054),x=r*sin(a),z=r*cos(a)
  let ink=style===0||style===4?0xebc466:style===1||style===7?0xfde7b4:
   style===3?R.pick([0x212021,0xf4de9c,0xd89857,0x755237]):0x402c2a
  let y=.024+.023*Math.sqrt(1-((r-.035)/.026)**2)
  q.box(x,y,z,R.b(.003,.008),.003,.004,ink,15,21)
 }
}
function breadCase(q,l){
 q.box(0,.016,0,1.208,.037,.234,steel,17)
 q.box(0,.307,0,1.201,.023,.231,iron,17)
 q.box(0,.296,.069,1.163,.014,.015,light,20)
 for(let s of [-1,1]){
  q.box(s*.598,.173,.103,.014,.311,.017,silver,19)
  glass(q.sub(s*.597,0,-s*pi/2),0,.216,.03,.307,0,.285)
 }
 for(let j=0;j<9;j++){
  let x=(j-4)*.13,R=rng(57*j+5)
  for(let k=0;k<flavors[j][2];k++){
   let f=q.sub(x+R.b(-.007,.007),R.b(-.027,.035),R.b(0,TAU),.034+k*.047)
   bagel(f,j,66*j+k,l)
  }
  q.box(x,.044,.11,.111,.028,.007,ivory)
  if(l===2)sign(q,x,.044,.115,.099,.021,flavors[j][0],iron,'Serif',550,1)
 }
 glass(q,0,1.186,.036,.302,.112,.297)
}

