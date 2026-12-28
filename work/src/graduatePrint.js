// Painted cement tile, upholstery, the check-in tapestry and a hanging
// of California specimens for 488. All patterns are drawn from primitives.
import {pi,TAU,cos,sin,rng} from './palette.js'
import {pic,textFit} from './atlas.js'

function oval(g,x,y,w,h,a,c){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
}
function stroke(g,c,d,...path){
 g.beginPath();g.moveTo(path[0],path[1])
 for(let i=2;i<path.length;i+=2)g.lineTo(path[i],path[i+1])
 g.strokeStyle=c;g.lineWidth=d;g.stroke()
}
function fleck(g,R,w,h,n,c){
 for(let i=0;i<n;i++){
  g.fillStyle=R.pick(c)
  g.fillRect(R()*w,R()*h,R.b(.5,2.4),R.b(.8,2.7))
 }
}
function flower(g,x,y,r,n,c,a=0,c2='#d1ac6c'){
 for(let i=0;i<n;i++){
  const v=a+TAU*i/n
  oval(g,x+r*.607*cos(v),y+r*.607*sin(v),r*.451,r*(n>8?.151:.239),v,c)
 }
 oval(g,x,y,r*.217,r*.217,0,c2)
}

export function pattern488(){
 return pic('488 quatrefoil floor',460,460,(g,w,h)=>{
  const R=rng(3),blue='#436878',gold='#e8af62',red='#ae5136',bone='#efdcbb',ink='#6e4b34'
  g.fillStyle=blue;g.fillRect(0,0,w,h)
  function quatre(x,y,r,c,b){
   g.save();g.translate(x,y)
   g.fillStyle=c;g.beginPath()
   for(let i=0;i<=72;i++){
    const a=TAU*i/72,s=(.818+.124*cos(4*a)-.047*cos(8*a))*r
    g.lineTo(s*cos(a),s*sin(a))
   }
   g.fill()
   for(let i=0;i<4;i++){
    g.rotate(pi*.5)
    g.beginPath();g.moveTo(0,0);g.bezierCurveTo(r*.44,-r*.044,r*.27,-r*.294,r*.261,-r*.425)
    g.bezierCurveTo(r*.353,-r*.394,r*.412,-r*.254,r*.388,-r*.176)
    g.bezierCurveTo(r*.61,-r*.427,r*.864,-r*.169,r*.734,-r*.029)
    g.bezierCurveTo(r*.746,-r*.227,r*.552,-r*.093,r*.569,-r*.024)
    g.lineTo(0,0);g.fillStyle=b;g.fill()
    oval(g,r*.456,0,r*.091,r*.074,0,c)
   }
   g.restore()
  }
  function rosette(x,y,a,c){
   g.save();g.translate(x,y);g.rotate(a)
   quatre(0,0,136,ink,bone)
   quatre(0,0,132,bone,gold)
   quatre(0,0,116,c,ink)
   quatre(0,0,101,gold,c)
   quatre(0,0,78,bone,ink)
   flower(g,0,0,48,8,c,pi/8,ink)
   flower(g,0,0,29,8,gold,0,c)
   g.restore()
  }
  for(let i=0;i<=2;i++)for(let j=0;j<=2;j++){
   const x=230*i,y=230*j
   if(i<2&&j<2)rosette(x+115,y+115,pi/4,blue)
   rosette(x,y,0,red)
   for(let [dx,dy]of [[0,115],[115,0]]){
    flower(g,x+dx,y+dy,27,6,bone)
    flower(g,x+dx,y+dy,21,6,red)
   }
  }
  fleck(g,R,w,h,17900,['#37261b29','#fff9cb25','#77663622'])
  for(let j=0;j<=4;j++){
   stroke(g,'#6b59493d',2,0,j*115,w,j*115)
   stroke(g,'#504c39a6',1,j*115,0,j*115,h)
  }
 })
}
export function graduateLetter(g,w,h){
 for(let [dx,dy,c] of [[4,4,'#45232c'],[2,2,'#a36729'],[0,0,'#f3cc67'],[-1,-1,'#ffd779']]){
  textFit(g,'Graduate',w*.5+dx,h*.407+dy,w*.831,h*.624,'Script',400,c)
  textFit(g,'PALO ALTO',w*.51+dx,h*.793+dy,w*.387,h*.13,'Sans',730,dy<1?'#eaba66':'#781b1b',9)
 }
}
export function checkInTapestry(){
 return pic('488 tapestry',704,484,(g,w,h)=>{
  const R=rng(741),warm=['#993e36','#cd825b','#fbcd94','#e1ad7e','#985951'],cool=['#687058','#323f42','#253837','#96845b','#b9ad96']
  const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)}
  const bg=g.createLinearGradient(0,0,0,h)
  bg.addColorStop(0,'#5f7067');bg.addColorStop(.37,'#dfc8a9')
  bg.addColorStop(.63,'#a19b71');bg.addColorStop(1,'#50533f')
  box(0,0,w,h,bg)
  // A distant ridge, red campus roofs, two California oaks.
  for(let j=0;j<3;j++){
   const base=180+j*43
   g.beginPath();g.moveTo(0,h)
   for(let x=0;x<=w;x+=6)g.lineTo(x,base+22*sin(.019*x+j)+14*cos(.028*x-1)+R.b(-3,3))
   g.lineTo(w,h);g.fillStyle=['#778080','#8d825e','#8e9b75'][j];g.fill()
  }
  for(let j=0;j<9;j++){
   const x=177+j*36,y=218+R()*34
   box(x,y,47,31,'#dbb897');box(x-3,y-5,49,9,'#a15135')
   for(let k=0;k<3;k++)oval(g,x+8+11*k,y+18,4,9,0,'#634638')
  }
  for(let s of [-1,1]){
   const x=w*(.5+s*.36)
   for(let i=0;i<14;i++){
    const a=R.b(.034,3.087),u=x+176*cos(a),v=143-104*sin(a)
    stroke(g,R.pick(['#493628','#69503f','#513931']),R.b(3,18),x,363,x-s*36,216,(x+u)/2,152,u,v)
    for(let k=0;k<67;k++)oval(g,u+R.b(-59,59),v+R.b(-39,39),R.b(2,10),R.b(2,8),R()*pi,R.pick(cool))
   }
  }
  for(let j=0;j<431;j++){
   const x=R()*w,y=R.b(281,h)
   oval(g,x,y,R.b(4,22),R.b(1,5),R.b(-.44,.44),R.pick(cool))
   if(R()<.226)flower(g,x,y,R.b(6,17),7,R.pick(warm))
  }
  for(let [v,c]of [[0,'#52332a'],[5,'#cc8648'],[9,'#ac6546'],[20,'#ead39c'],[23,'#ae7f4a']]){
   g.strokeStyle=c;g.lineWidth=v===9?15:4;g.strokeRect(v,v,w-v*2,h-v*2)
  }
  for(let y of [13,h-13])for(let x=16;x<w;x+=21)flower(g,x,y,9,6,x%2?'#7d422f':'#dfb46e')
  for(let x of [13,w-13])for(let y=11;y<h;y+=19)flower(g,x,y,9,6,y%2?'#7d422f':'#dfb46e')
  fleck(g,R,w,h,30310,['#341a2351','#ffe7af54','#2b29225a','#ffddb13c'])
  g.save();g.translate(58,63);graduateLetter(g,w-116,h-127);g.restore()
  for(let x=0;x<w;x+=2)box(x,0,1,h,'#874b4235')
  for(let y=0;y<h;y+=3)box(0,y,w,1,'#faf1dc37')
 })
}
function frond(g,x,y,rot,size,color,R){
 g.save();g.translate(x,y);g.rotate(rot);g.scale(size,size)
 g.fillStyle=color;g.beginPath();g.moveTo(0,0)
 g.bezierCurveTo(-36,14,-49,-68,0,-123);g.bezierCurveTo(41,-45,44,8,0,0);g.fill()
 stroke(g,'#66472f',1.8,0,65,0,-34,0,-117)
 for(let i=0;i<19;i++){
  const y=i*5.2
  const w=28*sin((y+13)*pi/123)**.57
  for(let s of [-1,1])stroke(g,R.pick(['#f3c876','#e1b663','#975834']),R.b(.7,2),0,-y,s*w*.6,-y-9,s*w,-y-22)
 }
 g.restore()
}
export function card488(k){
 return pic('488 specimen '+k,192,236,(g,w,h)=>{
  const R=rng(k+85031),plaster=['#e3d2ab','#fbefcb','#f2e1c7','#d7b798','#e4bd89']
  g.fillStyle=R.pick(plaster);g.fillRect(0,0,w,h)
  if(k===0){
   frond(g,74,163,-.263,.994,'#c6ad53',R)
   frond(g,113,167,.403,.893,'#8b9756',R)
  }else if(k===1){
   // A paired, anonymous portrait painted on an arched ground.
   g.clearRect(0,0,w,h)
   g.beginPath();g.moveTo(0,h);g.lineTo(0,38)
   g.bezierCurveTo(32,5,71,1,96,1);g.bezierCurveTo(144,1,w-22,13,w,38)
   g.lineTo(w,h);g.closePath();g.clip()
   g.fillStyle='#d9ab72';g.fillRect(0,0,w,h)
   for(let s of [-1,1]){
    const x=96+s*92
    for(let i=0;i<12;i++)stroke(g,['#af4438','#8e382a','#872924'][i%3],6,96,0,x-s*31,7,x-s*(19+i*2),51,x-s*i,143)
   }
   for(let [x,y,c] of [[129,87,'#454c4b'],[69,98,'#9a3727']]){
    const s=x>96?-1:1
    oval(g,x+2*s,y+103,46,87,s*.07,'#503127')
    oval(g,x,y+101,44,83,s*.06,c)
    oval(g,x,y-17,27,38,.089*s,'#3d2619')
    oval(g,x+s*5,y-11,21,31,.02*s,'#e0ac76')
    oval(g,x-s*13,y-31,18,11,-s*.57,'#472115')
    oval(g,x-s*4,y-43,20,8,-s*.22,'#422217')
    oval(g,x-s*11,y,5,10,.12*s,'#cb7551')
    for(let dx of [-4,12]){
     stroke(g,'#362721',2,x+dx-6,y-19,x+dx,y-21,x+dx+4,y-19)
     oval(g,x+dx,y-14,4.4,2,.12,'#533125')
     oval(g,x+dx,y-14,1.8,2.4,.12,'#2c2319')
    }
    stroke(g,'#b06d49',1.8,x+7,y-13,x+7+3*s,y-2,x+5,y-1)
    stroke(g,'#8a342d',2,x+1,y+7,x+8,y+9,x+12,y+7)
    stroke(g,'#dbb992',5,x-25,y+28,x+1,y+49,x+23,y+25)
    stroke(g,'#52331c',2,x-20,y+53,x-30,y+74,x-35,y+112)
    for(let j=0;j<4;j++)oval(g,x+1,y+59+j*16,2.4,2.7,0,'#db9d55')
   }
   for(let i=0;i<9;i++){
    const x=21+R()*75,y=135+R()*92
    stroke(g,'#536037',2,x,y,87,231)
    flower(g,x,y,R.b(6,15),9,R.pick(['#e8cf98','#ef8765','#d9b05d']),i,'#c45836')
   }
  }else if(k%5===0){
   g.fillStyle='#553725';g.fillRect(0,0,w,h)
   oval(g,101,236,79,98,0,'#875320')
   oval(g,99,87,42,56,-.11,'#321f15')
   oval(g,88,95,26,43,-.22,'#b06d43')
   stroke(g,'#d1a45d',4,63,86,72,84,85,87)
   stroke(g,'#f8cf97',5,59,164,96,181,134,146)
  }else if(k%4===1){
   g.fillStyle='#879ea0';g.fillRect(0,0,w,h)
   for(let j=0;j<3;j++)for(let i=0;i<w;i++){
    g.fillStyle=['#667064','#676841','#594833'][j]
    g.fillRect(i,57+47*j+28*sin(i*.024+j),1,h)
   }
   for(let n=0;n<85;n++)oval(g,R()*w,R.b(144,236),R.b(3,10),R.b(2,8),0,R.pick(['#794528','#c79549','#817336','#c47237']))
   for(let i=0;i<4;i++)oval(g,179-i*21,97+13*i,9,78-i*8,.09,'#343b2e')
  }else{
   for(let j=0;j<3;j++){
    const a=R.b(-.34,.32)
    frond(g,57+36*j,R.b(127,173),a,R.b(.415,.819),R.pick(['#94a473','#857143','#6e8963','#8c6b56','#708647']),R)
   }
   if(k%4===2)flower(g,122,82,38,14,'#ae4737')
   stroke(g,'#806039',1.6,55,212,137,212)
   stroke(g,'#806039',1.7,78,218,123,218)
  }
  fleck(g,R,w,h,4817,['#65422e25','#efd7a642','#6a593438'])
 })
}
export function upholstery(k){
 return pic('488 Jacquard '+k,210,233,(g,w,h)=>{
  const rose='#aa3731',ivory='#eee1c4',red=k===2?'#a53529':'#a34442',accent=k===2?'#d59e88':'#698479'
  g.fillStyle=k===2?red:ivory;g.fillRect(0,0,w,h)
  for(let j=-1;j<5;j++)for(let i=-1;i<5;i++){
   const x=(i+(j&1)*.5)*64+14,y=30+j*58
   const c=k===2?'#db8268':k===3?'#637765':rose
   flower(g,x,y,k===2?24:13,k===2?11:7,c)
   for(let s of [-1,1]){
    stroke(g,accent,2,x,y+11,x+s*16,y+23,x+s*31,y+19)
    oval(g,x+s*17,y+22,8,4,s*.443,c)
    if(k===1)for(let a of [4,10])stroke(g,red,3,x,y+15+a,x+s*32,y+31+a)
   }
  }
  fleck(g,rng(k),w,h,4114,['#58312229','#f8e3b037','#5128240f'])
 })
}
export function carving(){
 return pic('488 cabinet relief',143,202,(g,w,h)=>{
  g.fillStyle='#994f25';g.fillRect(0,0,w,h)
  for(let [x,c]of [[4,'#e5a767'],[7,'#492714'],[13,'#854925'],[20,'#623014']]){
   g.strokeStyle=c;g.lineWidth=4;g.strokeRect(x,x,w-x*2,h-x*2)
  }
  for(let i=0;i<6;i++){
   for(let [u,v,c]of [[2,2,'#512514'],[-1,-1,'#d3874a'],[0,0,'#995328']]){
    for(let s of [-1,1])oval(g,w/2+s*17+u,31+i*25+v,17,7,-s*.65,c)
    stroke(g,c,5,w/2+u,34+v,w/2+u,h-34+v)
   }
  }
  flower(g,w/2,90,21,7,'#75401f')
 })
}

export function cotto488(){
 return pic('488 terracotta',436,436,(g,w,h)=>{
  const R=rng(45828),u=109
  g.fillStyle='#895134'
  g.fillRect(0,0,w,h)
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){
   g.save();g.translate(i*u,j*u)
   let c=g.createLinearGradient(0,0,u,u)
   c.addColorStop(0,R.pick(['#bd8352','#bd8256','#cd8053','#bb7147']))
   c.addColorStop(.44,R.pick(['#b0643c','#bc744d','#ba774a','#af6548']))
   c.addColorStop(1,R.pick(['#a95739','#ae5e3f','#b36a40']))
   g.fillStyle=c;g.fillRect(2,2,u-4,u-4)
   for(let k=0;k<73;k++){
    const x=R.b(11,u-11),y=R.b(12,u-11)
    oval(g,x,y,R.b(1,13),R.b(1,8),R.b(-.61,1.83),R.pick(['#61362b12','#f6b27017','#fdd19122','#fd8f3219']))
   }
   stroke(g,'#6f463176',1.9,1,u-1,1,2,u-1,2)
   stroke(g,'#f1af6d8a',1.6,u-3,1,u-3,u-3,1,u-3)
   g.restore()
  }
  fleck(g,R,w,h,28182,['#f9ca713b','#421c1833','#e7b15f33','#873c1430'])
 })
}
export function coffeeRug(){
 return pic('488 crimson rug',348,287,(g,w,h)=>{
  const R=rng(33)
  g.fillStyle='#802730';g.fillRect(0,0,w,h)
  for(let [c,b]of [['#e0aa75',2],['#394041',7],['#ce8151',26],['#c5a164',31]]){
   g.lineWidth=b===7?19:4;g.strokeStyle=c;g.strokeRect(b,b,w-b*2,h-b*2)
  }
  for(let i=16;i<w-12;i+=18)for(let y of [14,h-14])flower(g,i,y,7,9,'#b6694c',.189)
  for(let i=25;i<h-21;i+=18)for(let x of [12,w-12])flower(g,x,i,7,9,'#b6694c',.189)
  for(let i=0;i<9;i++)for(let j=0;j<7;j++){
   const x=53+i*30,y=52+j*30
   flower(g,x,y,12,6,'#aa733d',.113,'#344341')
   flower(g,x,y,9,8,i&1?'#b56a50':'#ad886b',.37)
  }
  flower(g,174,142,101,8,'#89602f',.273,'#c05935')
  flower(g,174,142,92,8,'#39494a',.273,'#cc5c37')
  flower(g,174,142,77,12,'#ae6938',.362)
  flower(g,174,142,49,16,'#81301e',.321)
  fleck(g,R,w,h,26124,['#f9ca715b','#412c1853','#e7b15f66','#a33c2440'])
 })
}
