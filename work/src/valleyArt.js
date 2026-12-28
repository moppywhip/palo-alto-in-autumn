// Original illustrations for the ordering screens, table cards and
// bento counter. Tea eggs, vegetables and pork over rice each sit in a
// separate compartment. There is no live ordering or QR destination.
import {pi,TAU,sin,cos,rng} from './palette.js'
import {pic,textFit} from './atlas.js'

const paper='#fff7e3',light='#fffefa',chocolate='#432b25',yellow='#f3bd31'
const menu=[
 ['Stir Fry Basil Chicken','塔香雞肉便當'],['Chicken Cutlet','傳統雞排便當'],
 ['Grilled Chicken Cutlet','炭烤雞排便當'],['Popcorn Chicken','鹽酥雞便當'],
 ['Fried Pork Chop','炸排骨便當'],['Braised Pork Chop','滷排骨便當'],
 ['Grilled Pork Chop','烤排骨便當'],['Taiwanese Sausage','台式香腸便當']
]
const text=(g,t,x,y,w,h,c=chocolate,weight=600,tracking=0)=>textFit(g,t,x,y,w,h,'Sans',weight,c,tracking)
function ellipse(g,x,y,w,h,c,a=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
}
function panel(g,x,y,w,h,r,c){
 g.fillStyle=c;g.beginPath()
 g.moveTo(x+r,y);g.lineTo(x+w-r,y);g.quadraticCurveTo(x+w,y,x+w,y+r)
 g.lineTo(x+w,y+h-r);g.quadraticCurveTo(x+w,y+h,x+w-r,y+h)
 g.lineTo(x+r,y+h);g.quadraticCurveTo(x,y+h,x,y+h-r)
 g.lineTo(x,y+r);g.quadraticCurveTo(x,y,x+r,y);g.fill()
}
function tray(g,x,y,w,k){
 const r=rng(k*334+21)
 g.save();g.translate(x,y);g.rotate(-.184);g.scale(w/364,w/364)
 panel(g,-181,-85,368,209,23,'#aa825a')
 panel(g,-185,-105,368,212,21,chocolate)
 panel(g,-181,-103,362,201,23,'#171a1e')
 panel(g,-172,-3,165,89,26,paper)
 // Rice and minced pork.
 for(let j=0;j<307;j++){
  const x=r.b(-160,-16),y=r.b(2,72)
  ellipse(g,x,y,4.2,2.1,r.pick([paper,'#ebcda4',light,'#f4ebdb']),r()*pi)
 }
 for(let j=0;j<84;j++){
  const u=r()*TAU,k=r.b(.1,1)
  const x=-95+57*k*cos(u),y=26+27*k*sin(u)
  ellipse(g,x,y+4,8,6,'#803719',u)
  ellipse(g,x,y,7,5,r.pick(['#8b4324','#ae5c2c','#d39052']),u)
  ellipse(g,x,y-3,2.5,1,'#efba81')
 }
 ellipse(g,41,39,32,44,'#542a13',.132)
 ellipse(g,39,33,31,42,'#9a4725',.132)
 ellipse(g,28,19,9,16,'#cc7441',.38)
 ellipse(g,29,14,4,9,'#fcd99f',.23)
 for(let s of [-1,1])for(let j=0;j<44;j++){
  const x=s<0?r.b(-158,-91):r.b(96,151),y=s<0?r.b(-92,-39):r.b(5,64)
  const greens=k%2!==0||s>0
  ellipse(g,x,y,6,r.b(9,23),r.pick(greens?['#75982b','#5a8f24','#abbd47','#f48a30','#bece7a','#317139']:['#51233d','#8c457e','#932958','#8f6153']),r.b(-1.4,.5))
 }
 // Individual fried pieces on some trays, sliced cutlets on others.
 if(k===7){
  for(let i=0;i<9;i++){
   const x=i*21-31,y=-52+r.b(-8,8)
   ellipse(g,x+2,y+3,19,37,'#762217',-.28)
   ellipse(g,x,y,19,35,'#ba4e27',-.28)
   ellipse(g,x-3,y-1,14,29,'#df7b50',-.28)
   for(let j=0;j<7;j++)ellipse(g,x+r.b(-9,9),y+r.b(-23,22),r.b(1.7,4),2.6,'#e99b6c')
  }
 }else if(k===3||k===0){
  for(let j=0;j<47;j++){
   const u=r()*pi,k=r(),x=r.b(-43,141),y=r.b(-87,-32)
   ellipse(g,x,y+6,22,14,'#703619',u)
   ellipse(g,x,y,19,14,k<.4?'#ba5c15':'#dd8527',u)
   ellipse(g,x-3,y-7,12,6,'#f6b745',u)
  }
 }else for(let j=0;j<7;j++){
  const x=-35+j*29
  panel(g,x-12,-88,31,81,12,'#843416')
  panel(g,x-14,-97+r()*8,29,75+r()*11,11,k===1||k===4?'#e5a432':'#ac4d1b')
  for(let n=0;n<23;n++)ellipse(g,x+r.b(-11,11),r.b(-92,-25),r.b(1,4),2,r.pick(['#bf6413','#f7c356','#833d1e','#fbe4a3']))
 }
 for(let j=0;j<18;j++)ellipse(g,r.b(-35,124),r.b(-81,-29),2.7,1.2,r.pick(['#ecf1d6','#73933a','#fdd59c']),r()*pi)
 g.restore()
}
export function valleyPrint(k){
 return pic('452 boxed lunch '+k,327,477,(g,w,h)=>{
  const bg=['#dba532','#964224','#708154','#405e65','#7d583c','#b36a32'][k%6]
  g.fillStyle=bg;g.fillRect(0,0,w,h)
  g.fillStyle=paper;g.fillRect(9,9,w-18,h-18)
  panel(g,18,18,w-36,44,4,chocolate)
  text(g,'O2 VALLEY',w/2,41,211,21,light,800,6)
  tray(g,w/2,195,271,k)
  text(g,menu[k][1],w/2,356,274,45,chocolate,700,0)
  text(g,menu[k][0],w/2,409,283,26,bg,800)
  panel(g,w*.5-33,437,66,8,4,yellow)
 })
}
export const valleyMenu=k=>pic('452 bento menu '+k,442,302,(g,w,h)=>{
 g.fillStyle=k?paper:'#f5ecd0';g.fillRect(0,0,w,h)
 panel(g,5,5,w-10,41,6,k?chocolate:'#624324')
 text(g,k?'PORK   •   BENTOS':'CHICKEN   •   BENTOS',w/2,26,334,23,light,700,6)
 for(let j=0;j<4;j++){
  const x=112+219*(j%2),y=102+121*(j>>1),id=j+k*4
  tray(g,x,y,123,id)
  panel(g,x-97,y+8,34,22,3,yellow)
  text(g,'R'+(1+id),x-80,y+19,27,15,chocolate,700)
  text(g,menu[id][0],x,y+52,177,14)
 }
})
export const tap452=k=>pic('452 touch '+k,238,358,(g,w,h)=>{
 g.fillStyle='#faf8f1';g.fillRect(0,0,w,h)
 panel(g,0,0,w,39,0,chocolate)
 text(g,'O2 VALLEY',68,21,106,18,light,800)
 panel(g,171,8,56,24,12,yellow)
 text(g,'MENU',199,19,44,13)
 for(let j=0;j<6;j++){
  const x=61+j%2*114,y=84+91*(j>>1),i=(j+k*4)%8
  panel(g,x-52,y-36,104,84,6,'#f2ebdf')
  tray(g,x,y,88,i)
  text(g,menu[i][0],x,y+36,99,11)
 }
 panel(g,42,323,w-84,26,13,yellow)
 text(g,'Order',w/2,336,146,15)
})
export const tableCard452=()=>pic('452 table tent',188,212,(g,w,h)=>{
 g.fillStyle=paper;g.fillRect(0,0,w,h)
 text(g,'O2 VALLEY',w/2,28,169,23,chocolate,800)
 panel(g,24,45,140,36,7,yellow)
 text(g,'MENU',w/2,62,114,22)
 const r=rng(372)
 // Decorative dither. Not a scannable code.
 for(let j=0;j<16;j++)for(let i=0;i<16;i++){
  if((i<5&&j<5)||(i>10&&j<5)||(i<5&&j>10)){
   const u=i>10?i-11:i,v=j>10?j-11:j
   if(u!==0&&u!==4&&v!==0&&v!==4&&(u!==2||v!==2))continue
  }else if(r()<.54)continue
  g.fillStyle=chocolate;g.fillRect(46+6*i,99+6*j,6,6)
 }
})
