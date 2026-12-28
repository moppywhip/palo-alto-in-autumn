// Imagined prints in the narrow picture corridor, drawn in ink and
// blocks of color. None of the reference photographs ships with the game.
import {pic,sign,textFit} from './atlas.js'
import {M,TAU,rng} from './palette.js'
const skies=['#6195b8','#668398','#d19c64','#42859a','#7fabbd','#8d6073']
const water=['#3a897e','#607d8d','#387586','#175b79','#224b60','#356b7b']
const cream='#f5e6c3',umber='#733526',shadow='#263c41',dark='#242b2c'
const arches=['#dda66c','#d8b771','#c68c70','#8d463c','#d0af7d','#bc5c41','#bbac97','#b57249']
function sketch(g,i){
 const h=323,w=238,R=rng(417.28+i),tone=i%6
 const sky=skies[tone],sea=water[tone]
 function box(x,y,W,H,c){g.fillStyle=c;g.fillRect(x,y,W,H)}
 function arc(x,y,r,h,c){g.fillStyle=c;g.beginPath();g.ellipse(x,y,r,h,0,0,TAU);g.fill()}
 function lines(c,p){
  g.fillStyle=c;g.beginPath();g.moveTo(...p[0])
  for(let j=1;j<p.length;j++)g.lineTo(...p[j])
  g.closePath();g.fill()
 }
 const horizon=i===1?262:154+R.b(22,66)
 box(0,0,w,h,sky)
 for(let j=0;j<58;j++)box(R.b(-21,228),R.b(5,134),R.b(6,29),R.b(.8,2.8),'rgba(252,236,198,.19)')
 arc(i%3===2?169:83,i%2?81:51,i%3?25:36,i%3?25:36,i%2?cream:'#efb967')
 box(0,horizon,w,h-horizon,sea)
 for(let j=0;j<42;j++){
  const x=j*6,y=horizon-R.b(7,36)
  box(x,y,8,horizon-y,R.pick(arches))
  box(x,y,7,3,umber)
 }
 function palazzo(x,y,W,H,N,n){
  const s=R.pick(arches)
  box(x,y-H,W,H,s)
  box(x,y-H+4,W*.07,H-4,umber)
  box(x-3,y-H,6+W,6,dark)
  box(x-3,y-H-1,5+W,3,'#973522')
  box(x+1,y-H+6,W-1,3,cream)
  lines(umber,[[x-1,y-H-1],[x+W*.5,y-H-8],[x+W,y-H-1]])
  for(let k=0;k<n;k++){
   let Y=y-H+H*(k+.392)/n
   const r=W/N*.187
   for(let a=0;a<N;a++){
    const X=x+(a+.5)*W/N
    arc(X,Y,r,r+.28,shadow)
    box(X-r,Y,r*2,H*.358/n,shadow)
    box(X-r*1.4,Y+H*.358/n,r*2.84,1.5,cream)
    if(k!==n-1&&R()>.635)box(X+r,Y+1,r,H*.33/n,dark)
    box(X-r*.8,Y,.61,H*.307/n,s)
   }
  }
  box(x,y-3,W,3,dark)
  for(let j=0;j<14;j++)box(x+R.b(-2,W*.3),y+R.b(4,51),R.b(W*.21,W*.61),R.b(1,4),s)
 }
 if(i%3===0){
  for(let j=0;j<2;j++){
   const x=101+j*54
   arc(x,horizon-61,25,31,'#39564f')
   arc(x+4,horizon-59,19,26,'#a8a184')
   box(x-1,horizon-98,3,15,dark)
   arc(x,horizon-97,3,4,cream)
  }
  palazzo(68,horizon+2,123,61,7,2)
  palazzo(i===0?63:186,horizon+8,17,121,3,4)
  lines('#2a4a46',[[i===0?60:183,horizon-116],[i===0?71:194,horizon-151],[i===0?83:206,horizon-116]])
 }
 if(i%3===1){
  let x=i===1?61:143
  palazzo(x,horizon+5,22,157,3,3)
  lines(dark,[[x-1,horizon-153],[x+11,horizon-192],[x+23,horizon-153]])
  box(x-5,horizon-146,34,16,cream)
  for(let k=0;k<4;k++)box(x-3+7*k,horizon-144,5,12,shadow)
 }
 for(let j=3;j>=0;j--){
  const W=R.b(22,42),H=R.b(70,143)-9*j
  if(i%2||j<2)palazzo(-12+j*26,horizon+16-5*j,W,H,3,3)
  if(i%4!==3||j<1)palazzo(208-18*j,horizon+15-5*j,W,H*1.091,3,3)
 }
 if(i%3===2){
  const y=horizon+13
  lines(cream,[[49,y+37],[51,y-2],[116,y-28],[193,y-5],[206,y+37]])
  arc(128,y+34,57,37,dark)
  arc(128,y+45,56,39,sea)
  for(let j=0;j<14;j++)box(55+10*j,y-6-Math.min(j,13-j)*2,6,12,umber)
 }
 for(let j=0;j<232;j++)
  box(R.b(-11,w),R.b(horizon+17,h),R.b(2,19),R.b(.7,3.3),R.pick([sea,'#719991','#9eb39f',shadow,cream]))
 if(i%2===0||i===1){
  const x=i===0?27:73,y=283+i%3*6
  lines(dark,[[x,y],[x+35,y+6],[x+105,y+3],[x+133,y-6],[x+126,y+6],[x+86,y+13],[x+18,y+12]])
  box(x+119,y-27,4,28,dark)
  arc(x+121,y-32,5,5,cream)
  lines(cream,[[x+118,y-22],[x+87,y+15],[x+129,y-19]])
  lines(dark,[[x+116,y-17],[x+84,y+22],[x+126,y-20]])
  box(x+33,y-3,43,8,'#a73b2b')
  box(x+8,y-23,3,26,cream)
 }
}
export function lithograph(q,x,y,z,w,h,i){
 const f=q.sub(x,z,0,y)
 const uv=pic('Plymire Venetian canal '+i,238,323,g=>sketch(g,i))
 f.box(0,0,0,w,h,.043,0x322724,M.PLANK,31)
 f.front(0,0,.022,w-.031,h-.036,0xf8f2dd,M.STUCCO)
 sign(f,0,.021,.024,w*.816,h*.814,uv)
 if(h>1.23)sign(f,0,-h*.438,.025,.214,.026,'VENEZIA',0x44372c,'Fraunces',600,18)
}
export function priceBoard(f,x,y,z,w,h,wine=false){
 const uv=pic('Venetia selection '+wine,248,367,(g,W,H)=>{
  g.fillStyle=wine?'#342322':'#382622';g.fillRect(0,0,W,H)
  textFit(g,wine?'Vini':'Caffetteria',W*.5,29,184,31,'Fraunces',500,'#f9cb7e',2,true)
  const list=wine?['Brunello','Barolo','Barbaresco','Nero d’Avola','Chianti Classico','Soave','Pinot Grigio','Prosecco','Aperol Spritz']:['Espresso','Macchiato','Cappuccino','Caffè Latte','Caffè Mocha','Cioccolata','Shakerato','Affogato','Tiramisù']
  for(let j=0;j<list.length;j++){
   const y=67+j*34
   textFit(g,list[j],W/2,y,202,15.6,'Fraunces',600,cream,3)
   g.fillStyle='#a4774b';g.fillRect(25,y+17,W-50,.98)
  }
 })
 f.box(x,y,z,w,h,.054,0x602817,M.MAPLE)
 sign(f,x,y,z+.03,w-.054,h-.052,uv)
}
