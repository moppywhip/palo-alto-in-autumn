// Original menu and window artwork. Each tiny photograph on the tablet
// is drawn here from the same lacquer tray and dishes as on the tables.
import {pic,textFit} from './atlas.js'
import {TAU,sin,cos,rng} from './palette.js'
const dark='#2d241d',white='#fff9ed'
function label(g,a,x,y,w,h,c=dark,font='Sans',weight=600,sp=2){
 textFit(g,a,x,y,w,h,font,weight,c,sp)
}
function block(g,x,y,w,h,c){
 g.fillStyle=c;g.fillRect(x,y,w,h)
}
function oval(g,x,y,w,h,c,a=0){
 g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fillStyle=c;g.fill()
}
function stroke(g,c,w,body){
 g.beginPath();body()
 g.strokeStyle=c;g.lineWidth=w;g.stroke()
}
export function kana(){
 return pic('やよい軒',376,101,g=>{
  // Rounded strokes keep the kana legible under the sign's own shadow.
  g.lineCap='round';g.lineJoin='round'
  const a=(x,y)=>g.moveTo(x,y),b=(x,y)=>g.lineTo(x,y)
  const u=(x,y,X,Y)=>g.quadraticCurveTo(x,y,X,Y)
  stroke(g,'#fff',11,()=>{
   a(9,52);u(39,31,66,29);u(92,26,87,46)
   u(81,63,61,58)
   a(23,19);u(30,49,50,89)
   a(48,10);u(58,17,59,26)
   a(146,13);u(142,29,148,65)
   u(152,95,119,84);u(100,76,113,65)
   u(132,53,174,80)
   a(147,34);b(172,30)
   a(200,21);u(192,56,216,74);u(219,78,228,56)
   a(247,21);u(262,26,266,49)
  })
  stroke(g,'#fff',7.4,()=>{
   a(281,21);b(321,19);a(303,8);b(302,92)
   a(285,33);b(286,62);b(318,61);b(319,32);b(285,33)
   a(288,47);b(317,46)
   a(281,75);b(323,73)
   a(331,17);b(364,15)
   a(329,48);b(370,46)
   a(349,19);b(349,90)
  })
 })
}
const setTitles=['Saba Shio','Chicken Katsu','Sukiyaki','Ton Katsu','Teriyaki Chicken','Katsu Curry']
function teishoku(g,x,y,w,k){
 const r=rng(k*29+11)
 g.save();g.translate(x,y);g.scale(w/100,w/100)
 block(g,0,0,100,58,'#392626')
 block(g,2,2,96,54,'#5b382b')
 // Small scalloped rice bowl, miso, pickle dish and main.
 for(let [u,v,t,c]of [[20,40,16,white],[83,42,13,'#6a3221'],[53,43,9,'#3a682a'],[24,14,12,'#91a84c']]){
  oval(g,u,v,t,t*.767,white)
  oval(g,u,v,t-2,(t-2)*.767,c)
  for(let i=0;i<24;i++){
   let a=r()*TAU,d=r()*(t-3)
   oval(g,u+cos(a)*d,v+.62*sin(a)*d,1.7,.75,r.pick([c,c,c,c,white,u===20?'#dfd9c3':'#687b43']),a)
  }
 }
 oval(g,63,18,28,16,white)
 for(let i=0;i<18;i++)oval(g,79+r.b(-4,4),17+r.b(-6,6),3,1,r.pick(['#ecf7c5','#527630','#889a4f']),r.b(-1.4,1.4))
 for(let i=0;i<6;i++){
  let u=43+i*5.19,v=19+sin(i*1.62)*1.25
  oval(g,u,v,4,7.7,k===0?'#61523f':k===2?'#843d22':'#ce7725',.23)
  for(let j=0;j<13;j++)oval(g,u+r.b(-3,2.7),v+r.b(-6,6),.8,.39,r.pick(['#873719','#ffe5a7','#f3bb68']))
 }
 g.restore()
}

export function ordering(k){
 return pic('403 tablet '+k,320,236,(g,w,h)=>{
  block(g,0,0,w,h,'#fff')
  if(!k){
   label(g,'YAYOI',160,110,129,28,'#202020','Fraunces',500,13)
   label(g,'JAPANESE TEISHOKU RESTAURANT',160,138,156,10)
   return
  }
  block(g,0,0,w,19,'#302a25')
  block(g,0,19,53,h-19,'#2b2622')
  label(g,'YAYOI',25,9,43,13,white,'Fraunces')
  label(g,k===2?'YOUR ORDER':'TEISHOKU',102,9,74,11,white)
  for(let [i,t]of ['TEISHOKU','DONBURI','UDON','SIDE DISH','DRINKS'].entries()){
   block(g,1,22+i*42,50,39,i===0?'#924323':'#493932')
   teishoku(g,13,24+i*42,26,i)
   label(g,t,26,48+i*42,43,7.4,white)
  }
  if(k===2){
   for(let j=0;j<2;j++){
    const v=33+j*65
    teishoku(g,69,v,94,j+3)
    label(g,setTitles[j+3],222,v+12,96,14)
    label(g,'PREPARING',221,v+31,79,10,'#507451')
    block(g,182,v+42,89,2,'#93c68a')
   }
   block(g,122,172,138,36,'#b64231')
   label(g,'ADD ITEMS',190,189,109,16,white)
   return
  }
  for(let j=0;j<6;j++){
   const u=62+(j%2)*97,v=23+Math.floor(j/2)*71
   teishoku(g,u,v,93,j)
   label(g,setTitles[j],u+46,v+62,86,10)
  }
  block(g,259,21,60,212,'#e2e1dc')
  block(g,259,152,60,26,'#b3221d')
  label(g,'ORDER',289,165,48,11,white)
  for(let i=0;i<5;i++)block(g,267,187+8*i,37+6*cos(i),2.5,'#776960')
 })
}
export function lunch(k){
 return pic('403 counter '+k,244,357,(g,w,h)=>{
  const c=k?'#902724':white,f=k?white:dark
  block(g,0,0,w,h,c)
  label(g,'YAYOI',122,27,126,24,f,'Fraunces',500,6)
  label(g,k?'SUKIYAKI':'JAPANESE TEISHOKU',122,70,218,27,f,'Narrow',500,7)
  if(k){
   let r=rng(901)
   oval(g,121,196,115,84,'#401f1b')
   oval(g,121,195,106,77,'#713c2b')
   for(let i=0;i<175;i++){
    let a=r()*TAU,d=r()*84
    oval(g,121+d*cos(a),194+d*.711*sin(a),r.b(6,19),r.b(2,8),r.pick(['#98552e','#d69769','#fee9ac','#603319','#eeb078','#9a5c32']),a)
   }
   for(let i=0;i<16;i++)oval(g,107+r.b(-36,54),159+r.b(-23,9),11,5,r.pick(['#4e7621','#92a732','#b4d065']),r()*6)
   label(g,'HOT POT',121,309,154,31,white,'Narrow',600,6)
  }else{
   for(let j=0;j<6;j++){
    let x=11+j%2*115,y=104+79*Math.floor(j/2)
    teishoku(g,x,y,104,j)
    label(g,setTitles[j],x+52,y+69,97,12)
   }
  }
 })
}

const phoTitles=['PHỞ','BÁNH MÌ','BÚN','CƠM']
const plates=[
 ['Phở bò','Phở gà','Phở chay'],
 ['Grilled pork','Grilled chicken','Lemongrass tofu'],
 ['Bún thịt nướng','Bún chả giò','Bún tôm'],
 ['Grilled chicken','Grilled pork','Vegetarian']
]
function bowl(g,x,y,w,k){
 const r=rng(k*11+405)
 g.save();g.translate(x,y);g.scale(w/100,w/100)
 oval(g,0,4,50,36,'#44271f')
 oval(g,0,0,50,36,white)
 if(k===1){
  g.save();g.rotate(-.414)
  for(let j of [-1,1]){
   oval(g,0,9*j,44,14,'#b8601e')
   oval(g,0,8*j,41,12,'#f1b55c')
   for(let i=0;i<47;i++)oval(g,r.b(-31,31),5*j+r.b(-6,6),4,1.3,r.pick(['#855636','#427037','#df6c19','#f6e7d8','#a34812']),r.b(-1,1))
  }
  g.restore()
 }else{
  oval(g,0,0,46,32,k===0?'#a3592c':'#e7d6b5')
  for(let i=0;i<142;i++){
   let a=r()*TAU,d=r()*38
   oval(g,d*cos(a),d*.66*sin(a),r.b(1.7,5),r.b(.7,3),r.pick(['#743b1e','#e49b5b','#cd793b','#5d8231','#e6e3a3',k?'#7c451c':'#f6dab4']),a)
  }
  for(let i=0;i<18;i++)oval(g,r.b(-14,15),r.b(-9,12),3,1.7,r.pick(['#64972e','#427b28','#17723f']),r()*TAU)
 }
 g.restore()
}

export function menuPho(k){
 return pic('Phở Bánh Mì '+k,328,k<0?682:193,(g,w,h)=>{
  if(k===-1){
   block(g,0,0,w,h,'#391e18')
   for(let j=0;j<4;j++){
    const v=j*169
    block(g,0,v,w,165,j%2?'#bd5635':'#6e3123')
    label(g,phoTitles[j],163,v+21,265,26,'#ffebb4','Narrow',700,6)
    bowl(g,84,v+99,139,j)
    for(let [i,t] of plates[j].entries()){
     label(g,t,236,v+52+i*36,142,16,white)
     for(let s=0;s<2;s++)block(g,169,v+68+s*5+36*i,116-27*s,2,'#efd7ac')
    }
   }
   return
  }
  block(g,0,0,w,h,k===2?'#29523c':'#f9e9cb')
  const ink=k===2?'#f9e9cb':'#352117'
  label(g,phoTitles[k],81,29,127,33,ink,'Narrow',700,4)
  bowl(g,82,113,143,k)
  for(let [j,t]of plates[k].entries()){
   label(g,t,238,35+49*j,151,17,ink)
   for(let s=0;s<2;s++)block(g,172,53+s*5+49*j,123-16*s,2,ink)
  }
 })
}

// A set of small original relief prints. Reeds and a pair of stitched
// boats sit in front of the half-submerged rocks at the far shore.
export function shore(k){
 return pic('405 cut paper '+k,214,292,(g,w,h)=>{
  const r=rng(7456+44*k),phase=(k+1)*.814
  const ink=['#2c403e','#354558','#564442','#23343c'][k]
  const red=['#d55937','#e9a948','#ba3b1e','#ce582f'][k]
  const mist=['#e5e0bd','#cfdddb','#ffe4bb','#faf2e4'][k]
  const teal=['#64958c','#587392','#9c6451','#497a7b'][k]
  const a=(x,y)=>g.moveTo(x,y),b=(x,y)=>g.lineTo(x,y)
  const region=(p,c)=>{
   g.beginPath();a(...p[0])
   for(let s of p.slice(1))b(...s)
   g.closePath();g.fillStyle=c;g.fill()
  }
  const sun=r.b(49,170)
  block(g,0,0,w,h,mist)
  oval(g,sun,66,28,28,red)
  for(let i=0;i<11;i++)oval(g,r()*w,r.b(48,128),r.b(12,39),r.b(.6,1.8),white)
  for(let i=0;i<5;i++){
   let x=r.b(44,169),y=r.b(23,79),s=r.b(3,8)
   stroke(g,ink,1.5,()=>{a(x-s,y-4);b(x,y);b(x+s,y-3)})
  }
  block(g,0,167,w,h-167,teal)
  for(let j=0;j<2;j++){
   const d=157+j*18
   for(let i=0;i<5;i++){
    const x=i*49+r.b(-11,20),t=r.b(11,85),m=r.b(9,23)
    const col=j?ink:teal
    region([[x-m-19,d],[x-m,d-6],[x-m*.7,d-t+12],[x-3,d-t-3],[x+m*.64,d-t+7],[x+m,d-8],[x+m+11,d],[x,d+3]],col)
    for(let a=0;a<23;a++){
     const u=x+r.b(-m*.66,m*.66),v=d-r.b(8,t)
     oval(g,u,v,r.b(2,6),r.b(3,8),col)
    }
   }
   block(g,0,d+5,w,1,mist)
  }
  for(let i=0;i<87;i++){
   const y=r.b(181,284),x=r()*w
   block(g,x,y,r.b(2,23),r.b(.41,2.15),Math.abs(x-sun)<19?r.pick([red,mist]):r.pick([ink,mist,teal]))
  }
  for(let j=0;j<=1;j++){
   const x=j?114+29*sin(phase):26+18*cos(phase),y=j?228:201,s=j?.972:.553
   g.save();g.translate(x,y);g.scale(s,s)
   region([[-7,-6],[66,-6],[79,-11],[70,0],[11,0]],ink)
   region([[3,-6],[13,-16],[49,-16],[59,-6]],mist)
   region([[17,-6],[21,-14],[35,-14],[40,-6]],red)
   block(g,48,-58,1,52,ink)
   region([[50,-57],[52,-23],[74,-25]],red)
   region([[45,-52],[12,-19],[45,-21]],red)
   for(let i=0;i<4;i++)block(g,15+i*8,2+i*3,38-5*i,1.6,ink)
   g.restore()
  }
  for(let i=0;i<35;i++){
   const x=i%2?208:5,z=r.b(232,299),s=r.b(-21,25)
   stroke(g,ink,r.b(1,2),()=>{a(x,295);b(x+s,z)})
   oval(g,x+s,z,2.6,13,ink,s*.027)
  }
  block(g,16,27,11,23,red)
  for(let j=0;j<9;j++)block(g,18+(j%3)*2.3,31+Math.floor(j/3)*6,1.8,r.b(1,5),mist)
 })
}
