// Original lettering, tea illustrations and service boards. Kept as
// print recipes so the atlas is independent of photographs and screen DPI.
import {pic,textFit} from './atlas.js'
import {TAU,pi,cos,sin,rng} from './palette.js'

const cream='#fff3dc',red='#bf352d',ink='#291e1b',coffee='#523120'
const yellow='#f8c329',dark='#382124'
const card=(g,c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
function oval(g,c,x,y,w,h=w,a=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
}
function path(g,c,points){
 g.fillStyle=c
 g.beginPath()
 for(let [i,v] of points.entries()){
  if(!i)g.moveTo(...v)
  else if(v.length===2)g.lineTo(...v)
  else g.quadraticCurveTo(...v)
 }
 g.closePath();g.fill()
}
function title(g,c,t,x,y,w,h,n=800,face='Sans',spacing=0){
 textFit(g,t,x,y,w,h,face,n,c,spacing)
}
const tea=['#e9ab55','#f5cdaa','#e68971','#722f24','#feb629','#c9c269']
function mustache(g,x,y,scale,c){
 for(let s of [-1,1]){
  g.save();g.translate(x,y);g.scale(s*scale,scale)
  path(g,c,[[-1,15],[-3,-18,11,-18],[21,-21,31,0],[41,19,47,0],[48,7,44,13],[33,25,19,8],[2,-14,3,15]])
  g.restore()
 }
 oval(g,c,x,y+13*scale,2*scale,5*scale)
}
export const sunLogo=()=>pic('436 handlebar',183,82,(g,w,h)=>mustache(g,w/2,h/2,1.88,'#fff'))
function cup(g,x,y,s,i,a=0){
 const r=rng(i+17)
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,s)
 oval(g,'#774c25',1,42,22,4)
 path(g,cream,[[-24,-36],[-17,40],[-13,43,15,42],[18,42,24,-36]])
 path(g,tea[i],[[-21,-27],[-13,39],[13,39],[21,-27]])
 for(let j=0;j<19;j++){
  const h=r.b(-25,29)
  oval(g,r.pick([tea[i],tea[(i+1)%tea.length],i===3?'#c96842':'#ffdfad']),r.b(-13,13),h,2.9,4,r.b(-1.3,1.3))
 }
 for(let j=0;j<12;j++){
  oval(g,i===4?red:ink,r.b(-11,11),r.b(24,36),2.7)
 }
 oval(g,cream,0,-35,25,5)
 oval(g,'#c46037',0,-34,20,3)
 card(g,red,-1,-54,4,19)
 oval(g,cream,0,-4,13)
 mustache(g,0,-6,.21,ink)
 title(g,ink,'Mr. Sun',0,1,19,4)
 g.restore()
}
export const sunTeaser=()=>pic('436 handmade',653,137,(g,w,h)=>{
 card(g,'#422a27',0,0,w,h)
 const r=rng(566)
 for(let i=0;i<49;i++)oval(g,r.pick(['#543527','#59372b','#643522']),r.b(9,w-9),r.b(4,h-4),r.b(3,10))
 mustache(g,74,38,.781,cream)
 title(g,cream,'Mr. Sun',76,78,117,26)
 title(g,cream,'太陽先生',71,111,91,19,700,'Sans',9)
 title(g,cream,'Handcrafted',252,39,185,28)
 title(g,'#f78849','BOBA',251,94,208,57,900)
 for(let i of [0,1,2]){
  cup(g,403+i*88,62,1.082,[0,2,3][i],(i-1)*.242)
 }
 title(g,'#ffd6a1','Fresh from Taiwan',520,125,141,14,700,'Fraunces',1)
})
export const sunLite=(i=0)=>pic(i?'436 tea':'436 pearls',297,180,(g,w,h)=>{
 card(g,'#fff5e3',0,0,w,h)
 if(!i){
  for(let [j,x,y,s] of [[1,34,19,40],[3,148,9,34],[4,84,195,52],[0,237,159,43],[2,290,16,28]]){
   for(let [t,c]of [[s,'#e0b383'],[s-4,cream],[s-7,tea[j]]])oval(g,c,x,y,t)
   for(let k=0;k<10;k++)oval(g,j===3?cream:coffee,x+s*.5*cos(k*2.6),y+s*.37*sin(k*2.23),s*.061)
  }
  mustache(g,202,62,.618,ink)
  title(g,ink,'Mr. Sun',202,94,99,22)
  g.save();g.translate(86,99);g.rotate(.707)
  title(g,ink,'THE FUSION OF TEA',0,0,177,16,700,'Sans',1)
  g.restore()
 }else{
  title(g,ink,'HANDCRAFTED',111,31,183,22)
  title(g,ink,'BOBA',58,58,74,20)
  for(let j of [0,1,2])cup(g,123+j*63,j===1?84:102,1.132,[0,3,1][j],(j-1)*.156)
  title(g,coffee,'Mr. Sun Tea',51,144,72,12)
  title(g,coffee,'PALO ALTO',51,162,72,9,600,'Sans',3)
 }
})
export const teaAd=i=>pic('436 poster '+i,224,307,(g,w,h)=>{
 const bg=[ink,'#2f3524','#482430','#332821'][i]
 card(g,bg,0,0,w,h)
 const r=rng(245+i)
 for(let j=0;j<10;j++){
  const c=tea[r.pick([1,2,4])]
  oval(g,c,r.b(6,218),r.b(196,288),r.b(15,30))
 }
 mustache(g,110,41,.6,cream)
 title(g,cream,['Black Tea','Jasmine','Fresh Fruit','Milk Tea'][i],112,89,187,26)
 title(g,cream,['紅  茶','茉  莉','鮮  果','奶  茶'][i],112,123,112,16,500,'Sans',13)
 cup(g,110,219,1.49,[3,5,2,0][i],.147)
})
export const tileMotif=()=>pic('436 glaze',89,89,(g,w,h)=>{
 card(g,'#492c23',0,0,w,h)
 card(g,'#bb984e',2,2,w-4,h-4);card(g,'#58332b',4,4,w-8,h-8)
 for(let i=0;i<4;i++){
  const a=i*pi/2
  oval(g,'#ead58b',44.5+cos(a+pi/4)*39,44.5+sin(a+pi/4)*39,10)
  oval(g,'#57402e',44.5+cos(a+pi/4)*37,44.5+sin(a+pi/4)*37,5.8)
  oval(g,'#d2aa69',44.5+cos(a)*27,44.5+sin(a)*27,15,11,a)
  oval(g,'#445655',44.5+cos(a)*27,44.5+sin(a)*27,9,3,a)
 }
 oval(g,'#262d38',44.5,44.5,19)
 for(let i=0;i<8;i++){
  const a=i*pi/4
  oval(g,i%2?'#c39959':'#ffdf86',44.5+cos(a)*11.6,44.5+sin(a)*11.6,6,3.5,a)
 }
 oval(g,'#cc793d',44.5,44.5,6)
})
export const teaMenu=i=>pic('436 order '+i,310,224,(g,w,h)=>{
 const labels=[
  ['Boba','Brown Sugar','Mango','Strawberry','Crystal Ball'],
  ['Milk Tea','Classic','Red Bean','Osmanthus Oolong','Jasmine Green'],
  ['Fruit Tea','Passion Fruit','Whole Lemon','Mango Green','Mango Black'],
  ['Fresh Milk','Taro','Chocolate','Mango Boba','Matcha']
 ][i]
 const c=[red,coffee,'#be6734','#694b31'][i]
 card(g,cream,0,0,w,h)
 card(g,c,0,0,w,43)
 title(g,cream,labels[0],155,21,264,24)
 cup(g,68,138,1.383,[0,3,2,5][i],-.078)
 for(let j=0;j<4;j++){
  const y=69+j*41
  title(g,coffee,labels[j+1],202,y,147,17,640)
  card(g,'#e7b97f',120,y+18,158,1)
 }
})
// Rounded lowercase channel lettering, redrawn with a common stroke.
export const somiType=()=>pic('440 lettering',614,98,(g,w,h)=>{
 g.strokeStyle='#fff';g.lineWidth=17;g.lineCap='round';g.lineJoin='round'
 for(let o of [-.8,307]){
  g.beginPath();g.moveTo(o+61,27)
  g.quadraticCurveTo(o+49,17,o+24,22)
  g.quadraticCurveTo(o-5,35,o+25,50)
  g.quadraticCurveTo(o+74,59,o+55,77)
  g.quadraticCurveTo(o+29,91,o+11,72)
  g.stroke()
  g.beginPath();g.arc(o+111,51,30,0,TAU);g.stroke()
  for(let n of [0,1]){
   const x=o+164+n*46
   g.beginPath();g.moveTo(x,83);g.lineTo(x,43)
   g.quadraticCurveTo(x,21,x+22,21)
   g.quadraticCurveTo(x+46,21,x+46,42)
   g.lineTo(x+46,83);g.stroke()
  }
  g.beginPath();g.moveTo(o+283,81);g.lineTo(o+283,27);g.stroke()
  oval(g,'#fff',o+283,6,7,6)
 }
})
function taiyaki(g,x,y,k,a=0){
 g.save();g.translate(x,y);g.scale(k,k);g.rotate(a)
 path(g,'#a35e23',[[22,-6],[47,-22,46,-15],[37,0,46,15],[48,23,22,8]])
 oval(g,'#854415',-4,0,35,22)
 oval(g,'#e29a43',-5,0,32,20)
 oval(g,'#f4b65c',-15,0,17,19)
 for(let i=0;i<3;i++)for(let j=0;j<2;j++){
  g.beginPath();g.strokeStyle='#99622b';g.lineWidth=1.52
  g.arc(2+i*7+(j?1:-3),j?4:-5,5,-1.364,1.317);g.stroke()
 }
 oval(g,ink,-22,-5,4)
 oval(g,cream,-21,-6,1)
 path(g,'#b36322',[[-3,-1],[-8,10,-14,3]])
 g.restore()
}
const flavors=['#fff6e5','#e6abc1','#6560a4','#d2ce68','#ffdd76','#cfa27f']
function soft(g,x,y,k,i){
 g.save();g.translate(x,y);g.scale(k,k)
 path(g,dark,[[-26,4],[-21,46],[21,46],[26,4]])
 path(g,yellow,[[-24,6],[-19,42],[19,42],[24,6]])
 taiyaki(g,0,24,.385)
 for(let t=0;t<5;t++){
  let a=31-4*t,c=flavors[(i+t%2)%6]
  oval(g,c,0,5-t*11,a,11,t%2?.053:-.113)
  oval(g,'#fff6de',-7,2-t*11,8,1.8)
 }
 path(g,flavors[i],[[-14,-38],[5,-51,-3,-67],[17,-48,13,-33]])
 g.restore()
}
export const seasonal=corn=>pic(corn?'440 corn':'440 taiyaki',242,318,(g,w,h)=>{
 const c=corn?'#fff8cd':'#ffdd75'
 card(g,c,0,0,w,h)
 title(g,dark,corn?'Sweet Corn':'Ah-Boong',122,39,208,29,800)
 title(g,'#6f4222',corn?'SOFT SERVE':'SOFT SERVE   •   TAIYAKI',122,77,214,13,690,'Sans',2)
 if(corn){
  for(let j of [-1,1])oval(g,'#719457',119+53*j,196,82,9,-j*.804)
  soft(g,120,187,1.769,4)
  for(let j of [-1,1])oval(g,'#91b536',121+44*j,245,64,13,-j*.704)
 }else{
  soft(g,85,182,1.347,2)
  taiyaki(g,157,196,1.532,-1.881)
  soft(g,177,224,.916,0)
 }
 title(g,coffee,'somisomi',121,292,133,17,900,'Sans',-1)
})
export const iceMenu=i=>pic(i===0?'440 flavors':'440 dessert '+i,284,283,(g,w,h)=>{
 const c=i===2?dark:yellow
 card(g,c,0,0,w,h)
 title(g,i===2?yellow:dark,['SOFT SERVE','TAIYAKI','SOMI SIPS'][i],142,28,226,24,870,'Sans',1)
 card(g,'#f6f8ff',14,56,256,215)
 const names=[
  ['Matcha','Milk','Ube','Chocolate','Swirl','Oreo'],
  ['Red Bean','Custard','Nutella','Cheese','Taro','Oreo'],
  ['Strawberry Milk','Cold Brew','Cold Brew Float']
 ][i]
 for(let j=0;j<names.length;j++){
  const x=i===2?184:78+j%2*127,y=100+(i===2?j:Math.floor(j/2))*68
  if(!i)soft(g,x,y-8,.376,[3,0,2,5,1,4][j])
  else if(i===1)taiyaki(g,x,y-12,.656,-.102)
  else cup(g,62,y-3,.523,[2,3,1][j])
  title(g,ink,names[j],x,i===2?y-3:y+21,i===2?143:113,i===2?15:12,730)
 }
})
