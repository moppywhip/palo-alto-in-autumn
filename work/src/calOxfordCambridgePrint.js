// Painted cups and menu letters on the sidewalk easel, window,
// illuminated board and ordering tablet at 456 Cambridge.
import {pi,sin,cos} from './palette.js'
import {pic,textFit} from './atlas.js'

const ink='#37231f',berry='#a23736',moss='#395a43',ivory='#fffaeb'
const colors=[
 ['#df9d61','#93422d','#ffe3bd'],['#bbabd8','#9375a8','#ecdcfa'],
 ['#b5c56b','#6e8950','#e5ebaa'],['#dd6248','#f79b43','#ffd688'],
 ['#d78237','#edaa50','#fbd28c'],['#d5e193','#6d9959','#f1ecae']
]
function dot(g,x,y,r,c){
 g.fillStyle=c
 g.beginPath();g.arc(x,y,r,0,pi*2);g.fill()
}
function cup(g,u,v,r,k){
 const [base,deep,pale]=colors[k]
 g.save()
 g.translate(u,v);g.scale(r,r)
 dot(g,0,-.05,.767,deep)
 for(let s of [-1,1])dot(g,s*.31,-.36,.502,deep)
 g.fillStyle=base
 g.beginPath();g.moveTo(-1,-3.465);g.lineTo(1,-3.465)
 g.lineTo(.789,-.012);g.lineTo(-.789,-.012);g.fill()
 for(let i=0;i<6;i++){
  const x=i*.284-.706
  g.fillStyle=deep
  g.beginPath();g.moveTo(x-.088,-.016);g.lineTo(x-.128,-1.744+.519*sin(i*4.413))
  g.lineTo(x+.044,-.86);g.lineTo(x+.123,-.016);g.fill()
 }
 g.fillStyle=pale
 g.beginPath();g.moveTo(-1,-3.465);g.lineTo(1,-3.465)
 g.lineTo(.94,-2.562);g.lineTo(-.964,-2.841);g.fill()
 for(let i=0;i<5;i++)dot(g,i*.341-.719,-2.603+.142*sin(i*4.113),.19,pale)
 for(let i=0;i<5;i++)for(let j=0;j<2;j++)
  dot(g,i*.304-.633+.041*j,-.163-j*.264+.041*cos(7*i+j),.134,k<3?ink:pale)
 dot(g,0,-1.937,.421,ink)
 textFit(g,'POP',0,-1.947,.719,.258,'Serif',750,ivory)
 g.fillStyle=ivory;g.fillRect(-1.092,-3.515,2.184,.141)
 g.fillRect(-.724,-3.072,.064,1.21)
 g.restore()
}
function wheel(g,x,y,r){
 dot(g,x,y,r,'#f3a735');dot(g,x,y,r*.946,ivory)
 for(let j=0;j<9;j++){
  g.fillStyle=j%3?'#eb744e':'#e99a40';g.beginPath()
  g.moveTo(x,y);g.arc(x,y,r*.859,j*pi*2/9+.014,(j+1)*pi*2/9-.014);g.fill()
 }
 dot(g,x,y,r*.114,ivory)
}
export function teaCard(i=0){
 return pic('Cambridge poster '+i,195,292,(g,w,h)=>{
  const c=i?berry:moss
  g.fillStyle=i?'#fce9e3':'#f3efdf';g.fillRect(0,0,w,h)
  for(let j=0;j<9;j++)dot(g,j*25,j%2?102:135,2.48,c)
  textFit(g,'POP TEA BAR',97,31,156,27,'Serif',812,c)
  textFit(g,i?'FRESH FRUIT':'MILK TEA',97,68,158,29,'Narrow',746,ink,5)
  wheel(g,149,181,37)
  cup(g,44,214,17,i?4:0);cup(g,153,214,16,i?5:1);cup(g,94,219,24,i?3:2)
  textFit(g,i?'Green tea  •  Mango':'Taro  •  Matcha  •  Boba',97,249,165,17,'Sans',644,ink)
  g.fillStyle=c;g.fillRect(0,265,w,27)
  textFit(g,'456 CAMBRIDGE',97,278,149,14,'Sans',780,ivory,9)
 })
}
const lists=[
 ['Milk tea','Black sugar','Honeydew','Taro','Thai tea','Matcha latte','Pearl milk tea'],
 ['Fruit teas','Mango','Honey lemon','Grapefruit','Lychee','Passion fruit','Kumquat'],
 ['Extras','Boba','Pudding','Aloe vera','Grass jelly','Fruit jelly','Fresh fruit']
]
export function teaMenu(){
 return pic('Cambridge 456 selection',493,214,(g,w,h)=>{
  g.fillStyle=ivory;g.fillRect(0,0,w,h)
  for(let [i,row]of lists.entries()){
   const x=84+159*i,c=[berry,moss,'#ae602d'][i]
   g.fillStyle=c;g.fillRect(x-76,8,152,37)
   textFit(g,row[0],x,26,133,26,'Serif',653,ivory,4)
   cup(g,x-46,141,10,i+1)
   for(let k=1;k<7;k++)textFit(g,row[k],x+18,39+21*k,94,14,'Sans',624,ink)
  }
  g.fillStyle=ink;g.fillRect(0,181,w,33)
  textFit(g,'POP TEA BAR     •     SUGAR   +   ICE',w/2,197,w*.846,17,'Sans',612,ivory,5)
 })
}
export function teaScreen(){
 return pic('Cambridge 456 kiosk',173,219,(g,w,h)=>{
  g.fillStyle='#f7efdf';g.fillRect(0,0,w,h)
  g.fillStyle=moss;g.fillRect(0,0,w,31)
  textFit(g,'POP TEA BAR',w/2,15,w*.822,20,'Serif',742,ivory)
  for(let i=0;i<6;i++){
   const x=32+i%3*55,y=i<3?38:106
   g.fillStyle='#fff';g.fillRect(x-25,y,50,64)
   cup(g,x,y+40,8,i)
   textFit(g,['Boba','Taro','Matcha','Citrus','Mango','Honey'][i],x,y+55,47,11,'Sans',678,ink)
  }
  g.fillStyle='#9ab88b';g.fillRect(17,183,139,23)
  textFit(g,'ORDER',w/2,195,89,14,'Sans',735,ink,7)
 })
}
