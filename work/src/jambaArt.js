// Suite 85 at Town & Country. The blade signs still use the two-word
// logotype. The current white swirl appears on the corner, cups and door.
import {pic,textFit} from './atlas.js'
import {sin,cos,pi,rng} from './palette.js'

const leaf='#507e29',green='#82b740',navy='#265442',dark='#42412d',ivory='#fff6df'
const palette=['#f5961c','#e15432','#b22541','#88ad2f','#f9ce68','#783550','#ec7791','#9e572a','#559343','#ffb138']
function oval(g,x,y,rx,ry,c,a=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,rx,ry,a,0,2*pi);g.fill()
}
function swirl(g,x,y,size,white,alpha=1){
 g.save();g.translate(x,y);g.scale(size/100,size/100)
 g.globalAlpha*=alpha
 g.fillStyle=white?'#fff':'#e04740'
 g.beginPath();g.moveTo(0,3)
 g.bezierCurveTo(24,51,130,36,82,12)
 g.bezierCurveTo(71,7,43,12,41,29)
 g.bezierCurveTo(38,24,39,8,58,3)
 g.bezierCurveTo(108,-11,120,47,69,48)
 g.bezierCurveTo(31,49,7,30,0,3);g.fill()
 for(let i=0;i<3;i++){
  const k=1-.192*i
  g.save();g.translate(8+12*i,[35,66,88][i]);g.scale(k,k)
  g.fillStyle=white?'#fff':['#ff8c16','#ffcf24','#75af32'][i]
  g.beginPath();g.moveTo(0,0);g.bezierCurveTo(12,14,61,26,81,4)
  g.bezierCurveTo(88,0,83,18,77,23)
  g.bezierCurveTo(62,36,8,32,0,0);g.fill()
  g.restore()
 }
 g.restore()
}
export const bladeArt=()=>pic('85 • juice',512,120,(g,w,h)=>{
 g.fillStyle='#231f1d';g.fillRect(0,0,w,h)
 for(let [word,x]of [['Jamba',111],['Juice',393]])
  textFit(g,word,x,65,196,65,'Serif',724,'#a1c646',-.72)
 swirl(g,223,14,69,false)
})
export const swirlArt=()=>pic('85 • frost',256,288,g=>swirl(g,4,11,249,true,.86))
export const jarStamp=()=>pic('85 • cup',152,180,g=>swirl(g,2,5,146,true,.84))
function fruit(g,x,y,s,n){
 const a=palette[n%palette.length]
 g.save();g.translate(x,y);g.scale(s,s)
 if(n%3===0){
  oval(g,0,0,33,34,a);oval(g,0,-1,28,29,'#ffeaac')
  for(let j=0;j<9;j++){
   g.rotate(2*pi/9);g.fillStyle=a;g.beginPath();g.moveTo(1,0)
   g.arc(0,-1,26,-.317,.316);g.fill()
  }
 }else if(n%3===1){
  for(let [u,v]of [[17,-5],[12,11],[0,20],[-8,3],[-16,-16],[4,-9]]){
   oval(g,u,v,13,13,n===1?'#b02e3c':'#4f4865')
   oval(g,u-5,v-6,3,2,n===1?'#f0796b':'#8989ad')
  }
 }else{
  oval(g,0,0,26,36,n===5?'#bb1939':'#fcbd34',.261)
  oval(g,-11,-9,5,12,'#f99873',.267)
  oval(g,-5,-32,14,6,green,.73);oval(g,11,-32,16,6,leaf,-.53)
 }
 g.restore()
}
function smoothie(g,x,y,s,c){
 g.save();g.translate(x,y);g.scale(s,s)
 const blend=g.createLinearGradient(-42,0,42,0)
 blend.addColorStop(0,'#fff7dc');blend.addColorStop(.1,c);blend.addColorStop(.68,c);blend.addColorStop(1,'#771e32')
 g.fillStyle=blend;g.beginPath();g.moveTo(-43,0);g.lineTo(43,0);g.lineTo(30,113);g.lineTo(-30,113);g.fill()
 oval(g,0,113,30,5,c);oval(g,0,0,43,8,'#ffefdc');oval(g,0,0,40,6,c)
 g.fillStyle='#fb6f20';g.rotate(.21);g.fillRect(2,-48,6,50);g.rotate(-.21)
 swirl(g,-30,22,59,true,.89)
 g.restore()
}
export const sticker=i=>pic('85 • poster '+i,260,i===2?44:336,(g,w,h)=>{
 g.fillStyle=[navy,'#fae362',leaf,'#eadcbc','#faf9f1','#ee814a'][i];g.fillRect(0,0,w,h)
 switch(i){
  case 0:{
   g.fillStyle=green;g.fillRect(0,0,w,182)
   textFit(g,'WE’RE',130,41,229,49,'Sans',791,navy,2)
   textFit(g,'OPEN',130,117,231,79,'Sans',865,ivory)
   textFit(g,'TO GO',130,192,214,36,'Sans',775,ivory)
   g.fillStyle='#f6f7e9';g.fillRect(0,219,w,117)
   textFit(g,'pick-up  •  delivery',130,248,238,29,'Sans',703,navy)
   textFit(g,'Order ahead with the Jamba app',130,281,241,19,'Sans',532,navy)
   textFit(g,'jamba.com',130,313,139,17,'Sans',724,leaf)
   break
  }
  case 1:
   textFit(g,'buy one',130,35,231,36,'Sans',664,navy)
   textFit(g,'get one',130,81,231,41,'Sans',664,navy)
   textFit(g,'FREE',130,139,235,67,'Sans',871,navy)
   smoothie(g,92,197,.886,palette[9]);smoothie(g,168,209,.925,palette[6])
   textFit(g,'REWARDS',130,323,155,14,'Sans',799,navy,4)
   break
  case 2:
   textFit(g,'a whirld of good',117,22,197,21,'Sans',579,ivory,.3,true)
   swirl(g,224,6,26,true)
   break
  case 3:
   textFit(g,'build your',130,36,236,33,'Sans',850,navy)
   textFit(g,'parfait',130,83,244,45,'Serif',747,navy)
   for(let j=0;j<5;j++){
    oval(g,132,272-j*29,62+j*4,31,j%2?'#fff9ec':'#7d1648')
    for(let k=0;k<5;k++)
     fruit(g,85+k*22+sin(j*8+k)*18,258-j*30+cos(j*2+k)*17,.419+(j===4?.189:0),[1,4,5,4,1][(k+j)%5])
   }
   swirl(g,93,192,85,true)
   break
  case 4:
   textFit(g,'Welcome to Jamba',130,35,228,29,'Sans',739,navy)
   textFit(g,'TOWN & COUNTRY VILLAGE',130,72,224,14,'Sans',688,leaf)
   textFit(g,'Find us online',130,116,231,23,'Sans',522,dark)
   swirl(g,80,145,107,false)
   textFit(g,'855 El Camino Real  •  85',130,292,219,17,'Sans',667,dark)
   textFit(g,'PALO ALTO',130,319,182,16,'Sans',700,dark,5)
   break
  case 5:
   textFit(g,'mango',130,45,218,47,'Sans',815,ivory,-1)
   textFit(g,'a go go',130,111,225,55,'Serif',819,ivory,-2,true)
   fruit(g,56,263,1.184,2);fruit(g,215,199,1.119,2)
   smoothie(g,132,191,1.054,palette[9])
   break
 }
})
const boards=[
 ['classic smoothies',['Mango-A-Go-Go','Strawberries Wild','Caribbean Passion','Razzmatazz'],[9,2,0,6]],
 ['classics',['Orange Dream Machine','Matcha Green Tea Blast','White Gummi','Peanut Butter Moo’d'],[0,3,4,7]],
 ['plant based',['Greens ’n Ginger','Apple ’n Greens','Peach Perfection','Mega Mango'],[8,3,1,9]],
 ['bowls',['Açaí Primo','Chunky Strawberry','Waffle Bowl','Açaí Dragon Twist'],[5,1,4,6]],
 ['fresh juice',['Purely Orange','Purely Carrot','Orange Carrot Twist','Wheatgrass'],[0,1,9,8]],
 ['bites',['Belgian-Style Waffle','Sweet Pretzel','Spinach Cheese Wrap','Cheddar Tomato Twist'],[7,9,7,4]]
]
export const menu85=i=>pic('85 • wall '+i,304,408,(g,w,h)=>{
 const [name,rows,tints]=boards[i]
 g.fillStyle=ivory;g.fillRect(0,0,w,h)
 g.fillStyle=leaf;g.fillRect(0,0,w,4)
 textFit(g,name,w/2,36,w-16,34,'Sans',793,leaf,-.5)
 g.fillStyle='#ffbe3b';g.fillRect(12,63,w-24,3)
 for(let [j,row]of rows.entries()){
  const y=107+j*83,k=tints[j]
  if(i<3||i===4)smoothie(g,44,y-24,.456,palette[k])
  else if(i===3){
   oval(g,45,y,32,24,green)
   oval(g,45,y-11,34,16,palette[k])
   for(let k=0;k<4;k++)fruit(g,27+11*k,y-17+4*cos(k),.273,[1,5,4,1][k])
  }else{
   oval(g,44,y,29,24,palette[k])
   for(let u of [-1,1])oval(g,44+u*11,y,8,12,ivory,u*.452)
  }
  textFit(g,row,181,y-11,212,21,'Sans',689,dark)
  if(i<3||i===4)textFit(g,'S     M     L',178,y+14,117,12,'Sans',580,leaf,2)
  g.fillStyle='#d7cbc0';g.fillRect(15,y+38,w-30,1)
 }
})
export const inset=()=>pic('85 • squeeze',678,158,(g,w,h)=>{
 g.fillStyle='#bf411d';g.fillRect(0,0,w,h)
 const r=rng(85)
 for(let i=0;i<8713;i++)oval(g,r()*w,r()*h,r.b(.3,2.4),r.b(.3,2.6),r.pick(['#e65f22','#ed6735','#a92e12','#e68036']))
 textFit(g,'squeeze the day',366,88,567,76,'Serif',603,'#ffefd9',-1.4,true)
 swirl(g,21,27,58,true)
})
