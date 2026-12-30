// T4, suite D. View past the narrow sidewalk tables and turquoise canvas
// to the compact seating and tea counter. Floor plan behind the transom
// approximated from the Palo Alto store photographs.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {glass,glazing,tablet,counter} from './display.js'
import {paper,silver,iron,shade} from './millwork.js'
const F=.162,D=17.59,X=-42.16225,Z=-11.47,half=2.22925,T=2.852,H=2.349
const teal=0x019ba9,pool=0x56b7bb,ice=0xe5f6ed,shell=0xede4d2,white=0xfaf7ef,chalk=0xefece7,green=0x224536
const aqua=0x236771,sky=0x70cbd3,hot=0xffdfa1,grey=0x898780,dark=0x3c3736,coffee=0x805039
const colors=[0xe8b975,0xd99a62,0xffce69,0xf4eedc,0xb8cca8,0xd07860,0xcfabe0,0xb6af64]
const leaf=.619,chairX=1.339,back=-11.764
export const inTea=(x,z)=>Math.abs(x-X)<half&&z<Z-.18&&z>Z+back
const badge=()=>pic('tea for u circle',145,145,(p,w,h)=>{
 p.translate(72,72)
 p.fillStyle='#fdfbf3';p.beginPath();p.arc(0,0,71,0,TAU);p.fill()
 textFit(p,'T4',1,1,122,103,'Serif',585,'#169ba7',.7,true)
 p.strokeStyle='#1493a3';p.lineWidth=2;p.stroke()
})
function awning(f,w,l){
 const d=1.183
 shade(f,0,3.127,w+.005,.04,d,teal,l,'','Sans',0,.26,.439)
 let u=d+.057
 f.front(-.638,2.6,u,1.037,.439,white,15)
 sign(f,-.647,2.593,u+.006,.934,.176,'T4',teal,'Serif',695,2)
 const logo=badge()
 sign(f,.033,2.648,u+.005,.38,.387,logo)
 sign(f,.987,2.648,u+.005,1.26,.21,'TEA FOR U',paper,'Sans',557,5)
 for(let s of [-1,1]){
  let v=f.sub(s*w*.5,.017,-s*pi*.5)
  v.front(d*.5*s,2.649,.013,d+.02,.444,teal,15)
  sign(v,d*.657*s,2.655,.02,.384,.385,logo)
  if(l)v.pipe([s*.03,2.422,.003],[s*1.162,2.42,.002],.016,silver,17,.016,6)
 }
}
function doors(f,w,l){
 let q=f.sub(0,-.195)
 for(let d of [-1,1]){
  let p=q.sub(d*(half+leaf)*.5,0)
  glazing(p,0,half-leaf,.34,T,1,green,l,0,H,.046,.246)
  p.box(0,.231,0,half-leaf,.231,.152,green,17)
  p.box(-d*.696,1.547,.006,.214,2.742,.157,0xe3c5a3,1)
  let g=q.sub(d*leaf,0)
  g.box(0,1.484,.01,.058,T-.003,.157,silver,19)
 }
 q.box(0,.154,0,leaf*2,.041,.193,silver,17)
 q.box(0,H,0,leaf*2,.083,.117,silver,17)
 glass(q,0,leaf*2,H,T,.002,.242)
 const g=q.sub(-leaf,0),first=q.b.vi
 glazing(q,0,leaf*2-.119,.189,H-.065,1,silver,l,0,0,.036,.247)
 q.box(0,.235,.024,leaf*2-.081,.092,.083,alum,17)
 q.box(0,1.088,-.097,leaf*2-.083,.037,.041,silver,19)
 for(let y of [.935,1.428])q.pipe([.433,y,.013],[.433,y,.142],.017,silver,19)
 q.pole(.433,.142,.917,.537,.021,silver,19,.021,9)
 q.box(-.287,2.211,-.059,.37,.108,.073,dark,17)
 for(let i=first;i<q.b.vi;i++){
  q.b.v[i*5+3]=-(4096+g.x);q.b.v[i*5+4]=4096+g.z
 }
 if(l){
  q.box(0,F+.006,-.701,1.364,.017,1.311,dark,15)
  q.box(.734,1.454,.139,.158,.329,.119,dark,17)
  sign(q,0,2.535,.084,.29,.144,'D',paper,'Sans',601,9)
  sign(q,-1.394,1.472,-.034,.457,.458,badge())
 }
}
const alum=0xb1aeaa
const menus=[
 ['Fresh Tea','Earl Grey','Jade Green','Golden Oolong','Osmanthus','Wintermelon','Honey Green'],
 ['Milk Tea','Pearl Milk Tea','Pudding','Taro','Matcha','Thai','Grass Jelly'],
 ['Specialties','Honey Peach','Passion Fruit','Mango','Grapefruit','Pineapple','Lychee']
]
const screen=i=>pic('milk tea 165 '+i,244,187,(p,w,h)=>{
 p.fillStyle='#e6f6fa';p.fillRect(0,0,w,h)
 p.fillStyle='#258fa1';p.fillRect(0,0,w,28)
 textFit(p,menus[i][0],w/2,14,w*.844,18,'Sans',670,'#ffffff',1.6)
 for(let j=0;j<6;j++){
  let y=j*24.3+41
  textFit(p,menus[i][1+j],78,y,103,13,'Sans',553,'#153b52')
  p.fillStyle=['#c38754','#3e976a','#cb8c68','#ac7752','#f8cd47','#49b899'][j]
  p.fillRect(14,y-7,11,15);p.fillRect(147,y-3,17,1);p.fillRect(149,y+2,31,1)
  p.beginPath();p.arc(216,y,7,0,TAU);p.fill()
 }
})
function milkTea(f,x,z,y,k,l,h=.169){
 let v=f.sub(x,z,0,y)
 v.pole(0,0,0,h,.042,colors[k],0,.058,l===2?13:7)
 v.pole(0,0,h,.009,.063,white,0,.064,10)
 v.pole(0,0,h+.009,.087,.009,dark,15,.009,6)
 if(l<2)return
 v.disk(0,.103,.054,.031,.031,teal,0,10)
 v.disk(0,.107,.057,.021,.003,white,0,6)
 for(let i=0;i<15;i++){
  let a=i*2.3999
  v.ball(.039*cos(a),.009+i%4*.01,.039*sin(a),.007,0x462f28,0,.007,.007,5)
 }
}
function bar(f,l){
 let q=f.sub(.337,back)
 counter(q.sub(0,-.434),3.634,.979,.862,white,0xdfd9cd,M.PEBBLE,0)
 q.box(.067,.487,.144,1.325,.941,.34,aqua,17)
 q.box(.068,.706,.317,1.317,.371,.043,paper,17)
 f.box(0,.464,-16.997,half*2,.928,.874,white,1)
 f.box(.266,2.244,-17.228,3.63,.983,.606,white,17)
 f.box(0,1.461,-17.284,4.398,1.097,.468,0xd2d0ca,M.BRICK)
 if(!l)return
 for(let i=0;i<3;i++){
  const p=f.sub((i-1)*1.057+.211,-11.13,0,0)
  p.box(0,2.184,0,1.049,.746,.074,0x141c23,17)
  for(let x of [-.39,.39])p.pole(x,0,2.527,.233,.019,iron,17,.021,5)
  sign(p,0,2.178,.043,1.024,.716,screen(i),white,'Sans',635,1,true)
 }
 for(let j=0;j<8;j++){
  let x=-1.643+j*.427
  f.box(x,2.197,-16.886,.025,1.11,.075,0xc6c1b6,17)
  f.box(x+.087,1.854,-16.831,.075,.025,.033,alum,17)
  if(j>4){
   f.pole(x,-16.823,.934,.674,.172,silver,17,.172,13)
   f.pole(x,-16.823,1.641,.041,.18,black,17,.18,12)
   f.box(x,1.039,-16.645,.051,.077,.154,black,17)
   f.box(x,1.455,-16.645,.113,.115,.017,teal,17)
  }
 }
 tablet(q,-1.161,-.262,.989,l);tablet(q,-.833,-.226,.989,l,1)
 for(let j=0;j<5;j++)milkTea(q,-.451+.219*j,-.116,1.013,j,l)
 for(let x of [-1.218,-.721]){
  let m=f.sub(x,-16.803)
  m.box(0,1.178,0,.384,.495,.392,dark,17)
  m.box(0,1.287,.205,.264,.133,.027,grey,17)
  m.pole(0,0,1.434,.242,.124,0xc9985f,0,.142,10)
  m.box(0,1.087,.226,.171,.098,.154,silver,19)
 }
 for(let i=0;i<3;i++){
  let m=q.sub(.128,-.342)
  let h=1.036+i*.189
  m.box(0,h,0,1.126,.025,.192,alum,17)
  for(let j=0;j<8;j++){
   let x=(j-3.5)*.132
   m.box(x,h+.089,0,.113,.146,.109,colors[(j+2*i)%8],15)
   m.box(x,h+.077,.059,.091,.045,.012,white,15)
   m.disk(x,h+.12,.062,.021,.021,teal,0,7)
  }
 }
 q.box(1.314,1.311,-.282,.321,.698,.212,white,17)
 q.box(1.314,1.32,-.154,.208,.317,.115,sky,17)
}
const black=0x231e19


function tables(f,out,cb){
 if(out){
  cb(f.sub(-1.566,0.417),[23,0],true)
  cb(f.sub(1.51,0.464),[0,26],true)
  return
 }
 for(let [i,x,d] of [[0,1,[32,0]],[1,1,[24,33]],[2,1,[0,21]],[3,1,[0,0]],[0,-1,[0,27]],[1,-1,[30,22]]]){
  cb(f.sub(chairX*x,-2.116-i*2.384),d,false)
 }
}
const seat=(s,a)=>a?(s===1?pi/2:-pi/2):(s===1?pi:0)
function pair(f,l,guests,out){
 const top=out?.757:.733,r=out?.31:.396
 let color=out?0x555553:white
 f.box(0,top-.026,0,r*2,.054,r*1.91,color,out?17:14)
 f.pole(0,0,.014,top-.042,.04,dark,17,.036,7)
 for(let j=0;j<2;j++){
  let s=j*2-1,a=seat(s,out)
  let q=f.sub(0,0,a).sub(0,-r-.201)
  q.box(0,.44,0,.389,.053,.387,color,out?17:0)
  if(l){
   for(let t of [-1,1]){
    q.beam([t*.19,.02,.216],[t*.131,.413,.139],.031,.032,grey,17)
    q.beam([t*.193,.02,-.191],[t*.141,.723,-.184],.023,.029,grey,17)
    if(out)q.pipe([t*.168,.591,-.212],[t*.121,.591,.161],.016,silver,17)
   }
   q.box(0,.71,-.211,.407,.223,.047,color,out?17:0)
   if(out)q.box(0,.704,-.19,.399,.137,.017,0x9a9b90,17)
   if(guests[j])milkTea(q,.097,r+.058,top,guests[j]%8,l)
  }
  const p=f.sub(0,0,j*pi/2)
  p.box(0,.025,0,.053,.051,.51,dark,17)
 }
}
function service(f,l){
 // Shadow boxes containing tea samples, set into a luminous grid.
 let q=f.sub(-half+.091,-8.346,-pi/2)
 q.box(0,1.543,0,3.305,1.833,.098,white,17)
 if(!l)return
 q.box(0,2.478,.011,3.361,.043,.122,hot,20)
 // The grain and cabochons on the framed samples are geometry, no photos.
 let r=rng(165)
 for(let j=0;j<10;j++)for(let k=0;k<5;k++){
  let x=(j-4.5)*.316,y=.902+k*.319
  q.disk(x,y,.069,.133,.133,coffee,17,12)
  q.disk(x,y,.072,.122,.122,r.pick([coffee,0x89593d,0xbe895f,0x376c44,0x789865,0xd7a254,0xd29394]),0,12)
  if(l<2)continue
  for(let i=0;i<13;i++){
   let t=i*2.394,w=.105*Math.sqrt(i/13)
   q.disk(x+w*cos(t),y+w*sin(t),.073,.018,.024,r.pick(colors),0,6)
  }
 }
 f.box(-2,.64,-10.981,.416,1.354,.621,white,1)
 for(let i=0;i<3;i++)f.box(-1.963,.517+i*.332,-10.632,.301,.186,.063,teal,17)
 for(let i=0;i<4;i++)f.box(-1.65+i*.993,2.681,-14.596,.94,.041,.612,ice,20)
}
export function teahouse(s,w,l){
 awning(s,w,l)
 doors(s,w,l)
 let f=s.sub(0,0,0,F)
 f.box(0,-.028,-D*.5,w,.056,D,0x906a51,M.CHARCOAL)
 f.box(0,2.736,-D*.5,w,.109,D,white,1)
 f.box(0,1.33,-D,w,2.66,.124,white,1)
 for(let side of [-1,1]){
  const q=f.sub(half*side,0,side*pi*.5)
  q.box(-side*D*.5,1.331,-.009,D,2.753,.177,teal,1)
  q.box(-side*D*.5,.089,.075,D,.164,.041,dark,17)
  q.box(-side*D*.5,2.633,.118,D,.087,.168,white,1)
  if(l)for(let j=0;j<8;j++){
   let t=-side*(2*j+1)
   q.pole(t,1.28,2.658,.044,.117,alum,17,.116,10)
   q.pole(t,1.28,2.642,.021,.086,white,20,.087,9)
   q.box(t,2.544,.067,1.979,.027,.064,ice,20)
  }
 }
 if(l)prints(f)
 service(f,l)
 bar(f,l)
 for(let out of [true,false])tables(f,out,(a,d,k)=>pair(a,l,d,k))
}
function queue(f,at){
 at(f,-1.023,-10.968,-1.66,1,35)
 at(f,.312,-10.276,-2.094,3,22)
 at(f,1.508,-10.684,-1.484,2,33)
 at(f,.358,-13.318,1.793,1,45)
 at(f,-.776,-15.641,-1.68,2,48)
}
export function teaPatrons(at,f,out){
 tables(f,out,(q,diners)=>{
  for(let j=0;j<2;j++)if(diners[j]){
   let v=q.sub(0,0,seat(j*2-1,out))
   at(v,0,out?-.511:-.597,pi*.5,0,diners[j])
  }
 })
 if(!out)queue(f,at)
}
export function teaWalls(g,f,w){
 prints(f,g)
 for(let s of [-1,1]){
  g.rect(f,(half+leaf)*s*.5,-.195,half-leaf,.168)
  g.rect(f,2.193*s,-5.931,.14,11.737)
 }
 g.rect(f,-leaf,.416,.116,1.427,.051)
 g.rect(f,.705,-.077,.138,.299)
 g.rect(f,0,-20.922,w,18.654)
 g.rect(f,-2,-11,.447,1.501)
 for(let out of [true,false])tables(f,out,(q,diners)=>{
  g.rect(q,0,0,out?1.552:.836,out?.664:1.702)
 })
 queue(f,(q,x,z)=>g.post(q,x,z,.249))
}


function flyer(i){
 return pic('T4 autumn in a cup '+i,173,232,(p,w,h)=>{
  const bg=['#ffdbbf','#fff9e2','#edf6da'][i]
  p.fillStyle=bg;p.fillRect(0,0,w,h)
  p.fillStyle=['#adc78a','#f2ad76','#f3b2bc'][i];p.beginPath();p.arc(83,119,69,0,TAU);p.fill()
  for(let j=0;j<2;j++){
   p.save();p.translate(58+j*58,107+22*j);p.rotate(j?-.08:.099)
   p.fillStyle='#394040';p.fillRect(5,-64,6,58)
   let g=p.createLinearGradient(0,-29,0,44)
   g.addColorStop(0,'#fff7e2');g.addColorStop(.28,i+j===1?'#f0d0ac':'#d6b78f');g.addColorStop(1,i===2?'#926358':'#9e481f')
   p.fillStyle=g;p.beginPath();p.moveTo(-27,-26);p.lineTo(27,-26);p.lineTo(21,44);p.lineTo(-21,44);p.closePath();p.fill()
   p.lineWidth=2;p.strokeStyle='#fff8f0';p.stroke()
   p.fillStyle='#fff9eb';p.fillRect(-31,-32,62,7)
   p.fillStyle='#157e83';p.beginPath();p.arc(0,1,15,0,TAU);p.fill()
   p.fillStyle='#463431'
   for(let k=0;k<19;k++){
    p.beginPath();p.arc(16.9*cos(k*4.143),37-(k%4)*5,3,0,TAU);p.fill()
   }
   textFit(p,'T4',0,0,24,18,'Serif',554,'#ffffff',0,true);p.restore()
  }
  textFit(p,['JASMINE','PEARL','MANGO'][i],85,26,141,24,'Sans',841,'#285452',1.9)
  textFit(p,['GREEN TEA','MILK TEA','BOBA'][i],85,202,143,19,'Sans',682,'#285452',2)
  p.fillStyle='#046f74';p.fillRect(42,216,86,3)
 })
}
function prints(f,g){
 const board=f.sub(-2.525,3.081,-.911)
 if(g){g.rect(board,0,0,.552,.53);return}
 const r=rng(86345)
 for(let i=0;i<3;i++){
  let q=f.sub(half-.119,-4.313-i*.893,pi/2)
  q.box(0,1.548,0,.794,1.086,.072,white,17)
  sign(q,0,1.548,.047,.748,1.019,flyer(i))
 }
 const q=f.sub(-half+.114,-3.116,-pi/2)
 q.box(0,1.417,.012,1.496,1.069,.058,white,17)
 q.box(0,1.417,.041,1.424,.993,.032,0xad7752,M.SOIL)
 for(let i=0;i<15;i++){
  let u=-.506+i%5*.26,v=1.129+Math.floor(i/5)*.287
  q.box(u,v,.069,.237,.263,.016,r.pick(colors),1)
  for(let j=0;j<6;j++)q.box(u,v-.029*j+.076,.078,.193-.06*r(),.01,.012,j?coffee:teal,17)
  q.disk(u,v+.11,.093,.009,.009,red,17,6)
 }
 board.box(0,.632,0,.636,.816,.123,white,17)
 for(let s of [-1,1]){
  for(let d of [-.296,.296])board.beam([d,0,.234*s],[d,1.059,.041*s],.039,.054,white,17)
  sign(board.sub(0,0,s>0?0:pi),0,.634,.064,.54,.731,flyer(1))
 }
 board.box(0,1.067,0,.63,.039,.177,white,17)
}
const red=0xc34430
