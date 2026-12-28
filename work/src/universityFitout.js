// The 2025 letting photos put stairs and two ceiling fans behind
// the 338 paper, and a recessed white arched sash at 328.
import {M,pi,TAU,tint,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {iron,paper,silver,archBand,reveal} from './millwork.js'
import {room,entry,glazing,tablet} from './display.js'
import {teaRecess} from './miishienPlan.js'

const metal=M.METAL,wood=M.PLANK,stone=M.STONE,cream=0xeee1cf,bone=0xf7eade
const scarlet=0xb33c22,copper=0xc58a51,walnut=0x7b4431,terracotta=0xbc5527
const ivory=0xe2d9cc,steel=0xaaa89f
const slate=0x757981,grey=0x90929a
const tea='AUNTEA JENNY'
function fan(f,l){
 f.pole(0,0,.034,1.169,.019,0x493f33,metal)
 f.pole(0,0,-.071,.152,.092,copper,M.CHROME,.089,9)
 f.pole(0,0,-.167,.105,.071,0xfaf0ce,stone,.089,9)
 for(let j=0;j<4;j++){
  const t=f.sub(0,0,pi/2*j)
  t.box(.37,.019,0,.567,.028,.153,0x50312a,wood)
  if(l===2)t.box(.111,.044,0,.166,.021,.051,copper,metal)
 }
}
function works(f,l){
 const w=5.731,h=5.537
 room(f,w,h,14.2,0xeae3d6,0x9b8f84,0xe6dfd0,.161)
 // Short landing on the west, open well, worn wood nosings and cap.
 const t=f.sub(2.07,-8.697)
 t.box(0,.591,-.47,1.469,.86,1.889,walnut,wood)
 for(let j=0;j<6;j++)t.box(0,.239+j*.158,.345+.283*(5-j),1.207,.157,.295,0x783e2a,wood)
 for(let d of [-1,1]){
  const a=t.sub(d*.664,0)
  a.box(0,1.005,-.553,.134,1.708,1.389,0xa88364,stone)
  a.box(0,1.966,-.55,.18,.195,1.451,walnut,wood)
  a.beam([0,1.937,.156],[0,1.057,1.834],.283,.164,walnut,wood)
  for(let i=0;i<5;i++)a.box(0,.581+.146*i,1.611-.294*i,.155,.987,.321,0xae8965,wood)
 }
 for(let i=0;i<16;i++){
  let p=t.sub(0,-1.544-i*.269)
  p.box(0,1.059+i*.18,0,1.331,.176,.278,0x713e32,wood)
 }
 t.beam([-.645,1.921,-1.417],[-.645,4.737,-5.71],.127,.138,walnut,wood)
 if(!l)return
 for(let x of [-2.265,2.675])f.box(x,4.191,-7.134,.326,.168,14.129,ivory,stone)
 for(let j=0;j<2;j++)fan(f.sub(.023,-3.584-j*6.928,.17+j*.625,h-1.176),l)
 for(let x of [-1.547,1.236]){
  f.box(x,5.245,-6.493,.056,.046,10.116,0x6e6b62,metal)
  for(let i=0;i<6;i++){
   let p=f.sub(x,-1.814-i*1.87)
   p.pole(0,0,5.211,.318,.009,lead,metal)
   p.pole(.024,0,5.128,.098,.038,lead,metal)
   p.pipe([.024,5.137,0],[.092,4.96,.084],.043,iron,metal,.079)
   if(l===2)p.pipe([.091,4.962,.085],[.094,4.956,.088],.063,i%3===2?0xffe1a5:ivory,i%3===2?M.GLOW:stone)
  }
 }
 // A rolling yellow scaffold, sawhorse, insulation and a wrapped case.
 const rack=f.sub(-.966,-4.634,.624,.162)
 for(let d of [-1,1]){
  const q=rack.sub(.894*d,0),c=0xdba63b
  for(let s of [-1,1]){
   q.pole(0,.387*s,.101,1.938,.025,c,metal)
   q.box(0,.135,.387*s,.057,.182,.058,steel,metal)
   q.pipe([-.056,.07,.387*s],[.054,.07,.387*s],.064,0x383635,metal)
  }
  for(let j=0;j<6;j++)q.box(0,.378+j*.311,0,.043,.048,.728,c,metal)
 }
 for(let y of [.442,1.553]){
  rack.box(0,y,0,1.793,.058,.706,0xb08452,wood)
  rack.box(0,y-.061,.363,1.767,.071,.052,0xdbad43,metal)
 }
 rack.box(-.233,1.696,.105,.615,.254,.411,0x8c6d49,stone)
 rack.pole(.366,.183,1.585,.248,.105,paper,metal)
 rack.pipe([-.881,.234,-.389],[.881,1.748,-.389],.017,zinc,metal)
 f.box(1.641,1.108,-3.897,1.671,1.884,.977,0x96989a,metal)
 f.box(1.647,1.601,-3.907,1.701,.243,1.003,0xb6b8b3,M.FABRIC)
 f.box(1.641,.255,-3.897,1.758,.194,.993,0xac8552,wood)
 for(let j=0;j<5;j++){
  let q=f.sub(-2.579+.109*j,-2.27+j*.291,-.02,.162)
  q.pole(0,0,0,2.5-j*.144,.104,tint(paper,1-.008*j),M.FABRIC)
 }
 if(l===2)for(let i=0;i<4;i++){
  const s=i%2===0?1:-1
  f.pipe([1.811,5.443,-2.341-i*2.61],[s*.411,4.737,-2.071-i*2.583],.009,iron,metal)
  f.pipe([s*.412,4.739,-2.071-i*2.583],[-1.673,5.439,-1.992-i*2.474],.009,iron,metal)
 }
}
const zinc=0x969892,lead=0x534b41
function notice(){
 return pic('338 tenant',342,241,(g,w,h)=>{
  g.fillStyle='#f4e7cb';g.fillRect(0,0,w,h)
  g.fillStyle='#b83023';g.fillRect(5,5,w-10,h-10)
  textFit(g,'ZHANGLIANG',w/2,133,297,36,'Sans',750,'#fffadb',6)
  textFit(g,'MALATANG',w/2,173,225,30,'Sans',550,'#fff5de',11)
  textFit(g,'COMING SOON',w/2,212,218,18,'Narrow',560,'#ffd38f',12)
  g.fillStyle='#ffcc58';g.beginPath();g.ellipse(w/2,68,53,31,0,0,pi);g.fill()
  g.strokeStyle='#ffebd3';g.lineWidth=6
  for(let j=-1;j<=1;j++){
   const u=w/2+j*19
   g.beginPath();g.moveTo(u,58);g.bezierCurveTo(u-22,47,u+15,37,u,24);g.stroke()
  }
  g.strokeStyle='#fff7cb';g.beginPath();g.moveTo(115,70);g.lineTo(228,70);g.stroke()
 })
}
export function malatang(f,l){
 const w=5.74,h=5.171,c=0xb9ada1,u=3.55
 f.box(.34,2.83,-.587,.68,5.66,1.174,cream,M.STUCCO)
 f.box(6.77,2.828,-.584,.7,5.656,1.168,cream,M.STUCCO)
 f.box(u,5.406,-.565,w,.47,1.131,cream,M.STUCCO)
 const q=reveal(f,u,w,.163,h,1.13,cream),p=w/6
 if(l)works(q,l)
 else q.front(0,h*.5,-3.176,w,h,0xaa9178)
 // Six lights above and below the centre rail. The double door
 // occupies the centre two. Kraft paper is taped inside the glass.
 const R=rng(338)
 for(let s of [-1,1]){
  const r=q.sub(s*2*p,0)
  glazing(r,0,p*2,.53,h,2,c,l,0,2.421,.046,.419)
  r.box(0,.345,-.011,p*2,.378,.162,shade,stone)
  for(let y of [1.462,3.329,4.263])r.box(0,y,.013,p*2-.021,.053,.092,c,metal)
 }
 entry(q,0,.01,2*p,2.918,0x353538,l,'',true,2.421)
 glazing(q,0,2*p,2.931,h,2,c,l,0,4.263,.043,.427)
 q.box(0,3.329,.015,2*p-.028,.054,.087,c,metal)
 sign(q,-.471,2.664,.09,.509,.234,'338',paper,'Sans',611,5)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*p,door=i===2||i===3,low=door?.225:.523,high=door?2.322:R.b(1.996,2.363)
  const v=q.sub(x,-.124)
  let c=tint(0xdcc294,R.b(.88,1.046))
  v.front(0,(low+high)/2,0,p-.019,high-low,c,M.FABRIC)
  if(!l)continue
  for(let s of [-1,1]){
   v.box(.322*s,high-.047,.007,.199,.071,.006,0xedd2a7,M.FABRIC)
   v.box(s*.387,low+.091,.012,.067,.151,.008,0xe2c59f,M.FABRIC)
  }
  if(!door)v.front(.013,high-.298,.004,p-.104,.558,tint(c,.946),M.FABRIC)
 }
 if(!l)return
 sign(q,p*1.524,1.769,-.044,.801,.564,notice())
 for(let y of [1.43,2.04])q.front(p*1.525,y,-.055,.188,.069,0xe8ca93,M.FABRIC)
 q.pole(-.322,.496,4.967,.165,.064,metalFrame,metal)
 q.disk(-.332,5.039,.566,.057,.057,0x262321,metal)
 if(l===2){
  const v=f.sub(.287,.061)
  v.pole(0,0,.214,.593,.035,metalFrame,metal)
  for(let s of [-1,1]){
   v.pipe([0,.727,.041],[.076*s,.762,.084],.047,metalFrame,metal)
   v.pipe([.076*s,.762,.072],[.092*s,.776,.134],.052,zinc,M.CHROME)
   v.disk(s*.092,.773,.136,.049,.049,0x9c3525,metal)
  }
 }
}
const shade=0x514946,metalFrame=0x45423e

function cutPaper(g,x,y,s,variant=0){
 g.save();g.translate(x,y);g.scale(s,s)
 const skin=['#ffc7a0','#efab76','#eda376'][variant%3],ink='#4f2925',jacket=['#669c88','#dc552b','#f3c688'][variant%3]
 const disk=(x,y,w,h,c,a=0)=>{
  g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
 }
 const shape=(c,list)=>{
  g.fillStyle=c;g.beginPath()
  for(let [u,v]of list)g.lineTo(u,v)
  g.closePath();g.fill()
 }
 disk(0,-37,34,45,ink)
 disk(16,-72,18,16,ink)
 shape(jacket,[[-6,-19],[-31,-15],[-63,9],[-46,54],[-23,47],[-32,92],[43,92],[31,39],[56,21],[27,-14],[15,-18]])
 disk(-2,-44,23,31,skin)
 disk(-14,-68,26,11,ink,-.33)
 disk(20,-58,12,18,ink,-.53)
 disk(4,-43,2.4,2.7,ink)
 disk(-12,-42,2.2,2.5,ink)
 disk(-3,-30,6,2,scarletString)
 disk(20,-31,4,5,'#f6cb60')
 shape('#f8ebdb',[[-21,-17],[2,8],[20,-16],[9,11],[0,22],[-16,7]])
 if(!variant){
  shape(ink,[[-19,11],[36,16],[28,42],[-21,37]])
  shape('#f8e6ba',[[-26,20],[15,22],[9,64],[-19,63]])
  shape('#ed7c3c',[[-26,18],[17,19],[16,27],[-27,26]])
  disk(-5,42,9,10,'#e96835')
  disk(21,42,22,7,skin,-.11);disk(-29,48,13,6,skin,.24)
  g.fillStyle='#7d3420';g.fillRect(-14,-3,3,22)
 }else disk(0,36,18,24,'#f5e5c2')
 g.restore()
}
const scarletString='#a33725'
function teaPaper(){
 return pic('328 tea wrap',355,498,(g,w,h)=>{
  g.fillStyle='#ec722f';g.fillRect(0,0,w,h)
  g.fillStyle='#f18946';g.beginPath();g.arc(w/2,305,171,0,TAU);g.fill()
  textFit(g,tea,w/2,57,301,47,'Sans',790,'#fff5db',1)
  textFit(g,'FRUIT  TEA',w/2,106,206,28,'Narrow',720,'#fff0d4',15)
  cutPaper(g,178,295,1.777)
  g.fillStyle='#bb4023';g.fillRect(0,428,w,70)
  textFit(g,'COMING SOON',w/2,463,294,32,'Sans',720,'#fff4d8',6)
 })
}
function mural(){
 return pic('328 cut paper',484,252,(g,w,h)=>{
  g.fillStyle='#ffeade';g.fillRect(0,0,w,h)
  for(let j=2;j>-1;j--){
   const x=242+j*69
   g.fillStyle=j===2?'#ef8646':'#d88953'
   g.beginPath();g.arc(x,118,59,0,TAU);g.fill()
   cutPaper(g,x,133,1.044,j)
  }
  textFit(g,'love',104,99,159,55,'Fraunces',660,'#974122',2)
  textFit(g,'& wish',116,161,181,47,'Fraunces',660,'#974122',1)
 })
}
function boxes(q,l,j){
 const w=1.759
 q.box(0,1.661,.025,w+.087,1.349,.121,terracotta,wood)
 q.box(0,1.683,.069,w,1.235,.092,0x9e4730,wood)
 for(let s of [-1,1])q.box(s*(w/2-.012),1.641,.133,.048,1.367,.206,copper,metal)
 for(let i=0;i<4;i++)q.box(0,1.039+i*.397,.137,w-.007,.041,.221,walnut,wood)
 if(l!==2)return
 for(let i=0;i<3;i++)for(let k=0;k<8;k++){
  let c=i===2||k>3?ivory:0xf2bd85,p=q.sub((k-3.5)*.192,.179)
  p.box(0,1.206+i*.397,0,.174,.293,.133,c,M.FABRIC)
  p.front(0,1.206+i*.397,.071,.087,.188,k<4?scarlet:0xf3e3cb)
  if(i===0&&k<4)sign(p,0,1.181,.075,.077,.052,'TEA',paper,'Sans',680)
 }
}
function stand(q,l,index){
 q.pole(0,0,0,.024,.188,copper,metal,.176,11)
 q.pole(0,0,.019,.687,.022,copper,metal)
 q.pole(0,0,.691,.053,.227,walnut,wood,.232,14)
 q.pole(0,0,.743,.019,.226,0x433429,stone,.225,13)
 if(index>0){
  const u=q.sub(0,-.406,1.209)
  u.pole(0,0,.013,.413,.21,ivory,M.FABRIC,.212,11)
  u.pole(0,0,.042,.036,.217,copper,metal,.216,11)
  u.pole(0,0,.425,.064,.257,cream,M.FABRIC,.247,11)
  for(let i=0;i<8;i++){
   let t=u.sub(0,0,(i-3.5)*.342)
   t.box(0,.617,-.23,.092,.315,.082,bone,M.FABRIC)
   if(l===2)t.box(0,.687,-.279,.102,.026,.038,copper,metal)
  }
 }
}
function teaRoom(q,l){
 const w=3.111,t=3.177,d=11.217,r=q.sub(0,-.015,0,.163)
 room(r,w,t,d,0xffeed7,0x9e5c40,0xfde8ce,0)
 if(!l)return
 // Inset wall niches, long orange bench, square floor tiles set on
 // the bias and a short opening to the side of the cash counter.
 const a=r.sub(-w*.5,-3.398,-pi/2)
 a.box(0,.313,.017,6.713,.619,.1,0xb46039,wood)
 a.box(-.685,.296,.285,4.459,.333,.437,terracotta,M.FABRIC)
 a.box(-.685,.637,.136,4.458,.455,.163,0xcc572d,M.FABRIC)
 a.box(-.685,.113,.303,4.422,.039,.399,0xffd19d,M.GLOW)
 for(let i=0;i<3;i++)sign(a,(i-1)*2.213,1.722,.029,1.557,.818,mural(),i===2?0xefd0a8:paper)
 const b=r.sub(w*.5,-3.398,pi/2)
 b.box(0,.449,.019,6.713,.893,.095,0xa44930,wood)
 b.box(0,.898,.081,6.73,.059,.117,cream,stone)
 for(let j=0;j<3;j++){
  boxes(b.sub(-2.156+2.157*j,0),l,j)
  stand(r.sub(-.894,-1.142-1.504*j),l,0)
  stand(r.sub(.965,-1.387-1.511*j),l,1)
 }
 const c=r.sub(.378,-6.018)
 c.box(0,.495,0,2.232,.975,.651,walnut,wood)
 c.box(0,.991,0,2.239,.086,.693,cream,stone)
 c.box(0,.966,.348,2.247,.036,.057,0xffd398,M.GLOW)
 for(let i=0;i<5;i++){
  let p=c.sub((i-2)*.429,.332)
  p.box(0,.489,.013,.008,.761,.028,copper,metal)
  if(i===4)continue
  p.beam([.022,.684,.021],[.412,.298,.021],.015,.018,copper,metal)
  p.beam([.022,.298,.032],[.412,.684,.032],.011,.018,copper,metal)
 }
 c.box(0,2.632,0,2.319,.513,.464,0xfce8c1,M.GLOW)
 for(let Y of [2.373,2.711,2.888])c.box(0,Y,.244,2.344,.039,.023,copper,metal)
 sign(c,0,2.529,.239,.646,.107,'CASHIER',walnut,'Sans',681,5)
 tablet(c,.316,.119,1.031,l)
 for(let j=-1;j<=1;j++){
  let p=c.sub(-.794+j*.197,.143)
  p.pole(0,0,1.026,.216,.054,cream,M.FABRIC,.082,8)
  p.pole(0,0,1.235,.019,.084,copper,metal,.08,8)
 }
 if(l<2)return
 for(let i=0;i<7;i++)for(let s of [-1,1]){
  const z=-.63-.765*i
  r.pole(s*.776,z,3.145,.048,.062,0xfff3d7,M.GLOW,.072,8)
 }
 const menu=pic('328 tea menu',226,154,(g,w,h)=>{
  g.fillStyle='#9b3626';g.fillRect(0,0,w,h)
  for(let [j,s]of ['FRUIT TEA','Mango','Milk Tea','Fresh Lemon'].entries())
   textFit(g,s,w*.5,24+j*34,w-20,j===0?23:17,'Sans',660,'#fff1d2',8)
 })
 for(let j=-1;j<=1;j++)sign(b,j*.668-4.293,2.057,.083,.647,.444,menu)
 for(let j=0;j<19;j++)for(let i=-4;i<=4;i++){
  const p=r.sub(i*.321,-.189-j*.323,pi/4)
  p.flat(0,.003,0,.197,.197,0x7b432e,stone)
  p.flat(0,.005,0,.079,.079,0xd79662,stone)
 }
}
export function teaShop(f,l,segmental){
 const u=8.94,w=2.86,d=teaRecess
 f.box(7.315,2.819,-d/2,.39,5.638,d,grey,M.STUCCO)
 f.box(10.72,2.821,-d/2,.70,5.642,d,grey,M.STUCCO)
 let q=segmental(f,u,w,2.963,.254,5.622,d,grey,silver,l)
 archBand(f,u,3.033,.064,3.443,.327,.164,0xa4a6a9,M.STUCCO,l)
 q.flat(0,.165,d*.5,w,d,0x676565,stone)
 for(let s of [-1,1]){
  const v=q.sub(s*1.425,d*.5,s*pi/2)
  for(let i=0;i<8;i++)v.front(0,.333+i*.352,.008,d,.338,slate,stone)
 }
 teaRoom(q,l)
 const C=0xb7b8b4
 entry(q,-.949,.025,.941,2.965,C,l,'328',false,2.323)
 glazing(q,.477,1.886,.17,2.973,2,C,l,0,2.323,.043,.514)
 q.box(0,.193,.041,w,.089,.099,steel,metal)
 q.box(0,2.984,.016,w,.061,.098,silver,metal)
 for(let i=-1;i<=1;i++){
  const a=q.sub(.952*i,-.107)
  a.front(0,.525,0,.939,.723,0xc64326,M.FABRIC)
  if(i<0)a.front(0,1.571,0,.935,1.512,0xad3423,M.FABRIC)
  if(i>0)a.front(0,1.69,0,.938,1.263,0xe3642a,M.FABRIC)
  a.front(0,2.637,0,.938,.629,0xb34223,M.FABRIC)
 }
 sign(q,-.955,1.621,-.086,.781,1.121,teaPaper())
 sign(q,.474,2.636,-.083,1.762,.266,tea,paper,'Sans',771,2)
 sign(q,.931,.621,-.094,.78,.218,'COMING SOON',paper,'Sans',713,4)
 if(l){
  const uv=pic('328 tea figure',159,251,(g,w,h)=>cutPaper(g,w*.5,h*.5,1.224))
  sign(q,.853,1.416,-.073,.943,1.397,uv)
  const v=q.sub(0,0)
  v.front(0,3.052,.013,2.211,.091,metalFrame,metal)
  for(let s of [-1,1]){
   v.box(.481*s,3.04,.005,.043,.239,.085,silver,metal)
   v.pole(1.136*s,.321,2.855,.157,.042,iron,metal)
  }
 }
}
