// Shopfront lettering. Each plate, menu and window mark uses its own
// backing, so the clear parts of decals stay clear on the moving doors.
import {textFit,pic} from './atlas.js'
import {pi,sin,cos,rng} from './palette.js'
const milk='#fffaf1',cocoa='#562729',rose='#e95b8c',wash='#f0b4c0'
function loop(c,x,y,p,f){
 c.beginPath()
 p.forEach(([u,v],i)=>i?c.lineTo(u+x,v+y):c.moveTo(u+x,v+y))
 if(f){c.closePath();c.fillStyle=f;c.fill()}
 else c.stroke()
}
function dot(c,x,y,r,k){
 c.beginPath();c.arc(x,y,r,0,pi*2);c.fillStyle=k;c.fill()
}
export function luluMark(beam=false){
 return pic(beam?'49 • front':'49 • door',beam?497:146,57,(c,w,h)=>{
  const color=beam?'#382d27':'#1e482b'
  c.fillStyle=beam?milk:'#f7c630';c.fillRect(0,0,w,h)
  c.strokeStyle=beam?'#165335':'#a45116';c.lineWidth=2;c.strokeRect(1,1,w-2,h-2)
  c.save();c.translate(10,8);c.scale(beam?.87:1.035,1)
  c.strokeStyle=color;c.lineWidth=4.4;c.lineCap='round';c.lineJoin='round'
  for(let x of [0,46]){
   loop(c,x,0,[[3,7],[5,32],[18,30]])
   c.beginPath();c.moveTo(x+23,20)
   c.bezierCurveTo(x+20,35,x+34,37,x+36,16);c.lineTo(x+38,30);c.stroke()
  }
  c.beginPath();c.moveTo(91,5);c.lineTo(90,13);c.stroke()
  c.beginPath();c.moveTo(116,17);c.bezierCurveTo(110,11,97,19,104,23)
  c.bezierCurveTo(109,26,119,27,113,34);c.bezierCurveTo(109,38,105,37,101,34);c.stroke()
  c.restore()
  if(beam)textFit(c,'Fresh Authentic Mexican Food',307,30,355,29,'"Chalkboard SE",Sans',500,color,0)
 })
}
export function mosaic(){
 return pic('49 • mosaic',200,200,(c,w,h)=>{
  c.fillStyle='#eadac8';c.fillRect(0,0,w,h)
  const r=rng(1092)
  for(let j=0;j<14;j++){
   const R=j*7.31+1.7,n=5*j+5,step=2*pi/n
   for(let k=0;k<n;k++){
    const a=k*step+.42*j,u=R*cos(a),v=R*sin(a)
    const pale=j===1||j===11||j===13||Math.abs(.044*R-1.28-.933*Math.sin(a*7))<.325
    const tile=pale?r.pick(['#fbf4e0','#e8d6bb','#f7efea']):r.pick(['#ca3326','#ab241f','#8b2025','#d44c36'])
    const p=b=>[(R-3)*cos(b), (R-3)*sin(b)],q=b=>[(R+3)*cos(b),(R+3)*sin(b)]
    loop(c,100,100,[p(a),p(a+step*.881),q(a+step*.853),q(a)],tile)
   }
  }
 })
}
export function perforated(i){
 const colors=['#ed9b19','#038577','#c31f6e','#922c3b']
 return pic('49 • papel '+i,118,77,(c,w,h)=>{
  const k=colors[i]
  c.fillStyle=k;c.fillRect(0,0,w,61)
  for(let j=0;j<7;j++)dot(c,8+j*17,61,8.75,k)
  c.globalCompositeOperation='destination-out'
  for(let j=0;j<7;j++)dot(c,8+j*17,61,3,k)
  for(let x of [21,59,97]){
   for(let j=0;j<8;j++)dot(c,x+13*cos(j*pi/4),30+13*sin(j*pi/4),3.8,k)
   dot(c,x,30,6,k)
  }
  for(let j=0;j<12;j++)dot(c,4+10*j,6,2,k)
  c.globalCompositeOperation='source-over'
 })
}
function wrapper(c,x,y,s,dark){
 c.save();c.translate(x,y);c.scale(s,s)
 const base=dark?cocoa:milk
 loop(c,0,0,[[-26,-4],[-20,1],[-15,-4],[-9,1],[-3,-4],[3,1],[9,-4],[15,1],[21,-4],[26,0],[21,22],[-20,22]],base)
 c.strokeStyle=rose;c.lineJoin='round';c.lineWidth=2.2
 c.beginPath();c.moveTo(-26,-8)
 for(let i=-3;i<=3;i++){
  const X=7*i,y=1.134*i*i-17
  c.bezierCurveTo(X+6,y-3,X+1,y-13,X-1,y-7)
  c.bezierCurveTo(X-6,y-3,X+1,y+1,X+4,y-1)
 }
 c.stroke();c.restore()
}
export function karaMark(which='beam'){
 const stamp=which!=='beam'
 return pic('50 • '+which,stamp?124:461,stamp?124:57,(c,w,h)=>{
  if(which==='glass'){wrapper(c,62,63,2.109,false);return}
  if(which==='round'){
   // The circular window print has a dark fluted wrapper, a red
   // dome and a white fondant blossom in the middle of the icing.
   dot(c,62,62,61,'#fcf9ef')
   dot(c,62,71,24,cocoa)
   for(let j=0;j<28;j++)dot(c,62+23*cos(j*pi/14),71+23*sin(j*pi/14),2.1,j%2?'#412c23':'#5b312a')
   dot(c,62,64,23,'#9d2035')
   dot(c,62,62,21,'#c9414c')
   dot(c,59,60,18,'#e64a53')
   for(let j=0;j<5;j++)dot(c,61+9*cos(j*pi*.4),59+8*sin(j*pi*.4),5.7,milk)
   dot(c,61,59,3.1,'#edbe72')
   textFit(c,'cupcakes',62,25,71,12,'Sans',500,'#ba6a7c',5)
   textFit(c,'Kara’s Cupcakes',62,106,68,13,'Script',400,cocoa)
   return
  }
  c.fillStyle=stamp?milk:'#a25938';c.fillRect(0,0,w,h)
  if(!stamp){c.strokeStyle=milk;c.lineWidth=3;c.strokeRect(1.7,1.7,w-3.4,h-3.4)}
  if(stamp)wrapper(c,62,47,1.053,true)
  else for(let x of [74,w-74])wrapper(c,x,30,.83,false)
  const title='Kara’s Cupcakes'
  if(!stamp)textFit(c,title,232,31,232,39,'Script',400,'#431e29',1)
  textFit(c,title,w/2,stamp?94:29,stamp?109:232,stamp?22:39,'Script',400,stamp?cocoa:'#fee4ec',1)
 })
}
export const frosting=['Sweet Vanilla','Chocolate Velvet','Red Velvet','Fleur de Sel','Meyer Lemony Lemon','Sweet Chocolate','Tuxedo','Banana Caramel','Vanilla Coconut','Passion Fruit']
export function karaMenu(){
 return pic('50 • buttercream',515,126,(c,w,h)=>{
  c.fillStyle=wash;c.fillRect(0,0,w,h)
  for(let i=0;i<3;i++){
   const x=87+i*170
   textFit(c,['cupcakes','filled cupcakes','cakes'][i],x,21,113,10,'Sans',540,cocoa,1)
   for(let j=0;j<4;j++){
    const line=[frosting[j<3?j:j+2],frosting[[3,4,7,9][j]],['Vanilla','Chocolate','Red Velvet','Meyer Lemony Lemon'][j]][i]
    textFit(c,line,x,44+j*19,117,8,'Sans',410,'#9a5669',0)
   }
  }
 })
}
export function howieMark(){
 return pic('60 • marquee',443,59,(c,w,h)=>{
  c.fillStyle='#9f1c14';c.fillRect(0,0,w,h)
  c.fillStyle='#fffaf1';c.fillRect(4,4,w-8,h-8)
  textFit(c,'Howie’s Artisan Pizza',w/2,h/2,411,41,'Fraunces',735,'#241d23',-3)
 })
}
export function splash(){
 return pic('60 • splash',215,210,c=>{
  const r=rng(6060),red='#ec3119'
  dot(c,105,104,45,red)
  for(let i=0;i<15;i++){
   c.save();c.translate(107,104);c.rotate(i*2*pi/15+r.b(-.052,.063))
   const h=r.b(54,92),w=r.b(2,8),x=r.b(-14,13)
   c.fillStyle=red;c.beginPath();c.moveTo(-26,29)
   c.bezierCurveTo(-3,47,x-w,h*.92,x-w,h)
   c.bezierCurveTo(x-w,h+w,x+w,h+w,x+w,h)
   c.bezierCurveTo(x+w,h*.8,10,46,19,36)
   c.closePath();c.fill()
   if(i%3===1)dot(c,x+17,h+3,r.b(1.9,5),red)
   c.restore()
  }
 })
}
const pizza=['Potato Bacon','Sausage & Red Onion','The Works','Pepperoni','Prosciutto & Arugula']
export function howieCard(i){
 return pic('60 • takeout '+i,109,151,(c,w,h)=>{
  c.fillStyle='#a33426';c.fillRect(0,0,w,h)
  c.fillStyle=milk;c.fillRect(5,7,w-10,h-14)
  textFit(c,'Howie’s',w/2,21,84,16,'Fraunces',800,'#311d16',-3)
  textFit(c,i?'PIZZA':'SALADS',w/2,42,74,9,'Narrow',700,'#942416',8)
  const foods=i?pizza:['Caesar','Chopped Salad']
  foods.forEach((s,j)=>textFit(c,s,w/2,57+j*18,93,8,'Serif',500,'#402a23',0))
  if(!i){
   textFit(c,'ARTISAN PIZZA',w/2,104,85,8,'Narrow',700,'#a03124',8)
   textFit(c,'Palo Alto',w/2,118,86,8,'Serif',600,'#342921',3)
  }
 })
}
