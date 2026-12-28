// Six shallow arches and a row of recessed sashes, then the high return
// and long pink double doors immediately before the President Hotel.
import {M,pi,TAU,tint,rng} from './palette.js'
import {glass} from './display.js'
import {sign,pic,textFit} from './atlas.js'
import {wall} from './eastMasonry.js'
import {swing} from './doors.js'
import {silver} from './millwork.js'
import {atPair,shopDoor} from './university460Plan.js'
import {tailor,gv,phone,stairs470,finalShops,windows468} from './university468Plan.js'

const sides=[-1,1],plaster=0xeee1c9,butter=0xf5e7cb,pink=0xc07564,cap=2.532
const ivory=0xf2e4d4,redwood=0x9f5c3e,cream=0xefe4d3,iron=0x302f2d
const slate=0x35383b,black=0x191b1e,teal=0x2b676e,brass=0xba945c,chestnut=0x704331
const metal=M.METAL,stone=M.LIMESTONE,wood=M.MAPLE,dark=0x3f352e,white=0xfcf7ef
function sash(q,l,i){
 const a=.451,b=3.904,h=1.52,H=b+h,top=6.128
 const w=(gv.x+gv.w*.5-tailor.x+tailor.w*.5)/12
 const tan=0xe5d0b4,c=[0x878581,0x7f817e,0x666867,0x929089,0x777672,0x87847a][i]
 wall(q,-w,w,cap,b,plaster)
 wall(q,-w,w,H,top,plaster)
 q.box(0,b-.041,-.066,.998,.082,.211,tan,stone)
 q.box(0,H+.059,-.066,1.008,.118,.217,plaster,M.STUCCO)
 for(let s of sides){
  wall(q,s<0?-w:a,s<0?-a:w,b,H,plaster)
  const r=q.sub(s*a,-.092,s*pi/2)
  r.front(0,b+h*.5,0,.184,h,tan,M.STUCCO)
 }
 const r=q.sub(0,-.161)
 r.front(0,b+h*.5,0,a*2,h,c,M.WINDOW,[0,0,1,1])
 for(let s of sides){
  r.box(s*(a-.024),b+h*.5,.023,.063,h,.075,chestnut,wood)
  r.box(0,b+h*(s+1)*.5,.021,a*2,.062,.079,chestnut,wood)
 }
 if(l){
  r.box(0,b+h*.5,.017,.031,h,.062,redwood,wood)
  for(let y of [.421,.877,1.251])r.box(0,b+y,.014,a*2-.063,.027,.053,redwood,wood)
  if(i===1){
   // The pale blind at an angle against the second upper sash.
   r.front(0,H-.474,.008,a*2-.088,.96,0xbba084,M.BLINDS)
  }
  for(let s of i===0?sides:[1]){
   const a=s*w
   q.box(a,5.571,.052,.229,.075,.167,plaster,M.STUCCO)
   q.box(a,5.637,.046,.31,.047,.136,butter,M.STUCCO)
  }
 }
 // A moulded plaster course follows the intrados. Each segment has its
 // own projection so shadow catches both the crest and the underside.
 const W=w-.073,spring=3.031,rise=.257,N=l===2?19:10
 const point=(k,dy,z)=>q.p((2*k/N-1)*W,spring+4*rise*(k/N)*(1-k/N)+dy,z)
 for(let j=0;j<N;j++){
  const a=point(j,0,.054),b=point(j+1,0,.054),c=point(j,.111,.054),d=point(j+1,.111,.054)
  q.b.quad(a,b,d,c,butter,M.STUCCO)
  q.b.quad(point(j,0,0),point(j+1,0,0),b,a,0xddc29c,stone)
  q.b.quad(c,d,point(j+1,.111,0),point(j,.111,0),plaster,M.STUCCO)
 }
 for(let s of sides){
  q.box(s*(w-.046),spring+.016,.045,.09,.139,.088,0xe1cdb5,stone)
  q.box(s*(w-.05),spring+.113,.054,.099,.052,.112,butter,M.STUCCO)
 }
}
function course(b,l){
 const x=tailor.x-tailor.w*.5,X=gv.x+gv.w*.5,w=X-x
 const f=atPair(b,{...tailor,x:(x+X)*.5})
 for(let i=0;i<6;i++)sash(f.sub((i-2.5)*w/6,0),l,i)
 f.box(0,3.393,.036,w-.004,.08,.139,0xddcba6,stone,29)
 f.box(0,3.467,.079,w+.031,.078,.188,butter,stone)
 f.box(0,3.53,.041,w-.018,.057,.122,0xe9d8b8,stone)
}
function relief(q,l){
 // Small decorative finials stand proud of the gable above the bracket.
 const e=0xcbbc9d
 q.box(0,.003,.039,.048,.253,.092,e,stone)
 q.ball(0,.054,.097,.064,0xd7c1aa,stone,.092,.057,8)
 if(!l)return
 for(let s of sides){
  q.pipe([0,-.004,.062],[s*.094,.089,.07],.017,e,stone,.027,7)
  q.ball(s*.084,.087,.077,.027,0xdac3a6,stone,.046,.029,7)
 }
 q.ball(0,.164,.081,.027,e,stone,.051,.029,7)
}
function balcony(p,l){
 const f=p.sub(0,0,0,3.247),W=1.795,c=0x352d29
 f.box(0,-.063,.243,2*W,.134,.518,0xd8c2ab,stone)
 f.box(0,.013,.263,2*W+.097,.077,.564,ivory,stone)
 f.box(0,.052,.266,2*W+.049,.051,.516,0xe4d8c6,stone)
 for(let x of [-1.548,-.008,1.519]){
  f.box(x,-.22,.101,.198,.258,.236,cream,stone)
  f.box(x,-.163,.133,.236,.123,.314,ivory,stone)
  if(l){
   f.box(x,-.116,.178,.316,.071,.403,0xe2d0bd,stone)
   f.box(x,-.284,.054,.166,.093,.214,0xd3bda6,stone)
  }
 }
 for(let [r,w,N]of [[f.sub(0,.493),3.472,21],
  ...sides.map(s=>[f.sub(s*1.736,.248,s*pi/2),.491,3])]){
  for(let y of [.151,.936]){
   r.box(0,y,0,w+.028,.023,.024,c,metal)
  }
  for(let i=0;i<=N;i++){
   const x=w*(i/N-.5),post=(i%7===0||i===N)
   const t=post?.024:.016
   if(!l||post){
    r.box(x,.502,.002,t,.886,t,c,metal)
    if(l)r.ball(x,.984,0,.024,c,metal,.054,.025,6)
    continue
   }
   // Alternating narrow basket spindles, swelling at a sloping waist.
   const u=.404+(i%2)*.221,R=.056
   for(let s of sides){
    const a=[x,.837,.002],h=[x+s*R,u,.002]
    r.beam([x,.157,.002],h,.011,.012,c,metal)
    r.beam(h,a,.012,.012,c,metal)
    if(l===2)r.ring(x+s*.039,.884,.003,.027,.044,.01,c,metal,10,0,TAU)
   }
   r.box(x,.897,0,.017,.102,.017,c,metal)
  }
 }
}
function french(p,l){
 const w=phone.w/2,Y=7.272-phone.y,peak=8.121-phone.y,b=3.272,h=2.403,a=.607,X=.818
 wall(p,-w,w,cap,b,ivory)
 wall(p,-w,w,b+h,Y,ivory)
 wall(p,-X+a,X-a,b,b+h,ivory)
 p.b.tri(p.p(-w,Y,0),p.p(w,Y,0),p.p(0,peak,0),ivory,M.STUCCO)
 for(let s of sides){
  wall(p,s<0?-w:X+a,s<0?-X-a:w,b,b+h,ivory)
  const q=p.sub(X*s,0)
  q.box(0,b+h+.034,-.019,2*a+.143,.117,.195,0xe4d1b6,stone)
  q.box(0,b+h+.117,.009,2*a+.212,.052,.202,ivory,stone)
  for(let i of sides){
   const d=q.sub(a*i,-.084,i*pi/2)
   d.front(0,b+h*.5,0,.168,h,0xe3d3bb,M.STUCCO)
   const u=q.sub(a*.5*i,-.142)
   u.front(0,b+h*.5,0,a,h,s<0?0x706258:0x5d5754,M.WINDOW,[0,0,1,1])
   for(let v of sides)u.box(v*(a*.5-.041),b+h*.5,.038,.08,h+.017,.095,pink,wood)
   u.box(0,b+.116,.041,a,.219,.113,pink,wood)
   u.box(0,b+h-.047,.039,a,.099,.101,pink,wood)
   if(l){
    const c=tint(pink,.874)
    for(let k=1;k<=4;k++){
     u.box(0,b+.222+k*.412,.036,a-.136,.037,.059,pink,wood)
    }
    u.box(-i*.168,b+1.096,.095,.041,.181,.035,c,wood)
    u.ball(-i*.17,b+1.127,.134,.033,brass,M.CHROME,.033,.052,7)
    for(let j of sides)u.box(j*.241,b+h*.5,.091,.022,h-.022,.019,c,wood)
   }
  }
 }
 for(let x of [-1.641,0,1.641])relief(p.sub(x,.003,0,5.836),l)
 balcony(p,l)
}

function tileBand(q,l,w,s){
 const r=rng(q.x*31+q.z),grout=0xc0aa92
 q.box(0,.234,-.044,w,.511,.101,grout,M.STUCCO)
 q.box(0,.492,-.039,w+.018,.038,.126,0x311d18,M.GLAZE)
 if(!l)return
 const n=Math.round(w/.12)
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  for(let j=0;j<4;j++){
   const y=.059+j*.12
   const c=j===3&&((i+1-s)%4===0)?teal:r.pick([0x7c3423,0x833921,0x95472c,0x904831])
   q.box(x,y,.009,w/n-.006,.114,.013,tint(c,r.b(.93,1.093)),M.GLAZE,29)
  }
 }
}
function stair(b,l){
 const f=atPair(b,stairs470)
 const w=stairs470.w*.5,d=stairs470.d,a=w-.055,q=f.sub(0,-d)
 f.box(0,-.034,-d*.5,2*w,.071,d+.031,0x8e7c72,M.TRAVERTINE,31)
 f.box(0,cap+.006,-d*.5,2*w,.073,d+.132,plaster,M.STUCCO,32)
 f.box(0,cap-.036,-.437,.169,.019,.176,0xffe3ab,M.GLOW)
 for(let s of sides){
  wall(f,s<0?-w:a,s<0?-a:w,-.126,cap,plaster)
  const r=f.sub(s*a,-1.638,s*pi/2)
  r.front(0,cap*.5,0,3.276,cap,0xe2d3b7,M.STUCCO)
  q.box(s*(a-.087),cap*.5,-.013,.164,cap,.197,chestnut,wood,31)
 }
 q.box(0,.088,.021,.879,.179,.093,redwood,wood)
 q.box(0,2.127,.013,.886,.173,.114,chestnut,wood)
 q.box(0,2.43,.019,.91,.117,.126,chestnut,wood)
 q.box(0,2.267,-.008,1.01,.386,.054,0x403332,wood,29)
 sign(q,0,2.305,.025,.543,.148,'470',0xfaebbc,'Fraunces',548,9)
 glass(q,0,.867,.171,2.113,0,.638)
 if(l){
  for(let s of sides)q.box(s*.398,1.134,.039,.066,1.879,.092,redwood,wood)
  q.box(-.347,1.063,.093,.066,.262,.042,brass,M.CHROME)
  q.pipe([-.351,.979,.154],[-.347,1.168,.153],.021,brass,M.CHROME)
  for(let y of [.987,1.163])q.pipe([-.348,y,.093],[-.349,y,.151],.018,brass,M.CHROME)
  for(let i=0;i<13;i++){
   q.box(0,.168*(i+.5),-.427-i*.251,2*a,.164,.253,0x73563e,M.MAPLE,17)
   q.box(0,.168*i+.161,-.298-i*.251,2*a,.023,.079,0x8f7961,M.METAL)
  }
  q.beam([a-.061,.888,-.454],[a-.061,2.776,-3.199],.061,.059,redwood,wood)
 }
 q.front(0,1.427,-3.504,1.317,2.959,dark)
 const t=f.sub(-a,-.489,-pi/2)
 t.box(0,1.51,.019,.339,.42,.046,0x36373a,metal)
 if(l){
  sign(t,0,1.636,.044,.286,.092,'470',brass,'Fraunces',534,11)
  sign(t,0,1.548,.044,.297,.038,'UNIVERSITY',brass,'Sans',627,4)
  for(let i=0;i<3;i++)t.box(0,1.467-.042*i,.044,.264,.009,.006,0x807467,metal)
 }
}
const gvMark=()=>pic('472 script',362,154,(c,w,h)=>{
 c.strokeStyle='#1c1816';c.lineWidth=8;c.lineJoin='round';c.lineCap='round'
 c.beginPath()
 c.moveTo(148,34);c.bezierCurveTo(144,5,76,56,73,101)
 c.bezierCurveTo(69,132,110,120,137,82)
 c.moveTo(111,87);c.lineTo(143,75);c.lineTo(130,125)
 c.stroke()
 c.beginPath();c.moveTo(198,28);c.bezierCurveTo(204,50,219,83,221,121)
 c.bezierCurveTo(239,84,258,43,286,23);c.stroke()
 c.fillStyle='#1c1816'
 for(let x of [164,275]){c.beginPath();c.arc(x,116,6,0,TAU);c.fill()}
})
function blade(f,l){
 const x=-1.811,c=0x231f1b
 const h=2.506,p=f.sub(x,0),y=h+.315
 p.box(0,y+.04,.034,.066,.273,.08,c,metal)
 p.pipe([0,y,.029],[0,y,.929],.016,c,metal)
 p.pipe([0,y+.147,.039],[0,y,.901],.008,c,metal)
 p.ball(0,y,.936,.031,c,metal,.031,.045,7)
 for(let z of [.196,.778])p.pole(0,z,h+.147,.171,.009,c,metal)
 p.box(0,h,.489,.054,.338,.747,c,metal)
 for(let s of sides){
  const q=p.sub(-s*.032,.489,s*pi/2)
  q.front(0,h,0,.711,.304,0xf3e9d5)
  sign(q,0,h,.003,.678,.271,gvMark())
 }
 const a=f.sub(0,.025)
 a.box(0,2.682,.017,.619,.243,.052,c,metal)
 a.front(0,2.682,.047,.587,.214,0xf9f0de)
 sign(a,0,2.682,.051,.516,.204,gvMark())
}
function openPanel(q,x,y,w,c){
 q.box(x,y,-.091,w,.272,.032,black,metal)
 q.ring(x,y,-.074,w*.44,.094,.011,c,M.GLOW,29,0,TAU)
 sign(q,x,y,-.069,w*.683,.147,'OPEN',0xfc4028,'Sans',700,6,true,true)
}
function eliteWindow(q,s,l){
 if(s>0)return
 openPanel(q,-.261,1.952,.703,0x447ae8)
 sign(q,-.008,2.329,.008,1.371,.16,'TAILORING',0xf4e6d4,'Fraunces',663,9)
 if(!l)return
 q.box(-.468,.863,-.036,.413,.584,.014,0xe9dcca,M.MATTE)
 q.front(-.468,1.072,-.026,.397,.104,0x6a2933)
 sign(q,-.468,1.072,-.022,.341,.071,'ALTERATIONS',white,'Narrow',749,5)
 for(let [i,label]of ['Shirts','Linens','Leather','Silk'].entries())
  sign(q,-.468,.944-i*.093,-.026,.342,.053,label,0x553333,'Fraunces',569,9)
 q.box(.315,.635,-.088,.391,.225,.042,0x274031,metal)
 sign(q,.315,.685,-.062,.347,.082,'GREEN',0xb9df8f,'Narrow',715,4)
 sign(q,.315,.596,-.062,.364,.073,'CLEANING',cream,'Narrow',663,4)
}
const cellSign=()=>pic('476 side LEDs',92,404,(c,w,h)=>{
 c.fillStyle='#151824';c.fillRect(0,0,w,h)
 textFit(c,'iPad',46,39,76,33,'Narrow',690,'#769ff4')
 textFit(c,'Phone',46,86,82,31,'Narrow',690,'#fffacd')
 textFit(c,'Laptop',46,132,81,26,'Narrow',683,'#84bae6')
 for(let [i,s]of [...'REPAIR'].entries()){
  textFit(c,s,46,181+i*38,67,27,'Sans',633,'#eeeade')
 }
})
function devices(q,s,l){
 const c=s<0?0x37c4ef:0x7ddeb3
 if(s<0){
  const a=q.sub(-.742,.216)
  a.box(0,1.632,.112,.282,1.178,.098,black,metal)
  sign(a,0,1.632,.167,.268,1.16,cellSign(),white,'Sans',620,0,true)
  const w=.663
  q.box(.023,1.661,-.094,w,.253,.047,black,metal)
  q.box(.023,1.302,-.086,w,.329,.041,black,metal)
  sign(q,.023,1.661,-.068,w*.957,.174,'UNLOCK',0xfcd644,'Narrow',786,2,true,true)
  sign(q,.023,1.385,-.059,w*.927,.161,'CELL',c,'Narrow',792,2,true)
  sign(q,.023,1.217,-.06,w*.938,.153,'PHONE',0xffb936,'Narrow',792,1,true,true)
  q.box(.024,.943,-.071,w,.311,.033,0xeff7ff,M.VINYL)
  sign(q,.023,1.007,-.052,w*.968,.128,'DATA',0x325c98,'Narrow',619,4)
  sign(q,.023,.881,-.052,w*.977,.099,'RECOVERY',0x1d4862,'Narrow',681,2)
  return
 }
 openPanel(q,0,2.169,.559,0x4199d7)
 q.box(-.003,1.694,-.062,.626,.282,.076,black,metal)
 sign(q,0,1.698,-.018,.597,.174,'REPAIR',0x38e88d,'Sans',669,0,true,true)
 if(!l)return
 q.box(0,.892,-.071,.553,.513,.042,0xfaf3ed,M.VINYL)
 q.front(0,1.013,-.048,.523,.217,0xd86228)
 sign(q,.019,1.062,-.042,.524,.083,'PHONE',white,'Narrow',656,7)
 sign(q,.015,.966,-.042,.521,.071,'COMPUTER',white,'Narrow',700,3)
 sign(q,0,.803,-.043,.512,.138,'FIX',0x1a395f,'Narrow',611,12)
 sign(q,0,.687,-.043,.505,.072,'WHILE YOU WAIT',0x343442,'Narrow',664,3)
}
function vestibule(f,t,l){
 const v=shopDoor(f.b,t),c=t===tailor?0x65422e:t===gv?0x985a3a:0x613b2d
 const h=t.dh,w=t.glass,d=t.inset,H=cap-.066
 swing(v,l,null,t.dw,h,c,t===phone?silver:brass,t.hinge)
 glass(v,0,t.dw-.039,h+.037,H,0,.29)
 sign(v,0,(h+H)*.5,.014,.374,.112,String(t.number),white,'Sans',547,12)
 f.box(0,-.052,-d*.5,2*w,.103,d+.021,0x827669,M.TRAVERTINE,31)
 f.box(0,cap-.011,-d*.5,2*w+.078,.08,d+.109,ivory,M.STUCCO,32)
 f.pole(t.dx,-d*.548,cap-.077,.024,.093,0xffe6b9,M.GLOW,.089,16)
 if(l){
  const r=rng(t.x)
  const W=2*w/7,D=d/4
  for(let i=-3;i<=3;i++)for(let j=0;j<4;j++){
   f.flat(W*i,.001,-D*(j+.5),W-.006,D-.006,tint(0x6a5b50,r.b(.893,1.154)),M.TRAVERTINE)
  }
 }
 for(let s of sides){
  const {inner,x,wall,corner,faceWidth:W,length,d:start,a}=windows468(t,s)
  if(wall){
   f.sub(x,-d*.5,pi/2).front(0,H*.5,.001,d,H,cream,M.STUCCO)
   continue
  }
  const r=f.sub((x+corner)*.5,-start)
  const q=f.sub((corner+inner)*.5,-(start+d)*.5,a)
  for(let [u,B]of [[q,length],[r,W]]){
   glass(u,0,B,.502,H,0,u===q?.302:.365)
   u.box(0,H-.017,0,B+.018,.039,.042,black,metal)
   tileBand(u,l,B-.008,s)
  }
  f.box(x,1.427,-start,.038,2.053,.068,black,metal)
  f.box(corner,1.472,-start,.019,1.95,.019,black,metal)
  v.box(s*(t.dw*.5+.032),1.206,-.013,.088,2.465,.154,c,wood,31)
  if(t===tailor)eliteWindow(r,s,l)
  if(t===phone)devices(r,s,l)
  if(l&&t===gv&&s<0){
   r.box(.264,1.639,-.011,.116,.289,.013,white,M.MATTE)
   for(let i=0;i<6;i++)r.front(.264,1.727-.029*i,.003,.096,.004,0x655747)
  }
 }
}
function shopOpening(f,t,l){
 const a=t.w*.5,w=t.glass
 const c=t===phone?ivory:plaster,d=t===gv?.188:.167
 for(let s of sides){
  wall(f,s<0?-a:w,s<0?-w:a,-.154,cap,c)
  f.sub(s*w,-d*.5,s*pi/2).front(0,cap*.5,0,d,cap,cream,M.STUCCO)
  f.sub(s*(a+w)*.5,-d-.008,pi).front(0,cap*.511,0,a-w+.022,cap*1.028,cream,M.STUCCO)
 }
 const H=t.ceiling-t.y
 f.sub(0,-.164,pi).front(0,(H+cap-.059)*.5,0,t.u*2,H-cap+.13,cream,M.STUCCO)
 f.box(0,cap-.018,-.061,2*w+.032,.046,.147,c,M.STUCCO)
 if(t===tailor){
  sign(f,0,2.657,.029,2.032,.216,'ELITE CLEANERS',0x392720,'Fraunces',589,4,false,true)
 }else if(t===gv)blade(f,l)
 else{
  const x=-.039
  f.box(x,2.707,.043,1.543,.221,.054,0x29282a,metal)
  sign(f,x,2.707,.078,1.426,.198,'CaliPhonia',0xff8c3a,'Sans',703,0,true,true)
 }
 vestibule(f,t,l)
}
export function varsityShops(b,l){
 course(b,l)
 french(atPair(b,phone),l)
 stair(b,l)
 for(let t of finalShops)shopOpening(atPair(b,t),t,l)
}
