// The retail floor opens into a teaching kitchen. Tables, student poses
// and bowls use the same marks so that the handles stay inside the grips.
import {M,pi,sin,cos,tint,round,rng} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {tracklights,glazing,tablet} from './display.js'
import {sur} from './villageSuitePlan.js'
import {shopDoor,envelope,placard} from './villageRoom.js'
import {milk,iron,wood,ash,steel,navy,red,green,bronze,coal,tin,dish,spoonPot,oil,panSet,plateStack,espresso,mill} from './cookware.js'
import {benches,line,station,workHeight as table,reach,lesson} from './cooking.js'

const white=0xf9f8f6,slate=0x4b5960,chalk=0xd6d1c2,dark=0x403a34,wine=0x91251c,sage=0x88976b,
 black=0x181817,lemon=0xeabd48,orange=0xe2672e,grain=0xc5a076,grey=0x999997
export function surFront(q,v,l){
 shopDoor(q,v,l,sur,{h:2.185,b:.246,spacing:2.039,bar:2.142,material:M.METAL,glassStrength:.167})
}

function art(name){
 return pic('sur-'+name,358,446,(c,w,h)=>{
  const rect=(x,y,a,d,t)=>{c.fillStyle=t;c.fillRect(x,y,a,d)}
  const oval=(x,y,a,d,t)=>{c.beginPath();c.ellipse(x,y,a,d,0,0,pi*2);c.fillStyle=t;c.fill()}
  const text=(s,y,W,H,col,font='Sans',weight=620,gap=0)=>textFit(c,s,w*.5,y,W,H,font,weight,col,gap)
  const paper='#f9f4e9',ink='#252522',scarlet='#a02a1b',coffee='#503120'
  const r=rng(121)
  if(name==='pasta'){
   rect(0,0,w,h,'#38372e')
   for(let i=0;i<17;i++)rect(0,i*29,w,1,'#747064')
   rect(0,0,w,188,'#38372e')
   text('COOKING SCHOOL',32,251,18,paper,'Sans',620,17)
   text('Fresh pasta',92,271,54,'#efd9ac','Fraunces',510)
   text('by hand',139,163,38,'#fff6e2','Script',450)
   for(let i=0;i<3;i++){
    c.save();c.translate(59+i*116,277+(i%2?58:-25));c.rotate(r.b(-.16,.23))
    oval(0,0,71,62,'#201e183f')
    for(let j=0;j<16;j++){
     c.strokeStyle=r.pick(['#c39043','#dbc985','#efda8c','#c69650','#f0c269'])
     c.beginPath();c.ellipse(r.b(-19,18),r.b(-22,22),r.b(36,53),r.b(14,26),r.b(-.83,.81),0,pi*2);c.lineWidth=6.4;c.stroke()
    }
    c.restore()
   }
   for(let i=0;i<120;i++)oval(r.b(0,w),r.b(188,412),r.b(1,4),r.b(1,4),'#fffcdd83')
   rect(0,395,w,51,'#f6ebd9');text('Sur La Table',422,149,28,ink,'Script',430)
  }else if(name==='coffee'){
   rect(0,0,w,h,'#483025')
   oval(177,154,139,136,'#2d1913');oval(174,144,136,136,'#cbb9aa')
   oval(274,221,43,32,paper);oval(274,221,32,21,'#b8a69a')
   oval(161,133,109,109,paper);oval(161,133,99,99,'#874a25')
   for(let j=0;j<9;j++){
    const y=180-j*13
    for(let k of [-1,1]){
     oval(161+(j+3)*k*4,y,22,12,paper)
     oval(161+(j+3)*k*4,y-8,23,9,'#b6743e')
    }
   }
   rect(0,280,w,166,'#eee1d4')
   text('ESPRESSO',325,226,46,coffee,'Fraunces',450,4)
   text('THE COFFEE BAR',385,237,21,ink,'Sans',650,14)
  }else if(name==='braise'){
   rect(0,0,w,h,'#e7e1c8')
   oval(199,264,159,91,'#bb9571');oval(181,266,119,56,scarlet)
   rect(61,183,239,89,scarlet);rect(28,194,302,16,'#d4441e')
   oval(181,181,133,47,'#7e2419');oval(181,174,134,48,'#dd4c16')
   oval(177,164,97,36,'#ac2b10');oval(177,159,98,33,'#f26d26')
   rect(166,125,19,34,'#72553c');oval(176,125,29,13,ink);oval(176,119,24,9,'#d5be93')
   text('AUTUMN',52,231,29,scarlet,'Sans',590,13)
   text('Slow Sundays',379,314,46,coffee,'Fraunces',450)
  }else if(name==='blade'){
   rect(0,0,w,h,'#20272a')
   for(let i=0;i<4;i++){
    c.save();c.translate(39,68+i*68);c.rotate(-.129)
    rect(0,0,95,23,'#966745')
    for(let x of [18,46,77])oval(x,11,3,3,paper)
    c.fillStyle='#cfd4d2';c.beginPath();c.moveTo(96,0);c.lineTo(294,0);c.bezierCurveTo(259,37,238,38,96,39-i*6);c.fill()
    c.restore()
   }
   text('Cutlery',352,232,53,paper,'Fraunces',460)
   text('TRY A KNIFE',402,206,18,paper,'Sans',560,16)
  }
 })
}
function base(q,x,z,w,d,h,c=wood){
 q.box(x,.075,z,w-.077,.136,d-.064,coal,M.MATTE)
 q.box(x,h*.5+.041,z,w,h-.105,d,c,M.PLANK)
 q.box(x,h-.026,z,w+.029,.052,d+.027,ash,M.PLANK)
}
function pantry(q,w,l,c=milk){
 base(q,0,0,w,.733,.903,grey)
 const N=round(w/.506)
 for(let i=0;i<N;i++){
  const a=(i+.5-N*.5)*w/N,W=w/N-.017
  q.box(a,.466,.381,W,.749,.048,c,M.MATTE)
  q.box(a,.671,.409,W-.018,.025,.033,steel,M.METAL)
  if(l)q.box(a,.752,.406,.177,.014,.049,coal,M.METAL)
 }
}
function range(q,l){
 q.box(0,.482,0,1.556,.892,.731,steel,M.METAL)
 for(let i of [-1,1]){
  const x=i*.391
  q.box(x,.409,.381,.73,.592,.061,slate,M.METAL)
  q.front(x,.389,.415,.661,.406,0x222528,M.CHARCOAL)
  q.box(x,.657,.446,.628,.039,.061,steel,M.METAL)
 }
 for(let j=0;j<7;j++)q.pipe([.202*(j-3),.803,.337],[.202*(j-3),.803,.421],.052,wine,M.METAL,.048,9)
 q.box(0,.935,0,1.54,.019,.71,iron,M.MATTE)
 for(let x of [-.531,0,.531])for(let z of [-.166,.166]){
  q.pole(x,z,.939,.023,.106,grey,M.METAL,.122,10)
  q.pole(x,z,.962,.013,.091,black,M.MATTE,.091,10)
  if(l)for(let v of [-.091,.091])q.box(x+v,.971,z,.013,.021,.297,coal,M.METAL)
 }
 panSet(q,l,-.547,.99,.171,.246,red)
 panSet(q,l,.398,.991,-.105,.261,steel,3)
 q.box(0,2.446,-.041,1.327,.613,.595,grey,M.METAL)
 q.box(0,2.197,0,1.819,.262,.951,steel,M.METAL)
 q.box(0,2.089,.012,1.773,.059,.904,dark,M.METAL)
 if(l)for(let j=-9;j<=9;j++)q.box(j*.083,2.061,0,.033,.018,.758,grey,M.METAL)
 q.box(0,2.052,.396,1.69,.012,.029,0xfff8e5,M.GLOW)
}


function mixer(f,l,x,y,z,c=red){
 const q=f.sub(x,z,0,y)
 q.box(0,.022,0,.314,.042,.198,c,M.GLAZE)
 if(l)q.ball(.089,.033,0,.125,c,M.GLAZE,.024,.111,9)
 q.pole(-.107,0,.037,.231,.072,c,M.GLAZE,.067,l===2?11:7)
 dish(q,l,.081,0,.053,.221,steel)
 q.pole(.108,0,.104,.187,.011,coal,M.METAL)
 q.pipe([-.114,.288,0],[.123,.288,0],.083,c,M.GLAZE,.067,12)
 if(!l)return
 q.ball(-.117,.288,0,.084,c,M.GLAZE,.083,.083,10)
 q.ball(.129,.288,0,.048,c,M.GLAZE,.065,.067,10)
 if(l){
  q.pipe([.046,.288,0],[.108,.288,0],.072,steel,M.METAL,.072,11)
  q.pipe([-.116,.28,.058],[-.116,.241,.115],.012,coal,M.METAL)
 }
}
function sink(q,l){
 pantry(q,1.66,l,slate)
 q.flat(0,.906,0,1.042,.531,navy,M.METAL)
 q.flat(0,.91,0,.976,.473,grey,M.CHARCOAL)
 q.pole(0,-.302,.905,.428,.023,steel,M.CHROME)
 q.pipe([0,1.321,-.302],[0,1.392,-.194],.021,steel,M.CHROME)
 q.pipe([0,1.392,-.194],[0,1.347,-.071],.021,steel,M.CHROME)
 q.pole(0,-.071,1.229,.124,.026,steel,M.CHROME)
 if(l)soap(q,.58,.905,-.178)
}
function soap(q,x,y,z){
 q.pole(x,z,y,.151,.041,0x925735,M.GLAZE,.037,9)
 q.pole(x,z,y+.151,.056,.018,black,M.METAL,.016,7)
 q.box(x+.025,y+.207,z,.079,.012,.022,iron,M.MATTE)
}
function hoodLights(q,w){
 q.box(0,2.551,0,w,.092,.409,grey,M.METAL)
 q.flat(0,2.501,0,w-.081,.325,0xfff6db,M.GLOW)
 for(let x of [w*.44,-w*.44])q.pole(x,0,2.577,.174,.017,steel,M.METAL)
}
function lessonTables(f,l){
 for(const x of benches){
  const q=f.sub(x,line)
  base(q,0,0,3.23,1.593,table,slate)
  hoodLights(q,3.189)
  for(let i of [-1,0,1]){
   const p=q.sub(i*1.036,0)
   for(let s of [-1,1]){
    const a=p.sub(0,.806*s,s<0?pi:0)
    a.box(0,.525,0,.991,.661,.014,0x47545a,M.METAL)
    a.box(0,.711,.013,.364,.021,.046,steel,M.METAL)
   }
   p.flat(0,table+.003,0,.392,.339,iron,M.METAL)
   if(i===-1)panSet(p,l,0,table+.005,0,.22,steel,1)
   else if(i)spoonPot(p,l,0,table+.006,0,milk,3,.063)
   else{
    oil(p,l,-.102,table+.006,-.011,.268,0x6b6e1a)
    tin(p,l,.068,.039,table+.006,white,.125)
   }
  }
 }
 for(let [x,z,a,pose,id]of lesson){
  const p=f.sub(x,z,a,table)
  // Work surface in each cook's local coordinates, right side +z.
  p.box(.484,.009,-.243,.253,.011,.141,0xeadcc7,M.FABRIC)
  for(let i=0;i<2;i++)p.flat(.401+i*.023,.016,-.244,.009,.137,navy,M.MATTE)
  if(pose===7){
   dish(p,l===2?2:0,reach,0,.002,.274,id%2?milk:steel)
   p.pole(reach,0,.052,.027,.086,0xeab757,M.MATTE,.114,18)
   if(l)for(let i=0;i<3;i++){
    const r=p.sub(.554+[.011,.06,.091][i],.214+[.005,.064,-.005][i],id*.842+i*1.98)
    r.ball(0,.03,0,.037,i?milk:0xe3bf97,M.MATTE,.029,.027,9)
   }
  }else if(pose===8){
   p.box(.512,.018,0,.353,.036,.321,ash,M.PLANK)
   p.ball(.512,.035,0,.144,0xeecb7f,M.MATTE,.008,.113,16)
  }else{
   p.box(.521,.019,.043,.361,.036,.317,ash,M.PLANK)
   if(l)for(let k=0;k<10;k++)p.pipe([.391,.049,.057+.009*k],[.656,.048,.058+.009*k],.0044,0xfee18c,M.MATTE,.004,5)
   p.pole(.561,-.015,.035,.017,.063,0xe1b360,M.MATTE,.069,12)
   p.pipe([.37,.062,-.079],[.689,.062,-.079],.023,wood,M.PLANK,.023,9)
  }
  if(l){
   dish(p,1,.47,.34,.003,.111,milk)
   p.pole(.47,.34,.02,.012,.039,id%3?sage:red,M.MATTE,.045,11)
  }
 }
}
function kitchen(q,l){
 for(let [x,w] of [[-6.365,6.323],[1.309,5.077]]){
  const p=q.sub(x,-12.127)
  p.box(0,.343,0,w,.686,.417,navy,M.PLANK)
  p.box(0,.697,0,w+.013,.057,.479,grain,M.PLANK)
  glazing(p,0,w-.046,.731,2.308,3,black,l,0,0,.042,.13)
  p.box(0,2.53,0,w,.447,.218,milk,M.MATTE)
  for(let s of [-1,1])p.box(s*(w*.5-.038),1.509,0,.073,1.714,.153,iron,M.METAL)
 }
 sign(q,-6.421,2.497,-12.012,3.013,.207,'COOKING SCHOOL',inkColor,'Sans',660,17,false,true)
 q.box(-2.223,2.531,-12.129,2.065,.42,.207,milk,M.MATTE)
 placard(q,-3.737,1.427,-12.002,.723,.904,art('pasta'))
 q.box(3.121,1.377,-16.712,.153,2.751,8.389,navy,M.PLANK)
 q.box(2.948,.467,-16.712,.166,.934,8.37,navy,M.PLANK)
 const board=q.sub(3.016,-16.499,pi*.5)
 placard(board,0,1.797,.016,3.372,1.234,recipe())
 board.box(0,1.152,.056,3.41,.041,.146,ash,M.PLANK)
 for(let s of [-1,1]){
  const p=board.sub(s*2.628,.074)
  p.box(0,1.83,0,1.584,.055,.107,wood,M.PLANK)
  for(let j=-1;j<=1;j++)suspended(p,l,j*.464,1.472,.166,j?bronze:steel)
 }
 // White running bond behind the ranges.
 q.front(-3.324,1.644,-20.899,12.416,1.773,chalk,M.MATTE)
 if(l)for(let j=0;j<13;j++)for(let i=0;i<42;i++)q.front(-9.312+.292*(i+(j%2)*.5),.879+j*.135,-20.891,.286,.129,tint(white,1-.024*((j+i)%3)),M.GLAZE)
 for(let x of [-5.722,-.828])range(q.sub(x,-20.425),l)
 for(let [x,w] of [[-7.573,2.108],[-3.27,3.25],[1.417,2.854]]){
  const p=q.sub(x,-20.424)
  pantry(p,w,l,slate)
  mixer(p,l,-w*.31,.904,0,x<-4?red:milk)
  oil(p,l,.284,.906,0,.334,0x574b2a)
  spoonPot(p,l,.747,.905,.037,milk,6)
  for(let h of [1.528,1.978]){
   p.box(0,h,-.168,w-.146,.041,.376,ash,M.PLANK)
   for(let i=0;i<4;i++){
    const a=(i-1.5)*(w-.252)/4
    if(i%2)plateStack(p,l,a,-.168,h+.023,.297,i===1?milk:sage,5)
    else panSet(p,l,a,h+.023,-.153,.251,h>1.8?steel:bronze,1)
   }
  }
 }
 sink(q.sub(-9.132,-17.54,-pi*.5),l)
 for(let [z,w] of [[-19.429,1.971],[-14.494,4.271]]){
  const v=q.sub(-9.131,z,-pi*.5)
  pantry(v,w,l,slate)
  spoonPot(v,l,.628,.906,-.154,milk,7)
  plateStack(v,l,.209,.141,.903,.332,milk,8)
  plateStack(v,l,-.323,.049,.903,.26,milk,7)
  v.box(0,1.918,-.162,w-.06,1.044,.367,milk,M.PLANK)
  for(let i=0;i<round(w/.529);i++)v.box((i-(round(w/.529)-1)*.5)*.519,1.63,.031,.148,.013,.078,grey,M.METAL)
 }
 lessonTables(q,l)
}
const inkColor=0x263131
export function surStock(q,l){
 envelope(q,sur,0xb7a997,0xeee4d6,0xf1ede3,0xe5dfd4,0x71665c)
 for(let x of [-8.251,-5.402,-2.381,.782,3.82,6.435,8.475]){
  tracklights(q.sub(x,-6.112,pi*.5),0,0,2.661,11.929,8,l,slate)
  tracklights(q.sub(x,-16.604,pi*.5),0,0,2.645,8.015,5,l,slate)
 }
 // The room is backlit behind several layers of glass. Keep the
 // furnishings in silhouette beyond the arcade and omit the small stock.
 kitchen(q,l===2?2:0)
 retail(q,l===2?2:0,l)
}


const glazes=[red,0xad161f,orange,0xe98335,lemon,0xf3ead7,sage,green,0x2c5566,0x447cac,navy,coal]
const color=i=>glazes[i%glazes.length]
function tableCard(q,x,y,z,text,w=.31){
 q.box(x,y+.063,z,w,.126,.014,milk,M.MATTE)
 sign(q,x,y+.068,z+.01,w-.027,.048,text,black,'Sans',630,2)
 q.box(x,y+.009,z,w+.004,.018,.069,iron,M.METAL)
}
function cloth(q,x,y,z,c,t=0){
 const K=3+t
 for(let i=0;i<K;i++){
  const p=q.sub(x,z,(i*.377%1-.5)*.085)
  p.box(0,y+.018+i*.036,0,.323,.035,.233,i%2?chalk:c,M.FABRIC)
  for(let s of [-1,1])p.box(s*.122,y+.019+i*.036,0,.018,.036,.239,i%2?c:milk,M.FABRIC)
 }
}
function place(q,l,x,y,z,c,i){
 const p=q.sub(x,z,0,y)
 p.box(0,.008,.036,.391,.016,.381,tint(c,.793),M.FABRIC)
 plateStack(p,l,0,.016,.018,.272,milk,1)
 plateStack(p,l,0,.015,.057,.203,c,1)
 dish(p,l,0,.016,.097,.156,milk)
 if(l){
  p.box(-.175,.021,.031,.051,.011,.26,milk,M.FABRIC)
  for(let s of [-1,1]){
   p.pipe([s*.17,.033,.134],[s*.17,.033,-.055],.007,steel,M.METAL)
   p.box(s*.17,.032,-.061,.026,.012,.051,steel,M.CHROME)
  }
  p.pole(.178,-.156,.018,.012,.044,steel,M.METAL,.037,7)
  p.pole(.178,-.156,.022,.084,.005,steel,M.METAL,.005,7)
  dish(p,1,.178,-.156,.104,.086,i?0xa3b4ae:chalk)
 }
}
function windows(q,l){
 // The change in height of each bank of tables leaves views across the store.
 const p=q.sub(-7.341,-1.041,pi)
 base(p,0,0,2.932,1.039,.573)
 p.box(0,.816,-.273,2.764,.521,.433,iron,M.METAL)
 p.box(0,1.084,-.273,2.817,.054,.479,ash,M.PLANK)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.449
  panSet(p,l,x,1.111,-.251,.289,i%2?steel:bronze,i%2?3:1)
  const b=p.sub(x,.187,-.682)
  panSet(b,l,-.035,.574,0,.274,bronze,i%2?2:1)
 }
 tableCard(p,.326,.577,.425,'Sautés')
 const v=q.sub(-3.127,-1.107,pi)
 base(v,0,0,2.432,1.07,.661,0xa87852)
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){
  const x=(i-2)*.469,z=-.208+j*.464
  if(!i&&!j)continue
  if(j&&i===4){
   for(let k of [-1,1])mill(v,l,x+.077*k,.666,z,k===1?wood:iron,.341)
  }else spoonPot(v,l,x,.664,z,milk,17+i*3+j,.109)
 }
 v.box(-.938,1.102,-.399,.046,.897,.046,coal,M.METAL)
 placard(v,-.938,1.458,-.343,.643,.803,art('pasta'))
 placard(v.sub(-.938,-.455,pi),0,1.458,0,.643,.803,art('pasta'))
 let e=q.sub(3.028,-1.152,pi)
 base(e,0,0,2.609,1.294,.435,slate)
 for(let j=0;j<3;j++){
  const h=.436+.289*j,z=.424-.402*j
  if(j)e.box(0,.42+.289*j*.5,z,2.539,j*.289,.391,grain,M.PLANK)
  for(let i=0;i<5;i++)panSet(e,l,(i-2)*.489,h,z,.332-j*.019,color(i+3*j))
 }
 e.box(.153,1.621,-.51,.037,1.28,.046,iron,M.METAL)
 placard(e,.153,1.827,-.462,.73,.917,art('braise'))
 placard(e.sub(.153,-.57,pi),0,1.827,0,.73,.917,art('braise'))
 e=q.sub(6.978,-1.051,pi)
 base(e,0,0,3.624,1.064,.792,0xa37449)
 if(l)for(let x of [-1.523,1.504])cloth(e,x,.799,.149,red,4)
 for(let i=0;i<5;i++){
  let x=(i-2)*.59
  place(e,l,x,.793,.202,i%2===0?navy:green,i)
  if(i%2)plateStack(e,l,x,-.264,.794,.288,white,7)
  else dish(e,l,x,-.252,.794,.287,i===4?sage:orange)
 }
 if(l){
  for(let a of [-1,1]){
   const g=e.sub(a*1.559,-.219)
   g.pole(0,0,.795,.151,.109,green,M.GLAZE,.086,10)
   g.pole(0,0,.949,.064,.075,green,M.GLAZE,.048,10)
   for(let j=0;j<7;j++){
    let p=g.sub(0,0,j*2.399),h=1.25+.166*sin(j*1.719)
    p.pipe([0,1,0],[.169,h,0],.006,0x655630,M.MATTE)
    for(let k=0;k<5;k++)p.ball(.125+.019*k,h-.074+.026*k,.039*(k%2-.5),.031,k%2?orange:lemon,M.FABRIC,.018,.047,6)
   }
  }
 }
}
// Wall knives and loose samples share a sharpened bevel, the contrast
// between the spine and blade, a riveted grip and four distinct tips.
function knife(q,l,x,y,z,c,h,kind=0,onBoard=false){
 const v=q.sub(x,z,0,y)
 const at=(X,Y,D)=>onBoard?v.p(X,D,-Y):v.p(X,Y,D)
 const box=(u,t,d,w,H,D,col,m)=>onBoard?v.box(u,d,-t,w,D,H,col,m):v.box(u,t,d,w,H,D,col,m)
 const N=onBoard?[0,1,0]:[-v.v,0,v.u]
 box(0,-.058,0,.027,.127,.023,c,M.MATTE)
 box(0,.005,0,.034,.015,.024,steel,M.METAL)
 const w=[.051,.029,.069,.023][kind],L=-.014,R=w+L
 let edge=[[R,.011],[R,h*.547],[R-.066*w,h*.751],[R-.29*w,h*.893],[L,h]]
 if(kind===1)edge=[[R,.011],[R,.532*h],[.004,.871*h],[0,h],[L,h*.51]]
 if(kind===2)edge=[[R,.011],[R,h-.008],[R-.004,h],[L,h]]
 if(kind===3){
  edge=[[R,.011]]
  for(let i=1;i<=24;i++)edge.push([R-.0019*(i%2),.011+(h-.021)*i/24])
  edge.push([R-.005,h-.002],[L,h])
 }
 for(let i=0;i<edge.length-1;i++){
  const [X,Y]=edge[i],[U,V]=edge[i+1]
  v.b.tri(at(L,.011,0),at(X,Y,.004),at(U,V,.004),0xb8c3c4,M.METAL,N)
  if(l===2&&X>L&&U>L)v.b.quad(at(X,Y,.004),at(U,V,.004),at(U-.005,V,.007),at(X-.005,Y,.007),white,M.METAL,N)
 }
 if(l===2){
  for(let j=0;j<3;j++)box(0,-.026-j*.034,.013,.005,.006,.002,steel,M.METAL)
  box(-.01,h*.224,.007,.004,h*.267,.001,0x9d9e9c,M.METAL)
  if(kind===2)box(L+.009,h-.011,.007,.006,.006,.001,0x323231,M.METAL)
 }
}
function cutlery(q,l){
 base(q,0,0,3.311,1.518,.871)
 q.box(0,1.465,0,3.198,1.27,.123,dark,M.PLANK)
 q.box(0,2.014,0,3.21,.133,.572,wood,M.PLANK)
 for(let s of [0,1]){
  const g=q.sub(0,0,s*pi)
  for(let i of [-1,0,1]){
   const v=g.sub(1.03*i,0)
   if(i===1&&s===0){
    placard(v,0,1.539,.085,.752,.936,art('blade'))
   }else{
    if(l)for(let h of [1.175,1.589]){
     v.box(0,h+.044,.079,.918,.051,.031,0x1c1d1d,M.METAL)
     const idx=i+1+(h>1.5?1:0)+s
     for(let k=0;k<8;k++){
      const t=(idx+(k%4===0?1:0))%4
      const x=(k-3.5)*.111
      knife(v,l,x,h,.117,idx===1?0x704629:k%4?black:0x926548,.093+.0157*k,t)
      if(l&&h>1.45){
       v.box(x,1.426,.112,.078,.034,.005,milk,M.MATTE)
       v.front(x,1.431,.116,.051,.005,iron)
       v.front(x,1.418,.116,.031,.007,dark)
      }
     }
    }
   }
   v.box(0,.901,.455,.919,.057,.517,grain,M.PLANK)
   v.box(0,.933,.458,.822,.022,.472,ash,M.PLANK)
   if(l){
    for(let j=0;j<3;j++)knife(v.sub(-.261+.182*j,.484,-.318),l,0,.958,0,i?0x3c2b26:coal,.153+.021*j,(i+j+1)%4,true)
    tableCard(v,.271,.951,.655,['Chef’s Knives','Paring','Bread','Santoku','Cleavers','Utility'][i+1+3*s],.265)
   }
   v.box(-.504,1.451,.108,.034,1.103,.167,ash,M.PLANK)
  }
  glazing(g,0,3.176,1.016,1.938,3,wood,l,.204,0,.023,.153)
  g.box(0,1.943,.147,3.176,.016,.187,milk,M.GLOW)
 }
}


function bakeryWall(q,l,w,k){
 const N=round(w/1.426),W=w/N
 const rack=[.17,.546,.93,1.348,1.776,2.138]
 q.box(0,1.151,-.283,w,2.302,.136,k===3?slate:wood,M.PLANK)
 for(let j=0;j<=N;j++){
  const x=(j-N*.5)*W
  q.box(x,1.178,.006,.042,2.274,.581,grain,M.PLANK)
 }
 for(let i=0;i<rack.length;i++){
  const y=rack[i]
  q.box(0,y,0,w,.034,.597,ash,M.PLANK)
  q.box(0,y-.012,.292,w,.043,.023,steel,M.METAL)
  if(l)q.box(0,y-.031,.228,w-.043,.01,.039,0xffefd5,M.GLOW)
  for(let j=0;j<N;j++){
   const p=q.sub((j+.5-N*.5)*W,.042,0,y+.019)
   const id=j+3*i+2*k,C=color(id)
   if(!l){
    p.box(0,i%2?.062:.111,0,.85*W,i%2?.121:.213,.289,C,M.MATTE)
    continue
   }
   for(let a of [-.34,.02,.36])p.box(W*a,-.031,.265,.109,.041,.005,milk,M.MATTE)
   if(i===5){
    if(l)for(let t of [-1,0,1]){
     const c=k===3?milk:t===1?C:tint(ash,.571)
     const g=p.sub(t*W*.267,0)
     g.box(0,.159,0,W*.243,.307,.338,c,M.MATTE)
     if(l===2)g.front(0,.156,.172,W*.224,.29,white,M.SIGN,packet((id+t+7)%6))
    }
    continue
   }
   if(k===3){
    const r=rng(id*200+i)
    for(let m=0;m<5;m++){
     const x=(m-2)*W*.187
     const c=[green,milk,orange,red,navy][(j*3+i+m%2)%5]
     if(i===2||i===4&&j%2){
      const h=r.b(.233,.298)
      p.box(x,h*.5,.016,.194,h,.158,0xb78e5c,M.PLANK)
      if(l)p.front(x,h*.52,.102,.192,h*.943,white,M.SIGN,packet((i+j+Math.floor(m/3))%6))
     }else if(i===3){
      if(l&&m%2===0)cloth(p,x,.003,.047,c,4)
     }else{
      tin(p,l===2?1:0,x,.072,0,c,.157)
      if(!l)continue
      if(i===1||i===4)tin(p,1,x,.072,.176,tint(c,.914),.128)
      else oil(p,1,x,0,-.157,.275,m%2?green:0x654321)
     }
    }
   }else if(k===2){
    for(let t of [-1,0,1]){
     const x=t*W*.272,c=j%2?C:milk
     if((id+i+t)%3===0)plateStack(p,l&&1,x,0,0,.273,c,5)
     else if(i%2)dish(p,l&&1,x,0,0,.268,c)
     else for(let a of [-1,1])dish(p,l&&1,x+a*.084,.068,0,.113,t<0?milk:c,true)
    }
   }else if(k===0){
    for(let t of [-1,0,1]){
     const c=i<3?color(id+i):i===4?bronze:steel
     panSet(p,l&&1,t*W*.303,0,0,i===1?.307:.243,c,i<3?0:i===3?3:1)
    }
   }else{
    for(let t of [-1,0,1]){
     const x=t*W*.257
     if(i===1||i===3)plateStack(p,l&&1,x,.033,0,.299,t===0?C:milk,3)
     else if(i===2){
      oil(p,l,x,0,.063,.265,green)
      oil(p,l,x+.153,0,.014,.288,0x805429)
     }else mill(p,l&&1,x,0,0,t===0?iron:wood,.278)
    }
   }
  }
 }
}
function suspended(p,l,x,h,r,c){
 const v=p.sub(x,0)
 v.box(0,h+.187,0,.03,.351,.019,iron,M.METAL)
 v.pipe([0,h+.325,0],[0,h+.369,0],.019,c,M.METAL,.022,7)
 v.pipe([0,h,-.053],[0,h,.051],r,c,M.METAL,r*.917,l===2?19:12)
 v.disk(0,h,.055,r*.82,r*.82,tint(c,.816),M.METAL)
 v.disk(0,h,-.055,r*.909,r*.909,coal,M.MATTE)
 if(l)for(let s of [-1,1])v.disk(0,h+r*.767,s*.059,.013,.013,steel,M.METAL)
}
function copper(q,l){
 base(q,0,0,2.922,1.98,.718,slate)
 for(let s of [-1,1]){
  const p=q.sub(0,.268*s,s===1?0:pi)
  p.box(0,1.793,0,2.936,.029,.044,bronze,M.METAL)
  for(let j of [-1,1])p.pole(j*1.339,0,.721,1.417,.022,iron,M.METAL,.022,7)
  for(let i=0;i<7;i++){
   const x=(i-3)*.405
   suspended(p,l,x,1.438,i%2?.144:.173,i%3?bronze:steel)
  }
  for(let i=0;i<5;i++){
   const x=(i-2)*.554,g=p.sub(x,.337,-.401)
   if(i%3===0)panSet(g,l,0,.719,.011,.313,bronze,1)
   else panSet(g,l,-.054,.719,0,.246,i%2?steel:bronze,2)
  }
 }
 q.box(0,.822,0,2.506,.209,.566,wood,M.PLANK)
 for(let s of [-1,1])tableCard(q.sub(0,0,s<0?pi:0),.547,.725,.89,'Copper',.264)
 for(let t of [-1,0,1])panSet(q,l,t*.687,.929,0,.329,bronze,3)
}
function retail(q,l,level){
 windows(q,level)
 cutlery(q.sub(-2.587,-5.448,pi*.5),l)
 copper(q.sub(-5.983,-5.193,pi*.5),l)
 bakeryWall(q.sub(-9.183,-6.883,-pi*.5),l,8.713,0)
 bakeryWall(q.sub(9.131,-15.856,pi*.5),l,9.643,2)
 bakeryWall(q.sub(9.136,-6.284,pi*.5),l,7.676,3)
 bakeryWall(q.sub(3.515,-16.66,-pi*.5),l,8.081,1)
 const register=q.sub(6.177,-5.366,pi*.5)
 base(register,0,0,4.446,1.028,.936,wood)
 for(let i of [-1,1]){
  const p=register.sub(i*1.209,0)
  tablet(p.sub(0,0,pi),.342,-.17,.94,l)
  tablet(p,-.318,.283,.939,l,1)
  p.box(.037,.964,-.32,.56,.043,.343,grey,M.METAL)
  for(let j=0;j<5;j++){
   p.box(.738+.022*j,1.096,.074,.009,.324,.292,j%2?milk:grain,M.MATTE)
   for(let s of [-1,1])p.pipe([.738+.022*j,1.269,.079+s*.064],[.738+.022*j,1.32,.073],.006,dark,M.FABRIC)
  }
 }
 register.box(0,.551,.516,4.107,.498,.029,coal,M.PLANK)
 sign(register,0,.539,.536,1.432,.317,'Sur La Table',white,'Script',420,0,false,true)
 const bake=q.sub(-6.524,-9.62)
 base(bake,0,0,3.133,1.309,.819)
 for(let i=-2;i<=2;i++){
  mixer(bake,l,i*.604,.823,.239,color(i+4))
  panSet(bake,l,i*.599,.82,-.342,.311,color(i+7))
 }
 tableCard(bake,.913,.825,.571,'Baking')
 const china=q.sub(-2.624,-9.608)
 base(china,0,0,1.804,1.352,.646,coal)
 for(let x of [-.691,-.229,.236,.701])for(let z of [-.437,0,.44]){
  const c=z===0?milk:x<0?green:navy
  plateStack(china,l,x,z,.648,.319,c,x<0?7:4)
  dish(china,l,x,z,x<0?.83:.762,.213,z===0?green:milk)
 }

 const supper=q.sub(2.714,-5.371,pi*.5)
 base(supper,0,0,3.757,1.636,.801,0xb38354)
 for(let i=-2;i<=2;i++){
  const x=i*.683
  for(let s of [-1,1])place(supper.sub(x,s*.51,s<0?pi:0),l,0,.803,0,i%2?green:orange,i%2)
  if(i===0)panSet(supper,l,0,.802,0,.343,red)
  else if(i%2)for(let j of [-1,1])mill(supper,l,x+j*.079,.801,0,j===1?wood:black,.278)
  else plateStack(supper,l,x,0,.802,.29,milk,6)
 }
 for(let [x,z,c] of [[2.666,-9.783,orange],[6.245,-9.742,wood]]){
  const p=q.sub(x,z)
  base(p,0,0,1.914,1.381,.713,wood)
  p.box(0,.84,0,1.802,.253,.429,grain,M.PLANK)
  for(let s of [-1,1]){
   const g=p.sub(0,.445*s,s===1?0:pi)
   for(let i=0;i<4;i++){
    const a=.44*(i-1.5)
    if(c===orange)panSet(g,l,a,.718,0,.274,color(i+(s===1?0:4)))
    else{
     tin(g,l,a-.114,0,.715,color(i+2))
     mill(g,l,a+.09,.716,.01,i%2?wood:navy,.249)
    }
   }
  }
  for(let k of [-1,0,1]){
   if(c===orange)panSet(p,l,k*.544,.969,0,.314,[red,orange,sage][k+1])
   else spoonPot(p,l,k*.536,.969,0,milk,222+k)
  }
 }
 const coffee=q.sub(6.357,-15.071,pi*.5)
 base(coffee,0,0,4.601,1.478,.769)
 coffee.box(0,.876,0,4.484,.204,.571,slate,M.PLANK)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.742
  for(let s of [-1,1]){
   const g=coffee.sub(x,.473*s,s<0?pi:0)
   espresso(g,l,0,.772,0,i%2?steel:i?black:red,(i+s)%3!==0)
  }
  if(i!==3)spoonPot(coffee,l,x,.982,0,i%2?milk:iron,i*3)
 }
 placard(coffee,.131,1.524,.031,.944,1.179,art('coffee'))
 coffee.box(.131,1.163,-.023,.06,.495,.069,coal,M.METAL)
 placard(coffee.sub(.131,-.079,pi),0,1.524,.002,.944,1.179,art('coffee'))
 const bar=q.sub(6.566,-20.355)
 pantry(bar,5.485,l,slate)
 for(let j=0;j<6;j++)espresso(bar,l,.841*(j-2.5),.905,.109,[iron,red,steel,navy,coal,green][j])
 bar.box(0,1.851,-.335,5.55,1.311,.149,0x513123,M.PLANK)
 sign(bar,0,2.181,-.243,2.351,.243,'Coffee & Espresso',milk,'Fraunces',560,2,false,true)
 bar.box(0,1.404,-.066,4.95,.054,.388,wood,M.PLANK)
 if(l)for(let i=0;i<20;i++)dish(bar,1,.233*(i-9.5),0,1.431,.141,i%3?milk:color(i),true)
}


function recipe(){
 return pic('sur-recipe',896,328,(c,w,h)=>{
  const r=rng(1634)
  c.fillStyle='#273332';c.fillRect(0,0,w,h)
  c.strokeStyle='#efd6ab';c.lineWidth=2;c.strokeRect(13,13,w-26,h-26)
  const txt=(s,x,y,W,H,font='Sans',weight=620,col='#f2eee0')=>textFit(c,s,x,y,W,H,font,weight,col,0)
  txt('Fresh pasta',235,66,387,73,'Script',400)
  txt('T O D A Y   I N   T H E   K I T C H E N',235,131,329,16)
  txt('00 flour    +    eggs    +    a pinch of salt',238,214,367,28,'Fraunces',480,'#efd49c')
  txt('Tagliatelle   •   roasted squash   •   sage',235,263,350,19,'Fraunces',470)
  c.strokeStyle='#f2dfb2';c.lineWidth=3.6
  for(let i=0;i<12;i++){
   c.beginPath()
   c.moveTo(489,219+i*5)
   c.bezierCurveTo(617,222+i*6,602,126+i*6,826,171+i*4);c.stroke()
  }
  for(let [x,y,a]of [[552,98,-.8],[636,106,.3],[737,89,.74]]){
   c.save();c.translate(x,y);c.rotate(a)
   c.beginPath();c.moveTo(-25,0);c.bezierCurveTo(-25,-61,26,-60,26,0);c.bezierCurveTo(26,40,-25,39,-25,0)
   c.closePath();c.strokeStyle='#f1ece3';c.stroke();c.restore()
  }
  c.fillStyle='#e0d4b557'
  for(let i=0;i<6300;i++)c.fillRect(r.b(0,w),r.b(0,h),.7,r.b(.3,2))
 })
}
function packet(k){
 const goods=['Risotto','Olive Oil','Ravioli','Biscotti','Sea Salt','Espresso']
 return pic('sur-package-'+k,182,211,(c,w,h)=>{
  const palette=['#ded1ad','#3e5a41','#cf692d','#d0a875','#486670','#74472e']
  const paper='#f5eedb',cocoa='#4c3428'
  c.fillStyle=palette[k];c.fillRect(0,0,w,h)
  c.fillStyle=paper;c.fillRect(16,16,w-32,h-32)
  c.strokeStyle=palette[k];c.lineWidth=2;c.strokeRect(21,21,w-42,h-42)
  textFit(c,'Sur La Table',91,45,98,22,'Script',400,cocoa,0)
  textFit(c,goods[k],91,150,118,23,'Fraunces',640,cocoa,0)
  c.translate(91,94)
  for(let i=0;i<8;i++){
   c.rotate(pi/4)
   c.fillStyle=i%2?palette[k]:cocoa
   c.beginPath();c.ellipse(18,0,15,5.6,-.31,0,2*pi);c.fill()
  }
 })
}
