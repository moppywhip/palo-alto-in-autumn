// Hand drawn fabrics, porcelain and miniature sepia studies for ROOH.
// Floral and cane repeats meet edge to edge when tiled in metres.
import {pic,textFit} from './atlas.js'
import {pi,TAU,sin,cos,rng} from './palette.js'

function oval(g,x,y,w,h,c,a=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
}
function flower(g,x,y,r,n,c,b){
 for(let j=0;j<n;j++){
  const a=j*TAU/n
  oval(g,x+.64*r*cos(a),y+.64*r*sin(a),.395*r,.222*r,c,a)
 }
 oval(g,x,y,.399*r,.399*r,b)
 oval(g,x,y,.262*r,.262*r,c)
}
export const blockPrint=emerald=>pic('473 garden '+emerald,544,544,(g,w,h)=>{
 const ink=emerald?'#255343':'#992f39',silk=emerald?'#78a38a':'#da7b72',tan=emerald?'#ebc68d':'#f6b193'
 g.fillStyle=ink;g.fillRect(0,0,w,h)
 g.strokeStyle=silk;g.lineWidth=1.71
 for(let i=-1;i<=8;i++)for(let j=-1;j<=8;j++){
  const x=i*68,y=j*68
  if((i+j)&1)continue
  g.save();g.translate(x,y)
  for(let k=0;k<4;k++){
   g.rotate(pi/2)
   g.beginPath();g.moveTo(18,0);g.bezierCurveTo(41,-1,22,-42,52,-44)
   g.bezierCurveTo(78,-45,77,-13,69,-8);g.stroke()
   flower(g,43,-21,8,5,silk,tan)
   oval(g,33,-8,7,3,silk,-.918)
   oval(g,21,-18,8,3.5,tan,-1.411)
   oval(g,52,-36,6,2.9,silk,.539)
   oval(g,58,-27,2.6,2.6,tan)
   if(i&1)flower(g,68,0,6,5,tan,ink)
  }
  flower(g,0,0,i&1?19:21,9,silk,tan)
  flower(g,0,0,12.4,6,tan,ink)
  g.restore()
 }
 const R=rng(4739)
 for(let k=0;k<4216;k++)oval(g,R()*w,R()*h,.95,1.4,k%3?'#45131216':'#ffe6c320')
})
export const rattan=()=>pic('473 weave',256,256,(g,w,h)=>{
 g.fillStyle='#71452d';g.fillRect(0,0,w,h)
 for(let i=-2;i<=10;i++)for(let j=-2;j<=10;j++){
  const x=i*32,y=j*32
  for(let a of [0,pi/2,pi/4,-pi/4]){
   g.save();g.translate(x,y);g.rotate(a)
   for(let s of [-1,1]){
    g.fillStyle='#b77a42';g.fillRect(-24,4*s-3.145,48,6.29)
    g.fillStyle='#ecbc78';g.fillRect(-24,4*s-2.826,48,3.03)
   }
   g.restore()
  }
  oval(g,x-16,y-16,6.13,6.13,'#5b3525')
 }
})
export const portraits=i=>pic('473 study '+i,196,146,(g,w,h)=>{
 const R=rng(473148+i*5),sepia=['#51372a','#342c27','#423126'][i%3]
 g.fillStyle='#d6c3a9';g.fillRect(0,0,w,h)
 g.fillStyle='#a69477';g.fillRect(0,108,w,38)
 for(let x=0;x<221;x+=9){
  oval(g,x,111,R.b(13,24),R.b(6,32),'#736455')
  if(i%3===0)oval(g,x,96,R.b(7,16),R.b(6,29),'#7a6551')
 }
 if(i%3){
  // Courtyards, stepped domes and verandas.
  for(let x of [16,69,120]){
   let y=R.b(51,92)
   g.fillStyle='#8b745c';g.fillRect(x,y,57,132-y)
   g.fillStyle=sepia;g.fillRect(x-4,y,64,4)
   g.fillRect(x+26,y-41,2,24)
   oval(g,x+26,y-9,19,15,'#76644e')
   g.fillStyle='#ead9ba';g.fillRect(x+2,y+6,48,122-y)
   for(let k=0;k<3;k++){
    let a=x+11+k*14
    oval(g,a,y+21,5,9,sepia)
    g.fillStyle=sepia;g.fillRect(a-5,y+21,10,107-y)
   }
  }
 }else{
  g.fillStyle='#4d382c';g.fillRect(10,11,12,131)
  for(let j=0;j<17;j++)oval(g,R.b(0,127),R.b(0,27),32,22,'#766853')
 }
 let n=i%3?3:5
 for(let j=0;j<n;j++){
  const x=95+((j+.5)-n*.5)*(i%3?28:34),y=R.b(46,76)+31*!!(i%3)
  const cloth=R.pick([sepia,'#c1a686','#67594d'])
  oval(g,x,y+42,16,34,cloth)
  g.fillStyle=cloth;g.fillRect(x-13,y+41,26,44)
  oval(g,x,y,9,13,sepia);oval(g,x-2,y+4,7,9,'#957757')
  if((i+j)&1)oval(g,x-1,y-9,11,6,'#ddcdb3',-.142)
  oval(g,x-2,y+1,5,1.24,sepia)
  g.fillStyle='#d9d2bc';g.fillRect(x-12,y+14,19,3)
 }
 for(let j=0;j<1409;j++)oval(g,R()*w,R()*h,.81,1.09,j%2?'#26180d44':'#fff2e044')
})
export const menu473=()=>pic('473 supper',224,329,(g,w,h)=>{
 g.fillStyle='#f0e5c9';g.fillRect(0,0,w,h)
 g.strokeStyle='#985239';g.lineWidth=2;g.strokeRect(7,7,w-14,h-14)
 textFit(g,'ROOH',112,48,134,37,'Fraunces',540,'#351e20',7)
 const foods=['SWEET POTATO CHAAT','AVOCADO BHEL','PANEER PINWHEEL','GARLIC NAAN','BLACK DAL','PISTACHIO CAKE']
 for(let [j,name] of foods.entries()){
  textFit(g,name,112,95+j*38,183,13,'Serif',500,'#382423',.89)
  flower(g,112,114+j*38,3.702,6,'#a55231','#512121')
 }
})
