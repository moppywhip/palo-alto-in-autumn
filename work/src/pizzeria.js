// The stepped Mission-style parapet reads from across the square. Local
// X runs from University towards the rear of the plaza.
import {M,pi,TAU,sin,cos,min,max,rng,tint} from './palette.js'
import {Frame} from './mesh.js'
import {pic,textFit,sign} from './atlas.js'
import {barnLamp,shell,course,paper,silver,iron} from './millwork.js'
import {glazing,entry,tracklights,counter,tablet,displayCase} from './display.js'
import {bed} from './garden.js'

const wood=0x7a3028,bronze=0x483c36,putty=0xb7ae97,coping=0x635749
function pizzaLogo(){
 return pic('pizza-my-heart',512,184,(g,w,h)=>{
  g.beginPath();g.ellipse(256,92,249,86,0,0,TAU);g.fillStyle='#b71931';g.fill();g.strokeStyle='#48252f';g.lineWidth=7;g.stroke()
  g.fillStyle='#fff8ea'
  for(let s of [-1,1]){
   g.save();g.translate(256,92);g.scale(s,1);g.beginPath()
   g.moveTo(42,0);g.lineTo(68,-8);g.lineTo(68,-4);g.lineTo(177,-4);g.lineTo(207,-13)
   g.lineTo(227,-13);g.lineTo(188,0);g.lineTo(227,14);g.lineTo(207,14)
   g.lineTo(177,4);g.lineTo(68,4);g.lineTo(68,8);g.closePath();g.fill();g.restore()
  }
  for(let [t,y,W,H]of [['PIZZA',52,289,42],['MY',92,67,21],['HEART',131,316,45]]){
   g.save();g.translate(256,y);g.scale(1.41,1)
   textFit(g,t,2,4,W/1.41,H,'Sans',990,'#452731',2)
   textFit(g,t,0,0,W/1.41,H,'Sans',990,'#fff9ea',2);g.restore()
  }
 })
}
function crown(f,l){
 f.box(0,6.206,-.071,8.513,.685,.347,putty,M.STUCCO)
 f.box(0,6.836,-.062,6.182,.691,.33,putty,M.STUCCO)
 for(let s of [-1,1]){
  f.box(s*3.687,6.556,-.048,1.267,.068,.409,coping,M.METAL)
  f.box(s*2.727,7.144,-.043,.829,.069,.43,coping,M.METAL)
 }
 let n=l?24:10
 for(let j=0;j<n;j++){
  let x=4.793*(j/n-.5),X=x+4.793/n
  const top=t=>7.163+.585*(1-(t/2.3965)**2)
  f.b.quad(f.p(x,7.08,.104),f.p(X,7.08,.104),f.p(X,top(X),.104),f.p(x,top(x),.104),putty,M.STUCCO)
  f.beam([x,top(x),-.035],[X,top(X),-.035],.075,.411,coping,M.METAL)
 }
 for(let j=-1;j<=1;j++)barnLamp(f,1.137*j,6.948,.079,l,silver)
 f.disk(0,6.034,.129,2.354,.824,0x6a4b41,M.METAL,48)
 f.front(0,6.048,.226,4.872,1.742,0xffffff,M.LIT,pizzaLogo())
}
function lightbox(f,x,w,l){
 let v=f.sub(x,-7.453)
 v.box(0,2.711,.012,w,1.069,.1,iron,M.METAL)
 if(l===2){
  let label=pic('slices',256,172,(g,w,h)=>{
   g.fillStyle='#231f20';g.fillRect(0,0,w,h)
   textFit(g,'BY THE SLICE',w/2,20,209,21,'Narrow',724,'#ff684f',13)
   for(let [i,s]of ['Cheese','Pepperoni','The Big Sur','Pesto','Mushroom','Maui Wowie'].entries()){
    textFit(g,s,75,49+i*20.5,99,14,'Sans',640,'#eee0b7',1)
    g.fillStyle='#b6ac8e';g.fillRect(135,49+i*20.5,96,2)
   }
  })
  v.front(0,2.707,.071,w-.087,.988,0xffffff,M.LIT,label)
 }
}
function slice(f,x,z,h,k,l){
 let c=[0xc78638,0xb58437,0xb87e42][k]
 f.pole(x,z,h,.014,.228,silver,M.METAL,.23,15)
 f.pole(x,z,h+.014,.039,.218,c,M.MATTE,.219,15)
 if(l===2){
  f.pole(x,z,h+.051,.006,.188,0xe9b55b,M.MATTE,.182,14)
  for(let i=0;i<8;i++){
   let r=i===0?.018:.129
   f.pole(x+r*cos(i*.899),z+r*sin(i*.899),h+.057,.005,.031,k===1?0x5f8132:0xa23c2a,M.MATTE,.034,6)
  }
 }
}
function booth(f,l){
 f.box(0,.91,0,1.036,.062,.78,0xc68a48,M.PLANK)
 f.pole(0,0,.163,.724,.061,iron,M.METAL)
 f.pole(0,0,.163,.046,.303,iron,M.METAL,.28)
 for(let s of [-1,1]){
  f.box(s*.704,.404,0,.49,.471,.943,0x70402b,M.PLANK)
  f.box(s*.704,.644,0,.519,.092,.923,0x853231,M.FABRIC)
  f.box(s*.943,.897,0,.098,.495,.951,0x853231,M.FABRIC)
  if(l===2)f.pole(s*.074,.033,.946,.124,.036,s>0?0x752623:paper,M.METAL,.026)
 }
}
function surfArt(j){
 return pic('surf'+j,136,179,(g,w,h)=>{
  const sky=['#e99d54','#4e8b98','#ce573b','#347a99'][j]
  const water=['#277681','#246078','#4e6964','#3f646e'][j]
  g.fillStyle='#ecd7ab';g.fillRect(0,0,w,h)
  g.fillStyle=sky;g.fillRect(6,6,w-12,h-36)
  g.beginPath();g.arc(41+16*j,63,31,0,TAU);g.fillStyle='#f9e4a1';g.fill()
  for(let k=0;k<5;k++){
   let y=82+13*k,d=k%2?1:-1
   g.fillStyle=k%2?'#236474':water
   g.beginPath();g.moveTo(6,y+14*d)
   g.bezierCurveTo(52,y+18*d,86,y-20*d,130,y-11*d)
   g.lineTo(130,149);g.lineTo(6,149);g.closePath();g.fill()
   g.beginPath();g.moveTo(6,y+14*d)
   g.bezierCurveTo(52,y+18*d,86,y-20*d,130,y-11*d)
   g.strokeStyle='#f1d89e';g.lineWidth=k===1?4:1.4;g.stroke()
  }
  textFit(g,['CAPITOLA','PLEASURE POINT','MAVERICKS','STEAMER LANE'][j],68,163,121,14,'Narrow',732,'#632820',6)
 })
}
function dining(f,l){
 f.box(0,.105,-3.819,30.42,.122,7.59,0x92613e,M.PLANK)
 f.box(0,3.788,-3.818,30.405,.145,7.542,0x483931,M.PLANK)
 f.front(0,1.94,-7.569,30.396,3.61,0xe5b775,M.STUCCO)
 f.front(0,.776,-7.533,30.383,1.241,0x76452e,M.PLANK)
 f.sub(10.21,-3.8,pi/2).front(0,1.909,0,7.613,3.742,0xb58453,M.PLANK)
 for(let x=-13.78;x<7;x+=3.489){
  let v=f.sub(x,-3.922,pi/2)
  v.box(0,3.621,0,7.612,.236,.178,0x5d3826,M.PLANK)
  v.box(0,3.486,0,7.625,.036,.237,0x714229,M.PLANK)
  tracklights(v,0,-1.46,3.612,6.322,4,l)
 }
 for(let j=0;j<3;j++)lightbox(f,1.604+j*1.888,1.782,l)
 counter(f.sub(3.749,-5.39),8.903,1.121,.876,wood,0xb38a60)
 displayCase(f,2.214,-5.323,4.865,.709,.566,1.135,l)
 for(let k=0;k<2;k++)for(let j=0;j<8;j++)slice(f,.247+.561*j,-5.342,1.163+k*.304,j%3,l)
 tablet(f,5.924,-5.172,1.136,l)
 for(let j=0;j<2;j++){
  let a=f.sub(6.585+j*1.492,-7.046)
  a.box(0,1.233,0,1.458,2.107,.801,silver,M.METAL)
  for(let y of [1.005,1.765]){
   a.box(0,y,.399,1.327,.649,.123,iron,M.METAL)
   a.front(0,y,.465,1.221,.314,0x92401f,M.GLOW)
  }
 }
 for(let j=0;j<6;j++){
  let x=-13.645+j*2.12
  booth(f.sub(x,-1.131),l)
  f.pole(x,-1.131,2.401,1.303,.012,iron)
  f.pole(x,-1.131,2.222,.268,.237,wood,M.METAL,.079,12)
  f.pole(x,-1.131,2.186,.042,.188,0xffd59a,M.GLOW,.206,11)
  if(j<5)booth(f.sub(x,-5.143),l)
 }
 for(let j=0;j<7;j++){
  let v=f.sub(-13.513+j*1.689,-7.429)
  if(j%2===1){
   v.disk(0,2.508,.001,.323,1.101,0xeeb664,M.FABRIC,14)
   v.disk(0,2.508,.006,.096,1.054,wood,M.PLANK,12)
  }else{
   v.box(0,2.506,.001,1.29,1.706,.094,bronze)
   v.front(0,2.517,.05,1.174,1.579,0xffffff,M.POSTER,surfArt(j/2))
  }
 }
}
export function pizza(b,r,l){
 shell(b,r,l,putty,M.STUCCO,'WS')
 let f=new Frame(b,35.08,26.68,pi/2)
 let v=f.sub(-15.21,-3.81,pi/2)
 if(l)dining(f,l)
 f.box(0,4.545,-.159,30.421,2.784,.332,putty,M.STUCCO)
 f.box(0,5.94,-.173,30.492,.088,.438,coping,M.METAL)
 let pitch=4.43
 for(let s of [-1,1]){
  let span=15.21-pitch*1.5
  f.box(s*(15.21-span/2),1.608,-.147,span,3.233,.312,putty,M.STUCCO)
  f.box(s*8.427,4.287,.068,.278,.257,.198,0x958a72,M.STONE)
  f.box(s*8.427,4.27,.174,.139,.106,.062,0xffe7c4,M.GLOW)
 }
 crown(f,l)
 // Three windows and a double door. Burgundy metal glazing with shallow
 // elliptic arches, clerestory rectangles and centred roundels above.
 const bay=(q,w,enter)=>{
  q.ring(0,3.166,.035,.571,.551,.034,tint(putty,.879),M.STUCCO,26)
  if(!enter)q.box(0,.281,-.08,w,.56,.177,putty,M.STUCCO)
  else for(let d of [-1,1])q.box(d*(w+2.102)/4,.281,-.08,(w-2.102)/2,.56,.177,putty,M.STUCCO)
  const d=2.102
  if(enter){
   if(l)entry(q,0,.099,d,3.127,wood,l,'',true,2.298,.179,true)
  }else if(l)glazing(q,0,d,.554,3.119,2,wood,l,.036,0,.052)
  for(let s of [-1,1]){
   let len=(w-d)/2,x=s*(w+d)/4
   if(l)glazing(q,x,len,.554,3.136,2,wood,l,.034,2.218,.043)
   q.box(s*d/2,1.871,.083,.085,2.622,.086,wood,M.PLANK)
  }
  q.ring(0,2.172,.19,1.044,.339,.086,wood,M.PLANK,19)
  if(!l)q.front(0,1.854,.041,w,2.632,0x5e4032,M.GLASS)
  if(!enter){
   if(l)bed(q,0,.158,.278,w-.366,.482,l,rng(802+q.z),0xce6942)
   q.box(0,1.158,.088,d,.049,.043,wood)
  }
 }
 for(let i=-1;i<=1;i++)bay(f.sub(i*pitch,0),pitch,i===1)
 for(let j=0;j<4;j++){
  let x=(j-1.5)*pitch
  f.pole(x,.213,.165,.324,.312,0x988573,M.STONE,.309,16)
  f.pole(x,.213,.482,4.073,.283,0xc3b496,M.STUCCO,.213,16)
  for(let [y,k,r,R] of [[4.535,.11,.31,.334],[4.64,.272,.272,.433],[4.91,.115,.444,.446],[5.025,.087,.393,.368]])f.pole(x,.213,y,k,r,0xb6a68e,M.STONE,R,16)
 }
 v.box(0,4.598,-.091,7.618,2.689,.192,putty,M.STUCCO)
 v.box(0,5.929,-.118,7.662,.093,.355,coping,M.METAL)
 v.front(0,4.591,.094,4.307,1.543,0xffffff,M.LIT,pizzaLogo())
 for(let j of [-1,0,1])barnLamp(v,j*1.241,5.392,.046,l,silver)
 v.box(0,.296,-.114,7.616,.586,.242,putty,M.STUCCO)
 for(let s of [-1,1])v.box(s*3.589,1.659,-.128,.46,3.294,.296,putty,M.STUCCO)
 if(l){
  glazing(v,0,6.762,.561,3.26,6,wood,l,-.043,2.522,.057,.684)
  for(let j=-1;j<=1;j++){
   v.ring(j*2.254,2.106,.011,1.062,.294,.083,wood,M.PLANK,17)
   v.box(j*2.254,1.013,.04,2.179,.047,.065,wood)
  }
  sign(v,-2.114,1.406,.073,1.479,.277,'PIZZA BY',0xf2ce8e,'Fraunces',750,4)
  sign(v,-2.114,1.154,.073,1.753,.255,'THE SLICE',0xf2ce8e,'Fraunces',750,4)
 }else v.front(0,1.912,-.008,6.822,2.693,0x654231,M.GLASS)
}
