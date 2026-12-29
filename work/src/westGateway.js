import {steaming} from './kettle.js'
import {Frame,segment,edge} from './mesh.js'
import {pi,cos,sin,atan2,hypot,min,max,abs,round,ceil,tint,blend,rng,M,cream,gold,coal,rail,hex} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {shell,pane,door,course,archBand,reveal,shade,blade,barnLamp,tiles,canopy,silver,iron,paper,bronze} from './millwork.js'
import {bush,pots,bed,tuft,gardenTree} from './garden.js'

import {glazing,glass,entry,tracklights,room,counter,tablet} from './display.js'

import {perimeter,cap,grating,strip} from './westJoinery.js'

import {roadBike,mountain,cityBike} from './roadbike.js'
// 101 Lytton Avenue. The raw roof trace includes several metres of
// parallax at Alma. Use the lot on its own axes and keep the drive-through,
// portico, public walk and separate shop entrances open.
const west=-161.448,east=-127.486,north=-212.413,south=-155.036
const rear=-146.881,backZ=-181.875,cornerX=-153.481,cornerZ=-163.539
const grid=(cornerZ-north)/5
const door365=cornerZ-1.5*grid,drive=north+1.5*grid
const chalk=0xeee4d5,brushed=0xa8a6a1,satin=0xc5c2b9,shadow=0x454540,slate=0x2f3839
const blue=0x4f7d80,deep=0x334f4d,timber=0xb07552,sienna=0x855e49,corn=0xeee6d9
const red=0xab1d29,black=0x232629,teal=0x438c73
const plinth=.147
const coupaX=-147.128,teaX=-134.498
const bayWidth=11.214
function panel(q,w,lo,hi,l,c=chalk,z=0,d=.254){
 const h=hi-lo
 q.box(0,(lo+hi)/2,z-d/2,w,h,d,c,M.MATTE)
 if(l){
  const nx=round(w/1.47),ny=round(h/1.623)
  const cut=tint(c,.708)
  for(let j=1;j<nx;j++)q.front((j/nx-.5)*w,lo+h/2,z+.006,.013,h,cut,M.METAL)
  for(let j=1;j<ny;j++)q.front(0,lo+j*h/ny,z+.007,w,.013,cut,M.METAL)
 }
}
function steelRoof(q,w,l,z,d=.942){
 q.box(0,3.173,z,w,.146,d,brushed,M.METAL)
 q.box(0,3.093,z,w-.088,.022,d-.086,0x6f7070,M.METAL)
 if(!l)return
 let n=round(w/1.151)
 for(let i=0;i<n;i++){
  let x=(i/n-.5)*w
  q.box(x,3.164,z,.011,.165,d+.009,satin,M.METAL)
  q.box(x+w/(2*n),3.074,z,.157,.024,.157,0xfff3cf,M.GLOW)
 }
}
function shadeRail(q,w,y,l){
 q.box(0,y,.537,w,.054,1.035,0x5a6263,M.METAL)
 q.box(0,y+.009,1.072,w,.076,.083,silver,M.METAL)
 if(l){
  let n=round(w/1.42)
  for(let j=0;j<=n;j++){
   const x=(j/n-.5)*w
   q.box(x,y-.043,.547,.045,.041,1.202,0x32373a,M.METAL)
   if(l===2)q.pipe([x,y+.338,.14],[x,y+.041,.969],.014,iron,M.METAL,.014,5)
  }
 }
}
function terra(q,w,lo,hi,z,l){
 q.box(0,(lo+hi)/2,z-.08,w,hi-lo,.159,timber,M.STUCCO)
 if(l){
  let n=round((hi-lo)/.156)
  for(let i=1;i<n;i++)q.front(0,lo+(hi-lo)*i/n,z+.007,w,.015,sienna)
  for(let i=1;i<4;i++)q.front(w*(i*.25-.5),(lo+hi)/2,z+.006,.011,hi-lo,sienna)
 }
}
function upperStrip(q,w,lo,hi,n,l,c=deep){
 const y=(lo+hi)/2
 q.box(0,y,-.282,w,hi-lo,.264,c,M.METAL)
 pane(q,0,w-.067,lo+.037,hi-.116,n,slate,23,l,-.113,0,.043,0x8eacaa)
 q.front(0,lo+.364,-.021,w-.069,.653,0x446d64,M.GLASS)
 if(l){
  for(let j=0;j<=n;j++)q.front((j/n-.5)*w,lo+.352,.009,.027,.688,slate,M.METAL)
  shadeRail(q,w-.133,hi-.549,l)
 }
}
function slabFrame(q,w,y,l,c=chalk,h=.981){
 panel(q,w,y,y+h,l,c,.079,.672)
 q.box(0,y+.021,.089,w,.067,.132,silver,M.METAL)
 if(l)for(let j=1;j<6;j++)q.front(0,y+h*j/6,.102,w,.026,tint(c,.724),M.METAL)
}
function parapet(q,w,l){
 slabFrame(q,w,14.431,l,chalk,.918)
 q.box(0,15.411,.016,w,.178,.401,silver,M.METAL)
 q.front(0,15.953,-.061,w,1.039,0x759898,M.GLASS)
 q.box(0,16.49,-.043,w,.033,.063,silver,M.METAL)
 if(l){
  for(let j=0,n=round(w/1.746);j<=n;j++)q.box((j/n-.5)*w,15.968,-.027,.033,1.08,.053,silver,M.METAL)
 }
}
// The blue stair tower is a freestanding second skin. The corners run
// past the glass and terminate below the metal fins at the top.
function corporate(q,y,z,w){
 const t=pic('west/gateway-office',242,81,(c,W,H)=>{
  textFit(c,'amazon',W*.493,28,W*.964,42,'Sans',780,-4)
  c.strokeStyle='#e9ab40';c.lineWidth=5;c.beginPath();c.moveTo(43,55)
  c.quadraticCurveTo(119,95,204,54);c.stroke()
  c.fillStyle='#e9ab40';c.beginPath();c.moveTo(190,50);c.lineTo(212,48);c.lineTo(205,67);c.lineTo(202,56);c.fill()
 })
 sign(q,0,y,z,w,w*.334,t,paper,'Sans',700,0,true)
}
function tower(q,w,l,main){
 const h=19.356,gap=w-2.244
 const p=q.sub(0,-.835)
 for(let s of [-1,1]){
  let a=q.sub(s*(w/2-.561),0)
  if(!(main&&s===1))panel(a,1.122,0,h,l,chalk,0,1.122)
  if(l)a.front(-s*.534,h/2,.011,.031,h,0xc4b5a4,M.METAL)
 }
 const v=q.sub(0,-.082)
 v.box(0,12.83,-.623,gap,13.156,.391,blue,M.METAL)
 for(let j=0;j<4;j++){
  let y=6.035+j*3.197
  pane(v,0,gap,y,y+3.147,5,slate,23,l,-.315,y+2.296,.044,j===3?0x528c95:0x89afb6)
  v.front(0,y+.264,-.231,gap,.447,0x27595d,M.GLASS)
 }
 // Individual laminated panels and the shallow pressed-metal brows
 // keep the vertical reveal visible at eye level.
 for(let j=0;j<=6;j++){
  let x=(j/6-.5)*gap
  q.box(x,12.917,.112,.066,13.599,.188,0x304b50,M.METAL)
  if(j<6)glass(q,x+gap/12,gap/6-.049,6.164,18.938,.181,.77)
  if(l)for(let y of [6.282,7.779,9.491,11.03,12.778,14.308,16.011,17.495,19.018]){
   q.box(x,y,.229,.21,.065,.083,0x88a5a3,M.METAL)
   if(l===2)q.disk(x,y,.277,.019,.021,silver,M.CHROME,7)
  }
 }
 for(let y of [6.19,9.371,12.641,15.831,18.968])q.box(0,y,.087,gap,.066,.203,0x37707b,M.METAL)
 q.box(0,18.694,.452,gap+.384,.124,1.15,satin,M.METAL)
 q.box(0,6.148,-.247,gap,.125,1.283,slate,M.METAL)
 q.front(0,19.579,.063,gap,1.118,0x669699,M.GLASS)
 for(let i=0;i<=3;i++)q.box((i/3-.5)*gap,19.572,.126,.082,1.181,.163,silver,M.METAL)
 corporate(q,17.337,.313,3.733)
 corporate(q,3.763,.234,3.363)
 if(main){
  entry(p,0,0,2.389,3.077,slate,l,'101',true,2.498)
  for(let s of [-1,1])glazing(p,s*(gap+2.389)/4,(gap-2.389)/2,.196,3.077,1,slate,l)
 }else{
  glazing(p,0,gap,plinth,3.077,4,slate,l,0,2.614)
 }
 glazing(p,0,gap,3.147,6.128,4,slate,l,0,4.91,.054,.51)
 steelRoof(q,gap+.417,l,.208,2.196)
 if(l){
  p.box(0,.184,.34,gap,.066,.676,0x8e8676,M.STONE)
  for(let x of [-2.143,-1.257,1.257,2.143])p.front(x,1.121,.056,.58,.021,paper)
 }
}
function lobby(b,l){
 const q=new Frame(b,(west+cornerX)/2,(south+cornerZ)/2)
 const w=cornerX-west,d=south-cornerZ
 q.box(0,.063,0,w,.177,d,0x9d9284,M.STONE)
 q.box(0,6.095,0,w,.161,d,satin,M.METAL)
 q.box(0,12.835,0,w-.671,12.758,d-.671,0x879698,M.STONE)
 q.box(0,19.217,0,w,.274,d,0xafaba3,M.METAL)
 q.box(0,3.138,-d/2+.05,w,6.036,.137,0xcaab86,M.PLANK)
 q.box(w/2-.078,3.143,0,.167,6.041,d,0xcfb996,M.PLANK)
 const westView=new Frame(b,west,q.z,pi/2)
 const southView=new Frame(b,q.x,south)
 tower(westView,d,l,true)
 tower(southView,w,l,false)
 q.box(w/2-.242,17.121,0,.508,4.417,d-.377,chalk,M.STONE)
 q.box(0,17.133,-d/2+.258,w-.497,4.432,.508,chalk,M.STONE)
 if(l){
  counter(q.sub(.48,-1.571,-.32),3.372,1.188,.759,0xb08354,0xe7ddd1)
  q.box(-.432,2.993,-d*.5+.158,4.517,.629,.113,0x405f51,M.METAL)
  for(let i=-3;i<=3;i++)q.box(i*.88,5.991,.078,.041,.042,5.271,0xffedc5,M.GLOW)
  for(let j=0;j<4;j++){
   let p=q.sub(.243+j*.637,.619)
   p.box(0,.669,0,.178,1.093,1.497,0x545b58,M.METAL)
   p.box(0,1.25,0,.179,.124,1.513,silver,M.METAL)
   p.box(0,1.322,.501,.147,.026,.293,deep,M.GLASS)
  }
 }
}


// The driveway is the second of five bays, leaving a smaller office
// wing on its north side. The visitor center and the bike annex follow.
const opening=grid-1.477
function bikeShop(p,l){
 const w=opening,d=1.861,half=(w-d)/2
 const green=0x5bb795,word=0x303339
 room(p,w,3.116,7.925,0xc4c5bb,0x7d7b74,0xc8c9c6,plinth)
 entry(p,0,0,d,3.039,slate,l,'365',true,2.526)
 for(let s of [-1,1]){
  let a=p.sub(s*(d/2+half/2),0)
  glazing(a,0,half,plinth,3.078,3,shadow,l,0,0,.049,.338)
  a.front(0,2.145,.062,half-.056,.833,green,M.MATTE)
  for(let [j,t]of ['e-bike','annex'].entries()){
   let x=(j-.5)*half*.5
   sign(a,x,2.239,.073,half*.479,.429,t,j?word:paper,'Sans',600,-6)
   if(l)sign(a,x,1.896,.074,half*.431,.111,j?'www.paloaltobicycles.com':'Sales & Rentals',j?paper:word,'Sans',600,1)
  }
  a.front(0,2.147,.082,.039,.858,slate,M.METAL)
  if(l){
   let h=p.sub(s*.463,.061)
   for(let i of [-1,1])h.ring(i*.078,1.532,0,.062,.062,.016,paper,M.MATTE,14,0,2*pi)
   h.beam([.061,1.544,.003],[-.011,1.611,.003],.018,.019,paper,M.MATTE)
   h.beam([-.078,1.544,.003],[-.018,1.601,.003],.018,.019,paper,M.MATTE)
  }
 }
 if(!l)return
 tracklights(p,0,-1.305,2.967,6.52,7,l)
 counter(p.sub(1.379,-5.873),3.361,1.129,.784,0x726151,0x9f9786)
 tablet(p,1.093,-5.843,1.136,l)
 let g=p.sub(-2.996,-3.031,pi/2)
 if(l===2)for(let j=0;j<3;j++)roadBike(g.sub(j*.077,j*.788,.119,plinth),1,j===0?mountain:cityBike,j,[0x347c8b,0xb54931,0xd8ccaf][j])
 for(let j of [-1,1]){
  let a=p.sub(3.887,-3.23,pi/2)
  a.box(0,1.67+j*.349,.036,4.518,.057,.498,0x907057,M.PLANK)
  for(let t=-3;t<=3;t++){
   let u=t*.583
   a.ball(u,1.866+j*.349,.01,.166,[0x4c655b,0xe3dbce,0x437294,0x974130][(t+4)%4],M.METAL,.125,.162,6)
   a.box(u,1.776+j*.349,-.006,.273,.033,.34,black,M.METAL)
  }
 }
 for(let s of [-1,1]){
  let q=p.sub(s*2.541,.918,s<0?.197:-.25)
  q.box(0,.178,0,.864,.073,.462,0x303632,M.METAL)
  q.pipe([-.354,.179,0],[-.215,.471,0],.033,iron,M.METAL)
  q.pipe([.371,.179,0],[.193,.472,0],.031,iron,M.METAL)
  q.box(0,.447,.01,.634,.081,.114,iron,M.METAL)
  let f=q.sub(0,0,0,.393)
  roadBike(f,l,s<0?cityBike:mountain,s<0?4:1,s<0?0xf3ece0:0xcf452a)
  f.beam([-.081,.281,0],[.397,s<0?.716:.637,0],.142,.103,s<0?0xeee9da:0xc93c29,M.METAL)
  f.beam([-.078,.351,.058],[.327,s<0?.704:.595,.058],.047,.016,black,M.METAL)
  f.pipe([-.11,.283,-.071],[-.11,.283,.084],.112,black,M.METAL,.113,11)
  if(s>0){
   f.box(-.507,.683,.121,.317,.391,.159,0xd27a34,M.FABRIC)
   f.box(-.514,.799,.18,.323,.086,.109,0xab522b,M.PLANK)
  }
 }
 // A narrow feather flag, supported by a bent spar and a weighted foot.
 let a=p.sub(3.828,1.478,.44)
 a.box(0,.178,0,.39,.071,.417,black,M.METAL)
 a.pole(-.229,0,.185,2.375,.023,slate,M.METAL)
 for(let j=0;j<8;j++){
  let t=j/8,T=(j+1)/8
  const b=j=>a.p(.306-.53*j,2.783-.205*j*j,.001)
  a.b.quad(a.p(.306-.53*T,.304,0),a.p(.306-.53*t,.304,0),b(t),b(T),j<6?green:slate,M.FABRIC)
 }
 sign(a,0,1.492,.021,.376,2.013,pic('west/gateway-bike-flag',62,241,(c,W,H)=>{
  c.translate(W/2,H/2);c.rotate(-pi/2);textFit(c,'e-bike annex',0,0,218,32,'Sans',700)
 }),paper)
}
function visitorCenter(p,l){
 room(p,opening,3.146,6.389,0xece7da,0xb6a183,paper,plinth)
 entry(p,2.447,0,1.264,3.031,shadow,l,'355',false,2.393)
 glazing(p,-1.147,5.908,plinth,3.06,4,shadow,l,0,2.467)
 glazing(p,3.636,1.052,plinth,3.06,1,shadow,l,0,2.467)
 const v=p.sub(-1.267,-4.98)
 counter(v,4.264,1.114,.778,0x795741,0xcaaa87)
 v.box(0,1.906,-.942,4.331,.998,.253,0x355668,M.METAL)
 sign(v,0,2.036,-.806,3.731,.313,'PALO ALTO',paper,'Sans',570,7)
 sign(v,0,1.703,-.803,3.822,.114,'CHAMBER OF COMMERCE',paper,'Sans',620,4)
 if(!l)return
 tracklights(p,0,-.829,2.941,6.57,5,l)
 for(let j=0;j<4;j++){
  const b=p.sub(-3.491+j*.717,-.826)
  for(let i=0;i<3;i++){
   let y=.323+i*.383,z=i*-.184
   b.box(0,y,z,.698,.341,.199,0x705949,M.PLANK)
   for(let a=0;a<3;a++){
    let c=[0x708a45,0xab742e,0x448589,0x678dc2][(j+i+a)%4]
    b.box((a-1)*.211,y+.196,z+.057,.196,.27,.043,c,M.MATTE)
    b.front((a-1)*.211,y+.239,z+.084,.143,.023,cream,M.MATTE)
   }
  }
 }
 sign(p,2.458,1.821,.072,1.091,.193,'VISITOR CENTER',paper,'Narrow',700)
 for(let x of [-2.351,-.286])tablet(v,x*.676,0,1.119,l)
}
function driveBay(q,l){
 const d=rear-west,v=q.sub(0,-d/2),w=opening
 v.box(0,.073,0,w,.149,d,0xa9a49a,M.CONCRETE)
 v.box(0,3.099,0,w,.254,d,0x9b9184,M.STUCCO)
 for(let s of [-1,1]){
  let p=v.sub(s*w/2,0,s*pi/2)
  p.box(0,1.556,-.084,d,3.093,.155,0xd1c6b9,M.STUCCO)
  p.box(0,.298,.027,d,.333,.074,0x837a68,M.CONCRETE)
  if(l){
   for(let x of [-4.6,-2.316,.117,2.749,4.746])p.front(x,1.743,.014,.015,2.434,0xa39487,M.STUCCO)
   for(let z of [-5.336,5.771]){
    v.pole(s*3.773,z,.121,1.008,.065,0xf5b323,M.METAL)
    v.pole(s*3.773,z,.932,.147,.068,0xfff3de,M.METAL)
   }
   v.box(s*2.16,2.926,0,.118,.117,d-.763,0x6d706b,M.METAL)
   for(let z of [-4.413,.639,4.768])v.box(s*2.16,2.856,z,.114,.043,1.317,0xffe7b4,M.GLOW)
   v.flat(s*3.194,.156,0,.058,d-.319,paper,M.WHITELINE)
  }
 }
 q.box(0,2.897,-.162,3.466,.179,.122,0x383630,M.METAL)
 sign(q,0,2.896,-.092,2.899,.146,'101 LYTTON',paper,'Sans',600,7)
}
function westFace(b,l){
 const mid=(north+cornerZ)/2,w=cornerZ-north
 let q=new Frame(b,west,mid,pi/2)
 slabFrame(q,w,6.984,l)
 slabFrame(q,w,10.741,l)
 parapet(q,w,l)
 for(let y of [7.965,11.72])q.box(0,y+1.36,-.307,w,2.751,.652,deep,M.METAL)
 for(let j=0;j<5;j++){
  let p=q.sub((j-2)*grid,0)
  for(let h of [7.976,11.733])upperStrip(p.sub(0,.211),opening,h,h+2.692,5,l)
  let a=p.sub(0,-.806)
  terra(a,opening,3.096,4.722,.068,l)
  pane(a,0,opening,4.744,6.992,5,slate,23,l,.05,0,.069,0x8d948b)
  steelRoof(p,grid-1.173,l,.278,2.374)
  if(j===1)driveBay(p,l)
  if(j===2)visitorCenter(a,l)
  if(j===3)bikeShop(a,l)
  if(j===0||j===4){
   glazing(a,0,opening,plinth,3.076,5,shadow,l)
   room(a,opening,3.121,6.115,0xc8b5a0,0x796755,0xdbd6cd,plinth)
   if(j===4){
    const v=a.sub(0,-2.565)
    v.beam([2.371,.161,0],[-2.141,2.933,0],.234,1.856,0xc6c0b6,M.CONCRETE)
    for(let i=0;i<16&&l;i++)v.box(2.371-i*.279,.167+i*.176,0,.281,.17,1.847,0xaca698,M.CONCRETE)
    v.beam([2.336,1.175,.906],[-2.141,3.944,.906],.051,.054,silver,M.METAL)
   }else{
    for(let x of [-2.631,.024,2.651]){
     a.box(x,.984,-2.739,1.265,1.647,.774,silver,M.METAL)
     a.front(x,1.316,-2.345,1.021,.67,slate,M.FENCE)
    }
   }
  }
 }
 for(let i=0;i<=5;i++){
  let a=q.sub((i-2.5)*grid,0)
  panel(a,1.478,.018,7.155,l,0xb4b4af,0,1.097)
 }
}


// The south cafe has the two pairs of red tables under the windows,
// another pair under folding parasols at the kerb, and two end seats.
function latte(q,l,k){
 q.pole(0,0,.779,.126,.036,k?0xe1d5ba:paper,M.MATTE,.051,8)
 q.pole(0,0,.911,.013,.051,k?0x74764a:0x68402d,M.MATTE,.051,8)
 if(l===2)steaming(q,0,.925,0,.727)
 if(l===2){
  q.pole(0,0,.919,.006,.037,k?0x9bc260:0xd5b08b,M.MATTE,.037,8)
  q.box(.053,.853,0,.026,.056,.023,paper,M.MATTE)
 }
}
function pair(p,n,l,dine){
 if(!dine){
  let w=n===0||n===3?.652:.731
  p.box(0,.741,0,w,.079,.683,black,M.METAL)
  p.box(0,.774,0,w-.035,.015,.658,slate,M.MATTE)
  p.pole(0,0,.071,.656,.042,slate,M.METAL)
  p.pole(0,0,.014,.064,.221,slate,M.METAL,.174)
 }
 for(let s of [-1,1]){
  const u=p.sub(s*.611,0,s*pi/2),has=n===1||n===3&&s===1||n===4||n===6&&s<0
  if(dine){
   if(has)dine(u,20+(n*2+(s>0?1:0))%15)
   continue
  }
  u.box(0,.461,0,.423,.051,.413,red,M.METAL)
  u.box(0,.742,-.205,.411,.177,.046,red,M.METAL)
  if(l){
   for(let i of [-1,1]){
    u.box(i*.193,.424,-.198,.026,.819,.026,red,M.METAL)
    u.box(i*.194,.234,.174,.024,.438,.024,red,M.METAL)
    u.box(i*.192,.654,-.021,.026,.029,.387,red,M.METAL)
    u.box(i*.192,.549,.145,.026,.218,.027,red,M.METAL)
   }
   p.box(s*.157,.783,.034,.209,.009,.261,0xe1d7bb,M.MATTE)
   p.flat(s*.157,.789,-.043,.171,.062,red)
   if(has)latte(p.sub(s*.159,.146),l,s===1&&n===3)
  }
 }
}
function umbrella(p,l){
 p.box(0,.026,0,.525,.051,.502,slate,M.METAL)
 p.pole(0,0,.046,2.146,.031,silver,M.METAL)
 p.pole(0,0,1.012,1.188,.176,red,M.FABRIC,.082,9)
 p.pole(0,0,2.201,.152,.083,0xdc3340,M.FABRIC,.013,9)
 p.pole(0,0,2.339,.097,.028,slate,M.METAL)
 p.pole(0,0,1.466,.071,.155,0x781723,M.FABRIC)
 if(l)for(let j=0;j<5;j++){
  let x=cos(j*1.257),z=sin(j*1.257)
  p.pipe([x*.167,.996,z*.168],[x*.065,2.224,z*.065],.023,j%2?red:0xc12029,M.FABRIC,.013,6)
 }
}
const tables=[[-152.812,-155.454,pi/2],[-148.112,-155.67,0],[-145.741,-155.67,0],[-141.41,-155.44,pi/2],
 [-148.587,-150.553,pi/2],[-145.211,-150.54,pi/2],[-147.354,-159.203,0]]
function coupaStreet(b,l,g,dine){
 for(let [i,[x,z,a]]of tables.entries()){
  let q=new Frame(b,x,z,a,plinth)
  if(g){g.rect(q,0,0,1.761,.694);continue}
  pair(q,i,l,dine)
 }
 if(dine)return
 const q=new Frame(b)
 for(let [x,z]of [[-149.365,-150.393],[-146.063,-150.351]]){
  if(g)g.post(q,x,z,.241)
  else umbrella(new Frame(b,x,z,0,plinth),l)
 }
 for(let [x,z,a]of [[-152.031,-155.124,.51],[-142.169,-155.192,-.539]]){
  let q=new Frame(b,x,z,a,plinth)
  if(g){g.rect(q,0,0,.486,.51);continue}
  q.box(0,.031,0,.413,.063,.449,black,M.METAL)
  q.pole(0,0,.053,1.013,.027,black,M.METAL)
  q.beam([0,.956,.192],[0,1.211,-.131],.064,.518,black,M.METAL)
  q.beam([0,.987,.23],[0,1.226,-.086],.014,.456,paper,M.MATTE)
  if(l)for(let k=0;k<6;k++)q.box(0,1.032+.031*k,.202-.039*k,.321,.009,.015,slate,M.MATTE)
 }
}
function coupa(q,l){
 const w=bayWidth,u=w/2
 room(q,w,3.147,7.517,0xc1a07f,0x805c43,0x4c413d,plinth)
 for(let s of [-1,1]){
  let v=q.sub(s*4.181,0)
  entry(v,0,0,1.196,3.121,shadow,l,s<0?'111':'',false,2.506)
  glazing(q,s*5.152,.849,plinth,3.103,1,slate,l)
  sign(v,0,1.616,.073,.478,.201,'Coupa',cream,'Script',500)
 }
 glazing(q,0,7.141,plinth,3.103,5,slate,l)
 sign(q,-.469,1.97,.093,3.746,.664,'Coupa Cafe',paper,'Script',500,2)
 for(let i=0;i<2;i++)sign(q,2.737,2.239-i*.181,.092,1.007,.168,i?'COFFEE':'ROASTED',paper,'Narrow',620,3)
 let v=q.sub(.86,-4.793)
 counter(v,6.017,1.145,.853,0x5b382b,0x302f2b)
 v.front(0,.738,.454,5.948,.513,0xaa3023,M.TILE)
 if(!l)return
 for(let j=-2;j<=2;j++){
  const x=j*1.242
  q.box(x,2.291,-7.143,1.179,.946,.083,black,M.METAL)
  q.front(x,2.579,-7.087,.683,.058,cream,M.MATTE)
  for(let i=0;i<6;i++)q.front(x,2.411-i*.078,-7.091,i%2?.872:.653,.024,paper,M.MATTE)
  q.pole(x,-3.498,2.521,.677,.013,iron,M.METAL)
  q.pole(x,-3.498,2.342,.221,.167,red,M.METAL,.048,11)
  q.pole(x,-3.498,2.322,.031,.147,0xffddae,M.GLOW)
 }
 v.box(-1.579,1.439,-.03,1.209,.576,.565,0x903329,M.METAL)
 v.box(-1.579,1.652,-.03,1.223,.096,.625,silver,M.CHROME)
 for(let x of [-1.996,-1.754,-1.492,-1.246])v.pole(x,0,1.731,.148,.076,paper,M.MATTE)
 tablet(v,1.521,.177,1.174,l)
 tracklights(q,0,-6.052,2.981,9.043,8,l)
 let c=q.sub(-4.101,-3.382,pi/2)
 counter(c,3.617,1.097,.721,0x745342,black)
 c.box(0,1.597,0,3.569,.049,.731,silver,M.CHROME)
 glass(c,0,3.518,1.104,1.618,.354,.21)
 for(let j=-5;j<=5;j++)c.ball(.288*j,1.211,.144,.091,j%2?0x9e5c35:0xc18a47,M.MATTE,.093,.119,6)
}
function teaMark(){
 return pic('west/tea-blade',177,186,(c,w,h)=>{
  c.fillStyle='#fff'
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){
   c.save();c.translate(j?115:62,23+28*i)
   c.rotate((j?1:-1)*.53)
   c.beginPath();c.ellipse(0,0,23,11,0,0,pi*2);c.fill()
   c.restore()
  }
  textFit(c,'rikyū',89,137,154,59,'Fraunces',450,-4)
 })
}
function rikyu(q,l){
 const w=bayWidth
 room(q,w,3.117,7.318,0xe6dfcf,0xa29c8e,0xf0eadd,plinth)
 const trim=0x959087,oak=0xccb087,stone=0x547561
 for(let s of [-1,1]){
  glazing(q,s*3.239,4.711,plinth,3.083,3,trim,l,0,0,.052,.343)
  let x=s*.483
  q.disk(x,1.508,.076,.064,.064,0xe6b14d,M.MATTE,13)
 }
 entry(q,0,0,1.789,3.096,trim,l,'121',true,2.578)
 blade(q,-2.932,2.599,-.023,2.471,.768,.789,0x314b41,teaMark(),paper,l)
 let v=q.sub(2.476,-3.923,pi/2)
 counter(v,5.538,1.167,1.071,stone,stone,M.TRAVERTINE)
 v.box(2.467,1.007,-.69,.597,.291,.414,stone,M.STONE)
 v.front(0,.67,.538,5.492,.86,0x53755c,M.TRAVERTINE)
 counter(q.sub(-1.527,-6.988),5.431,.497,.612,0xb8aa92,0x687761)
 q.box(-1.527,.683,-7.198,5.436,.537,.207,0x71846a,M.FABRIC)
 counter(q.sub(-3.779,-1.093),2.326,.942,.843,oak,0xdccabb)
 if(!l)return
 for(let i=-5;i<=5;i++)v.front(i*.437,.661,.546,.016,.911,0x708571,M.STONE)
 tablet(v,1.566,.163,1.182,l)
 for(let j=0;j<2;j++){
  q.box(-1.706,1.807+j*.582,-7.15,6.589,.047,.336,oak,M.PLANK)
  for(let i=-5;i<=5;i++)q.box(i*.47-1.662,2.011+j*.582,-7.117,.284,.343,.17,0xe6dfd3,M.MATTE)
 }
 for(let x of [-4.169,-1.936,.271]){
  q.pole(x,-7.048,2.394,.196,.105,0xccb996,M.STONE,.127)
  for(let k=0;k<5;k++)q.ball(x+sin(k*2)*.107,2.352-k*.117,-6.938,.114,0x627349,M.SHRUB,.153,.091,6)
 }
 for(let x of [-2.888,-.736,.961]){
  q.pole(x,-5.922,.158,.716,.029,slate,M.METAL)
  q.pole(x,-5.922,.846,.051,.374,oak,M.PLANK,.374,11)
  latte(q.sub(x,-5.923,0,.109),l,1)
 }
 for(let j=0;j<3;j++)tracklights(q,-.351,-1.793-j*2.133,2.961,6.97,6,l,satin)
 for(let i=0;i<4;i++){
  v.pole(-1.293+.356*i,.176,1.183,.101,.067,0xcdc1a3,M.STONE,.082)
  v.pole(-1.293+.356*i,.176,1.285,.021,.068,0x829d46,M.MATTE)
 }
 let a=q.sub(5.131,-3.885,pi/2)
 counter(a,5.513,1.128,.764,oak,0xe7e3df)
 a.box(-.513,1.378,.074,1.031,.539,.544,silver,M.METAL)
 for(let i=-2;i<=2;i++)a.box(i*.986,2.187,.033,.936,.738,.063,cream,M.MATTE)
}


function southFace(b,l){
 const sh=cornerX+12.688
 for(let [x,X,cafe]of [[cornerX,sh,true],[sh,east,false]]){
  let w=X-x,p=new Frame(b,(x+X)/2,south),d=w/2,q=p.sub(0,-1.394)
  let opening=bayWidth
  for(let s of [-1,1]){
   let a=p.sub(s*(opening+w)/4,0)
   panel(a,(w-opening)/2,.013,cafe?7.171:15.377,l,chalk,0,1.57)
  }
  if(cafe)coupa(q,l)
  else rikyu(q,l)
  steelRoof(p,opening+.477,l,-.004,2.951)
  if(cafe){
   terra(q,opening,3.183,4.539,.143,l)
   pane(q,0,opening,4.56,7.005,7,shadow,23,l,.132,0,.053,0x97aba3)
   slabFrame(p,w,7.011,l)
   slabFrame(p,w,10.723,l)
   for(let y of [7.987,11.693]){
    p.box(0,y+1.378,-.302,w,2.751,.628,deep,M.METAL)
    upperStrip(p.sub(0,.211),opening,y,y+2.71,7,l)
   }
  }else{
   // The eastern wing is set in from the outer stone portal. Four
   // punched openings sit beneath a single band of tinted glazing.
   const step=opening/4
   terra(p,opening,3.161,11.186,-.279,l)
   for(let j=0;j<4;j++)for(let k of [0,1]){
    const u=p.sub((j-1.5)*step,0),lo=4.318+k*3.631
    pane(u,0,step-1.024,lo,lo+2.369,2,shadow,23,l,-.251,0,.041,0x898e86)
    for(let s of [-1,1])u.box(s*(step-1.029)/2,lo+1.186,-.154,.073,2.423,.262,sienna,M.PLANK)
    u.box(0,lo-.017,-.158,step-.941,.082,.247,brushed,M.METAL)
   }
   slabFrame(p,w,7.029,l)
   slabFrame(p,w,10.781,l)
   upperStrip(p.sub(0,-.183),opening,11.589,14.457,7,l)
  }
  parapet(p,w,l)
 }
}
function roofAndCourt(b,l){
 const q=new Frame(b)
 // L-shaped roof with a lower, open parking court at the back.
 b.poly([[west,north,west,south,east,south,east,backZ,rear,backZ,rear,north]],15.143,0xa49d91,M.GRAVEL)
 const rows=[
  [rear,north,west,north,true],
  [rear,backZ,rear,north,false],
  [east,backZ,rear,backZ,false],
  [east,south,east,backZ,false]
 ]
 for(let j=0;j<rows.length;j++){
  const [x,z,X,Z,few]=rows[j],a=segment(b,x,z,X,Z),w=a.len
  panel(a,w,3.091,15.351,l,0xc9bdae,-.014,.419)
  parapet(a,w,l)
  const n=few?1:j===1?4:2
  for(let k=0;k<n;k++){
   let d=w/n,p=a.sub((k+.5)*d-w/2,0)
   if(j===3&&k===0)continue
   for(let i=0;i<3;i++){
    const y=4.45+i*3.558
    strip(p,0,y,few?4.911:d-1.904,2.194,brushed,l,1.791,.047,0x98aaa0)
   }
  }
 }
 // Vertical faces of the court, including the opening into the drive.
 for(let [x,z,X,Z] of [[rear,north,west,north],[east,backZ,rear,backZ],[east,south,east,backZ],[rear,drive-opening/2,rear,north],[rear,backZ,rear,drive+opening/2]]){
  let f=segment(b,x,z,X,Z)
  panel(f,f.len,.021,3.147,l,0xb8b2a5,.008)
  if(l&&f.len>9){
   for(let j=0;j<3;j++)f.box((j-1)*.416,1.577,.084,.348,1.124,.161,0x75776f,M.METAL)
   if(X===rear&&x===rear)door(f,1.583,.148,1.293,2.363,slate,l,'',false,16,false,.657)
  }
 }
 // Inner returns below the northeast corner.
 q.box(-148.762,1.441,-182.629,3.453,2.869,18.365,0xa39e92,M.CONCRETE)
 q.box(-137.763,1.683,-173.243,20.229,3.21,2.14,0xa39e92,M.CONCRETE)
 q.box(-154.329,16.083,-192.083,6.703,1.89,21.471,satin,M.METAL)
 q.box(-137.445,16.114,-176.846,15.592,1.962,7.35,0x928b80,M.METAL)
 if(l){
  for(let j=0;j<12;j++){
   q.box(-154.539,15.317+j*.136,-192.35,6.988,.047,21.694,silver,M.METAL)
   q.box(-137.445,15.319+j*.139,-176.789,15.872,.051,7.681,silver,M.METAL)
  }
  for(let j=0;j<4;j++){
   q.pole(-154.153,-199.492+2.46*j,17.015,.244,1.147,0x606766,M.METAL,1.147,13)
  }
  const r=rng(1331)
  q.box(-139.481,15.477,-164.769,17.158,.721,1.327,0x988171,M.PLANK)
  for(let k=0;k<12;k++)bush(q,-147.221+k*1.352,15.799,-164.824,.968,r.b(.652,1.329),r.pick([0x688247,0x879147,0x445a31]),r,l)
 }
}
function street(b,l,g){
 const q=new Frame(b),r=rng(8024.3)
 if(!g){
  q.box(-162.849,.083,(north+south)/2,4.423,.13,south-north,0xbeb7a9,M.CONCRETE)
  q.box((east+west)/2,.071,-152.291,east-west,.152,8.738,0xbab6a9,M.CONCRETE)
  if(l)for(let j=0;j<16;j++)q.flat(west+j*2.231,.153,-152.364,.015,8.174,0x908b7e,M.METAL)
 }
 // Slender stem lights and the silver young-tree enclosures along Alma.
 for(let [x,z]of [[-164.104,-205.887],[-164.121,-192.485],[-164.121,-183.792],[-164.121,-172.566],[-164.124,-160.626],[-147.086,-150.182]]){
  if(g){g.disc(x,z,.126);continue}
  let a=q.sub(x,z)
  a.pole(0,0,plinth,4.365,.084,brushed,M.METAL,.051)
  a.pole(0,0,plinth,.22,.123,brushed,M.METAL,.078)
  a.pole(0,0,4.602,.096,.291,0xe8d9bc,M.GLOW,.362,12)
  a.pole(0,0,4.684,.079,.378,silver,M.METAL,.173,12)
  if(l)for(let i=0;i<3;i++)a.pipe([0,4.253,0],[.281*cos(i*2.094),4.667,.281*sin(i*2.094)],.021,silver,M.CHROME,.021,5)
 }
 for(let [x,z]of [[-164.606,-208.337],[-164.609,-194.092],[-164.55,-181.647],[-164.557,-169.991],[-164.547,-159.384]]){
  if(g){g.disc(x,z,.406);continue}
  let a=q.sub(x,z)
  a.pole(0,0,.143,.019,.49,0x785335,M.SOIL,.49)
  if(l){
   for(let i=0;i<9;i++)a.pole(.42*cos(i*.6981),.42*sin(i*.6981),.125,1.368,.014,silver,M.METAL,.014,5)
   for(let y of [.277,1.345])for(let i=0;i<9;i++)a.pipe([.42*cos(i*.6981),y,.42*sin(i*.6981)],[.42*cos((i+1)*.6981),y,.42*sin((i+1)*.6981)],.026,silver,M.METAL,.026,5)
   gardenTree(q,x,z,r.b(5.27,6.521),1.683,r.pick([0xb77e39,0xbda744,0x869c50]),round(r.b(63,113)),l)
  }
 }
 if(!g){
  for(let x of [-158.178,-144.918,-139.865]){
   let p=q.sub(x,-148.731)
   p.flat(0,.154,0,1.163,.957,0x70503c,M.SOIL)
   for(let i=0;i<5;i++)tuft(p,r.b(-.417,.396),.158,r.b(-.337,.362),.496,.602,0x919047,r)
  }
 }
}
function gateway(b,r,l){
 lobby(b,l)
 westFace(b,l)
 southFace(b,l)
 roofAndCourt(b,l)
 street(b,l)
 coupaStreet(b,l)
}
export const gateway101={64411:gateway}
export function gatewayFoot(g,r){
 if(r[0]!==64411)return false
 const q=new Frame(null)
 function wall(x,z,X,Z){g.rect(q,(x+X)/2,(z+Z)/2,X-x,Z-z)}
 wall(west,north,rear,drive-opening/2)
 wall(west+.786,drive+opening/2,rear,cornerZ)
 wall(west+.818,cornerZ,east,south-1.379)
 wall(rear,backZ,east,cornerZ)
 wall(west+.818,cornerZ,cornerX,south-.799)
 wall(west,cornerZ,west+1.171,cornerZ+1.152)
 wall(west,south-1.122,west+1.122,south)
 for(let x of [cornerX,cornerX+12.688,east])wall(x-.575,south-1.398,x+.572,south)
 for(let j=2;j<=5;j++)wall(west,north+j*grid-.739,west+.834,north+j*grid+.738)
 const a=new Frame(null,west+.806,door365,pi/2)
 for(let s of [-1,1])g.rect(a,s*2.541,.918,1.981,.853)
 g.post(a,3.828,1.478,.212)
 for(let s of [-1,1])for(let x of [-159.48,-148.849])g.disc(x,drive+s*3.773,.086)
 street(null,0,g)
 coupaStreet(null,0,g)
 return true
}
export function gatewayGrade(x,z){
 if(x< -165.061||x>east||z<north||z> -147.922)return null
 if(x<=west+.811&&z<=south||x>=west&&z>=-156.667)return plinth
 if(x<=rear&&z>=drive-opening/2&&z<=drive+opening/2)return plinth
 return null
}
export function gatewaySeats(dine,stand){
 coupaStreet(null,0,null,dine)
 stand(new Frame(null,teaX+1.289,south-.463,.649),34)
 stand(new Frame(null,teaX+2.096,south-.629,1.271),24)
 stand(new Frame(null,west-.377,door365-.117,1.401),29)
}
