// Vector illustrations for the menu and station. The mural represents
// a lane of tiled roofs. The kiosk has no live ordering component.
import {TAU,sin,cos,rng} from './palette.js'
import {pic,textFit} from './atlas.js'

const white='#fffdf2',ink='#312a24',yellow='#f3c047',vermilion='#b9451a'
const menu=['Bulgogi','Avocado','Spicy Pork','Braised Beef']
const text=(g,t,x,y,w,h,c=ink,k=700)=>textFit(g,t,x,y,w,h,'Sans',k,c,1)
function oval(g,x,y,w,h,c,a=0){
 g.fillStyle=c;g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fill()
}
function plate(g,x,y,k,width){
 const r=rng(k*918+444)
 g.save();g.translate(x,y);g.scale(width/218,width/218)
 oval(g,0,12,108,92,'#8c5a39')
 oval(g,0,7,107,95,'#d4bfa7')
 oval(g,0,0,107,94,white)
 oval(g,0,0,91,81,'#bfaa8e')
 for(let i=0;i<594;i++){
  const a=r()*TAU,d=Math.sqrt(r()),x=85*d*cos(a),y=76*d*sin(a)
  oval(g,x,y,5,3,r.pick(['#f9f7ec','#f2ddb7','#f4ecd9','#d4b68b']),a)
 }
 if(k===1){
  for(let j=0;j<7;j++){
   const a=j*.276-1.662,x=25+34*cos(a),y=-24+22*sin(a)
   oval(g,x,y,16,38,'#5c722e',a)
   oval(g,x,y-3,14,35,'#a4be55',a)
   oval(g,x,y-7,9,26,'#d9dc88',a)
  }
 }else{
  for(let i=0;i<163;i++){
   const a=r()*TAU,d=Math.sqrt(r()),x=32+48*d*cos(a),y=55*d*sin(a)
   oval(g,x,y+3,10,6,'#64310f',a)
   oval(g,x,y,11,5,k===2?r.pick(['#983411','#cd6021','#ca4e21']):r.pick(['#5b301d','#82421b','#a66030','#91562a']),a)
   oval(g,x-3,y-3,4,1,'#dc9555',a)
  }
 }
 for(let i=0;i<23;i++){
  const x=r.b(-71,-28),y=r.b(-41,-2)
  oval(g,x,y,9,6,'#447233',x)
  oval(g,x,y-2,4,5,'#a7c054',x)
 }
 oval(g,-19,23,43,31,'#cfaf7e',.4)
 oval(g,-20,20,46,32,white,.44)
 oval(g,-22,17,19,18,'#da7511')
 oval(g,-22,14,19,16,'#f99f11')
 oval(g,-28,8,6,3,'#ffdb56',-.54)
 for(let i=0;i<52;i++){
  const x=r.b(-53,49),y=r.b(-47,41)
  oval(g,x,y,1.36,2.061,r.pick([ink,'#faf2b5','#c69c5c']),x)
 }
 g.restore()
}
function tiledLane(g,w,h){
 const r=rng(171)
 g.fillStyle='#bfd2e0';g.fillRect(0,0,w,h)
 const shape=(c,P)=>{
  g.fillStyle=c;g.beginPath();g.moveTo(...P[0])
  for(let j=1;j<P.length;j++)g.lineTo(...P[j])
  g.closePath();g.fill()
 }
 oval(g,249,81,63,63,'#fdf5d8')
 for(let j=0;j<3;j++){
  const top=127+j*22
  shape(['#6e8490','#b5a579','#8c7658'][j],[[0,h],[0,top],[197,top-66],[283,top-29],[374,top-47],[w,top-82],[w,h]])
 }
 shape('#dcaf7f',[[0,h],[207,163],[265,163],[w,h]])
 for(let s of [-1,1]){
  g.save();g.translate(w*.5,166);g.scale(s,1)
  for(let i=0;i<6;i++){
   const t=17*Math.pow(1.56,i),a=-45-t*.49,y=t*.685
   shape('#9d431e',[[t,a],[t*1.558,a-t*.67],[t*1.558,y*1.56],[t,y]])
   shape('#ebbe84',[[t,a+8],[t*1.535,a+7-t*.54],[t*1.535,y*1.36],[t,y*.82]])
   for(let k=0;k<6;k++){
    const u=t*(1+k*.087)
    g.fillStyle=k%2?'#843f21':'#ad653a';g.fillRect(u,a+9-(u-t)*.91,t*.024,y*.77-a-10+(u-t)*1.4)
   }
   for(let k=0;k<3;k++){
    const c=['#604737','#975428','#382e2d'][k],v=a-8*k
    shape(c,[[t*.77,v-12],[t*.92,v-5],[t*1.447,v-.43*t],[t*1.566,v-.66*t],[t*1.61,v-.55*t],[t*.85,v+8]])
   }
   for(let k=0;k<9;k++)oval(g,t*(.879+.079*k),a+4-t*.056*k,t*.035,t*.024,'#4a3930')
  }
  for(let j=0;j<79;j++){
   const x=r.b(148,254),y=r.b(-162,-118)
   oval(g,x,y,r.b(5,19),r.b(3,11),r.pick(['#a1411f','#d26611','#ef9c23','#925030']),x)
  }
  g.restore()
 }
}
function persimmon(g,w,h){
 const r=rng(1047)
 g.fillStyle='#dfd1ad';g.fillRect(0,0,w,h)
 oval(g,304,137,96,96,'#edd99a')
 oval(g,322,142,77,77,'#efdaaf')
 for(let j=0;j<18;j++){
  const x=r.b(2,412),y=r.b(14,278),s=r.b(3,9)
  oval(g,x,y,s,.56*s,r.pick(['#efc581','#f7e3b1','#d2ac7e']),r.b(-.18,.14))
 }
 const branch=(x,y,X,Y,d)=>{
  g.save();g.translate(x,y);g.rotate(Math.atan2(Y-y,X-x))
  const l=Math.hypot(X-x,Y-y)
  g.beginPath();g.moveTo(0,-d);g.lineTo(l,-d*.42);g.lineTo(l,d*.42);g.lineTo(0,d)
  g.closePath();g.fillStyle='#644632';g.fill();g.restore()
 }
 const fruit=(x,y,k)=>{
  const b=k*26
  oval(g,x,y,b,b*.899,'#a73611')
  oval(g,x-1,y-b*.188,b*.967,b*.764,'#dd5d1b')
  oval(g,x+b*.124,y-b*.348,b*.756,b*.547,'#ed7328')
  oval(g,x+b*.315,y-b*.425,b*.24,b*.093,'#ffd27a',.314)
  for(let j=-1;j<=1;j++)oval(g,x+j*9,y-b*.85,b*.461,b*.133,'#586136',j*.427)
 }
 const leaves=(x,y,s)=>{
  for(let j=-2;j<=2;j++)oval(g,x+16*j*s,y-11*s,26*s,8*s,r.pick(['#7d8838','#5b6a2d','#9d812e','#46552b']),j*.712)
 }
 branch(-8,65,130,96,13);branch(106,91,249,79,7)
 branch(81,85,87,139,4);branch(143,94,173,162,5)
 branch(120,88,208,0,5);branch(192,102,209,151,4)
 branch(163,89,232,110,4);branch(218,80,323,42,3)
 leaves(72,97,.942);leaves(227,133,1.19);leaves(151,78,.81);leaves(262,81,.872)
 fruit(83,165,1.099);fruit(174,196,1.351);fruit(211,174,.931)
 textFit(g,'가을',355,232,62,24,'"Apple SD Gothic Neo"',550,ink,1)
}
export const dishPicture=k=>pic('444 dining '+k,419,289,(g,w,h)=>{
 if(k===0){tiledLane(g,w,h);return}
 if(k===3){persimmon(g,w,h);return}
 if(k===4||k===5){
  g.fillStyle=k===4?'#9c3d19':'#71693b';g.fillRect(0,0,w,h)
  plate(g,302,184,k===4?0:3,233)
  plate(g,114,109,k===4?1:2,195)
  text(g,'SIMMER & STEAMER',114,245,178,16,white)
  return
 }
 if(k===6){
  g.fillStyle='#bdd4cf';g.fillRect(0,0,w,h)
  plate(g,213,168,3,248)
  text(g,'Braised Beef',209,31,257,27,ink)
  return
 }
 g.fillStyle=k===1?'#f3bb3d':'#ca6538';g.fillRect(0,0,w,h)
 plate(g,k===1?133:285,146,k,254)
 const x=k===1?324:97
 text(g,'RICE BOWL',x,94,123,17,white)
 text(g,menu[k],x,144,156,37,white)
 text(g,'SIMMER & STEAMER',x,199,133,11,white,600)
})
export const steamerKiosk=()=>pic('444 self order',262,394,(g,w,h)=>{
 g.fillStyle=white;g.fillRect(0,0,w,h)
 g.fillStyle=yellow;g.fillRect(0,0,w,43)
 text(g,'Simmer & Steamer',131,22,192,25)
 text(g,'K O R E A N    R I C E    B O W L',131,65,192,9)
 for(let [i,t]of menu.entries()){
  const x=i%2?191:72,y=i<2?132:265
  plate(g,x,y,i,103)
  text(g,t,x,y+62,102,16)
 }
 g.fillStyle=ink;g.fillRect(21,341,220,39)
 text(g,'ORDER HERE',132,361,114,16,white)
})
export const scoops=()=>pic('444 serving options',267,166,g=>{
 g.fillStyle=white;g.fillRect(0,0,267,166)
 text(g,'SIMMER & STEAMER',133,36,226,17,ink)
 for(let [j,t]of ['1    SELECT A BASE','2    ADD PROTEIN','3    TOP IT OFF'].entries()){
  text(g,t,132,75+j*29,204,18,j===2?vermilion:ink)
 }
})
