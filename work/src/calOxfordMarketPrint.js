// Shop lettering and window vinyls. The produce, olive bowls, salads,
// butcher's cuts and flatbread are drawn here, not photographic textures.
import {pi,cos,sin,rng} from './palette.js'
import {pic,textFit} from './atlas.js'

const arabic='"Geeza Pro","Arial",sans-serif'
const green='#4c813c',red='#ba4936',white='#f7f2db',ink='#202b21'
function oval(c,x,y,w,h,a,color){
 c.fillStyle=color
 c.beginPath();c.ellipse(x,y,w,h,a,0,2*pi);c.fill()
}
function leaf(c,x,y,r,a,color=green){
 c.save();c.translate(x,y);c.rotate(a)
 c.fillStyle=color
 c.beginPath();c.moveTo(0,0)
 c.bezierCurveTo(.1*r,-.32*r,.67*r,-.36*r,r,0)
 c.bezierCurveTo(.7*r,.25*r,.26*r,.48*r,0,0);c.fill()
 c.strokeStyle='#95a252';c.lineWidth=r*.026
 c.beginPath();c.moveTo(0,0);c.lineTo(r*.811,0);c.stroke()
 c.restore()
}
function citrus(c,x,y,r,a=0){
 oval(c,x,y,r,r*.923,a,'#e9ad34')
 oval(c,x,y,r*.909,r*.817,a,'#f6eace')
 for(let i=0;i<9;i++){
  const t=a+2*pi*i/9
  c.fillStyle=i%3?'#ea8729':'#dc6521'
  c.beginPath()
  c.moveTo(x+r*.093*cos(t),y+r*.091*sin(t))
  c.arc(x,y,r*.77,t-.287,t+.288)
  c.closePath();c.fill()
 }
}
function tomato(c,x,y,r,a,v){
 oval(c,x+r*.147,y+r*.191,r*1.077,r*.997,a,'#3a1d17')
 oval(c,x,y,r,r*.987,a,v?'#b93a26':'#9a4632')
 oval(c,x-r*.158,y-r*.093,r*.861,r*.832,a,v?'#dc4c27':'#c63b29')
 oval(c,x-r*.388,y-r*.491,r*.207,r*.088,-.46,'#f5ac80')
 for(let i=0;i<6;i++)leaf(c,x,y-r*.114,r*.426,a+i*pi/3,i%3?green:'#6a8d43')
}
function feast(c,x,y,r,R,k){
 oval(c,x+r*.1,y+r*.163,r*1.112,r*1.086,.031,'#312323')
 oval(c,x,y,r,r*.982,-.059,'#d7b87f')
 oval(c,x,y,r*.935,r*.911,-.013,white)
 oval(c,x,y,r*.832,r*.817,.106,k===2?'#a05422':'#c7ad6e')
 if(k===0){
  for(let i=0;i<25;i++)leaf(c,x+R.b(-.56,.523)*r,y+R.b(-.451,.404)*r,
   r*R.b(.193,.497),R()*pi*2,R.pick(['#647639','#58713e','#759034']))
  for(let i=0;i<8;i++)tomato(c,x+R.b(-.505,.527)*r,y+R.b(-.427,.405)*r,
    r*R.b(.096,.167),R(),i%2)
 }else if(k===1){
  oval(c,x,y,.617*r,.603*r,.043,'#ebdba7')
  oval(c,x,y,.43*r,.387*r,.075,'#cc9c48')
  for(let i=0;i<23;i++)oval(c,x+R.b(-.37,.353)*r,y+R.b(-.334,.311)*r,
    r*.082,r*.06,R()*pi,i%2?'#6d7639':'#f6da9f')
 }else{
  for(let i=-3;i<=3;i++){
   const a=.32*i
   oval(c,x+a*r*.642,y-a*r*.257,r*.149,r*(.611-.179*a*a),-.453,
    i%2?'#a85b2b':'#b47235')
  }
  for(let i=0;i<19;i++)oval(c,x+R.b(-.489,.512)*r,y+R.b(-.419,.4)*r,
    r*.082,r*.034,R()*.561,i%2?'#6d351f':'#e2ba82')
 }
}
function steak(c,x,y,r,a,R){
 c.save();c.translate(x,y);c.rotate(a)
 oval(c,0,0,r*1.023,r*.626,a*.087,'#f1bd9b')
 oval(c,0,0,r*.951,r*.546,a*.058,'#9c3037')
 oval(c,.491*r,.08*r,r*.241,r*.276,.091,'#ecd4ad')
 oval(c,.517*r,.087*r,r*.168,r*.188,.236,'#c07059')
 c.strokeStyle='#dc8470';c.lineWidth=r*.028
 for(let j=-6;j<=2;j++){
  const b=r*j*.129,d=r*(.471-b*b/(r*r)*.39)
  c.beginPath();c.moveTo(b,d);c.lineTo(b+r*.156,r*R.b(-.16,.166));c.lineTo(b+r*.051,-d);c.stroke()
 }
 c.restore()
}
function ingredients(c,w,h,k){
 const R=rng(71231+k*196)
 c.fillStyle=k===1?'#753f29':'#47312c';c.fillRect(0,0,w,h)
 for(let i=0;i<34;i++)leaf(c,R()*w,R()*h,w*.418,R()*pi*2,R.pick(['#534f29','#3b5a2d','#39583e','#7f7831']))
 if(k===1){
  for(let i=0;i<6;i++)steak(c,w*R.b(.338,.684),(i+.391)*h/6,w*R.b(.342,.507),R.b(-.917,-.159),R)
 }else if(k===2){
  for(let i=0;i<6;i++)feast(c,(.333+.368*(i%2))*w,(i+.454)*h/6,w*R.b(.221,.368),R,i%3)
 }else{
  for(let i=0;i<43;i++){
   const x=R()*w,y=R()*h,r=w*R.b(.057,.185),a=R()*pi*2
   if(i%5===2)citrus(c,x,y,r,a)
   else if(i%3===1){
    oval(c,x,y,r,r*.533,a,R.pick(['#cc9330','#8ea740','#664760','#386533']))
    leaf(c,x+r*cos(a),y+r*sin(a),r*.715,a-.372)
   }else tomato(c,x,y,r,a,i%7!==0)
  }
 }
}
export const wrap=k=>pic('Real Produce panel '+k,156,239,(c,w,h)=>ingredients(c,w,h,k))
export function raisedWord(){
 return pic('Market Oxford projecting letters',468,89,(c,w,h)=>{
  for(let i of [2,1,0]){
   const hue=(name,x,y,r,t,color)=>textFit(c,name,x+i*.79,y+i*1.591,r,t,'Serif',728,
    i===2?'#191e20':i===1?'#faeed7':color)
   hue('Real',74,34,139,52,'#4c9256')
   hue('Pr',191,34,77,52,'#be5848')
   hue('duce',376,34,174,52,'#be5848')
  }
  oval(c,257,38,24,23,.097,'#24709b')
  for(let a of [.953,2.261,4.21])leaf(c,254,34,21,a,'#5b945f')
  leaf(c,257,15,17,-.724)
  textFit(c,'INTERNATIONAL MARKET',w*.5,76,w*.975,15,'Sans',695,white,28)
 })
}
function halal(c,x,y,w){
 oval(c,x,y,w*.433,w*.433,0,'#42804c')
 c.strokeStyle=white;c.lineWidth=w*.023;c.beginPath();c.arc(x,y,w*.413,0,2*pi);c.stroke()
 textFit(c,'HALAL',x,y-w*.063,w*.741,w*.211,'Sans',738,white)
 textFit(c,'حلال',x,y+w*.188,w*.56,w*.206,arabic,620,white)
}
export function strip(k){
 return pic('Oxford green terrace '+k,464,70,(c,w,h)=>{
  const R=rng(4291)
  c.fillStyle='#85af3c';c.fillRect(0,0,w,h)
  c.fillStyle='#719938';c.fillRect(0,57,w,13)
  if(!k){
   for(let i=0;i<5;i++)steak(c,21+i*23,38+R.b(-6,7),24,.232+.536*R(),R)
   textFit(c,'FRESH MEATS',259,27,237,22,'Sans',775,ink,16)
   c.fillStyle=ink;c.fillRect(145,51,224,3);c.fillRect(366,41,3,13)
   halal(c,419,35,74)
  }else if(k===1){
   textFit(c,'أســواق طيبــة',200,31,399,51,arabic,685,white)
   halal(c,429,35,72)
  }else{
   textFit(c,'Real',61,36,114,49,'Sans',790,ink)
   textFit(c,'Mediterranean',213,18,181,22,'Sans',688,white)
   textFit(c,'Kitchen',213,49,179,24,'Sans',744,ink,28)
   for(let i=0;i<4;i++)feast(c,326+i*38,i%2?29:43,21,R,i%3)
  }
 })
}
export function topPanel(k){
 return pic('Market window strip '+k,432,44,(c,w,h)=>{
  const color=k?'#efe2cd':'#77a33d'
  c.fillStyle=color;c.fillRect(0,0,w,h)
  if(k){
   textFit(c,'Deli',55,24,95,22,'Serif',638,green)
   textFit(c,'Produce',373,24,114,23,'Serif',673,green)
  }
  textFit(c,'أسواق طيبة',w*.5,21,k?193:366,34,arabic,724,k?'#313938':white)
 })
}
const department=['MEATS','PRODUCE','DELI','KITCHEN','ORGANIC']
export function fascia(k){
 return pic('Market department '+k,492,66,(c,w,h)=>{
  const R=rng(k+541),col=k===0?'#a3392c':green
  c.fillStyle=k===0?'#f0e8db':'#e3e7b7';c.fillRect(0,0,w,h)
  c.fillStyle=col;c.fillRect(0,0,w,3);c.fillRect(0,h-3,w,3)
  for(let t of [0,421]){
   for(let i=0;i<8;i++){
    let x=t+R.b(-5,75),y=R.b(3,64)
    if(!k)steak(c,x,y,R.b(16,31),R.b(-.739,.335),R)
    else if(k===2||k===3)feast(c,x,y,R.b(19,24),R,i%3)
    else if(i%4===0)citrus(c,x,y,24,.132)
    else if(i%3===0)tomato(c,x,y,21,R(),i%2)
    else leaf(c,x,y,57,R.b(-1,1))
   }
  }
  if(k<2)textFit(c,'Fresh',144,32,119,38,'Serif',629,col,0,true)
  else if(k===3)textFit(c,'MEDITERRANEAN',177,32,172,19,'Sans',782,col,2)
  const x=[305,306,245,340,244][k],d=[184,202,163,139,269][k]
  const size=k===3?27:42
  textFit(c,department[k],x+1.7,33,d,size,'Serif',831,'#252627',2)
  textFit(c,department[k],x,31,d,size,'Serif',831,col,2)
 })
}
