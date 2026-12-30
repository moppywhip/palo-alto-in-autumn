// Black boards in two sections, each with its own small illustrated insert.
import {pic,textFit} from './atlas.js'
import {pi,sin,cos,rng} from './palette.js'

const coffee=[
 ['Coffeebar',['Brewed Coffee','Café au Lait','Decaf Coffee','Dark Roast']],
 ['Espresso',['Caffè Latte','Cappuccino','Americano','Caffè Mocha']],
 ['Cold Brew',['Original Cold Brew','Baridi Blend','Black Tie','Cold Brew Oat Latte']],
 ['Tea',['Matcha Latte','Chai Latte','Earl Grey','Jasmine Green']]
]
function ellipse(c,x,y,r,h,col,a=0){
 c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,h,a,0,2*pi);c.fill()
}
function cup(c,x,y,d,k){
 c.save();c.translate(x,y);c.scale(d,d);c.rotate(k*.455)
 ellipse(c,4,6,41,42,'#a0845a')
 ellipse(c,0,0,41,41,'#feeac3')
 ellipse(c,0,0,36,36,'#ddbb8b')
 ellipse(c,28,0,10,5,'#f9f2dd')
 ellipse(c,0,1,26,26,'#fffbf0')
 ellipse(c,0,1,23,23,k===1?'#647041':'#744632')
 for(let j=0;j<6;j++){
  for(let s of [-1,1])ellipse(c,s*(3+j),13-j*5,2+j*.63,1.4,'#f3d097',s*(.62-.152*j))
 }
 c.fillStyle='#fcf1d4';c.fillRect(-.8,-16,1.6,35)
 c.restore()
}
export function chalkMenu(id){
 return pic('77 • boards '+id,448,135,(c,w,h)=>{
  const rng77=rng(77+id),white='#f9f4e9',gold='#d1a66c'
  c.fillStyle='#242121';c.fillRect(0,0,w,h)
  for(let j=0;j<2;j++){
   const u=5+j*148,[title,items]=coffee[id*2+j]
   c.fillStyle='#a27e43';c.fillRect(u+3,27,138,1.3);c.fillRect(u+3,119,138,1)
   textFit(c,title,u+71,15,132,19,'Fraunces',640,white,0)
   for(let i=0;i<items.length;i++){
    const y=40+i*20
    textFit(c,items[i],u+57,y,108,13,'Narrow',540,white,1)
    for(let k=0;k<3;k++)ellipse(c,u+119+k*8,y,2,2,k===i%3?gold:'#7a7670')
   }
  }
  c.fillStyle='#745437';c.fillRect(297,0,7,h)
  c.fillStyle='#e5cca2';c.fillRect(304,0,144,h)
  for(let i=0;i<231;i++)ellipse(c,rng77.b(304,448),rng77.b(0,h),.77,.61,'#62432b32')
  if(id){
   cup(c,369,51,1.066,0);cup(c,410,65,.608,1);cup(c,331,82,.519,-1)
   textFit(c,'Handcrafted',375,115,122,16,'Fraunces',650,'#42241a',0)
  }else{
   for(let k=0;k<3;k++){
    const x=332+k*43,y=45+k%2*13
    c.fillStyle='#fdf0d1';c.fillRect(x-16,y-24,32,56)
    c.fillStyle=['#845738','#855c53','#43624b'][k];c.fillRect(x-16,y-8,32,22)
    c.fillStyle='#34221f';c.fillRect(x-18,y-28,36,6)
    textFit(c,'Peet’s',x,y+3,29,13,'Fraunces',700,white,-4)
   }
   textFit(c,'Coffee to go',375,113,129,17,'Fraunces',660,'#38241a',0)
  }
 })
}
export function bottleLabel(k){
 return pic('77 • cold case '+k,46,53,(c,w,h)=>{
  const colors=['#915e42','#64283b','#46785c','#1d3d83','#386f99','#85411f']
  const label=['COLD','BERRY','GREEN','WATER','WATER','LATTE'][k]
  c.fillStyle=colors[k];c.fillRect(0,0,w,h)
  c.strokeStyle='#eee1c5';c.lineWidth=1.2
  c.beginPath();c.moveTo(0,33)
  for(let j=0;j<25;j++)c.lineTo(j*2,33+3.7*sin(.37*j)+2*cos(.7*j))
  c.stroke()
  textFit(c,label,23,17,42,13,'Narrow',640,'#fff',2)
 })
}
