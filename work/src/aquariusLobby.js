// Reconstruct the lobby from Landmark’s 2015 rendering. From the
// street, the low case of candy is at left. A timber counter with
// bentwood stools returns below a mirrored bottle cabinet on the right.
import {M,pi,cos,sin,rng,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {glass} from './display.js'
import {aq,cinema,frontStools,endStools,barEdge,rake} from './aquariusPlan.js'
const oak=0xab7851,black=0x28272b,slate=0x384049,cream=0xe8e0d2,bone=0xc6b99e,steel=0x807d78
const metal=M.METAL,plank=M.PLANK
const shorts=['THE LAST RIDGE','STILL OCTOBER']
const food=[
 ['SNACKS','POPCORN','CANDY','SOFT PRETZEL','HOT DOG'],
 ['CONCESSIONS','PEPPERONI PIZZA','SWEET POTATO FRIES','WATER','SODA'],
 ['BEER   &   WINE','DRAFT BEER','RED WINE','WHITE WINE','ROSÉ']
]
function board(i){
 return pic('430 foods '+i,278,159,(g,w,h)=>{
  g.fillStyle=i===2?'#392328':'#181e24';g.fillRect(0,0,w,h)
  const c=['#e99d50','#e8723e','#e6a438'][i]
  textFit(g,food[i][0],w*.5,22,w-37,21,'Sans',740,c,13)
  g.fillStyle=c;g.fillRect(11,43,w-22,1)
  for(let j=0;j<4;j++){
   textFit(g,food[i][j+1],98,63+23*j,163,13,'Narrow',550,'#f3eede',12)
  }
  // Spot illustrations, a bucket, a pizza, and a pilsner.
  g.fillStyle='#fff5db'
  const dot=(x,y,r,t)=>{g.fillStyle=t;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
  if(i===1){
   dot(222,98,37,'#eda355');dot(222,98,32,'#ffcd75')
   for(let j=0;j<6;j++)dot(222+sin(j*1.0472)*20,98+cos(j*1.0472)*20,6,'#ba432e')
   dot(222,98,6,'#ba432e')
  }else{
   for(let j=0;j<6;j++){
    g.fillStyle=i?'#eda851':j%2?'#f3eee3':'#c44e39'
    g.fillRect(204+j*7,78,7,51)
   }
   if(i)g.fillRect(204,76,42,3)
   for(let j=0;j<22;j++)dot(205+(j*17)%42,78+sin(j*1.34)*6-5,6,i?'#f5f1df':j%2?'#fff1c0':'#ffca5d')
  }
 })
}
function ticket(s){
 const name=s<0?'1':'2'
 return pic('430 theatre '+name,248,97,(g,w,h)=>{
  g.fillStyle='#282334';g.fillRect(0,0,w,h)
  textFit(g,name,44,48,52,68,'Sans',478,'#f6f7f3')
  g.fillStyle='#efa13e';g.fillRect(83,14,2,h-28)
  textFit(g,'NOW SHOWING',159,27,108,11,'Narrow',675,'#f9c866',24)
  textFit(g,shorts[s<0?0:1],159,58,134,22,'Narrow',676,'#f6f3ed',8)
 })
}
function lobby(f,l){
 const d=aq.inset,D=aq.front,I=aq.cross
 f.flat(0,aq.y,-(d+D)/2,2*aq.half,D-d+.011,0x807163,M.PLANK)
 f.flat(0,aq.y,-(I+D)/2,2*barEdge,I-D,0x7b6858,M.PLANK)
 f.box(0,3.78,-4.582,14.135,.16,5.953,0x23272f,M.MATTE,32)
 f.box(0,2.146,-7.329,10.884,4.189,.41,slate,M.MATTE)
 f.box(0,3.216,-1.859,14.062,.617,.232,0x343e4a,M.MATTE)
 f.box(0,3.612,-1.765,14.113,.292,.143,0x40454f,M.MATTE)
 f.box(0,3.241,-7.06,8.967,.107,.157,oak,plank)
 for(let s of [-1,1]){
  const q=f.sub(s*aq.half,0,s*pi/2)
  q.front(-4.46*s,1.962,0,5.688,3.712,0x414853,M.STUCCO)
  q.beam([s*-1.812,.201,.031],[s*-aq.front,.201,.031],.096,.05,black,metal)
  q.beam([-s*aq.front,.207,.031],[-s*I,rake(I)+.045,.031],.096,.05,black,metal)
  // Recessed back walls of the poster cabinets.
  f.box(s*4.503,1.682,-1.873,5.03,3.107,.131,slate,M.STUCCO)
  f.box(s*4.492,.208,-1.978,5.003,.098,.07,black,metal)
  for(let x of [3.782,5.463]){
   const w=f.sub(s*x,-1.954,pi)
   w.box(0,1.597,.024,1.246,1.719,.073,black,metal)
   w.front(0,1.597,.077,1.164,1.641,0x434351,M.FABRIC)
   if(l){
    const names=s<0?['AQUARIUS','LANDMARK']:['THE LAST RIDGE','STILL OCTOBER']
    w.front(0,1.802,.084,.883,.049,s===1?0xef9056:0xcf4234)
    sign(w,0,1.527,.092,1.042,.151,names[x<4?0:1],cream,'Narrow',658,9)
    sign(w,0,1.237,.096,.806,.063,s===1?'SPECIAL PRESENTATION':'LANDMARK THEATRES',bone,'Narrow',621,12)
   }
  }
  const t=f.sub(s*aq.door,-1.987,pi)
  t.box(0,3.205,.029,.412,.233,.079,black,metal)
  sign(t,0,3.205,.076,.349,.151,'EXIT',0xf05a4e,'Sans',743,4,true)
  // Inner acoustic leaves are held back open against the wall.
  const r=f.sub(s*6.003,-7.335)
  r.box(0,3.641,0,2.031,1.296,.349,slate,M.MATTE)
  r.box(.782*s,1.761,0,.424,3.128,.374,slate,M.MATTE)
  for(let k of [-1,1])r.box(k*.578,1.706,.008,.061,2.568,.446,black,metal)
  r.box(0,2.994,0,1.218,.053,.436,black,metal)
  const a=r.sub(-s*.611,.612,-s*pi/2)
  a.box(0,1.69,0,1.113,2.489,.097,0x3a3436,M.FABRIC)
  a.box(0,1.373,.084,.811,.084,.106,steel,metal)
  const k=f.sub(6.041*s,-7.109)
  k.box(0,3.302,0,1.219,.521,.132,black,metal)
  k.front(0,3.304,.073,1.165,.461,0xcac9c3,M.LIT,ticket(s))
  const exit=k.sub(0,-.532,pi)
  exit.box(0,3.199,0,.416,.212,.062,black,metal)
  sign(exit,0,3.199,.039,.351,.133,'EXIT',0xda4335,'Sans',743,4,true)
  for(let z of [-2.893,-4.419,-5.956]){
   f.pole(s*5.877,z,3.638,.073,.071,steel,metal,.09,10)
   f.pole(s*5.877,z,3.634,.023,.056,0xffdcc1,M.GLOW,.057,8)
  }
 }
}
function stool(q,l){
 const brass=0x797772,stain=0xb87d49
 q.box(0,.751,0,.422,.059,.387,stain,plank)
 q.pole(0,0,.034,.721,.032,black,metal,.047,8)
 q.pole(0,0,.015,.044,.189,black,metal,.147,9)
 q.beam([0,.657,-.048],[0,1.04,-.237],.113,.077,ironGray,metal)
 q.box(0,1.085,-.249,.367,.216,.055,stain,plank)
 if(!l)return
 for(let s of [-1,1]){
  const v=q.sub(.178*s,-.238,-s*.293)
  v.box(s*.043,1.086,0,.101,.203,.048,stain,plank)
  q.pipe([0,.239,0],[s*.147,.237,.134],.013,brass,metal,.013,6)
 }
 q.pipe([-.147,.237,.134],[.147,.237,.134],.013,brass,metal,.013,7)
}
const ironGray=0x494a4d
function bar(f,l){
 const q=f.sub(0,0,0,aq.y)
 // Floating timber soffit and seven hanging shades.
 q.box(0,3.013,-5.436,8.927,.156,3.421,0x95694c,plank)
 for(let i=-3;i<=3;i++){
  const x=i*1.061
  q.pole(x,-4.781,2.518,.441,.011,black,metal,.013,6)
  q.pole(x,-4.781,2.892,.053,.068,black,metal,.069,7)
  q.pole(x,-4.781,2.371,.161,.111,0x9a897b,M.IRON,.053,9)
  q.pole(x,-4.781,2.367,.044,.091,0xf5d1a1,M.GLOW,.071,8)
  if(l===2)q.ball(x,2.369,-4.781,.041,0xffe2ad,M.GLOW,.051,.04,6)
 }
 q.box(0,.49,-4.863,7.673,.943,.728,black,M.MATTE,29)
 q.box(0,1.003,-4.863,7.783,.073,.857,0xb6b4ab,M.TERRAZZO)
 q.box(1.716,.589,-4.49,4.151,.794,.073,0x915e39,plank)
 q.box(3.506,.517,-6.17,.657,1.054,1.929,black,M.MATTE,21)
 q.box(3.558,1.004,-6.21325,.694,.071,1.8435,0xb6b4ab,M.TERRAZZO)
 q.box(3.814,.581,-6.139,.071,.836,1.933,oak,plank)
 q.box(1.736,.885,-4.451,4.239,.055,.093,steel,metal)
 for(let x of frontStools)stool(q.sub(x,-4.039,pi),l)
 for(let d of endStools)stool(q.sub(4.151,-d,pi*.5),l)
 // Black draw tower and pull handles occupy the inside of the L.
 const tap=q.sub(.69,-5.027)
 tap.pole(0,0,1.038,.411,.052,black,metal,.057,8)
 tap.pipe([-.381,1.421,0],[.381,1.421,0],.067,black,metal,.067,9)
 for(let j=0;j<5;j++){
  const x=(j-2)*.143
  tap.pipe([x,1.416,0],[x,1.404,.089],.019,steel,M.CHROME,.019,6)
  tap.pole(x,.08,1.452,.163,.017,[0x175d54,0x8b573a,bone,0x9d513a,black][j],metal,.028,7)
  tap.pipe([x,1.393,.087],[x,1.317,.123],.013,steel,metal)
 }
}

function cabinet(q,l){
 q.box(0,1.897,-.156,2.546,1.733,.141,oak,plank)
 q.front(0,1.877,-.073,2.386,1.587,0x5b5e54,M.GLASS)
 for(let s of [-1,1])q.box(s*1.234,1.878,.026,.086,1.749,.379,oak,plank)
 for(let y of [1.071,1.509,1.971,2.691]){
  q.box(0,y,0,2.416,.044,.396,oak,plank)
  q.box(0,y-.028,.157,2.34,.016,.031,0xe6bf8e,M.GLOW,30)
 }
 if(!l)return
 const colors=[0x392427,0x303932,0x75804d,0x1e2421,0x484f3a]
 const labels=[0xe5cdad,0x852428,0x146253,0xf6e6c8,0xceac51]
 const r=rng(4302015)
 for(let i=0;i<22;i++)for(let j=0;j<2;j++){
  if((i===3||i===11)&&j===0)continue
  const x=(i-10.5)*.105,y=j?1.532:1.094
  const v=q.sub(x,.077+sin(i*9.134+j*6)*.039,0,y)
  const k=(Math.floor(i/2.5)+j)%5,c=colors[k],d=r.b(.034,.041),h=r.b(.18,.217)
  v.pole(0,0,0,h,d,c,M.MATTE,d,7,false)
  v.pole(0,0,h,.041,d,c,M.MATTE,.014,7,false)
  v.pole(0,0,h+.041,.065,.014,c,M.MATTE,.013,7,false)
  v.pole(0,0,h+.098,.03,.017,labels[(i<14?4:3)-j],metal,.017,6)
  v.front(0,.108,d+.001,.056,.09,labels[(k+j)%5])
  if(l===2)v.pipe([-.022,.069,.032],[-.023,.196,.032],.0025,0x999280,M.METAL,.003,4)
 }
 for(let j=0;j<9;j++){
  const x=(j-4)*.25
  q.pole(x,0,2.052,.145,.039,bone,M.IRON,.083,8)
  q.pole(x,0,1.984,.093,.008,bone,M.IRON,.011,6)
  q.pole(x,0,1.994,.01,.049,bone,M.IRON,.031,7)
 }
}
function labels(j){
 return pic('430 candy '+j,118,60,(g,w,h)=>{
  g.fillStyle=['#a82a27','#985f1e','#1e5870','#9c3069','#d47914','#63312e'][j]
  g.fillRect(0,0,w,h)
  g.fillStyle=['#6c1c15','#ffc24c','#064262','#901b19','#9c4e2d','#ae4231'][j]
  g.fillRect(5,6,w-10,h-12)
  textFit(g,['CHERRY','CARAMEL','MINTS','SOURS','GUMMIES','COCOA'][j],w*.5,26,91,17,'Narrow',746,'#fce7be',7)
  textFit(g,'S W E E T S',w*.5,43,55,7,'Narrow',535,'#fff',1)
 })
}
function casework(q,l){
 q.box(0,.541,.058,1.575,.836,.202,ironGray,metal)
 for(let i=0;i<4;i++)q.box(0,.163+i*.257,.196,1.547,.022,.214,bone,metal)
 for(let s of [-1,1])q.box(s*.773,.543,.237,.032,.835,.157,steel,metal)
 glass(q,0,1.513,.207,.907,.327,.223)
 if(!l)return
 const r=rng(31426+q.x*3)
 for(let i=0;i<3;i++)for(let j=0;j<9;j++){
  if(r.b(0,1)<.117)continue
  const k=(i*2+Math.floor(j*.513)+1)%6
  const t=q.sub((j-4)*.159,.226+r.b(-.013,.006),r.b(-.065,.078))
  const y=.22+i*.257
  t.box(0,y,0,.144,.089,.114,0xb67851,M.MATTE)
  t.front(0,y,.062,.143,.087,0xdbbfa1,M.POSTER,labels(k))
  if(r.b(0,1)<.729){
   t.box(.001,y+.091,0,.146,.089,.113,0x924628,M.MATTE)
   t.front(.001,y+.091,.06,.141,.083,0xd8bd97,M.POSTER,labels(k))
  }
 }
}
function popcorn(v,l){
 const silver=0x989385
 v.box(0,.549,0,.813,1.01,.608,silver,metal)
 v.box(0,1.899,0,.848,.308,.644,0x8c3930,M.METAL)
 v.box(0,1.742,0,.761,.042,.506,0xf6cf78,M.GLOW)
 sign(v,0,1.913,.335,.756,.112,'POPCORN',0xffe09c,'Narrow',768,13,true)
 glass(v,0,.716,1.041,1.721,.279,.279)
 for(let s of [-1,1])v.box(s*.38,1.374,.124,.066,.876,.344,silver,M.CHROME)
 v.box(0,1.384,-.279,.769,.783,.035,0x805229,metal)
 v.pole(0,0,1.447,.171,.142,ironGray,metal,.164,9)
 v.pole(0,0,1.619,.13,.021,silver,metal)
 if(!l)return
 const r=rng(1013)
 for(let i=0;i<65;i++){
  const x=r.b(-.323,.323),z=r.b(-.153,.246),d=r.b(.034,.078)
  v.ball(x,1.131+r.b(-.075,.064)-x*.142-.161*z,z,d,
   tint(0xe8c880,r.b(.874,1.139)),M.MATTE,d*.952,d*.93,5)
 }
}
function register(q){
 q.box(0,1.09,.062,.375,.08,.294,black,metal)
 q.pole(0,0,1.114,.186,.029,steel,metal)
 q.box(0,1.35,0,.41,.263,.043,black,metal)
 q.front(0,1.35,.029,.364,.216,0x21373a,M.GLOW)
 sign(q,0,1.357,.034,.274,.054,'LANDMARK',0xffefd2,'Narrow',659,6,true)
 q.box(0,1.216,.157,.134,.091,.16,black,metal)
 q.front(0,1.212,.246,.084,.051,0x69a092,M.GLOW)
}
function concessions(f,l){
 const q=f.sub(0,0,0,aq.y)
 cabinet(q.sub(2.369,-6.905),l)
 for(let x of [-2.919,-1.243]){
  casework(q.sub(x,-4.56),l)
  register(q.sub(x+.522,-4.618,.073+x*.051))
 }
 popcorn(q.sub(-3.867,-6.308),l)
 q.box(-1.11,.499,-6.775,4.523,.975,.614,ironGray,M.METAL)
 q.box(-1.107,1.004,-6.768,4.582,.079,.707,steel,M.METAL)
 q.box(-1.003,1.435,-6.773,1.357,.769,.483,black,metal)
 q.front(-1.003,1.719,-6.513,1.32,.172,0x7b3529,M.MATTE)
 sign(q,-1.003,1.715,-6.499,.52,.105,'SODA',0xf6e8ce,'Sans',743,12)
 for(let i=0;i<7;i++){
  const x=-1.003+(i-3)*.167
  q.box(x,1.541,-6.493,.134,.137,.089,i%2?0x42545a:0x8c3d31)
  q.box(x,1.414,-6.488,.041,.122,.047,black,metal)
 }
 for(let i=0;i<3;i++){
  const x=-3.276+1.412*i
  q.box(x,2.388,-7.046,1.269,.692,.163,black,metal)
  q.front(x,2.388,-6.956,1.19,.627,0xcebbb0,M.LIT,board(i))
 }
 for(let t of [-2.37,.279]){
  for(let i=0;i<8;i++){
   const c=i%2?0x992a26:cream
   q.pole(t,-6.63,1.056+i*.029,.12,.06,c,M.MATTE,.072,8)
  }
 }
}
export function lobby430(b,l){
 const f=cinema(b)
 lobby(f,l)
 bar(f,l)
 concessions(f,l)
 if(l===2)cinemaSupplies(f.sub(0,0,0,aq.y+1.041))
}

function cinemaSupplies(q){
 // Two ticket stubs waiting beside the register, fresh popcorn on
 // the pass and a duckbill holder full of printed napkins.
 const stub=q.sub(-2.771,-4.572,.194)
 for(let k=0;k<2;k++){
  const t=stub.sub(k*.063,-k*.031,-.221*k,.002+k*.003)
  t.flat(0,0,0,.142,.053,0xe8d9b4)
  t.flat(-.053,.0005,0,.02,.048,0xc75434)
  for(let i=0;i<7;i++)t.flat(.043+i*.003,.001,0,.001,.036,black)
  for(let i=0;i<3;i++)t.flat(.005,.001,.012-i*.009,.052,.003,0x54433a)
 }
 const t=q.sub(-1.766,-4.869,.061)
 t.pole(0,0,.003,.228,.084,0x8e3633,M.MATTE,.123,13)
 t.pole(0,0,.219,.018,.126,cream,M.MATTE,.127,13)
 sign(t,0,.119,.109,.141,.043,'POPCORN',cream,'Narrow',677,6)
 const r=rng(43089)
 for(let i=0;i<31;i++){
  const a=i*2.39996,d=.018*Math.sqrt(i),c=r.b(.018,.029)
  t.ball(d*cos(a),.261-d*.308+r.b(-.009,.01),d*sin(a),c,tint(0xeac681,r.b(.924,1.208)),M.MATTE,c,c*.852,4)
 }
 const v=q.sub(-.188,-4.638,-.411)
 v.box(0,.078,0,.189,.152,.107,steel,metal)
 v.box(0,.082,.059,.117,.071,.019,black,metal)
 v.front(0,.083,.077,.114,.054,cream,M.MATTE)
 for(let j=0;j<3;j++)v.box(0,.096+.004*j,.086+.006*j,.12-.009*j,.039,.003,cream,M.MATTE)
 for(let [x,d]of [[2.864,4.769],[3.722,5.81]]){
  const u=q.sub(x,-d,x*.819)
  u.flat(0,.003,0,.143,.141,bone)
  u.pole(0,0,.004,.145,.028,0x8b5d37,M.IRON,.039,10)
  u.pole(0,0,.143,.018,.039,0xe7ddce,M.MATTE,.041,10)
 }
}
