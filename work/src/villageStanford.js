// The Stanford Shop, 855 El Camino Real, Suite 109. The two windows
// return down Hummingbird Way. Looking through either side leads to the
// same shelving and the same people. See references/village.md.
import {M,pi,sin,cos} from './palette.js'
import {sign} from './atlas.js'
import {swingPair} from './doors.js'
import {register} from './shopTill.js'
import {tracklights,glazing} from './display.js'
import {envelope} from './villageRoom.js'
import {stanfordShop as suite} from './villageCorners.js'
import {cream,red,wood,dark,team,teamArt,sweatshirt,rail,drinkware,cap,stack,pennant} from './stanfordGear.js'
const shell=0xe5dccc,metal=0x66625a,silver=0xadaba0,birch=0xe6c68d,counter=0x4e3126,plinth=0x837465
function sidelight(p,l,w,count,low=.316){
 p.box(0,low*.5,-.036,w,low,.168,shell,M.PLANK)
 p.box(0,.061,.044,w,.121,.079,0xcbc4ac,M.PLANK)
 p.box(0,low,.014,w+.014,.079,.221,cream,M.PLANK)
 p.box(0,2.325,-.042,w,.226,.205,shell,M.PLANK)
 glazing(p,0,w-.076,low+.043,2.206,count,cream,l,0,0,.069,.232)
 p.box(0,2.217,0,w,.106,.238,cream,M.PLANK,31)
 for(let s of [-1,1])p.box((w-.059)*.5*s,1.108,.007,.072,2.213,.194,cream,M.PLANK,31)
 if(low>.411&&l)for(let s of [-1,1]){
  p.front(0,.303,s>0?.054:-.119,w-.242,.268,0xd7cdb8,M.PLANK)
  for(let j of [-1,1])p.box((w*.5-.091)*j,.303,s>0?.066:-.131,.041,.327,.025,cream,M.PLANK)
  for(let y of [.156,.451])p.box(0,y,s>0?.066:-.131,w-.15,.036,.025,cream,M.PLANK)
 }
}
export function stanfordFront(f,v,l){
 const {offset:x,opening:w,recess:d,returnLength:length}=suite
 const r=w*.5,h=2.214
 const door=f.sub(x,-d)
 swingPair(door,l,null,w,h,cream,0x3b3936,(q,level,s,size)=>{
  q.box(0,.282,.007,size-.085,.423,.107,shell,M.PLANK)
  for(let dir of [-1,1]){
   q.box(0,.486,dir*.061,size-.103,.036,.022,cream,M.PLANK)
   q.box(0,.114,dir*.061,size-.108,.023,.016,cream,M.PLANK)
  }
  q.box(s*(size/2-.052),1.317,0,.089,1.76,.107,cream,M.PLANK)
  if(level)q.disk(-s*(size/2-.121),.826,.156,.039,.039,metal,M.METAL)
 })
 door.box(0,2.359,0,w+.116,.237,.151,cream,M.PLANK)
 sign(door,0,2.331,.083,.336,.126,'109',dark,'Serif',544,7)
 const R=.663
 for(let s of [-1,1]){
  let j=x+s*(r+.024)
  let next=j+s*R,dLen=Math.hypot(R,d)
  const side=f.sub((next+j)*.5,-d/2,s*Math.atan2(d,R))
  sidelight(side,l,dLen,1,.587)
  f.box(j,1.183,-d,.134,2.382,.161,cream,M.PLANK)
  f.box(next,1.196,-.03,.171,2.421,.183,cream,M.PLANK)
  const edge=s*(v.w*.5-.089),W=Math.abs(edge-next)-.136
  sidelight(f.sub((edge+next)/2,0),l,W,s===1?3:1,.391)
  f.box((edge+next)/2,2.302,-.019,W,.113,.162,cream,M.PLANK)
 }
 f.box(x,2.45,-.437,3.361,.117,1.038,shell,M.PLANK)
 f.flat(x,.029,-.111,1.698,1.366,0x46413d,M.FABRIC)
 // Return down the side. The timber pier falls between the racks.
 const q=f.sub(v.w/2,0,-pi/2)
 q.box(length*.5,2.67,-.055,length,.537,.287,cream,M.PLANK)
 q.box(length*.5,2.413,0,length,.111,.316,shell,M.PLANK)
 q.box(length*.5,-.089,-1.156,length,.16,2.498,0x8c7864,M.CONCRETE)
 for(let [a,b] of [[.087,3.648],[4.026,8.727]])
  sidelight(q.sub((a+b)*.5,0),l,b-a,b<4?3:4,.424)
 for(let [u,w] of [[.013,.184],[3.837,.411],[8.986,.534]]){
  q.box(u,1.193,-.036,w,2.393,.247,shell,M.PLANK)
  q.box(u,.083,.023,w+.025,.17,.206,0xc7b7a0,M.CONCRETE)
  q.box(u,1.224,.086,w+.017,2.027,.054,cream,M.PLANK)
  q.box(u,2.293,.017,w+.044,.148,.236,cream,M.PLANK)
 }
 if(l){
  const panel=q.sub(3.827,.141)
  panel.box(0,1.496,0,.356,.232,.061,0x765644,M.METAL)
  sign(panel,0,1.499,.035,.276,.172,'109',cream,'Fraunces',582)
 }
}
function overhead(q,l){
 // Paired slopes of the white trusses, droppers and longitudinal
 // lighting rails. The street elevation looks under the first tie.
 for(let j=0;j<6;j++){
  const z=-1.265-j*2.619
  for(let s of [-1,1]){
   let x=s*4.236
   q.pipe([x,2.453,z],[0,2.721,z],.094,cream,M.PLANK,.097,8)
   q.box(x*.5,2.443,z,4.279,.103,.133,cream,M.PLANK)
   if(l)for(let k of [1,2,3])q.pipe([x*k/4,2.45,z],[x*(k/4-.089),2.648,z],.027,shell,M.METAL,.027,6)
  }
  if(j%2===1){
   q.box(.151,2.687,z+.448,1.176,.138,.478,cream,M.METAL)
   if(l===2)for(let i=0;i<9;i++)q.flat(.15,2.614,z+.273+i*.042,.944,.012,0x887d71,M.MATTE)
  }
 }
 for(let x of [-2.626,.36,2.509]){
  const p=q.sub(x,-7.764,x<0?-pi/2:pi/2)
  tracklights(p,0,0,2.526,14.946,12,l,cream)
 }
}
function shelves(f,w,h,d,n,y=0){
 const step=h/(n-1)
 for(let a of [-1,1])for(let b of [-1,1]){
  const x=a*(w*.5-.044),z=b*(d*.5-.052)
  f.box(x,.5*h+y-.026,z,.029,h+.188,.039,metal,M.METAL)
  if(y>0){
   f.pole(x,z,.05,.074,.027,metal,M.METAL,.026,7)
   f.ball(x,.052,z,.046,dark,M.FABRIC,.047,.032,7)
  }
 }
 for(let j=0;j<n;j++){
  let Y=y+j*step
  f.box(0,Y-.017,0,w,.031,d,birch,M.MAPLE)
  f.box(0,Y-.038,0,w-.029,.021,d-.021,metal,M.METAL)
 }
}
function cupStand(q,l){
 // Five shelves, in descending order from clear cold cups through
 // travel cups, cardinal-red, white and black handled mugs.
 shelves(q,.746,.987,.421,5,.162)
 for(let j=0;j<5;j++){
  const y=.162+j*.24675
  for(let k=0;k<4;k++)for(let t=0;t<(l===2?3:1);t++){
   const v=q.sub((k-1.5)*.165+.008*cos(k+t),.132-.128*t,.046*sin(5*k+2*t),y)
   drinkware(v,t>0?1:l,[0,3,2,5,4][j],k+3*t)
  }
 }
 for(let s of [-1,1]){
  const p=q.sub(s*.389,-.047,-s*pi/2)
  p.pipe([0,1.119,0],[0,1.119,.096],.009,silver,M.CHROME,.009,6)
  if(s>0)pennant(p.sub(0,.116,0,1.094),l,red,.252)
  else for(let k=0;k<5;k++){
   const f=p.sub(.014*sin(k*6.331),.086-.013*k,k*.072)
   f.box(0,.891,0,.252,.382,.014,k===0?cream:shell,M.FABRIC)
   f.ring(0,1.093,0,.064,.05,.006,cream,M.FABRIC,11,0,pi)
   if(!k)f.front(0,.932,.012,.225,.117,cream,M.SIGN,teamArt(4))
  }
 }
}
function gifts(q,l){
 cupStand(q.sub(0,1.065),l)
 const a=q.sub(0,-.256)
 shelves(a,.924,1.017,1.971,5,.164)
 for(let j=0;j<5;j++){
  const y=.164+j*1.017*.25
  for(let s of [-1,1]){
   const t=a.sub(s*.354,0,-s*pi*.5,y)
   for(let i=0;i<12;i++){
    const k=(i+j*2)%6,f=t.sub((i-5.5)*.153,.007*cos(i+j),.047*sin(i))
    if(j===1&&i%4!==0)drinkware(f,l,0,i)
    else if(j===2)drinkware(f,l,s>0?3:5,i)
    else if(j===4)drinkware(f,l,i<4?6:i<8?4:7,i)
    else drinkware(f,l,j===0?1:k>=3?2:7,i)
   }
  }
 }
}
function endTable(q,l,w,d,c){
 const h=.753
 q.box(0,h-.026,0,w,.053,d,c,M.MAPLE)
 for(let i of [-1,1]){
  q.box((w*.5-.082)*i,h*.5,0,.075,h,d-.078,c,M.MAPLE)
 }
 q.box(0,.184,0,w-.117,.043,d-.115,c,M.MAPLE)
}
function wallCase(q,l,w,n,start){
 const width=w/n
 q.box(0,1.176,0,w,2.352,.13,wood,M.MAPLE)
 for(let j=0;j<=n;j++)q.box(j*width-w*.5,1.236,.032,.042,2.417,.066,metal,M.METAL)
 for(let i=0;i<n;i++){
  const v=q.sub((i+.5)*width-w/2,0),k=i+start
  v.box(0,.136,.269,width-.057,.243,.436,counter,M.MAPLE)
  v.box(0,2.214,.237,width-.036,.05,.374,wood,M.MAPLE)
  if(k%4===2){
   for(let j=0;j<5;j++){
    v.box(0,.4+j*.376,.267,width-.132,.035,.375,birch,M.MAPLE)
    for(let m=-1;m<=1;m++)cap(v.sub(.315*m,.301,.209*cos(j+2*m),.42+j*.376),l,team[(j+k+m+2)%9],j)
   }
   continue
  }
  rail(v.sub(0,.321),l,width-.187,1.052,k,k%3)
  if(l)for(let a of [-1,1]){
   const p=v.sub(a*.389,.246,0,1.992)
   p.pipe([0,.064,-.144],[0,.064,.013],.013,metal,M.CHROME,.013,7)
   p.ring(0,.04,0,.025,.036,.004,silver,M.METAL,9,-.675,3.931)
   sweatshirt(p,l,team[(k+(a>0?1:0))%9],(k+2)%5)
  }
  v.box(0,2.299,.028,width*.527,.158,.135,cream,M.PLANK)
  if(l)sign(v,0,2.301,.1,.576,.079,'Stanford',red,'Serif',613)
 }
}
function fourWay(q,l,w,d,first){
 const h=1.539
 for(let a of [-1,1]){
  q.pole(0,(d/2-.112)*a,0,.072,.126,metal,M.METAL,.108,8)
  q.box(0,h/2,(d/2-.112)*a,.046,h,.048,metal,M.METAL)
 }
 q.box(0,h-.026,0,.046,.042,d-.139,silver,M.METAL)
 for(let s of [-1,1]){
  let v=q.sub((w/2-.304)*s,0,-pi/2*s)
  q.box(0,1.348,(d*.5-.196)*s,w-.562,.042,.034,metal,M.METAL)
  rail(v,l,d-.247,1.364,first+(s+1),s<0?2:4,true)
 }
 q.box(0,h+.032,0,.493,.219,.069,dark,M.PLANK)
 for(let q1 of [q,q.sub(0,0,pi)])q1.front(0,h+.032,.041,.462,.191,cream,M.SIGN,teamArt(first%2?5:3))
}
function fixture(q,l,kind,x,z,w,d){
 if(!l)return
 switch(kind){
  case 'sweats':case 'window':{
   const n=kind==='window'?3:1
   const t=q
   for(let i=0;i<n;i++){
    const p=t.sub((i-(n-1)*.5)*.942,0,(i-1)*.136)
    const h=1.651+i*.074
    p.pole(0,0,0,.044,.216,metal,M.METAL,.203,9)
    p.pole(0,0,0,h,.024,silver,M.METAL,.021,7)
    sweatshirt(p.sub(0,0,0,h),l,[red,cream,dark][i],(i+n)%5)
    p.pole(0,0,h,.129,.069,wood,M.MAPLE,.074,10)
    cap(p.sub(0,0,0,h+.128),l,[cream,red,red][i])
    for(let s of [-1,1])stack(p.sub(s*.324,.029,-.129*s),l,team[2*i+(s+1)],3+i,3-i)
   }
   break
  }
  case 'mugs':gifts(q,l);break
  case 'north':wallCase(q.sub(-.249,.574,-pi/2),l,11.298,8,3);break
  case 'east':wallCase(q.sub(.226,0,pi/2),l,6.096,4,2);break
  case 'rear':wallCase(q.sub(0,-.224),l,5.549,4,1);break
  case 'hats':{
   shelves(q,.844,1.356,1.638,5,.182)
   for(let j=0;j<5;j++)for(let s of [-1,1])for(let i=0;i<5;i++)
    cap(q.sub(s*.253,.306*(i-2),-s*pi/2+.079*cos(i),.184+j*.339),l,team[(j+i)%9],i)
   break
  }
  case 'fleece':case 'quarter zips':case 'alumni':
   fourWay(q,l,w,d,kind==='alumni'?5:kind==='fleece'?3:1);break
  case 'folds':case 'chest':{
   const t=q.sub(0,0,kind==='folds'?pi/2:0),W=kind==='folds'?d:w,n=Math.floor(W/.377)
   endTable(t,l,W-.104,1.089,wood)
   for(let i=0;i<n;i++)for(let s of [-1,1])for(let k=0;k<2;k++){
    const v=t.sub((i-(n-1)*.5)*.366,s*.287,s===1?0:pi,k?.757:.208)
    stack(v,l,team[(i+k*2+s+4)%9],2+(i+1)%3,i)
    if((i+s+2)%3===0)cap(v.sub(0,0,.11*s,.066*(2+(i+1)%3)),l,cream,i)
   }
   break
  }
  case 'cash':{
   // Outer register faces the center aisle. An illuminated card reader
   // stands on its own bracket on the customer side.
   const c=q.sub(-.388,0,pi/2)
   c.box(0,.465,0,d,.924,.647,cream,M.PLANK)
   c.box(0,.957,0,d+.062,.07,.739,counter,M.MAPLE)
   for(let i=0;i<32;i++)c.box((i-15.5)*.097,.477,.329,.018,.832,.019,0xc4b4a0,M.PLANK)
   for(let j of [-1,1]){
    register(c.sub(j*.842,-.141,0,.992),l,suite.name,red,['Caps','T-shirts','Hoodies','Mugs','Totes','Jackets'],.359)
   }
   for(let i=0;i<6;i++)cardBag(c.sub(.032*i,.1-i*.065,.019*i,.992),i)
   break
  }
  case 'fitting':{
   q.box(0,1.313,0,w,2.623,d,0xcfc5b3,M.EGGSHELL)
   q.box(.097,1.112,d*.5,.984,2.191,.118,wood,M.MAPLE)
   q.box(.103,1.129,d*.5+.07,.826,1.894,.043,shell,M.PLANK)
   q.ball(.387,.987,d*.5+.112,.033,metal,M.METAL,.038,.046,9)
   const p=q.sub(w*.5+.016,0,-pi/2)
   p.box(0,1.167,0,.928,2.146,.045,counter,M.MAPLE)
   p.front(0,1.166,.028,.883,2.061,0xd7d1bc,M.MIRROR)
   break
  }
  case 'sidelight':{
   // The window along Hummingbird lets in light over a low row of
   // shelving. The blind stops well short of the lowered ceiling.
   const p=q.sub(0,0,pi/2)
   p.box(0,.387,.017,d,.71,.441,cream,M.PLANK)
   p.box(0,.756,.018,d+.036,.057,.518,wood,M.MAPLE)
   for(let j=-5;j<=5;j++)stack(p.sub(j*.522,0,j*.076,.791),l,team[(7+j)%9],2+j%2,j+6)
   p.box(0,2.223,-.162,d-.021,.125,.127,cream,M.PLANK)
   for(let i=0;i<10;i++)p.box(0,2.161-i*.035,-.153,d-.024,.026,.039,0xd4cfc6,M.PLANK)
   p.box(0,1.833,-.152,d-.019,.028,.061,shell,M.METAL)
   if(l===2)for(let n=0;n<7;n++)
    p.pole((n-3)*1.042,-.129,1.832,.354,.0035,shell,M.FABRIC,.0035,5)
   break
  }
 }
}
function cardBag(q,k){
 q.box(0,.156,0,.292,.31,.052,red,M.MATTE)
 q.ring(0,.307,.006,.075,.098,.004,shell,M.FABRIC,12,0,pi)
 if(k===0)q.front(0,.184,.029,.232,.13,cream,M.SIGN,teamArt(5))
}
export function stanfordStock(q,l){
 envelope(q,suite,0xbc966b,0xe5dfd1,0xddcfbb,0xece4d7,plinth)
 overhead(q,l)
 for(let item of suite.pieces)fixture(q.sub(item[1],item[2]),l,...item)
}
