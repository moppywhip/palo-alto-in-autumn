// The 25-foot fronts beside the Fraser. 174 retains its four upper sash
// windows and high central sign panel. 168 steps back under a broad arch.
import {Frame} from './mesh.js'
import {pi,TAU,M,rng,tint,sin,cos,cream} from './palette.js'
import {shell,course,iron,silver,bronze,paper,pane} from './millwork.js'
import {glass,glazing,entry,room,tablet,counter,tracklights} from './display.js'
import {sign,pic,textFit} from './atlas.js'
import {pots} from './garden.js'
const wall=0xe5dccf,molding=0xd4cab9,stone=0xccbcac,sash=0x443731,black=0x252125
const lead=0x615f65,birch=0xc48147,wine=0x8f533a,light=0xfff4d6
export const at174=(b,y)=>new Frame(b,-28.175,11.445,pi,y)
export const at168=(b,y)=>new Frame(b,-43.38,11.445,pi,y)
function lettering(){
 // A single unbroken white tube on the charcoal panel.
 return pic('vizavoo-script',440,151,(c,w,h)=>{
  c.lineCap=c.lineJoin='round'
  c.beginPath()
  c.moveTo(10,48);c.bezierCurveTo(53,-18,46,88,53,104)
  c.bezierCurveTo(62,143,98,-18,102,14)
  c.moveTo(103,57);c.bezierCurveTo(104,96,90,123,127,97)
  c.moveTo(107,28);c.lineTo(107,33)
  c.moveTo(123,41);c.bezierCurveTo(188,27,203,18,181,41)
  c.lineTo(124,99);c.bezierCurveTo(105,122,163,89,181,111)
  c.moveTo(220,106);c.bezierCurveTo(206,52,175,63,185,106)
  c.bezierCurveTo(189,127,211,93,210,76);c.bezierCurveTo(210,65,218,120,230,109)
  c.moveTo(193,53);c.bezierCurveTo(249,-49,240,72,256,101)
  c.bezierCurveTo(268,137,286,14,306,16)
  c.moveTo(330,59);c.bezierCurveTo(317,27,291,95,310,112)
  c.bezierCurveTo(342,137,351,40,322,67)
  c.moveTo(390,17);c.bezierCurveTo(334,28,358,132,389,117)
  c.bezierCurveTo(438,96,423,-7,386,26)
  c.strokeStyle='#393135';c.lineWidth=9;c.stroke()
  c.strokeStyle='#fff9ea';c.lineWidth=5.7;c.stroke()
  textFit(c,'SALON',214,135,80,12,'Sans',600,'#161718',6)
 })
}
function bottles(q,l,w,y,z,r){
 if(!l)return
 for(let k=0;k<6;k++){
  let c=r.pick([0xecd9cd,0xfcf6eb,0x5a474c,0x6f453a,0xcaae8f,0x946260,0x9db6b8])
  for(let i=0;i<4;i++){
   let x=-w/2+(k*4+i+.73)*w/24,h=[.164,.203,.173][k%3]
   q.pole(x,z,y,h,.032,c,17,.029,l===2?8:4)
   if(l===2){
    q.pole(x,z,y+h,.033,.014,iron,17,.014,6)
    q.pole(x,z,y+.031,.059,.0328,cream,1,.0328,8)
    q.front(x,y+.069,z+.033,.04,.009,black)
   }
  }
 }
}
function mirrors(f,l){
 room(f,6.749,3.47,15.97,0xe1dace,0x9e8b76,0xe7e3dd)
 f.box(0,1.651,-15.53,5.911,3.2,.252,0x5a4b46,M.MAPLE)
 sign(f,0,1.959,-15.399,3.137,1.041,lettering(),paper,'Script',400,0,true)
 if(!l)return
 let r=rng(1613)
 for(let d of [-1,1]){
  let w=f.sub(d*3.262,-9.34,d*pi/2)
  tracklights(f,d*.797,-2.286,3.319,1.525,3,l)
  for(let j=-2;j<=2;j++){
   let q=w.sub(2.29*j,0)
   q.box(0,1.735,.078,1.443,1.739,.111,black,M.METAL)
   q.front(0,1.735,.136,1.359,1.658,0x8b9599,19)
   q.box(0,.901,.277,1.543,.081,.518,0x704941,12)
   for(let s of [-1,1])q.box(s*.757,1.872,.153,.036,1.633,.056,light,M.GLOW)
   q.pole(0,1.218,.16,.041,.288,iron,19)
   q.pole(0,1.218,.2,.388,.057,silver,19)
   q.box(0,.543,1.216,.513,.129,.494,black,18)
   q.box(0,.786,1.494,.556,.439,.107,black,18)
   q.pole(0,.584,2.76,.615,.016,black,17)
   q.pole(0,.584,2.651,.201,.161,0x84715e,19,.047)
   q.pole(0,.584,2.631,.021,.153,light,M.GLOW)
   if(l===2){
    for(let s of [-1,1]){
     q.box(s*.27,.716,1.212,.072,.257,.395,0x30292c,18)
     q.box(s*.27,.839,1.189,.082,.043,.453,silver,19)
     q.pipe([s*.181,.538,1.016],[s*.206,.359,.74],.016,silver,19)
    }
    q.box(0,.362,.713,.43,.061,.144,iron,19)
    for(let j=0;j<4;j++)q.pole(-.647+.081*j,.343,.942,r.b(.104,.229),.029,0xa59b84,19)
   }
  }
  let p=f.sub(d*2.282,-2.664)
  p.box(0,1.173,-.141,1.889,2.057,.097,0x887367,M.PLANK)
  for(let j=0;j<5;j++){
   p.box(0,.472+.351*j,-.03,1.91,.044,.285,0xeedbc3,12)
   if(j<2||l===2)bottles(p,l,1.877,.497+.351*j,.042,r)
  }
  pots(f,d*2.859,-1.508,r,l,.868)
 }
 const desk=f.sub(-.406,-4.499)
 counter(desk,2.191,1.206,.674,0xc2b09e,0xecd3b1,M.STONE)
 tablet(desk,-.43,.03,1.223,l)
 desk.box(0,.891,.35,2.07,.024,.011,0xb58b4d,17)
}
export function vizavoo(b,r,l){
 const f=at174(b,0),W=7.55
 shell(b,r,l,molding,M.STUCCO,'S')
 for(let d of [-1,1]){
  const v=f.sub(d*3.454,0)
  v.box(0,5.242,-.204,.643,10.498,.44,wall,1)
  v.box(0,.382,.016,.657,.493,.154,stone,M.STONE)
 }
 f.box(0,4.298,-.314,6.401,2.815,.327,lead,1)
 f.box(0,6.022,-.201,6.411,.404,.509,wall,1)
 f.box(0,9.772,-.286,W,1.425,.636,wall,1)
 f.box(0,9.81,-1.304,W,1.37,2.216,molding,1)
 f.box(0,7.596,-.452,6.387,2.906,.131,0x403939)
 for(let k=0;k<4;k++){
  const x=(k-1.5)*1.577
  f.box(x+.78,7.646,-.18,.237,2.89,.448,wall,1)
  pane(f,x,1.344,6.221,9.067,1,sash,M.WINDOW,l,-.276,8.354,.078,0x5a6877)
  if(l===2)f.box(x,6.228,-.064,1.427,.083,.274,molding,M.STONE)
 }
 course(f,0,10.188,-.056,W,molding,[[0,.102,.157],[.123,.146,.19,1.092],[.229,.097,.273,.87],[.313,.112,.417,1.05],[.427,.108,.35]])
 if(l)for(let i=-16;i<=16;i++)f.box(i*.213,10.081,.045,.105,.152,.134,molding,M.STONE)
 f.box(0,5.773,-.079,6.412,.139,.352,molding,1)
 f.box(0,2.852,-.054,6.415,.386,.383,molding,1)
 for(let i=-1;i<=1;i+=2){
  sign(f,.004*i,4.346,-.063+.033*i,3.817,1.32,lettering(),i<0?0x393130:0xf8ede1,'Script',400,0,i>0)
  glazing(f,2.088*i,2.095,.221,2.702,1,black,l,-.269,0,.041,.311)
  f.box(i*1.045,1.426,-.648,.121,2.554,.749,black,17)
 }
 entry(f,0,-.967,1.987,2.728,black,l,'174',true,2.329)
 f.box(0,3.365,-.858,6.483,1.239,1.174,lead,1)
 f.box(0,.109,-.692,6.325,.099,1.445,molding,M.STONE)
 if(l){
  sign(f,0,2.868,.145,3.767,.153,'174    UNIVERSITY    AVENUE',0x705e51,'Sans',500,14)
  for(let j=0;j<9;j++)f.front(0,3.016+j*.311,-.142,6.332,.009,0x4a4547)
 }
 mirrors(f,l)
}


function sproutSign(f,z){
 const uv=pic('sprout-square',150,158,(c,w,h)=>{
  c.fillStyle='#ebf1f2';c.fillRect(0,0,w,h)
  c.fillStyle='#a4d0ba';c.fillRect(0,0,w,83)
  c.fillStyle='#d1e5db';c.beginPath();c.ellipse(124,16,62,78,.32,0,TAU);c.fill()
  textFit(c,'Sprout',75,106,129,39,'Sans',475,'#313830',2)
  textFit(c,'eat good. feel good.',75,143,131,10,'Sans',410,'#888480',1)
 })
 let v=f.sub(0,.733+z,pi/2)
 v.box(0,3.622,0,.95,1.026,.083,bronze,17)
 for(let a of [0,pi])v.sub(0,0,a).front(0,3.624,.045,.893,.978,0xffffff,M.SIGN,uv)
 for(let y of [3.168,4.087]){
  f.box(0,y,.17+z,.079,.055,.369,black,17)
  f.box(0,y,.066+z,.156,.119,.085,bronze,17)
 }
}
function sproutInterior(f,l){
 const green=0xaeb293,accent=0x607054
 room(f,7.242,5.469,17.708,wall,0xc3ae98,accent,.162,.791)
 // Lower soffit, globe pendants and the counter down the left.
 f.box(0,4.521,-10.009,7.251,1.893,15.302,green,1)
 f.box(-1.169,3.512,-10.24,3.144,.212,15.028,black,12)
 f.box(2.094,3.486,-10.079,3.161,.309,15.178,green,1)
 f.box(3.323,1.672,-10.471,.558,3.076,15.156,green,1)
 f.box(0,1.935,-17.702,7.257,3.61,.941,0xae7559,M.BRICK)
 f.box(2.648,.334,-9.452,.849,.446,11.733,wine,M.MAPLE)
 f.box(2.632,.568,-9.452,.814,.135,11.729,0xc6723e,M.FABRIC)
 f.box(2.982,.811,-9.472,.123,.394,11.772,0xc77c46,M.FABRIC)
 counter(f.sub(-1.448,-8.416,pi/2),9.357,1.171,.847,stone,black,M.PEBBLE)
 f.box(-2.931,.73,-3.349,1.302,1.171,.714,black,M.MAPLE)
 tablet(f,-1.204,-4.231,1.19,l)
 for(let j=0;j<5;j++){
  let q=f.sub(0,-4.619-j*2.299)
  q.box(-1.491,3.327,0,2.403,.044,.069,light,20)
  q.pole(1.884,0,3.311,.09,.134,light,20)
  q.pole(-.192,-.44,2.628,.879,.011,black,17)
  q.ball(-.192,2.596,-.44,.174,0xffeace,20)
  q.pole(1.95,0,.162,.714,.068,iron,17)
  q.pole(1.95,0,.161,.067,.28,iron,17)
  q.box(1.951,.931,0,.811,.065,.861,0x52423d,17)
  if(!l)continue
  q.box(1.247,.582,0,.448,.072,.441,birch,12)
  for(let d of [-1,1]){
   q.pole(1.029,d*.199,.162,.787,.029,birch,12)
   q.pole(1.451,d*.172,.162,.424,.026,birch,12)
  }
  q.box(1.029,.944,0,.063,.116,.463,birch,12)
  let v=q.sub(2.982,0,pi/2)
  v.arch(0,1.242,0,1.472,1.797,iron,17)
  v.arch(0,1.308,.017,1.299,1.658,0x879189,19)
  v.box(0,2.191,.037,1.386,.038,.071,iron,17)
  v.box(0,1.943,.034,.049,1.287,.063,iron,17)
  for(let s of [-1,1]){
   let x=1.937+s*.25
   q.pole(x,.051,.967,.042,.137,cream,14)
   if(l===2){
    for(let k=0;k<8;k++)q.ball(x+.068*cos(k),1.019,.047+.059*sin(k),.043,k%3===0?0xad533c:0x73913d)
    q.pole(x,-.17,.967,.128,.037,0xbc8863,17)
    q.pole(x,-.17,1.094,.019,.044,paper,17)
   }
  }
 }
 if(!l)return
 for(let i=0;i<=3;i++){
  let q=f.sub(-1.346,-3.344-i*2.113,pi/2)
  glass(q,0,1.996,1.291,1.763,.301,.21)
  q.box(0,1.784,.291,2.101,.056,.089,iron,17)
  q.box(0,1.731,.291,2.014,.028,.045,light,20)
  for(let d of [-1,1])q.pole(d*.996,.296,1.128,.652,.029,iron,17)
 }
 for(let x of [-3.062,-1.197,.457,2.322])pots(f,x,-15.808,rng(x),l,1.267)
 for(let x of [-2.77,2.787]){
  pots(f,x,-1.717,rng(x+3),l)
  pots(f,x,-2.256,rng(x+4),l,.649)
 }
}
function arch(q,l,W){
 const v=0xf0e2c9,h=x=>4.246+.768*(1-(x*2/W)**2)
 const top=5.717,N=l?28:10
 for(let k=0;k<N;k++){
  const x=(k/N-.5)*W,X=x+W/N,a=h(x),b=h(X)
  q.b.quad(q.p(x,a,-.002),q.p(X,b,-.002),q.p(X,top,-.002),q.p(x,top,-.002),v,1)
  q.b.quad(q.p(x,a,-.002),q.p(x,a,-.759),q.p(X,b,-.759),q.p(X,b,-.002),stone,14)
  q.beam([x,a,-.719],[X,b,-.719],.065,.073,wine,12)
  q.b.quad(q.p(x,2.848,-.737),q.p(X,2.848,-.737),q.p(X,b,-.737),q.p(x,a,-.737),0x720000,78,[0,0,1,1])
 }
 for(let k=-3;k<=3;k++){
  let x=W*k/8,y=h(x)
  q.box(x,(y+2.847)*.5,-.684,.071,y-2.847,.116,wine,12)
 }
 for(let y of [2.869,3.547])q.box(0,y,-.657,W,.078,.176,v,M.MAPLE)
}
export function sprout(b,r,l){
 shell(b,r,l,stone,M.STUCCO,'S')
 const q=at168(b),W=7.62,U=5.644
 q.box(0,6.321,-.394,W,1.293,.481,wall,1)
 q.box(0,7.151,-.488,W,.617,.978,wall,1)
 q.box(0,7.488,-.504,W+.078,.074,1.186,stone,17)
 q.box(0,5.545,-.418,W-.912,.408,.745,wall,1)
 q.box(0,5.764,-.063,W-.953,.297,.18,wall,1)
 arch(q,l,U)
 for(let d of [-1,1]){
  const f=q.sub(d*(W+U)*.25,0)
  f.box(0,3.666,-.497,(W-U)*.5,7.4,1.451,stone,M.STONE)
  f.box(0,.331,.213,1.038,.554,.099,0xb4a393,M.STONE)
  if(l){
   for(let i=0;i<9;i++){
    let y=.797+i*.712
    f.box(0,y,-.292,.979,.701,1.057,0xd6c8b7,M.STONE)
    if(l===2)f.box(.12*d,y+.355,.244,.741,.009,.018,0x8d816f,17)
   }
   f.box(.406*d,3.919,.174,.067,6.88,.213,molding,1)
   f.box(0,7.349,.032,1.041,.138,.591,wall,1)
  }
  f.box(0,4.318,.262,1.07,.15,.45,wall,M.STONE)
  sproutSign(f,.197)
  glazing(q,d*(U+1.962)/4,(U-1.962)*.5,.261,2.635,2,wine,l,-.733,0,.059)
  q.box(d*(U+1.962)/4,.179,-.749,(U-1.962)*.5,.233,.241,wall,14)
 }
 q.box(0,.12,-.403,W,.08,.979,stone,M.STONE)
 q.box(0,2.752,-.651,U,.256,.204,wall,1)
 entry(q,0,-.737,1.994,2.653,wine,l,'',true,2.576)
 sign(q,0,2.758,-.539,.583,.203,'168',0x473e32,'Sans',700,16)
 if(l){
  for(let j=-2;j<=2;j++){
   const x=j*1.223
   q.pipe([x,5.689,0],[x,5.691,.631],.024,black,17)
   q.pole(x,.631,5.473,.213,.026,black,17)
   q.pole(x,.631,5.409,.136,.172,black,17,.062,10)
   q.pole(x,.631,5.389,.022,.149,light,20,.149,10)
  }
  for(let x of [-2.129,2.129]){
   q.box(x,.691,-.132,.512,1.193,.597,0x6d777a,17)
   pots(q,x,-.129,rng(x),l,.739,0,1.118)
  }
 }
 sproutInterior(q,l)
}

