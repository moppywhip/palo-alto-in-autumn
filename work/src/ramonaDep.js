// Ramona frontage, suite 103. In the published plan the first salon aisle
// ends at Maruwu's party wall. Beside it the room runs back another 9 m.
import {pi,sin,cos,rng,tint,M} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {paper,silver,iron} from './millwork.js'
import {glass,tracklights,tablet} from './display.js'
import {bush} from './garden.js'
import {porcelain,head,stile,awningTile,body,ceiling,wall} from './ramonaFront.js'

const tea=0x6a8270,rose=0xb78868,gold=0xd6ac6b,umber=0x604939,sage=0x8d9c83,cream=0xffeed9
const signature=()=>pic('103 copper',399,144,(g,w,h)=>{
 textFit(g,'Đẹp',103,71,166,112,'Script',400,'#fff',2,true)
 textFit(g,'B E A U T Y   L O U N G E',255,98,244,19,'Sans',520,'#fff',2)
 g.lineCap='round';g.lineWidth=3;g.strokeStyle='#fff'
 g.beginPath();g.moveTo(167,77);g.bezierCurveTo(218,60,364,84,377,32);g.stroke()
})
const menu=()=>pic('103 menu',213,271,(g,w,h)=>{
 g.fillStyle='#eddac3';g.fillRect(0,0,w,h)
 g.strokeStyle='#84654f';g.lineWidth=1.3;g.strokeRect(7,6,199,259)
 textFit(g,'Đẹp',106,42,98,41,'Script',460,'#735040',4,true)
 for(let i=0;i<5;i++)textFit(g,['BEAUTY LOUNGE','Herbal head spa','Manicures','Facials','Sugaring'][i],106,84+i*38,174,17,i?'Fraunces':'Sans',520,'#6d4431',i?.5:10)
})
// The arcade awnings swell along two axes. Their leading edges remain
// straight at the spring, like a curved valance over a fanlight.
export function bonnet(f,w,l,color,r=.706,d=.951,spring=2.695){
 const m=l===2?27:l?15:7,n=l===2?9:l?7:4
 const p=(i,j)=>{
  const a=pi*(i/m-.5),b=j*pi*.5/n
  return [w*.5*sin(a),spring+r*cos(a)*cos(b),.009+d*cos(a)*sin(b)]
 }
 for(let i=0;i<m;i++){
  for(let j=0;j<n;j++){
   const a=f.p(...p(i,j)),b=f.p(...p(i+1,j))
   const c=f.p(...p(i,j+1)),v=f.p(...p(i+1,j+1))
   if(i===0)f.b.tri(a,v,b,color,M.FABRIC)
   else if(i===m-1)f.b.tri(a,c,b,color,M.FABRIC)
   else f.b.quad(a,c,v,b,color,M.FABRIC)
  }
  const a=p(i,n),b=p(i+1,n),c=[a[0],a[1]-.148,a[2]],v=[b[0],b[1]-.148,b[2]]
  f.b.quad(f.p(...a),f.p(...c),f.p(...v),f.p(...b),tint(color,.91),M.FABRIC)
  if(l===2)f.pipe(c,v,.012,tint(color,1.31),M.FABRIC,.012,4,false)
 }
}
function blade(f,l){
 let v=f.sub(0,.661,pi/2)
 v.box(0,3.796,0,1.339,.043,.04,iron,M.METAL)
 v.box(-.658,3.786,0,.058,.427,.081,iron,M.METAL)
 v.pipe([-.616,3.984,0],[.518,3.806,0],.016,iron,M.METAL)
 for(let u of [-.369,.369])v.pole(u,0,2.8,.996,.014,iron,M.METAL)
 v.box(0,3.338,0,1.071,.638,.059,0x38473e,M.METAL)
 v.box(0,2.868,0,.957,.178,.055,0x3a463b,M.METAL)
 if(l===2){
  for(let y of [3.049,3.632])v.box(0,y,0,1.016,.011,.067,gold,M.METAL)
  for(let a of [-.516,.453]){
   const p=i=>[a+.104*cos(i*.36)*i/17,3.873+.104*sin(i*.36)*i/17,0]
   for(let i=0;i<18;i++)v.pipe(p(i),p(i+1),.013,iron,M.METAL,.013,5,false)
  }
 }
 if(l)for(let s of [0,pi]){
  const g=v.sub(0,0,s)
  sign(g,0,3.341,.033,.987,.389,signature(),0xffe1b1)
  sign(g,0,2.867,.031,.881,.106,'BEAUTY LOUNGE',0xffead3,'Sans',560,9)
 }
}
function trough(f,l,j){
 const v=f.sub(0,.252),r=rng(308+j),wc=0x674036
 v.box(0,.299,0,2.737,.25,.493,wc,M.PLANK)
 v.box(0,.438,0,2.796,.051,.562,0x684339,M.PLANK)
 v.box(0,.464,0,2.714,.018,.49,0x3c281d,M.SOIL)
 for(let s of [-1,1])v.box(1.091*s,.168,0,.219,.098,.447,wc,M.PLANK)
 if(l)for(let i=0;i<11;i++){
  const u=(i-5)*.238,h=r.b(.163,.307)
  bush(v,u,.409,r.b(-.079,.062),r.b(.159,.242),h,r.pick([0x617f31,0x355b31,0x555f28]),r,l,r.pick([0xfff4ee,0xf7dd37,0xc25682,0xe49cb4,0xb88cc2]))
 }
}
export function depBay(f,q,i,l){
 const y=.162,v=q.sub(0,0,0,y)
 head(q,l,2.997,2.756,.721,paper)
 bonnet(f,3.027,l,0x2e292c)
 if(i!==1){
  trough(f,l,i)
  awningTile(v,2.996,.236,l,0x508885)
  glass(q,0,2.976,.389,2.75,.004,.302)
  for(let s of [-1,1])stile(q,l,s*1.456,.386,2.778,.084,paper)
  q.box(0,2.749,0,2.956,.081,.119,paper,M.METAL)
  if(l&&i!==0){
   sign(q,0,1.847,.018,1.331,.489,signature(),0xffeccc)
   sign(q,0,1.492,.018,1.242,.136,i===2?'NAILS   •   SKIN CARE':'HERBAL HEAD SPA',paper,'Sans',530,6)
  }
  return
 }
 glass(q,0,2.994,.164,2.778,.004,.281)
 for(let s of [-1,1]){
  stile(q,l,s*1.469,.166,2.753,.067)
  stile(q,l,s*.562,.164,2.767,.062)
  q.box(.998*s,.224,0,.862,.124,.11,porcelain,M.METAL)
 }
 q.box(0,.27,0,1.058,.189,.114,paper,M.METAL)
 q.box(0,2.669,0,1.067,.185,.121,porcelain,M.METAL)
 q.box(0,2.766,0,2.997,.055,.104,paper,M.METAL)
 q.box(0,.161,.142,1.113,.031,.427,silver,M.METAL)
 if(!l)return
 for(let s of [-1,1])for(let h of [1.043,1.382])q.pipe([-.412,h,s*.021],[-.412,h,s*.135],.015,gold,M.CHROME)
 for(let s of [-1,1])q.pole(-.412,s*.135,1.037,.354,.02,gold,M.CHROME)
 sign(q,0,2.31,.02,.429,.139,'103',paper,'Sans',540,5)
 sign(q,0,1.728,.015,.827,.33,signature(),0xf8d7ab)
 sign(q,.981,1.458,.016,.334,.419,menu())
 q.box(.288,2.54,-.064,.454,.077,.093,silver,M.METAL)
 q.flat(0,.168,-.647,1.741,1.058,0x6b5849,M.FABRIC)
}
const bottles=[0xab5352,0xe0a08a,0xda7882,0xefafaf,0xebccb3,0x4e796c,0x803845,0x8c7b90,0xc5a395,0x51302f]
function retailCase(f,w,l,R){
 f.box(0,1.316,-.108,w,2.627,.168,porcelain,M.MATTE)
 f.front(0,1.647,-.019,w-.053,1.738,0xead3a2,M.GLOW)
 body(f,0,-.134,0,w,.336,.766,tea,l)
 for(let s of [-1,1])f.box(s*(w/2-.041),1.679,.141,.081,1.839,.348,porcelain,M.MATTE)
 for(let j=0;j<=4;j++){
  let y=.824+j*.425
  f.box(0,y,.136,w-.096,.041,.314,paper,M.PLANK,31)
  if(j===4||!l)continue
  f.box(0,y+.385,.237,w-.217,.016,.025,0xffe6b4,M.GLOW)
  let n=Math.floor(w/.116)
  for(let i=0;i<n;i++){
   if(R()<.163)continue
   const x=(i+.5-n/2)*.111,c=j===3?R.pick([0xc28e57,tea,rose,umber]):bottles[(j*3+Math.floor(i/3))%10]
   const h=R.b(.098,.209),w1=R.b(.058,.086)
   f.box(x,y+.019+h/2,.154,w1,h,.074,c,M.METAL,33)
   f.box(x,y+.049+h,.157,w1*.714,.062,.057,paper,M.METAL,33)
   if(l===2)f.front(x,y+.041+h/2,.196,w1-.017,.036,cream)
  }
 }
}
function pedestal(f,l,c){
 f.pole(0,0,0,.052,.29,0x8d7258,M.CHROME,.26,9)
 f.pole(0,0,.05,.354,.046,gold,M.METAL)
 f.ball(0,.453,0,.342,c,M.FABRIC,.096,.311)
 f.box(0,.668,-.226,.548,.443,.138,c,M.FABRIC)
 f.ball(0,.883,-.228,.276,c,M.FABRIC,.124,.072)
 if(l===2)for(let s of [-1,1]){
  f.pipe([.282*s,.536,.209],[.256*s,.722,-.16],.021,gold,M.METAL)
  f.ball(.287*s,.704,0,.057,c,M.FABRIC,.049,.228)
 }
}
function manicure(f,l,c,R){
 const h=.768
 body(f,0,0,0,1.366,.593,h,0xefdecc,l)
 f.front(0,.508,.298,1.219,.411,0xc5aa92)
 for(let s of [-1,1])pedestal(f.sub(0,.697*s,s===1?pi:0),l,c)
 if(!l)return
 f.pole(-.578,.145,h,.423,.014,gold,M.CHROME)
 f.pipe([-.578,h+.414,.144],[-.258,h+.474,.14],.015,gold,M.CHROME)
 f.box(-.178,h+.447,.133,.423,.051,.093,tea,M.METAL)
 f.box(-.179,h+.419,.133,.364,.014,.07,0xfff4c7,M.GLOW)
 f.ball(0,h+.026,.087,.211,porcelain,M.MATTE,.086,.135)
 f.front(0,h+.028,.208,.271,.058,0x805fa8,M.GLOW)
 f.box(.331,h+.016,-.13,.495,.021,.16,0xae765a,M.PLANK,43)
 for(let j=0;j<5;j++){
  const x=.125+j*.098
  f.pole(x,-.131,h+.026,.058,.029,R.pick(bottles),M.METAL,.029,6)
  f.pole(x,-.131,h+.081,.057,.017,iron,M.METAL,.016,6)
 }
}
export function depSalon(q,l){
 const f=q.sub(21.932,-.353,0,.162),R=rng(250103)
 for(let u of [20.152,27.35])blade(q.sub(u,0),l)
 // A shallow bay of four lights in front of the changing setback.
 ceiling(f.sub(1.98,-2.286),l,14.831,4.643,3.936,0xb78964,cream,M.MAPLE)
 ceiling(f.sub(4.764,-8.817),l,9.204,8.419,3.941,0xb78865,porcelain,M.MAPLE)
 wall(f.sub(-2.677,-4.614),3.932,5.556,0xcdac92)
 wall(f.sub(4.753,-13.02),3.941,9.247,0x6e7a6e)
 for(let [x,d,a,w]of [[-5.398,2.309,-pi/2,4.625],[9.36,6.515,pi/2,13.028],[.115,8.81,-pi/2,8.419]]){
  wall(f.sub(x,-d,a),3.94,w,0xf0e4d4)
 }
 body(f,-.938,2.261,0,.812,2.894,1.029,tea,l)
 f.box(-.933,.883,-.804,.64,.024,.029,gold,M.CHROME)
 if(!l)return
 tablet(f,-.951,-1.638,1.036,l)
 f.box(-1.091,1.056,-1.122,.392,.032,.257,0x95593f,M.PLANK)
 const u=f.sub(-.805,-1.123)
 u.pole(0,0,1.061,.124,.057,rose,M.METAL,.069,9)
 for(let j=0;j<5;j++)u.ball(.078*cos(j*2.4),1.267+.079*sin(j*.92),.072*sin(j*2.4),.052,j%2?0xf3d8be:paper,M.FABRIC,.066,.052,6)
 // Paired backlit cabinets set at right angles to the door.
 for(let s of [-1,1])retailCase(f.sub(s*1.791,-1.248,s*pi/2),1.711,l,R)
 f.box(-1.773,1.926,-3.358,.156,3.819,2.527,paper,M.MATTE)
 for(let i=0;i<2;i++)retailCase(f.sub(-4.336+i*1.715,-4.412),1.418,l,R)
 manicure(f.sub(-3.65,-2.028,-.3),l,rose,R)
 // Speckled ceramic pot, airy palm fronds and a printed treatment list
 // on the partition beside the display. Leave the upper glass clear.
 const pot=f.sub(-2.279,-1.058)
 pot.pole(0,0,.002,.469,.169,0xc88358,M.TRAVERTINE,.242,12)
 pot.pole(0,0,.446,.061,.259,0xb16e50,M.TRAVERTINE,.261,11)
 pot.pole(0,0,.507,.011,.239,0x35271a,M.SOIL,.239,10)
 for(let i=0;i<12;i++){
  const a=i*2.4,q=pot.sub(0,0,a),d=.338+.079*cos(i*1.183),h=1.477+.269*cos(i*1.471)
  q.pipe([.067,.516,0],[d,h,0],.013,0x51663f,M.MATTE,.009,4)
  if(l===2)for(let k=0;k<6;k++){
   let x=d*(.57+k*.078),y=h-(h-.519)*(.42-k*.078)
   q.ball(x,y,k%2?.05:-.05,.049,k%3?0x698547:0x425f37,M.FABRIC,.094,.092,5)
  }
 }
 f.box(-2.02,1.858,-2.089,.67,.897,.071,gold,M.METAL)
 sign(f,-2.02,1.862,-2.049,.628,.856,menu())
 for(let j=0;j<3;j++)for(let k=0;k<2;k++){
  const p=f.sub(3.508+k*3.681,-2.218-j*2.877,.932+j*.109)
  manicure(p,l,k?0xe3b4a7:0x8d987d,R)
 }
 for(let j=0;j<3;j++){
  const p=f.sub(1.728+j*3.15,-10.39)
  p.box(0,1.47,-1.069,2.823,2.93,.158,0x8c9273,M.FABRIC)
  p.box(0,1.483,-.987,.028,2.711,.051,0x675543,M.METAL)
  p.ball(0,.402,0,.659,0xc6a287,M.FABRIC,.288,.539)
  p.ball(0,.942,-.418,.667,0xb4927a,M.FABRIC,.745,.311)
  p.ball(0,.254,.788,.371,cream,M.TRAVERTINE,.234,.426)
 }
 for(let i=0;i<3;i++)tracklights(f,2.031,-.703-i*1.799,3.547,13.758,9,l,paper)
 for(let i=0;i<2;i++)tracklights(f,4.818,-6.457-i*3.041,3.575,8.75,5,l,paper)
 f.pipe([-5.331,3.397,-2.016],[9.332,3.397,-2.016],.199,0xe7ddcc,M.METAL,.199,11)
 f.pipe([6.138,3.5,-2.016],[6.138,3.5,-12.86],.152,0xe7ddcc,M.METAL,.152,10)
 if(l===2){
  for(let i=0;i<16;i++){
   let x=-5.103+.914*i
   f.pipe([x,3.397,-2.016],[x+.043,3.397,-2.016],.205,0xcfbba1,M.METAL,.205,11)
  }
  for(let u of [-4.294,4.726,6.219,8.169]){
   f.pole(u,-.881,2.186,1.745,.009,umber,M.METAL)
   f.pole(u,-.881,2.148,.114,.071,gold,M.METAL,.041,8)
   f.ball(u,2.053,-.881,.144,0xffe0ac,M.GLOW,.18,.144)
  }
 }
}
