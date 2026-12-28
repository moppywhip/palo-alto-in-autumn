// Hand-painted window transfer, clippings and certificates. All drawn
// from primitives so the shop needs no texture downloads at runtime.
import {TAU,pi,cos,sin,rng} from './palette.js'
import {pic,textFit} from './atlas.js'

const ivory='#fff7dc',ink='#132a42',blue='#154376',wine='#ad1625',steel='#698480'
function oval(c,x,y,w,h,color,a=0){
 c.fillStyle=color;c.beginPath()
 c.ellipse(x,y,w,h,a,0,TAU);c.fill()
}
function line(c,col,w,...xy){
 c.beginPath();c.moveTo(xy[0],xy[1])
 for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])
 c.lineWidth=w;c.strokeStyle=col;c.stroke()
}
function rect(c,x,y,w,h,col){
 c.fillStyle=col;c.fillRect(x,y,w,h)
}
function paired(c,text,x,y,w,h,k,s,font='Serif',italic=false){
 c.save();c.translate(x,y);c.scale(1,h)
 const mark=(u,v,col)=>textFit(c,text,u,v,w,180,font,900,col,0,italic)
 mark(3,5/h,ink)
 for(let i=0;i<8;i++)mark(s*cos(i*pi/4),s*sin(i*pi/4)/h,ivory)
 mark(0,0,k)
 c.restore()
}
function scissors(c,x,y,s){
 for(let a of [-1,1]){
  c.save();c.translate(x,y);c.scale(s*a,s);c.rotate(.541)
  for(let d of [10,7]){
   const col=d===10?ink:ivory
   c.strokeStyle=col;c.lineWidth=d
   c.beginPath();c.ellipse(1,55,7,10,0,0,TAU);c.stroke()
   line(c,col,d,0,44,0,-3,6,-53)
   line(c,col,d,6,-53,9,-12,0,-3)
  }
  c.restore()
 }
 oval(c,x,y,9*s,9*s,ivory)
 oval(c,x,y,4*s,4*s,steel)
}

export function transfer(){
 return pic('490 scissor transfer',672,476,(g,w,h)=>{
  const letters='PRESIDENT',widths=[66,72,71,64,41,76,71,76,69]
  let cursor=-widths.reduce((a,b)=>a+b)/2
  for(let j=0;j<letters.length;j++){
   const dx=widths[j],a=(cursor+.5*dx)/612
   g.save();g.translate(w/2+612*sin(a),71+612*(1-cos(a)))
   g.rotate(a)
   paired(g,letters[j],0,0,dx+3.3,1.62,blue,4)
   g.restore();cursor+=dx
  }
  scissors(g,336,201,1.071)
  paired(g,'BARBER  SHOP',336,331,594,1.327,wine,4)
  paired(g,'Family owned since 1949',336,433,569,.942,'#173f69',2.42,'Serif',true)
 })
}
export function stripe(){
 return pic('490 ribbon',24,352,(g,w,h)=>{
  rect(g,0,0,w,h,ivory)
  for(let i=-1;i<=10;i++){
   let y=i*36
   for(let j=0;j<2;j++)line(g,j?wine:blue,8,-6,y+18*j-4,w+4,y+18*j+13)
  }
 })
}
export function card490(n){
 return pic('490 counter card '+n,169,208,(g,w,h)=>{
  const R=rng(n+224)
  if(n===0){
   rect(g,0,0,w,h,'#0b6682')
   rect(g,0,0,w,54,'#123656')
   textFit(g,'Hair Brush',w*.5,28,151,27,'Serif',700,ivory,1,true)
   for(let i=0;i<4;i++){
    let y=77+i*36
    line(g,'#9fb6b0',4,15,y,76,y)
    for(let j=0;j<=12;j++)line(g,ink,2,86+4*j,y,85+4*j,y-7)
    line(g,ivory,7,86,y,138,y)
    line(g,ivory,3,136,y,153,y+5)
    line(g,steel,2,15,y+9,59,y+9)
   }
  }else{
   rect(g,0,0,w,h,'#fff6de')
   rect(g,4,6,w-8,h-12,wine)
   textFit(g,'BUSINESS HOURS',w/2,28,w-23,27,'Sans',800,ivory,1)
   for(let j=0;j<7;j++){
    let u=43+j*21
    textFit(g,['MON','TUE','WED','THU','FRI','SAT','SUN'][j],32,u+8,32,14,'Sans',800,ivory)
    rect(g,57,u,w-72,16,'#f4ead8')
    for(let i=0;i<2;i++){
     for(let k=0;k<4;k++)rect(g,68+i*43+k*6,u+5,R.b(.9,4),R.b(3,8),ink)
    }
   }
  }
 })
}
export function oldClock(){
 return pic('490 dial',184,184,(g,w,h)=>{
  const x=w/2,y=h/2
  oval(g,x,y,90,90,'#19191b')
  oval(g,x,y,85,85,'#b7b8af')
  oval(g,x,y,83,83,ivory)
  for(let i=0;i<60;i++){
   let c=cos(i*TAU/60-pi/2),s=sin(i*TAU/60-pi/2)
   line(g,ink,i%5?1:3,x+73*c,y+73*s,x+80*c,y+80*s)
   if(i%5===0)textFit(g,String(i/5||12),x+60*c,y+60*s,27,17,'Sans',800,ink)
  }
  line(g,ink,5,x-32,y-19,x+3,y+2)
  line(g,ink,3,x-3,y+4,x+51,y-31)
  line(g,wine,1.5,x+9,y-5,x-59,y+33)
  oval(g,x,y,4,4,wine)
 })
}

// A row of small period-style photographs and awards. These are drawn
// figures and headings, with no portraits, names or customer details.
export function barberCard(n){
 return pic('490 clipping '+n,167,202,(g,w,h)=>{
  let R=rng(9334+n),c=n%3===0
  rect(g,0,0,w,h,c?'#eee5d1':'#f9e9bf')
  if(c||n===2){
   let blue=n===2?'#a5502d':'#75604a'
   rect(g,8,8,w-16,h-16,blue)
   rect(g,11,11,w-22,h-22,'#f6ead2')
   textFit(g,n===2?'1949':'PRESIDENT',w/2,45,w-31,23,'Serif',700,ink,4)
   if(n===2)scissors(g,w/2,102,.519)
   else{
    textFit(g,'BARBER SHOP',w/2,78,w-32,21,'Serif',900,ink)
    for(let j=0;j<6;j++)line(g,blue,1,29,94+j*6,w-R.b(24,51),94+j*6)
   }
   oval(g,119,151,16,16,'#d9ac45')
   oval(g,119,151,11,11,'#9d6b39')
   oval(g,119,151,9,9,'#dbbb6e')
   line(g,ink,1,22,166,87,166)
   return
  }
  const background=n%2?'#2e4349':'#6f4c34',dark='#17171a'
  rect(g,9,10,w-18,145,background)
  const N=1+n%3
  for(let i=0;i<N;i++){
   const x=9+(w-18)*(i+.5)/N,y=47+R()*25,s=N===1?1:.698
   const tone=R.pick(['#c4a47f','#af7e53','#edcc9f','#995232'])
   oval(g,x,y-7,22*s,29*s,dark)
   oval(g,x,y,18*s,25*s,tone)
   oval(g,x,y-19*s,18*s,8*s,dark,.17)
   oval(g,x,y+66*s,34*s,53*s,R.pick([dark,'#dfd6bc','#26303e']))
   oval(g,x,y+22*s,10*s,9*s,tone)
   line(g,'#ffffff',2,x-12*s,y+23*s,x,y+48*s,x+10*s,y+23*s)
  }
  rect(g,9,148,w-18,8,dark)
  for(let i=0;i<4;i++)line(g,background,1.4,14,165+i*6,w-R.b(18,82),165+i*6)
 })
}

// Dark photo panels and the vermilion placards at University and
// Cowper. One plate and one cocktail pick out the café and bar.
export function corner490(day){
 return pic('Cowper hotel wrap '+(day?'day':'night'),301,462,(g,w,h)=>{
  const R=rng(73735+day),x=w/2
  rect(g,0,0,w,h,'#211e22')
  textFit(g,'Lou &',x-23,75,219,69,'Script',400,'#e3d8c8',1)
  textFit(g,'Herbert’s',x+7,129,264,71,'Script',400,'#e3d8c8',1)
  textFit(g,'P A L O   A L T O',x,175,135,16,'Serif',700,'#dbc8ac')
  if(day){
   oval(g,x-4,325,139,94,'#4c453c',-.233)
   oval(g,x-7,317,135,89,'#e6d6ba',-.233)
   oval(g,x-9,315,128,82,'#736453',-.233)
   oval(g,x-10,314,124,78,'#c9bdaa',-.233)
   oval(g,x-10,313,106,67,'#e5d5b6',-.233)
   for(let [i,j]of [[78,322],[102,334],[133,342]]){
    oval(g,i,j,36,61,'#653d2b',.666)
    oval(g,i+1,j-6,33,56,'#b9793f',.666)
    oval(g,i+2,j-9,28,52,'#d3a460',.666)
   }
   for(let k=0;k<172;k++){
    let xx=96+R.b(-.5,1)*82,yy=324+R.b(-41,43)
    oval(g,xx,yy,R.b(.3,3),R.b(.3,3),'#714424')
   }
   for(let k=0;k<55;k++)oval(g,158+R.b(0,66),262+R.b(0,70),R.b(4,14),R.b(3,8),R.pick(['#324c30','#543622','#5c7846','#981d22','#d19040']),R()*3)
  }else{
   oval(g,x,415,95,14,'#120f11')
   oval(g,x,399,64,13,'#b8a891')
   oval(g,x,396,59,9,'#433631')
   line(g,'#bea982',8,x,395,x,304)
   g.fillStyle='#a79887';g.beginPath();g.moveTo(x,325)
   g.lineTo(36,258);g.lineTo(36,234);g.lineTo(265,234);g.lineTo(265,258);g.fill()
   g.fillStyle='#a34721';g.beginPath();g.moveTo(x,315)
   g.lineTo(45,253);g.lineTo(253,253);g.fill()
   oval(g,x,243,115,24,'#e4d7c3')
   oval(g,x,245,111,22,'#aa602e')
   oval(g,x,245,105,17,'#ce8337')
   line(g,'#dca860',3,x,254,x+93,195)
   for(let i=0;i<3;i++)oval(g,x+22+i*16,240-i*10,9,12,i===1?'#51542e':'#344429',.86)
  }
  for(let i=0;i<1493;i++)rect(g,R()*w,201+R()*246,R.b(.5,2),1,'rgba(84,54,29,.14)')
 })
}

export function red490(day){
 return pic('Cowper red wrap '+(day?'day':'night'),283,423,(g,w,h)=>{
  const pen='#ffdab4',x=w/2
  rect(g,0,0,w,h,'#9d1927')
  for(let d of [8,13])line(g,pen,d===8?1:2,d,d,w-d,d,w-d,h-d,d,h-d,d,d)
  for(let i=0;i<3;i++)textFit(g,(day?['CAFÉ','&','BAR']:['DAY','&','NIGHT'])[i],x,87+i*57,201,i===1?27:41,'Serif',800,pen,7)
  line(g,pen,1,41,244,w-41,244)
  textFit(g,'Lou & Herbert’s',x,285,218,46,'Script',400,pen)
  textFit(g,'GRADUATE',x,351,212,29,'Serif',760,pen,4)
  textFit(g,'P A L O   A L T O',x,380,152,18,'Sans',600,pen)
 })
}

// A still baseball broadcast. The graphics, score, field and players
// are original. The small screen has no audio or real teams.
export function ballpark490(){
 return pic('490 ballpark',448,260,(g,w,h)=>{
  const R=rng(96007)
  rect(g,0,0,w,h,'#283438')
  for(let i=0;i<1200;i++){
   const t=R()
   oval(g,R()*w,37*t,1+2*t,1+t,R.pick(['#a86b43','#6e858d','#e1cda7','#6e706d','#3b4244','#b1a595']))
  }
  rect(g,0,38,w,32,'#395659')
  for(let i=0;i<9;i++){
   let x=53*i-26,c=R.pick(['#713325','#4f635b','#215479','#8f6051'])
   rect(g,x,41,50,17,c)
   for(let j=0;j<3;j++)line(g,'#d3d3c1',1.11,x+5,45+4*j,x+R.b(27,42),45+4*j)
  }
  rect(g,0,61,w,190,'#446637')
  for(let i=-2;i<9;i++){
   let x=i*69
   g.fillStyle='#47723c';g.beginPath();g.moveTo(x,61);g.lineTo(x+34,61);g.lineTo(x+106,233);g.lineTo(x+69,233);g.fill()
  }
  oval(g,214,151,148,57,'#ae754c')
  g.fillStyle='#66803d';g.beginPath();g.moveTo(92,164);g.lineTo(215,119)
  g.lineTo(328,158);g.lineTo(215,203);g.fill()
  line(g,'#eadbc6',2,0,127,216,213,448,105)
  oval(g,215,160,22,10,'#aa6741')
  oval(g,219,214,33,10,'#b1724e')
  for(let [x,y]of [[215,117],[333,164],[88,163]])rect(g,x-4,y-2,8,4,ivory)
  for(let [x,y,s,k]of [[173,98,1,1],[47,133,1,1],[273,116,.8,1],[332,155,1,1],
   [343,165,1,0],[215,163,1.56,1],[216,223,1.82,1],[204,212,1.76,0],[219,226,1.88,2]]){
   g.save();g.translate(x,y);g.scale(s,s)
   const c=k===2?'#1d2832':k===1?ivory:'#ab372b'
   oval(g,2,-2,11,3,'#553932')
   line(g,k===2?ink:ivory,2,-4,0,-1,-8,1,-9,4,0)
   rect(g,-3,-15,6,7,c);rect(g,-2,-18,4,3,'#da9a67')
   rect(g,-3,-20,6,2,ink)
   if(!k)line(g,'#d4b696',1,0,-11,6,-23)
   g.restore()
  }
  rect(g,0,233,w,27,'#112c47')
  rect(g,0,233,111,27,'#ba3828')
  textFit(g,'SPORTS',58,246,91,17,'Sans',900,ivory,4,true)
  textFit(g,'BAY AREA   •   BASEBALL',238,247,202,14,'Sans',720,ivory,2)
  rect(g,14,11,133,34,ink)
  rect(g,17,14,64,28,'#91322b')
  textFit(g,'2    3',47,28,52,18,'Sans',800,ivory)
  textFit(g,'7TH',103,28,38,15,'Sans',800,ivory)
  for(let i=0;i<3;i++)rect(g,129+6*(i===2?0:i+1),i===0?17:28,4,4,'#ffd457')
 })
}
