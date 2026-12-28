// Original two- and three-colour shop prints. Work at postcard size, then
// use the same plates for the enlarged prints in the windows and on the wall.
import {pi,TAU,rng,sin,cos} from './palette.js'
import {pic,textFit} from './atlas.js'
const paper='#fff8e8',leaf='#376554',rose='#d9624a',red='#a82728',teal='#16777b',sky='#92bec6',
 night='#1e3542',gold='#ebb44b',brown='#66362b',lake='#245c61',cream='#ffdfac'
function tools(c){
 const rect=(x,y,w,h,color)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
 const oval=(x,y,w,h,col,a=0)=>{
  c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fillStyle=col;c.fill()
 }
 const polygon=(col,...xy)=>{
  c.beginPath();c.moveTo(xy[0],xy[1])
  for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])
  c.closePath();c.fillStyle=col;c.fill()
 }
 const line=(x,y,X,Y,w,color)=>{
  c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.lineWidth=w;c.strokeStyle=color;c.stroke()
 }
 const words=(s,x,y,w,h,color,font='Fraunces',weight=540,tracking=0)=>textFit(c,s,x,y,w,h,font,weight,color,tracking)
 const arch=(x,y,w,h,k)=>{rect(x-w*.5,y,w,h,k);oval(x,y,w/2,w/2,k)}
 const petal=(x,y,r,n,t,u)=>{
  for(let i=0;i<n;i++){
   const a=TAU*i/n;oval(x+r*cos(a)*.56,y+r*sin(a)*.56,r*.462,r*.219,t,a)
  }
  oval(x,y,r*.242,r*.242,u)
 }
 return {rect,oval,polygon,line,words,arch,petal}
}
export function paperMark(){
 return pic('ps-teal',624,104,(c,w,h)=>{
  const {rect,words,oval}=tools(c)
  rect(0,0,w,h,'#f6f4e9')
  words('PAPER',142,55,235,53,'#4c5047','Fraunces',570,2)
  words('SOURCE',463,55,276,53,'#4c5047','Fraunces',570,2)
  for(let i=0;i<8;i++){
   const a=pi*i/4
   oval(291+cos(a)*13,53+sin(a)*12,14,i%2?7:4,i%2?teal:'#278892',a)
  }
  oval(291,53,6,6,lake);oval(291,53,2,2,paper)
 })
}
export const localNames=['STANFORD THEATRE','PALO ALTO HIGH SCHOOL','EL PALO ALTO','UNIVERSITY AVENUE','PALO ALTO STATION','TOWN & COUNTRY']
export function postcard(index){
 const k=index%localNames.length
 return pic('ps-local-'+k,484,329,(c,w,h)=>{
  const {rect,line,polygon,words,arch,oval,petal}=tools(c)
  const r=rng(k*3+21),W=460,H=252
  const ink=k===0?red:k===1?leaf:k===4?brown:lake
  rect(0,0,w,h,paper)
  c.save();c.translate(12,12);c.beginPath();c.rect(0,0,W,H);c.clip()
  rect(0,0,W,H,[night,sky,'#ecc88a','#f3cf86','#79aab0','#345756'][k])
  if(k===0||k===5){
   oval(61,48,23,23,cream)
   for(let n=0;n<94;n++)oval(r()*W,r()*125,1.1,1.1,paper)
  }else{
   oval(373,62,39,39,paper)
   for(let i=0;i<4;i++){
    const x=r.b(0,W-115),y=r.b(58,108)
    for(let j=0;j<7;j++)oval(x+j*17,y,35,4+sin(j*.527)*7,'#fff6df99')
   }
  }
  function crown(x,y,R,t=gold){
   for(let j=0;j<13;j++){
    let a=r()*TAU
    oval(x+cos(a)*R*.73,y+sin(a)*R*.668,R*.492,R*.391,t,a*.5)
   }
   for(let j=0;j<175;j++)oval(r.b(-1,1)*R+x,r.b(-.68,.71)*R+y,2.65,1.37,r.pick(['#fff2ab7d','#ba593b69','#fff0d469']),r()*pi)
  }
  function tree(x,h,R,t){
   crown(x,H-h,R,t)
   line(x,H,x+3,H-h+11,8,night)
   for(let j=0;j<6;j++){
    const i=j%2?-1:1
    line(x,H-h*.69,x+i*R*r.b(.16,.636),H-h+r.b(-17,21),r.b(1.5,5),night)
   }
  }
  const hills=()=>{
   for(let i=0;i<2;i++)for(let j=0;j<7;j++)oval(j*81,H-16,119,r.b(69,113)-i*33,i?lake:'#618a82')
  }
  if(k===0){
   rect(106,64,248,186,'#e9cab3');rect(128,58,197,9,paper)
   arch(225,48,59,67,paper);oval(225,46,15,15,'#b88668');oval(225,46,10,10,cream)
   for(let s of [-1,1]){
    rect(217+35*s,45,14,71,paper)
    rect(212+73*s,75,35,43,lake)
    for(let j=0;j<5;j++)rect(216+73*s+j*6,76,2,43,cream)
   }
   rect(103,179,254,73,night)
   for(let i=0;i<7;i++){
    rect(124+i*31,180,25,68,paper);rect(127+i*31,187,19,61,lake)
   }
   tree(58,124,67,'#d87934');tree(412,117,64,'#bc502d')
   for(let side of [-1,1]){
    c.save();c.translate(226,147);c.transform(side,side*.064,0,1,0,0)
    rect(0,-27,153,68,red);rect(4,-21,144,54,cream)
    for(let i=0;i<16;i++)oval(5+i*9.4,37,2,2,paper)
    for(let i=0;i<5;i++)rect(6,-18+i*11,139,1,'#dcb689')
    c.restore()
    c.save();c.translate(226+75*side,150+4.8*side);c.transform(1,.064,0,1,0,0)
    rect(-72,-75,144,42,'#362d29')
    words('Stanford',0,-50,144,39,red,'Script',410)
    words('Stanford',0,-53,141,36,paper,'Script',410)
    words('CITY LIGHTS',0,-9,122,14,red,'Narrow',760,5)
    words('THE GENERAL',0,16,124,14,lake,'Narrow',760,3)
    c.restore()
   }
   rect(219,86,14,106,gold)
   for(let j=0;j<10;j++)polygon(red,219,91+j*10,226,94+j*10,233,91+j*10,226,99+j*10)
   rect(209,208,33,46,brown);rect(214,211,23,21,cream)
   rect(0,245,W,8,brown)
  }else if(k===1){
   hills()
   const sand='#ffedca',roof='#c05b37',shadow='#be8042'
   rect(46,152,361,106,sand)
   polygon(roof,45,152,65,125,380,125,410,152)
   for(let j=0;j<14;j++)for(let i=0;i<2;i++){
    const x=66+j*24.4,y=162+i*43
    rect(x,y,13,27,night);rect(x+5,y,2,27,sand);rect(x,y+8,13,2,shadow)
   }
   rect(234,35,50,146,sand);rect(275,35,11,146,shadow)
   polygon(roof,225,38,259,20,294,38)
   for(let j=0;j<3;j++)arch(243+j*11,59,8,45,night)
   rect(229,103,58,4,shadow);rect(228,107,60,3,cream)
   for(let j=0;j<2;j++)arch(246+j*11,123,7,16,brown)
   rect(105,190,244,72,sand)
   polygon(roof,96,189,115,157,345,157,359,189)
   for(let x of [140,305])arch(x,223,48,31,brown)
   polygon(sand,184,245,184,170,195,169,205,148,214,146,224,138,234,146,244,148,254,169,265,170,265,246)
   oval(224,166,7,7,shadow);oval(224,166,4,4,paper)
   arch(224,213,44,43,shadow);arch(224,213,35,43,brown)
   for(let j=0;j<4;j++)rect(189-j*3,237+j*5,70+j*6,3,cream)
   tree(45,150,65,gold);tree(399,169,73,'#b54a26')
   for(let x of [4,71,331,419])oval(x,250,54,13,leaf)
  }else if(k===2){
   hills()
   polygon('#b36a38',0,204,134,180,460,193,460,252,0,252)
   polygon('#77b3b4',144,252,243,224,343,202,382,212,308,225,269,252)
   for(let i=0;i<45;i++)rect(r.b(174,320),r.b(231,253),r.b(12,29),1.5,paper)
   tree(58,110,52,'#c76734');tree(412,113,56,'#ce6740')
   // The surviving redwood on the bank, the stream and the footbridge.
   rect(174,36,12,187,brown)
   for(let i=1;i<=33;i++){
    let x=175+sin(i*.2)*6,y=11+i*4.89,L=6+i*2.33
    for(let s of [-1,1]){
     let a=L*r.b(.677,1.23)*s
     polygon(i%5?lake:leaf,x-4*s,y-6,x+a,y+14,x+3*s,y+15)
     for(let d=0;d<5;d++)oval(x+r()*a,y+r.b(0,13),r.b(4,14),r.b(2,7),i%4?lake:leaf,r.b(-.68,.68))
    }
   }
   line(207,178,418,177,8,brown);line(206,154,417,153,4,brown)
   for(let x=212;x<416;x+=9)rect(x,154,3,22,night)
   rect(226,181,21,29,brown);rect(392,181,21,34,brown)
   for(let i=0;i<6;i++)oval(r.b(20,90),r.b(210,253),64,14,leaf)
  }else if(k===3){
   hills()
   for(let i=0;i<8;i++){
    let x=i*67+3,y=163+r()*34
    rect(x,y,63,104,i%2?cream:paper)
    rect(x-4,y-8,71,8,red);rect(x+3,y+21,58,49,night)
    polygon(i===3?gold:teal,x-6,y+33,x+6,y+12,x+55,y+12,x+65,y+33)
   }
   for(let j of [1,3,5])tree(j*81-16,132+j*4,71,r.pick([gold,rose,'#cf5e28']))
   for(let i=0;i<4;i++)line(0,56+i*7,460,84+i*4,.8,night)
   for(let i=0;i<19;i++)oval(i*26,62+i*1.4,2.8,4,paper)
   for(let x of [130,205]){oval(x,223,26,26,night);oval(x,223,22.8,22.8,cream)}
   for(let [x,y,X,Y]of [[130,223,157,202],[157,202,187,202],[187,202,169,224],[169,224,130,223],[169,224,150,191],[186,188,205,223]])
    line(x,y,X,Y,4,red)
   rect(139,187,22,5,night);rect(180,186,17,4,red)
  }else if(k===4){
   hills()
   tree(24,134,58,leaf);tree(413,126,73,gold)
   rect(16,121,472,91,cream);rect(59,92,324,51,paper)
   rect(105,69,219,61,paper);rect(271,57,43,21,cream)
   oval(321,87,16,18,paper);rect(319,87,18,40,paper)
   rect(108,93,193,2,brown)
   for(let i=0;i<3;i++)rect(273,92+i*9,41,2,brown)
   oval(293,102,14,14,red);oval(293,102,11,11,lake)
   for(let i=0;i<6;i++)rect(112+i*23,112,20,11,lake)
   rect(46,140,385,56,'#bd9659')
   for(let i=0;i<13;i++){
    const x=54+25*i
    rect(x,147,21,51,lake)
    rect(x+10,147,1.5,54,cream)
    for(let j=0;j<5;j++)rect(x,152+j*10,21,1.3,cream)
   }
   for(let i=0;i<7;i++)rect(42+i*64,133,6,64,paper)
   rect(5,122,458,21,brown)
   for(let i=0;i<3;i++)rect(5,122+i*7,458,6,red)
   words('PALO  ALTO',206,132,116,14,paper,'Sans',660,21)
   rect(0,194,W,58,cream)
   for(let j=0;j<6;j++)rect(0,206+j*9,310+j*12,6,'#84644c')
   for(let x of [42,127,212,297]){
    line(x-49,252,x,168,3,night)
    line(x,168,x,216,3,night)
   }
   rect(390,45,5,153,night);rect(367,44,51,3,night)
   for(let x of [366,416]){oval(x,49,9,6,paper);rect(x-11,42,22,8,night)}
  }else{
   for(let j=0;j<4;j++)tree(j*148,103+r()*37,87,j%2?rose:gold)
   rect(0,204,W,52,night)
   for(let i=0;i<10;i++){
    rect(8+48*i,209,37,43,cream);rect(21+48*i,215,19,34,brown)
   }
   polygon(brown,0,202,32,156,420,156,460,202)
   for(let j=0;j<53;j++)line(j*9-5,204,24+j*7.81,157,3,'#be5944')
   rect(216,156,26,117,night)
   polygon(night,134,22,326,22,290,194,170,194)
   for(let s of [-1,1]){
    c.save();c.translate(230,107+s*62);c.scale(s<0?1:.769,1)
    for(let j=-9;j<10;j++){
     polygon(gold,j*8.25-3.8,-1,j*8.25,-18,j*8.25+3.8,-1,j*8.25,18)
     polygon(cream,j*8.25-1.8,2,j*8.25,-6,j*8.25+1.8,2,j*8.25,9)
    }
    c.restore()
   }
   rect(124,18,212,9,brown);rect(161,187,138,12,brown)
   words('TOWN &',230,77,147,24,gold,'Fraunces',710,1)
   words('COUNTRY',230,106,136,23,gold,'Fraunces',710)
   words('VILLAGE',230,133,124,21,gold,'Fraunces',710,3)
  }
  // A small amount of grain softens the flat ink colours.
  for(let i=0;i<23592;i++)rect(r()*W,r()*H,1.5,.92,i%2?'#fff0e42b':'#5d39201c')
  c.restore()
  words(localNames[k],237,290,367,19,ink,'Sans',740,19)
  words('P A L O   A L T O      •      C A L I F O R N I A',237,311,275,9,brown,'Sans',550,3)
 })
}


const colors=['#a62c32','#ecbec8','#e7aa4c','#35505c','#628b61','#efceb3','#56928b','#ed8045','#e8dab6','#946876','#dddca8','#8798a7']
function flowerSpray(c,k,r,w,h){
 const {petal,oval,line}=tools(c)
 for(let i=0;i<11;i++){
  const x=r.b(8,w-8),y=r.b(4,h-7),a=r.b(-.7,.7)
  line(x,y,x+a*23,y+25,1.5,leaf)
  oval(x+a*16+7,y+21,11,4,leaf,-.58)
  petal(x,y,r.b(11,19),7+i%3,colors[(i+k)%5],i%2?paper:night)
 }
}
function friend(c,x,y,s,k){
 c.save();c.translate(x,y);c.scale(s,s)
 const {polygon,oval,rect,line}=tools(c)
 const t=[night,'#ae5637','#8a653e',night][k%4]
 oval(0,13,46,53,t)
 oval(1,23,33,36,cream)
 if(k%2===0){
  oval(-28,-33,21,19,t);oval(27,-33,22,19,t)
  oval(-28,-33,13,12,rose);oval(27,-33,13,12,rose)
 }else{
  polygon(t,-45,-5,-47,-66,-6,-35);polygon(t,45,-5,47,-66,6,-35)
  polygon(rose,-39,-16,-40,-55,-12,-27);polygon(rose,39,-16,40,-55,12,-27)
 }
 oval(0,-9,46,39,t)
 if(k%2===0)oval(0,2,28,23,cream)
 else{
  oval(-19,6,28,15,cream,.64);oval(19,6,28,15,cream,-.64)
 }
 for(let i of [-1,1]){
  oval(i*18,-13,6,8,paper);oval(i*18,-13,4.4,6,night);oval(i*18-1.5,-16,1.8,1.8,paper)
  oval(i*23,59,16,9,t)
 }
 oval(0,-2,8,5,night);line(0,-2,0,10,2,night)
 line(0,10,7,13,1.7,night);line(0,10,-7,13,1.7,night)
 rect(-41,26,82,10,k===1?leaf:red)
 polygon(k===1?leaf:red,19,34,32,34,39,60,26,60)
 c.restore()
}
export function occasion(k){
 const greeting=['Best day','Big hugs','Make a wish','Hello, baby','Thank you','with love','You did it','Cheers!','Thinking of you','Hooray','To my friend','You & me','Happy birthday','Well done','Oh, happy day','Congratulations','Hello autumn','For you','Happy trails','Love you','Best wishes','Together','Thankful','Welcome home']
 k=k%greeting.length
 return pic('ps-occasion-'+k,144,186,(c,w,h)=>{
  const r=rng(671+k*3)
  const {rect,words,petal,oval,polygon,line}=tools(c)
  const bg=k%3===2?colors[(k+5)%12]:k%3?paper:colors[k%12],ink=[red,night,'#a62c32','#35505c','#946876'].includes(bg)?paper:night
  rect(0,0,w,h,bg)
  switch(k%6){
   case 0:{
    for(let j=0;j<72;j++){
     const x=r()*w,y=r()*h
     line(x,y,x+sin(y)*7,y+cos(y)*7,2,colors[j%12])
    }
    for(let i=0;i<3;i++){
     let W=78-i*18,Y=126-i*19
     rect(72-W/2,Y,W,17,[cream,rose,teal][i])
     for(let j=0;j<7;j++)oval(72+W/7*(j-3),Y,6,6,paper)
    }
    rect(70,65,4,20,red);oval(72,61,4,9,gold,.18)
    break
   }
   case 1: case 3:
    friend(c,72,104,.875,k%6===1?1+(k%4===1?0:1):k%12>6?3:0)
    if(k%6===3)for(let j=0;j<3;j++){
     const x=j*32+34
     line(x,57,72,87,1,ink);oval(x,52,14,17,colors[k+j-1>11?j:k+j-1])
    }
    break
   case 2:{
    for(let j=0;j<11;j++){
     const x=r.b(9,w-9),y=r.b(46,137)
     for(let i=0;i<6;i++)oval(x,y,11,1.5,colors[(j+3)%12],i*pi/6)
     oval(x,y,4,4,paper)
    }
    break
   }
   case 4:
    c.save();c.translate(3,51);flowerSpray(c,k,r,w-6,82);c.restore()
    break
   default:{
    const col=k%3===2?gold:red
    for(let x of [52,92])oval(x,86,27,25,col)
    polygon(col,25,90,119,90,72,141)
    petal(69,92,17,8,paper,rose)
   }
  }
  if(k%2===0){
   rect(10,10,124,33,paper)
   words(greeting[k],72,27,114,22,red,'Fraunces',580)
  }else{
   words(greeting[k],72,k%6===1?28:168,124,26,ink,'Script',440)
  }
 })
}
export function wrapping(k){
 k=k%12
 return pic('ps-wrap-'+k,139,226,(c,w,h)=>{
  const {rect,petal,oval,line,polygon}=tools(c),a=colors[k]
  const b=[cream,red,paper,gold,paper,red,cream,paper,teal,paper,brown,paper][k]
  rect(0,0,w,h,a)
  if(k%4===0){
   for(let j=0;j<8;j++)for(let i=-1;i<5;i++){
    const x=i*34+j%2*17,y=j*33
    oval(x,y,5,11,b,.88)
    oval(x+14,y+12,5,10,b,-.71)
    oval(x+8,y,3,3,gold)
   }
  }else if(k%4===1){
   flowerSpray(c,k,rng(29),w,h)
   c.save();c.translate(-2,-5);flowerSpray(c,k,rng(k+5),w,h);c.restore()
  }else if(k%4===2){
   for(let i=-7;i<12;i++)line(-12,26*i,150,26*i+103,8,b)
   for(let i=-7;i<12;i++)line(-12,26*i+8,150,26*i+111,2,night)
  }else{
   for(let i=0;i<=6;i++)for(let j=0;j<=9;j++){
    let x=i*23,y=j*25.13+(i%2)*13
    if(k===3)polygon(b,x,y-9,x+4,y-2,x+8,y,x+2,y+3,x,y+9,x-2,y+3,x-8,y,x-3,y-2)
    else if(k===7)petal(x,y,9,5,b,night)
    else oval(x,y,4,4,b)
   }
  }
 })
}
export function poster(){
 return pic('ps-autumn',408,506,(c,w,h)=>{
  const {rect,words,petal,oval,polygon,line}=tools(c)
  rect(0,0,w,h,'#cf5534')
  rect(10,10,w-20,h-20,cream)
  rect(15,15,w-30,h-30,red)
  rect(26,26,w-52,h-52,paper)
  const r=rng(242)
  for(let j=0;j<2;j++){
   c.save()
   if(j){c.translate(w,h);c.rotate(pi)}
   for(let i=0;i<18;i++){
    const x=r.b(29,w-29),y=r.b(14,99),s=r.b(11,31)
    line(x,y,x-12,y+25,3,leaf)
    oval(x+12,y+16,9,22,leaf,1.26)
    petal(x,y,s,6+i%4,[rose,gold,red,'#e5a468'][i%4],i%2?paper:brown)
   }
   c.restore()
  }
  words('A LITTLE',204,160,245,32,brown,'Sans',715,27)
  words('more',204,219,300,74,teal,'Script',420)
  words('TO GIVE',204,292,319,56,red,'Fraunces',670)
  polygon(gold,122,343,204,339,286,343,204,347)
  words('P A P E R     S O U R C E',204,386,265,19,night,'Fraunces')
 })
}
