// The turquoise and charcoal tile course links 460 and 464. The glazing
// above differs at every corner. 460 has straight painted mullions and a
// black flower trough. 464 has frameless display returns and a tile walk.
import {M,pi,sin,cos,TAU,rng,tint} from './palette.js'
import {glass} from './display.js'
import {pic,sign,textFit} from './atlas.js'
import {swing} from './doors.js'
import {silver} from './millwork.js'
import {bush} from './garden.js'
import {wall} from './eastMasonry.js'
import {westPair,eyes,atPair,shopDoor,planters460,moonBoard} from './university460Plan.js'

const butter=0xf2e6cb,linen=0xe5d4bb,slate=0x455358,teal=0x34474a
const gold=0xe3a95f,midnight=0x1f3765,white=0xf8f7f2,black=0x202023
const metal=M.METAL,brushed=M.CHROME,sides=[-1,1]
const mint=0x7ac9b3,foam=0x93d4c4,deep=0x344754,cap=2.649

function scroll(q,l,x,h,z,s,r=.067){
 const n=l===2?16:9
 function p(i){
  const t=i/n,a=t*2.817*pi-pi*.5,k=r*(1-t*.932)
  return [x+s*k*cos(a),h+k*sin(a),z]
 }
 for(let i=0;i<n;i++)q.beam(p(i),p(i+1),.013,.021,teal,metal)
}
function ironwork(f,l){
 const q=f.sub(0,0,0,3.137),w=1.203,d=.573
 q.box(0,0,d*.5,w*2,.088,d,slate,metal,l?15:63)
 for(let s of sides){
  const a=q.sub(s*(w-.138),0,s*pi/2)
  a.box(0,-.168,.017,.109,.371,.049,teal,metal)
  a.beam([.006,-.314,0],[s*.398,-.023,0],.046,.035,teal,metal)
  a.beam([0,-.056,0],[s*.541,-.056,0],.053,.053,teal,metal)
  if(l){
   scroll(a,l,s*.092,-.119,.002,-s,.086)
   scroll(a,l,s*.247,-.222,.003,s,.069)
   scroll(a,l,s*.417,-.121,.006,s,.056)
  }
 }
 if(l)for(let i=-17;i<=17;i++)q.box(i*.067,.017,d*.5,.037,.038,d-.037,slate,metal)
 for(let [p,W]of [[q.sub(0,d),w*2],...sides.map(s=>[q.sub(s*w,d*.5,s*pi/2),d])]){
  p.box(0,.927,0,W+.024,.039,.044,teal,metal)
  p.box(0,.099,0,W,.024,.036,slate,metal)
  const n=W>d?16:4
  for(let i=0;i<=n;i++){
   const x=(i/n-.5)*W,w=i%n===0?.026:.016
   p.box(x,.492,0,w,.868,w,teal,metal)
   if(l&&i%4===1){
    p.ball(x,.972,0,.034,teal,metal,.061,.034,5)
    p.box(x,.827,0,.027,.059,.025,teal,metal)
   }
   if(l===2&&i%4===1){
    for(let s of sides){
     const u=x+.065*s
     scroll(p,l,u,.565,.003,s,.058)
     scroll(p,l,u,.382,.002,-s,.058)
     p.beam([x,.384,0],[u,.494,0],.014,.013,teal,metal)
    }
   }
  }
 }
}
function upper(f,t,l){
 const h=t.w*.5,w=.634,b=3.161,T=5.33
 const color=t===eyes?butter:0xf0e1c3
 for(let s of sides){
  const x=s*1.029,c=s>0?0x7b8580:0x66706e
  wall(f,s<0?-h:w,s<0?-w:h,cap+.227,5.775,color)
  const q=f.sub(s*w,-.081,s*pi/2)
  q.front(0,(T+b)*.5,0,.162,T-b,linen,M.STUCCO)
  const door=f.sub(s*.31,-.144)
  door.front(0,(T+b)*.5,0,.635,T-b,c,M.WINDOW,[0,0,1,1])
  for(let u of [-.298,.292])door.box(u,(T+b)*.5,.035,.077,T-b+.013,.062,teal,metal)
  for(let [y,h]of [[b+.063,.15],[b+.988,.069],[T-.049,.103]])door.box(0,y,.038,.549,h,.077,teal,metal)
  if(l){
   door.box(0,(T+b)*.5,.023,.021,T-b,.056,teal,metal)
   for(let y of [b+.554,b+1.42,b+1.758])door.box(0,y,.029,.554,.026,.047,teal,metal)
   door.box(-s*.21,b+.862,.078,.029,.171,.029,silver,brushed)
   f.box(x,b-.039,.031,.059,.123,.076,slate,metal)
  }
 }
 wall(f,-w,w,cap+.227,b,color)
 wall(f,-w,w,T,5.775,color)
 f.box(0,b-.037,-.066,w*2+.084,.074,.273,linen,M.LIMESTONE)
 f.box(0,T+.066,-.051,w*2+.101,.132,.218,linen,M.STUCCO)
 f.box(0,3.037,.021,t.w-.009,.047,.064,linen,M.STUCCO)
 ironwork(f,l)
}
function blades(f,t,l){
 const opt=t===eyes,c=opt?black:midnight,x=opt?-.033:.324,H=opt?2.611:2.593
 const q=f.sub(x,0)
 q.box(0,2.939,.049,.124,.276,.103,black,metal)
 q.box(0,2.869,.514,.039,.031,1.046,black,metal)
 q.ball(0,2.873,1.037,.044,black,metal,.044,.046,7)
 for(let d of [.276,.827])q.pole(0,d,2.771,.094,.008,black,metal)
 q.box(0,H+.063,.538,.046,opt?.245:.33,.858,c,metal)
 if(opt)q.box(0,H-.161,.538,.042,.154,.851,black,metal)
 for(let s of sides){
  const p=q.sub(-s*.027,.538,s*pi/2)
  if(opt){
   sign(p,0,H+.105,0,.827,.117,'Site for Sore Eyes',white,'Fraunces',710,0)
   sign(p,0,H+.005,.001,.668,.058,'Optical Boutique',white,'Fraunces',538,1)
   if(l){
    p.front(0,H-.158,0,.006,.152,white)
    for(let i of sides){
     sign(p,.208*i,H-.129,.002,.382,.054,i<0?'Eye Exams':'Contact Lenses',white,'Fraunces',516,1)
     sign(p,.207*i,H-.186,.003,.311,.034,'Optometry',white,'Sans',456,1)
    }
   }
  }else{
   sign(p,-.137,H+.123,0,.526,.141,'Beautiful',white,'Script',400,0)
   sign(p,.032,H+.006,.001,.724,.114,'Moon Salon',gold,'Fraunces',536,2)
   if(l)sign(p,0,H-.069,0,.671,.042,'Hair    Nails    Wax',white,'Sans',510,4)
  }
 }
}
function surround(f,t,l){
 const a=t.w*.5,w=t.glass,opt=t===eyes,c=opt?butter:0xefe0c2
 const p=opt?.174:.121
 for(let s of sides){
  const v=(a+w)*.5
  wall(f,s<0?-a:w,s<0?-w:a,-.131,cap,c)
  f.sub(s*w,-.116,s*pi/2).front(0,cap*.49,0,.232,cap*1.02,linen,M.STUCCO)
  const x=s*v
  f.box(x,.015,-.094,a-w-.027,.166,.217,linen,M.LIMESTONE)
  f.box(x,cap+.065,-.113,a-w-.015,.126,.233,c,M.STUCCO,55)
 }
 f.box(0,cap+.113,-.124,t.w-.008,.229,.241,c,M.STUCCO)
 f.box(0,cap-.069,-p*.5,2*w,.132,p,opt?slate:0xb29e84,opt?metal:M.STUCCO)
 f.sub(0,-.282,pi).front(0,(t.ceiling-t.y+cap)*.5,0,t.u*2,t.ceiling-t.y-cap+.041,c,M.STUCCO)
 upper(f,t,l)
 blades(f,t,l)
}
function dado(q,l,w){
 const grout=0xb2bcad,h=.517
 q.box(0,h*.5-.003,-.049,w,h+.042,.118,grout,M.STUCCO)
 q.box(0,h+.006,-.055,w+.013,.047,.157,deep,M.GLAZE)
 if(!l)return
 const n=Math.round(w/.123),r=rng(q.x+2*q.z)
 for(let j=0;j<4;j++)for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5),y=.064+j*.127
  const c=!j?deep:(i+j)%2===0?r()>.47?mint:foam:j===2?0x547f7f:0x415662
  q.box(x,y,.015,w/n-.008,.119,.014,tint(c,r.b(.914,1.04)),M.GLAZE,61)
 }
}
function flowers(q,l){
 const R=rng(q.x+460)
 q.box(0,.127,0,1.087,.306,.513,0x202127,M.MATTE,31)
 q.flat(0,.281,0,1.048,.466,0x433629,M.SOIL)
 if(!l)return
 for(let i=0;i<5;i++){
  const x=(i-2)*.201,y=R.b(.308,.465),c=R.pick([0x22523c,0x2f523d,0x434c29])
  bush(q,x,.282,R.b(-.061,.067),.172,y,c,R,l,i%2?0x915792:0xf2b393)
 }
 if(l===2){
  for(let k=0;k<4;k++){
   const x=R.b(-.406,.404),n=6+Math.floor(R()*5)
   let stem=[x,.462,.114]
   for(let j=0;j<n;j++){
    const y=.434-.033*j,v=x+.032*sin(1.944*j),z=.193+.106*(1-Math.exp(-.77*j))
    q.pipe(stem,[v,y,z],.0029,0x657f39,M.MATTE,.0023,4)
    stem=[v,y,z]
    for(let s of sides){
     const p=q.sub(v,z,R.b(-.551,.544),y)
     const a=p.p(0,0,0),b=p.p(.069*s,-.053,.017),e=p.p(.039*s,-.018,.03)
     const c=tint(R.pick([0x77a723,0x92ae32,0x5e8b36]),R.b(.783,1.136))
     for(let k of sides){
      const m=p.p((.028+.021*k)*s,-.029+.017*k,.041)
      p.b.tri(a,m,e,c,M.MATTE,[p.u*s*.234,.72,.64])
      p.b.tri(e,m,b,tint(c,.901),M.MATTE,[p.u*s*.234,.72,.64])
     }
    }
   }
  }
  for(let i=0;i<13;i++){
   const x=R.b(-.427,.427),y=R.b(.491,.62),z=R.b(-.07,.133)
   const c=R.pick([0x875aac,0xeead95,0xefcfba])
   for(let k=0;k<5;k++)q.ball(x+.025*cos(k*TAU/5),y+.024*sin(k*TAU/5),z,.019,c,M.MATTE,.021,.017,5)
   q.ball(x,y,z+.013,.015,gold,M.MATTE,.015,.012,5)
  }
 }
}
const glassesMat=()=>pic('460 glasses mat',232,121,g=>{
 g.fillStyle='#b37744'
 g.fillRect(0,0,232,121)
 const r=rng(461)
 for(let i=0;i<1900;i++){
  g.fillStyle=r.pick(['#ab7143','#be8353','#915933'])
  g.fillRect(r()*232,r()*121,4,2)
 }
 g.strokeStyle='#362928'
 g.lineWidth=6
 for(let x of [73,159]){
  g.beginPath()
  g.arc(x,63,34,0,TAU)
  g.stroke()
 }
 g.beginPath()
 g.moveTo(30,43);g.lineTo(81,44);g.lineTo(117,52);g.lineTo(154,43);g.lineTo(202,43)
 g.stroke()
})
function brand(q,s,w){
 const v=q.sub(0,.007)
 v.front(0,.726,0,w,.329,0x3c3751,M.MATTE)
 if(s>0){
  sign(v,-.419,.733,.006,.354,.156,'Maui Jim',white,'Script',409,0)
  sign(v,.017,.752,.006,.453,.081,'OLIVER PEOPLES',white,'Fraunces',530,1)
  sign(v,.014,.688,.006,.242,.044,'LOS ANGELES',white,'Sans',576,3)
  sign(v,.447,.743,.006,.314,.087,'CÉLINE',white,'Sans',522,6)
  sign(v,.004,2.117,.002,w-.042,.226,'Site for Sore Eyes',deep,'Fraunces',706,0,false,true)
  sign(v,0,2.124,.005,w-.046,.221,'Site for Sore Eyes',white,'Fraunces',698,0,false,true)
 }else{
  for(let [i,t]of ['GUCCI','DITA','TOM FORD'].entries())sign(v,(i-1)*(w-.068)/3,.721,.006,w/3-.044,.112,t,white,i<2?'Fraunces':'Sans',638,2)
  sign(v,.02,2.175,.001,.962,.1,'DESIGNER EYEWEAR',deep,'Narrow',549,1)
  sign(v,.003,2.099,.001,1.043,.101,'CONTACT LENSES',deep,'Narrow',549,1)
  sign(v,.017,2.179,.004,.958,.099,'DESIGNER EYEWEAR',white,'Narrow',544,1)
  sign(v,0,2.103,.004,1.039,.099,'CONTACT LENSES',white,'Narrow',544,1)
 }
}
function optical(f,t,l){
 const c=0x51616b,d=t.inset,w=t.glass,h=t.dw*.5
 const q=shopDoor(f.b,t),y=t.dh
 swing(q,l,null,t.dw,y,0xedece5,silver,1)
 glass(q,0,t.dw-.054,y+.018,cap-.111,-.009,.341)
 sign(q,0,2.369,.006,.287,.092,'460',white,'Sans',554,5)
 f.box(t.dx,.002,-d*.453,t.dw+.103,.043,d+.052,steelColor,brushed)
 if(l)f.flat(t.dx,.008,.291,.988,.463,white,M.SIGN,glassesMat())
 for(let s of sides){
  const x=t.dx+s*(h+.069),v=(s*w+x)*.5,W=Math.abs(s*w-x)
  const a=f.sub(v,-d+.046)
  f.box(x,1.272,-d+.022,.094,2.552,.156,c,metal)
  f.box(s*w,1.269,-d+.02,.078,2.563,.143,c,metal)
  f.box(v,2.516,-d+.021,W+.018,.076,.142,c,metal)
  glass(a,0,W,.536,2.517,0,.379)
  brand(a,s,W)
  dado(a.sub(0,.022),l,W-.011)
 }
 for(let x of planters460)flowers(f.sub(x,.146),l)
}
const steelColor=0xb2af9e

const serviceNotice=()=>pic('464 services',180,104,g=>{
 const cards=['Nails','Facials','Wax']
 g.fillStyle='#f6f4ef';g.fillRect(0,0,180,104)
 for(let i=0;i<3;i++){
  const x=i*59+30,C=['#c37589','#4da9be','#e0ac5a'][i]
  textFit(g,cards[i],x,22,51,17,'Sans',592,C)
  g.fillStyle=C
  if(i===0){
   for(let k=-2;k<=2;k++){
    g.beginPath();g.arc(x+k*9,58+2*k*k,4,0,TAU);g.fill()
   }
  }else{
   g.beginPath();g.arc(x,59,14,0,TAU);g.fill()
   g.fillStyle='#faf2e7';g.fillRect(x-7,57,14,3)
  }
 }
})
function sidewalk(q,l){
 const c=0xe8e3d7
 q.box(0,.987,0,.585,.089,.108,c,M.VINYL)
 for(let s of sides){
  const p=q.sub(0,0,s===1?0:pi)
  for(let j of sides)p.beam([j*.26,.017,.271],[j*.26,.949,.033],.052,.046,c,M.VINYL)
  const v=(x,y)=>p.p(x,y,.295-y*.253)
  p.b.quad(v(-.237,.151),v(.237,.151),v(.237,.949),v(-.237,.949),white,M.MATTE)
  if(!l)continue
  const ad=pic('464 board',174,288,(g,w,h)=>{
   const red='#b5453c',blue='#17294e'
   g.fillStyle='#fff7eb';g.fillRect(0,0,w,h)
   textFit(g,'Beautiful',75,44,132,38,'Script',400,blue)
   textFit(g,'Moon Salon',87,76,159,23,'Fraunces',606,blue)
   for(let [i,t]of ['Manicure','Pedicure','Nails • Wax','Facials'].entries())textFit(g,t,87,119+i*29,149,19,'Sans',566,red)
   g.fillStyle=red;g.fillRect(8,235,w-16,43)
   textFit(g,'WALK IN',87,255,137,25,'Narrow',713,'#ffffff',2)
  })
  const u=(x,y)=>p.p(x,y,.3-y*.253)
  p.b.quad(u(-.236,.153),u(.236,.153),u(.236,.943),u(-.236,.943),white,M.SIGN,[-p.v*.97,.243,p.u*.97],ad)
 }
}
function salon(f,t,l){
 const w=t.glass,h=t.dw*.5,d=t.inset,y=t.dh
 const q=shopDoor(f.b,t)
 swing(q,l,null,t.dw,y,0x57666d,silver,1)
 glass(q,0,t.dw-.041,y+.031,cap-.074,0,.31)
 sign(q,0,2.389,.005,.591,.198,'464',white,'Sans',758,9)
 f.box(0,-.022,-d*.5,2*w,.044,d+.02,0x8f806e,M.TRAVERTINE,31)
 f.flat(t.dx,.006,-d+.422,.935,.536,0xc3864d,M.FABRIC)
 f.box(0,cap-.021,-d*.5,2*w+.054,.098,d+.186,butter,M.STUCCO,32)
 f.pole(t.dx,-d+.421,cap-.095,.031,.116,0xffeaca,M.GLOW,.116,18)
 for(let s of sides){
  const start=.921,end=t.dx+s*h
  const u=(start+w)*.5*s,W=w-start
  const a=f.sub(u,-.121)
  const A=Math.atan2(s*(d-.121),start-s*end)
  const r=f.sub((s*start+end)*.5,-(d+.121)*.5,A)
  const D=Math.hypot(d-.121,start-s*end)
  for(let [p,L,coat]of [[a,W,.397],[r,D,.296]]){
   glass(p,0,L,.513,cap-.093,0,coat)
   p.box(0,cap-.113,0,L+.006,.047,.071,black,metal)
   dado(p,l,L-.003)
  }
  f.box(s*start,1.527,-.117,.017,2.043,.019,steelColor,brushed)
  f.box(s*w,1.285,-.118,.034,2.559,.055,black,metal)
  q.box(s*(h+.015),1.288,.046,.079,2.576,.046,slate,metal)
  if(s<0){
   sign(a,0,1.897,-.041,.649,.194,'Massage',0xff4b24,'Narrow',613,3,true,true)
   if(l){
    sign(a,0,2.277,.019,W-.054,.109,'Hair • Skin • Nails',white,'Sans',423,0)
    a.box(.074,.665,-.099,.615,.234,.029,white,M.MATTE)
    sign(a,.074,.665,-.079,.611,.228,serviceNotice())
   }
  }else{
   a.box(-.061,2.243,-.059,.508,.223,.022,0x272834,M.MATTE)
   a.ring(-.061,2.243,-.042,.225,.086,.008,0x286cff,M.GLOW,22,0,TAU)
   sign(a,-.061,2.243,-.037,.342,.125,'OPEN',0xff285a,'Sans',742,2,true)
  }
 }
 sidewalk(moonBoard(f),l)
}
export function pairStreet(b,l){
 for(let t of westPair){
  const f=atPair(b,t)
  surround(f,t,l)
  if(t===eyes)optical(f,t,l)
  else salon(f,t,l)
 }
}
