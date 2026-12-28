// Oversize dish cards across the inner wall, smaller framed menus on
// the terrace and a board on the sidewalk. Original still-life drawings.
import {TAU,cos,sin,rng} from './palette.js'
import {pic,textFit} from './atlas.js'

const red='#811e12',ink='#39201d',paper='#faebce',gold='#e4af54'
const titles=[
 ['鉢鉢雞','Bo Bo Chicken','辣子雞','Chongqing Chicken'],
 ['紅糖冰粉','Ice Jelly','紅燒牛肉麵','Beef Noodle Soup'],
 ['麻辣香鍋','Chinese Spicy Dry Pot','擔擔麵','Dan Dan Noodles'],
 ['過江酸菜魚','Fish with Pickled Greens','茶香鴨','Tea Smoked Duck']
]
function ellipse(g,x,y,w,h,c,a=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
}
function stroke(g,x,y,X,Y,w,c){
 g.strokeStyle=c;g.lineWidth=w;g.beginPath()
 g.moveTo(x,y);g.lineTo(X,Y);g.stroke()
}
function dish(g,x,y,w,k,n){
 g.save();g.translate(x,y);g.scale(w/216,w/216)
 const r=rng(277+k*13+n*512)
 ellipse(g,3,16,108,66,'#d1a986')
 ellipse(g,1,14,106,63,'#9e856e')
 ellipse(g,0,6,107,65,'#e8d9c4')
 ellipse(g,0,1,106,64,'#fff8e8')
 for(let i=0;i<48;i++){
  const t=i*TAU/48
  ellipse(g,98*cos(t),58*sin(t),4.8,2.8,k%2?'#af6638':'#233f64',t+.71)
 }
 ellipse(g,0,0,91,53,'#af8b61')
 const sauce=['#9c270b','#8e3620','#a12d0d','#958334','#b64c19','#713921','#e7b361','#94412a'][k]
 ellipse(g,0,0,88,51,sauce)
 for(let j=0;j<84;j++){
  const b=r()*TAU,d=r()**.6
  const X=79*d*cos(b),Y=41*d*sin(b)-6
  const c=r.pick(['#dc9e4a','#e9b969','#b25418','#884326','#db8823','#81441b'])
  ellipse(g,X,Y+4,14,8,'#763016',b)
  ellipse(g,X,Y,13,6.3,k===1?'#f7be93':k===3?'#f3ca7c':c,b)
  ellipse(g,X-1,Y-3,6,2,'#ffdb82',b)
 }
 if(k===0){
  for(let i=-8;i<=8;i++){
   const a=7.7*i,b=-12+r.b(-17,12),u=2.8*i,v=-92+r.b(-19,22)
   stroke(g,a,b,u,v,4,'#bc7433')
   stroke(g,a-1,b,u-1,v,2,'#f8d28b')
   for(let h=0;h<3;h++)ellipse(g,a*.84,b-7-h*9,3.8,5.4,h===1?'#c34f16':'#c57425',.16)
  }
 }else if(k===2||k===6){
  g.strokeStyle=k===2?'#d34213':'#f5e6a7'
  for(let j=0;j<29;j++){
   const a=r.b(-64,61),b=r.b(-36,22)
   g.lineWidth=k===2?5:2;g.beginPath();g.moveTo(a,b)
   g.quadraticCurveTo(a-22,b-24,a+19,b-6);g.stroke()
  }
 }
 for(let i=0;i<96;i++){
  const u=r()*TAU,h=r()
  const x=86*h*cos(u),y=44*h*sin(u)-7
  const c=r.pick(k===1?['#68271a','#e1bf69','#edd485']:['#783513','#6e8d2b','#395220','#ea3921','#bf170d','#f4cb8b'])
  ellipse(g,x,y,r.b(2,7),r.b(1,3),c,u+.414)
 }
 g.restore()
}
function grain(g,w,h){
 const r=rng(240)
 for(let i=0;i<1744;i++){
  g.fillStyle=i%2?'rgba(237,210,161,.22)':'rgba(131,66,22,.12)'
  g.fillRect(r()*w,r()*h,r()*3.3,.5+r())
 }
}
function card(g,k){
 const [A,a,B,b]=titles[k]
 g.fillStyle='#f5e7d0';g.fillRect(0,0,267,618)
 grain(g,267,618)
 const line=(t,y,h,c=ink,font='Sans')=>textFit(g,t,134,y,223,h,font,700,c,2)
 line(A,62,58,red,'Heiti TC')
 line(a,108,21)
 dish(g,134,213,212,k,1)
 line(B,331,43,red,'Heiti TC')
 line(b,374,24)
 dish(g,134,473,207,k+4,1)
 stroke(g,65,568,199,568,2,'#c79b71')
 line('鄉味居    TASTE',588,18,red,'Heiti TC')
 g.fillStyle='#b42d20';g.fillRect(231,77,13,18)
}
export const selection=k=>pic('423 dish '+k,267,618,g=>card(g,k))
export const smallCard=k=>pic('423 terrace '+k,203,281,(g,W,H)=>{
 const [a,b,c,d]=titles[k]
 g.fillStyle='#fbebcb';g.fillRect(0,0,W,H)
 g.fillStyle='#a5201a';g.fillRect(0,0,W,81)
 grain(g,W,H)
 textFit(g,k<2?a:c,101,38,176,42,'Heiti TC',690,'#fff6d7',2)
 textFit(g,k<2?b:d,101,71,183,13,'Sans',620,'#fff1d7',1)
 dish(g,102,172,177,k,3)
 textFit(g,'鄉味居',101,253,91,17,'Heiti TC',650,red,1)
})
export const menuBoard=()=>pic('423 board',215,359,(g,W,H)=>{
 g.fillStyle='#a12313';g.fillRect(0,0,W,H)
 grain(g,W,H)
 g.strokeStyle=gold;g.lineWidth=2;g.strokeRect(8,9,199,341)
 textFit(g,'鄉味居',108,41,152,31,'Heiti TC',640,paper,3)
 textFit(g,'TASTE',108,81,158,27,'Fraunces',800,'#ffe6bb',6,true)
 dish(g,73,161,117,0,7)
 dish(g,141,221,123,2,9)
 dish(g,77,283,106,5,2)
 textFit(g,'423 UNIVERSITY',108,332,158,14,'Sans',600,paper,5)
})
export const recipes=()=>pic('423 recipes',397,262,(g,W,H)=>{
 const r=rng(423)
 g.fillStyle='#e0d3b8';g.fillRect(0,0,W,H)
 textFit(g,'鄉味居      TASTE',198,29,211,19,'Heiti TC',700,red,6)
 for(let i=0;i<3;i++){
  const x=16+i*126
  textFit(g,['涼菜','四川菜','麵點'][i],x+52,62,96,13,'Heiti TC',750,red,2)
  for(let j=0;j<14;j++){
   let y=79+j*12
   stroke(g,x,y,x+r.b(46,85),y,r.b(2,5),ink)
   stroke(g,x+91,y,x+103,y,3,ink)
  }
 }
 grain(g,W,H)
})
export const cooking=()=>pic('423 cooking',373,206,(g,w,h)=>{
 g.fillStyle='#2e291c';g.fillRect(0,0,w,h)
 for(let j=0;j<11;j++)ellipse(g,308+j*4,17+j*18,84,31,j%2?'#2b431d':'#68813d',.454)
 dish(g,113,116,241,3,9)
 textFit(g,'過江',318,74,82,36,'Heiti TC',600,paper,4)
 textFit(g,'酸菜魚',296,127,122,33,'Heiti TC',600,paper,4)
})
export const redNeon=()=>pic('423 lit',226,85,(g,w,h)=>{
 g.fillStyle='#351536';g.fillRect(0,0,w,h)
 for(let i=0;i<3;i++){
  g.lineWidth=[10,5,2][i]
  g.strokeStyle=['#621983','#be7ae9','#f9e4ff'][i]
  g.strokeRect(9,8,208,69)
 }
 textFit(g,'OPEN',113,42,194,49,'Sans',720,'#e62b16',4)
 textFit(g,'OPEN',113,42,193,48,'Sans',335,'#ffe0af',4)
})
