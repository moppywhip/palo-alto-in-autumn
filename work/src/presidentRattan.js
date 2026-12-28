// The terrace has four distinct seating families — pierced iron and
// crimson brocade by the parapet, open-backed cane stools, deep rattan
// lounge chairs around the hearth and the pair of hanging egg chairs.
import {M,pi,cos,sin,rng,TAU} from './palette.js'
import {pic} from './atlas.js'
import {upholstery} from './graduatePrint.js'
import {seatTerrace,roofAt,divans,tables7} from './presidentRoofPlan.js'
const iron=0x332927,bronze=0xa37744,rattan=0xd3a66c,reed=0xc09056,mahogany=0x683720,
 hazel=0xa46941,beige=0xeedec4,burgundy=0x9a302c,natural=0xe5c696,mustard=0xe4b45a,red=0x921921,
 pair=[-1,1],p=pi*.5
function oval(g,x,y,w,h,a,c){
 g.beginPath();g.ellipse(x,y,w,h,a,0,TAU);g.fillStyle=c;g.fill()
}
function line(g,c,r,...xy){
 g.beginPath();g.moveTo(xy[0],xy[1])
 for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1])
 g.strokeStyle=c;g.lineWidth=r;g.stroke()
}
function jacquard(){
 return pic('488 terrace print',280,174,(g,w,h)=>{
  g.fillStyle='#992628';g.fillRect(0,0,w,h)
  for(let k=-1;k<5;k++)for(let i=-1;i<7;i++){
   g.save();g.translate(12+(i+.5*(k&1))*55,13+47*k)
   line(g,'#eea58b',1.7,0,-21,25,0,0,21,-25,0,0,-21)
   for(let j=0;j<9;j++){
    oval(g,11,0,5.1,1.7,.259,'#f1b398')
    oval(g,16,0,1.3,1.3,0,'#feb788')
    g.rotate(TAU/9)
   }
   oval(g,0,0,4.5,4.8,0,'#f4c56a')
   oval(g,.3,.5,2.2,2.7,0,'#9c3026')
   g.restore()
  }
  for(let x=0;x<w;x+=3)line(g,'#f7ebbe26',1,x,0,x,h)
  for(let y=0;y<h;y+=2)line(g,'#5d180c38',1,0,y,w,y)
 })
}
function pottery(){
 return pic('488 blue tile',192,192,(g,w,h)=>{
  g.fillStyle='#234277';g.fillRect(0,0,w,h)
  for(let y=0;y<=h;y+=48)for(let x=0;x<=w;x+=48){
   g.save();g.translate(x,y)
   for(let i=0;i<4;i++){
    line(g,'#e3d6b6',2,0,-22,22,0,0,22)
    oval(g,8,0,9,4,.11,'#efe6c9')
    oval(g,12,1,1.7,1.7,0,'#345989')
    g.rotate(p)
   }
   oval(g,0,0,3.8,3.7,0,'#967341')
   g.restore()
  }
  for(let y=0;y<h;y+=48)line(g,'#192c50b3',1,0,y,w,y)
 })
}
function floral(){
 return pic('488 sunflower print',188,196,(g,w,h)=>{
  g.fillStyle='#f6edcf';g.fillRect(0,0,w,h)
  const R=rng(655)
  for(let i=0;i<21;i++){
   g.save();g.translate(R()*w,R()*h)
   g.rotate(R()*pi)
   line(g,'#527358',3,0,0,10,21,7,38)
   for(let s of pair)oval(g,s*11+3,18+s*6,12,5,-s*.621,'#537d4e')
   const c=R.pick(['#d59722','#875f35','#826b33','#a8862e'])
   for(let i=0;i<13;i++){
    oval(g,15,0,9.5,3.2,.17,c)
    line(g,'#eed779',1,20,0,11,1)
    g.rotate(TAU/13)
   }
   oval(g,0,0,7.4,7.4,0,'#473124')
   oval(g,-2,-2,4.9,4.9,0,'#8b5a32');g.restore()
  }
 })
}
function circular(q,center,xr,zr,start,end,n,r,c,material=M.PLANK,tilt=0){
 const pt=t=>[center[0]+xr*cos(t),center[1]+tilt*sin(t),center[2]+zr*sin(t)]
 let last=pt(start)
 for(let j=1;j<=n;j++){
  const next=pt(start+(end-start)*j/n)
  q.pipe(last,next,r,c,material,r,5,false)
  last=next
 }
}
function brocade(q,l){
 q.box(0,.376,.016,.457,.046,.417,iron,M.METAL)
 q.box(0,.428,.006,.468,.082,.428,burgundy,M.FABRIC)
 q.box(0,.653,-.198,.453,.274,.069,burgundy,M.FABRIC)
 for(let s of pair){
  q.pipe([s*.208,0,.211],[s*.207,.411,-.184],.014,iron,M.METAL,.016,6)
  q.pipe([s*.209,0,-.194],[s*.207,.39,.231],.016,iron,M.METAL,.012,6)
  q.pipe([s*.212,.356,-.189],[s*.216,.796,-.23],.013,iron,M.METAL,.014,6)
  if(l){
   q.pipe([s*.21,.594,-.217],[s*.232,.604,.196],.013,iron,M.METAL,.017,6)
   const arm=q.sub(s*.233,.16,p)
   arm.ring(0,.56,.013,.056,.051,.014,iron,M.METAL,8,-pi*.44,pi*1.45)
   arm.ring(0,.56,-.012,.056,.051,.014,iron,M.METAL,8,pi*1.45,-pi*.44)
  }
 }
 if(!l)return
 const uv=jacquard()
 q.flat(0,.471,.014,.467,.408,0xffffff,M.SIGN,uv)
 q.front(0,.425,.222,.459,.083,0xffffff,M.SIGN,uv)
 q.ball(.002,.772,-.199,.142,burgundy,M.FABRIC,.104,.037,11)
 q.box(0,.578,-.246,.468,.174,.055,iron,M.METAL)
 for(let s of pair){
  const a=q.sub(0,-.198,s>0?0:pi)
  a.front(0,.673,.037,.456,.226,0xffffff,M.SIGN,uv)
  for(let j=0;j<7;j++){
   const x=(j-3)*.047,h=.097*cos(x*9.89)
   a.front(x,.784+h/2,.038,.047,h+.002,0xffffff,M.SIGN,uv)
  }
  a.pipe([-.221,.502,.037],[.221,.502,.037],.011,mahogany,M.PLANK,.011,6)
 }
}
function stool(q,l){
 const y=.711
 q.pole(0,0,y-.082,.088,.221,reed,M.PLANK,.223,l?17:8)
 q.pole(0,0,y-.028,.044,.202,rattan,M.FABRIC,.211,l?17:8)
 for(let s of pair)for(let t of pair)
  q.pipe([s*.203,.012,t*.183],[s*.136,y-.018,t*.138],.018,reed,M.PLANK,.017,6)
 const sections=l===2?12:7
 circular(q,[0,.264,0],.267,.237,0,TAU,sections,.013,rattan)
 if(!l){
  q.box(0,.939,-.205,.471,.433,.025,reed,M.PLANK)
  return
 }
 // Flared lattice back. Each rail spreads and inclines as it rises.
 for(let j=0;j<6;j++){
  const t=j/5
  circular(q,[0,y+.038+t*.392,.023],.222+.045*t,.213+t*.069,pi-.047,TAU+.046,sections,j===5?.017:.0088,j===5?rattan:reed,M.PLANK,-.052*t)
 }
 for(let j=0;j<=sections;j++){
  const a=pi-.047+(pi+.094)*j/sections
  q.pipe([.217*cos(a),y-.039,.201*sin(a)+.018],[.27*cos(a),y+.432-.052*sin(a),.285*sin(a)+.026],j%3?.009:.014,rattan,M.PLANK,.012,5)
 }
}
function pillow(q,x,y,z,c,l,decor){
 q.box(x,y,z,.356,.341,.147,c,M.FABRIC)
 if(!l)return
 q.ball(x,y,z,.204,c,M.FABRIC,.198,.081,9)
 if(decor){
  const uv=decor===5?floral():upholstery(decor)
  q.front(x,y,z+.083,.353,.338,0xffffff,M.SIGN,uv)
 }
}
function sofa(q,l,w,dark,guests=[]){
 const c=dark?0x513627:rattan,C=dark?0x392622:hazel,cushion=dark?0x65483a:beige
 q.box(0,.326,-.013,w,.094,.694,C,M.PLANK)
 q.box(0,.644,-.359,w,.452,.082,C,M.PLANK)
 for(let s of pair){
  const x=s*(w*.5-.037)
  for(let z of [-.312,.31])q.pole(x,z,.004,.653,.028,c,M.PLANK,.032,7)
  q.pipe([x,.677,-.368],[x,.662,.326],.027,c,M.PLANK,.027,6)
  if(l){
   const n=l===2?9:4
   for(let k=1;k<=n;k++)q.pole(x,-.314+k*.614/(n+1),.391,.258,.009,c,M.PLANK,.008,5)
   for(let d=0;d<4;d++)q.pipe([x,.425+d*.062,-.351],[x,.425+d*.062,.329],.008,C,M.PLANK,.008,5,false)
  }
 }
 const n=guests.length||1,width=(w-.157)/n
 for(let j=0;j<n;j++){
  const x=width*(j+.5-n*.5)
  q.box(x,.406,.002,width-.011,.126,.636,cushion,M.FABRIC)
  q.box(x,.666,-.284,width-.007,.397,.142,dark?0x704937:0xf0dfbf,M.FABRIC)
  if(l){
   q.front(x,.445,.321,width-.026,.011,0xe0bc98,M.FABRIC)
   q.box(x,.859,-.274,width-.036,.034,.099,cushion,M.FABRIC)
   if(!guests[j]&&(!j||j===n-1)){
    const s=j===0?-1:1,D=q.sub(x+s*width*.146,-.192,s*.219)
    pillow(D,0,.678,.047,dark?0xdb9f8a:j?mustard:beige,l,dark?0:n===1?5:j?0:3)
   }
  }
 }
 q.pipe([-w/2,.862,-.357],[w/2,.862,-.357],.023,c,M.PLANK,.022,8)
 if(l)for(let j=0;j<6;j++)q.box(0,.445+j*.061,-.403,w,.016,.013,c,M.MAPLE)
}
function club(q,l,k,cane){
 const c=cane?rattan:0x65402e
 q.box(0,.366,0,.609,.079,.596,c,M.PLANK)
 q.box(0,.431,0,.586,.098,.576,beige,M.FABRIC)
 q.box(0,.711,-.276,.561,.424,.143,beige,M.FABRIC)
 for(let s of pair)for(let z of [-.259,.219])
  q.pipe([s*.311,.006,z*1.087],[s*.297,.641,z],.026,c,M.PLANK,.021,6)
 if(l){
  for(let s of pair){
   q.pipe([s*.284,.67,-.313],[s*.316,.617,.284],.025,c,M.PLANK,.024,7)
   for(let i=0;i<6;i++)q.pole(s*.301,.203-i*.082,.371,.247,.009,c,M.PLANK,.008,5)
  }
  for(let y of [.692,.839,.934])circular(q,[0,y,-.252],.308,.122,pi,TAU,l===2?9:5,.014,c)
  if(!k)pillow(q,0,.686,-.14,cane?beige:mustard,l,cane?5:1)
 }
}
function egg(q,l){
 q.pole(0,0,.002,.046,.431,iron,M.METAL,.431,11)
 q.pipe([0,.022,-.356],[0,1.921,-.498],.028,iron,M.METAL,.023,7)
 q.pipe([0,1.919,-.5],[0,2.098,-.225],.021,iron,M.METAL,.021,7)
 q.pipe([0,2.092,-.227],[0,2.056,.009],.021,iron,M.METAL,.021,7)
 q.pole(0,0,1.819,.261,.016,iron,M.METAL,.016,7)
 q.ball(0,.469,.023,.414,beige,M.FABRIC,.115,.337,9)
 if(!l)return
 // Pear-shaped arcs with a deep woven back and large circular opening.
 const L=l===2?17:9,h=l===2?14:8
 const pt=(j,t)=>{
  const v=.31+2.537*t,r=sin(v),a=pi+(pi+.364)*j/L-.182
  return [.461*r*cos(a),1.088-.775*cos(v),.064-.088*t+.461*r*sin(a)]
 }
 for(let j=0;j<=L;j++)for(let i=0;i<h;i++){
  const r=j===0||j===L?.019:.008
  q.pipe(pt(j,i/h),pt(j,(i+1)/h),r,mahogany,M.PLANK,r,4,false)
 }
 for(let i=0;i<=h;i+=2)for(let j=1;j<=L;j++)
  q.pipe(pt(j-1,i/h),pt(j,i/h),.011,hazel,M.PLANK,.011,4,false)
 q.pole(0,0,1.809,.037,.147,mahogany,M.PLANK,.068,9)
 q.pole(0,0,.338,.052,.206,mahogany,M.PLANK,.216,10)
 q.ball(0,.816,-.223,.38,beige,M.FABRIC,.348,.116,9)
 pillow(q,0,.748,-.022,beige,l,5)
}
export function votive(q,x,y,z,l){
 q.pole(x,z,y,.097,.036,red,M.GLAZE,.047,9)
 q.pole(x,z,y+.091,.009,.033,0xefaa53,M.GLOW,.031,9)
 if(l===2)q.ball(x,y+.111,z,.014,0xffde8d,M.GLOW,.026,.012,6)
}
export function spritz(q,x,y,z,i,l){
 const m=[0xe79653,0xe9c478,0xe68665,0x9a492c][i%4]
 q.pole(x,z,y,.016,.034,0xbac3ba,M.CHROME,.035,9)
 if(i%2)q.pole(x,z,y+.013,.056,.005,0xe0ced1,M.METAL,.005,6)
 const Y=y+(i%2?.069:.016)
 q.pole(x,z,Y,.076,.028,m,M.GLAZE,.049,10)
 q.pole(x,z,Y+.049,.041,.047,m,M.GLAZE,.051,10)
 q.pole(x,z,Y+.089,.006,.052,0xf8e7c2,M.CHROME,.052,10)
 if(l===2){
  q.ball(x+.028,Y+.092,z,.029,i%3?0xfbaf37:0xb2be69,M.FABRIC,.029,.007,7)
  q.pipe([x-.013,Y+.077,z],[x-.033,Y+.159,z+.037],.003,beige,M.FABRIC,.003,5)
 }
}
function table(q,l,r,type,i){
 let h=.717
 if(type==='wood'){
  h=.513
  q.pole(0,0,.003,h-.008,r,hazel,M.PLANK,r,21)
  q.pole(0,0,h-.012,.01,r,natural,M.PLANK,r,21)
  if(l)for(let j=0;j<24;j++){
   const a=j*pi/12
   q.pole(.996*r*cos(a),.996*r*sin(a),.014,h-.04,.012,mahogany,M.PLANK,.008,4,false)
  }
 }else if(type==='woven'){
  h=.443
  q.pole(0,0,.014,h-.014,r,reed,M.PLANK,r,16)
  if(l)for(let j=0;j<10;j++)q.pole(0,0,.036+j*.038,.014,r+.008,natural,M.STONE,r+.008,16,false)
 }else if(type==='tile'){
  h=.42
  q.box(0,h*.5,0,1.37*r,h,3.215*r,beige,M.STONE)
  if(l){
   const uv=pottery()
   for(let s of pair){
    q.sub(0,0,s>0?0:pi).front(0,h*.5,1.612*r,1.373*r,h,0xffffff,M.SIGN,uv)
    const v=q.sub(0,0,s*p)
    for(let j=0;j<3;j++)v.front((j-1)*1.072*r,h*.5,.692*r,1.072*r,h,0xffffff,M.SIGN,uv)
   }
   for(let s of pair)q.flat(0,h+.003,s*.804*r,1.37*r,r*1.608,0xffffff,M.SIGN,uv)
  }
 }else{
  q.pole(0,0,.013,.059,r*.718,bronze,M.METAL,r*.414,12)
  q.pole(0,0,.059,h-.092,.059,bronze,M.METAL,.028,11)
  q.pole(0,0,h-.05,.045,r,bronze,M.METAL,r*.994,19)
  q.pole(0,0,h-.008,.009,r*.954,reed,M.METAL,r*.961,19)
  if(l===2)for(let j=0;j<3;j++)circular(q,[0,h+.006,0],r*(.291+j*.272),r*(.291+j*.272),0,TAU,19,.004,bronze,M.METAL)
 }
 if(l){
  votive(q,.031,h+.006,-.029,l)
  if(i%3!==2)spritz(q,-.124,h+.008,.062,i,l)
  if(i%4===0&&type!=='wood')spritz(q,.178,h+.008,.044,i+1,l)
 }
}
export function terraceFurnish(b,l){
 for(let [x,z,a,w,type,...guests]of divans)sofa(roofAt(b,x,z,a),l,w,type==='dark',guests)
 seatTerrace(b,(q,k,type)=>{
  if(type==='stool')stool(q,l)
  else if(type==='egg')egg(q,l)
  else if(type==='brocade')brocade(q,l)
  else club(q,l,k,type==='cane')
 })
 tables7.forEach(([x,z,r,type],i)=>table(roofAt(b,x,z,type==='tile'?p:0),l,r,type,i))
}
