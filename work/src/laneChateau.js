import {Frame} from './mesh.js'
import {abs,pi,TAU,cos,sin,atan2,hypot,min,max,round,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {pane,door} from './millwork.js'
import {pots,bush,tuft} from './garden.js'
import {arcade} from './ramona.js'
import {lantern} from './laneDetails.js'

import {bench} from './props.js'
// Laning Chateau, former Staller Court. Five storeys arranged in an L,
// with the tower tucked behind its inner corner and the main door set
// diagonally to the public forecourt.
const adobe=0xd7b998,quoins=0xd4b28d,warm=0xe2c6a3,trim=0xe6cca5
const rose=0xae8761,mullion=0x685f51,lead=0x465650,forge=0x4e5d53
const cream=0xf4e3b4,patina=0xbcc093,copper=0xafa16a
const sepia=0x4b372a,deep=0x382e22,roof=0xa65437
const y1=3.542,dY=3.145,lip=16.28
const x0=218.844,x1=233.023,x2=247.246,z0=243.016,z1=257.539,z2=269.552
const cx=239.437,cz=264.091
const benches=[[237.126,262.469,2.31],[241.129,261.805,.784]]
function bead(f,w,y,c=trim){
 f.box(0,y,.043,w,.187,.231,c,M.STONE)
 f.box(0,y+.104,.074,w+.139,.069,.317,tint(c,1.048),M.STONE)
 f.box(0,y-.127,.029,w-.048,.086,.142,tint(c,.869),M.STONE)
}
function doubleHung(f,l,w,b,t,n=2,arched=false,trim=lead){
 let y=(t+b)/2
 if(!l){
  f.front(0,y,.057,w+.097,t-b+.116,0xb39472,M.STONE)
  f.front(0,y,.064,w,t-b,0x786e5d,M.GLASS)
  if(n>1)f.front(0,y,.071,.061,t-b,trim,M.METAL)
  f.front(0,b+.718*(t-b),.073,w,.055,trim,M.METAL)
  return
 }
 f.box(0,y,.021,w+.133,t-b+.166,.115,0xa48668,M.STONE)
 pane(f,0,w,b,t-(arched?w*.48:0),n,trim,23,l,.074,b+.716*(t-b),.042,0x979e9a)
 if(arched){
  f.arch(0,b,.079,w,t-b,0x514c45,M.GLASS)
  f.ring(0,t-w/2,.128,w/2,w/2,.081,warm,M.STONE,14)
 }
 f.box(0,b-.014,.082,w+.282,.092,.292,0xcbad87,M.STONE,29)
 if(!arched){
  f.box(0,t+.054,.061,w+.149,.078,.161,trim===lead?warm:adobe,M.STONE,29)
  if(l===2)for(let j=0;j<n;j++){
   f.front(((j+.5)/n-.5)*w,b+.862*(t-b),.137,.018,(t-b)*.273,trim,M.METAL)
  }
 }
}
function pierCap(f,l,y,r=.156){
 f.box(0,y+.246,0,r*2,.489,r*2,warm,M.STONE)
 f.pole(0,0,y+.458,.176,r*1.428,trim,M.STONE,r,8)
 f.pole(0,0,y+.633,.117,r*1.171,warm,M.STONE,r*1.636,8)
 f.pole(0,0,y+.747,.153,r*1.637,trim,M.STONE,r*.987,8)
 f.pole(0,0,y+.901,.183,r*.953,warm,M.STONE,r*.479,8)
 if(l)f.ball(0,y+1.116,0,r*.575,warm,M.STONE,r*.744,r*.557,6)
}
function twisted(q,l,h,s=1,r=.136){
 // Barley-twist pair at the inner jambs.
 q.pole(0,0,.381,h-.494,r*.861,quoins,M.STONE,r*.927,9)
 if(l===2)for(let j=0;j<4;j++){
  let a=j*pi/2,n=l===2?43:17
  const p=i=>[sin(a+s*4*pi*i/n)*r*.792,.474+(h-.671)*i/n,cos(a+s*4*pi*i/n)*r*.792]
  for(let i=0;i<n;i++)q.pipe(p(i),p(i+1),r*.271,j%2?trim:warm,M.STONE,r*.271,4,false)
 }
 q.box(0,.255,0,r*2.737,.453,r*2.775,warm,M.STONE)
 q.box(0,.489,0,r*2.969,.087,r*3.061,trim,M.STONE)
 q.box(0,h-.092,0,r*2.532,.167,r*2.533,trim,M.STONE)
 q.box(0,h+.032,0,r*3.028,.108,r*3.128,warm,M.STONE)
 if(l)for(let x of [-1,1])q.ball(x*r*.937,h-.142,r*.928,r*.532,warm,M.STONE,r*.821,r*.571,6)
}
function lancet(f,w,b,t,z,c,l,drawDoor=true){
 let r=w/2,h=t-b
 const shape=[[1,0],[1,.738],[.877,.752],[.822,.782],[.72,.808],[.632,.836],[.449,.918],[.302,.96],[.147,.984],[0,1]]
 let first=(j,s,k)=>[s*(shape[j][0]*(r+.077*k)),b+shape[j][1]*(h+.118*k),z+k*.063]
 for(let s of [-1,1]){
  for(let j=1;j<shape.length;j++){
   let a=first(j-1,s,0),b=first(j,s,0)
   if(drawDoor){
    f.b.quad(f.p(...a),f.p(...b),f.p(0,b[1],b[2]),f.p(0,a[1],a[2]),deep,M.PLANK)
   }
   for(let k=0;k<3;k++)if(l||k===0){
    f.beam(first(j-1,s,k),first(j,s,k),k===1?.061:.116,.211,k===1?quoins:c,M.STONE)
   }
  }
 }
}
function bayRail(q,w,y,l){
 q.box(0,y+.005,.114,w+.073,.113,.331,warm,M.STONE)
 q.box(0,y+.658,.194,w,.055,.041,forge,M.METAL)
 if(!l)return
 let n=round(w/.167)
 for(let i=0;i<=n;i++)q.box(w*(i/n-.5),y+.327,.184,.019,.688,.024,forge,M.METAL)
 if(l===2)for(let h of [.112,.565])q.box(0,y+h,.198,w,.016,.027,forge,M.METAL)
}
function cant(f,l,scale=1){
 let w=1.376*scale,t=.751*scale,p=.927*scale
 f.box(0,10.123,.299,1.319*scale,13.717,.588,adobe,M.STUCCO)
 let bays=[[f.sub(0,p),w]]
 for(let s of [-1,1])bays.push([f.sub(s*(w+t)/2,p*.5,-s*atan2(p,t)),hypot(p,t)])
 for(let [q,a] of bays){
  q.front(0,10.381,0,a+.011,14.011,adobe,M.STUCCO)
  bead(q,a+.017,y1-.086)
  for(let j=0;j<4;j++){
   let y=y1+j*dY
   doubleHung(q,l,a*.879,y+.787,y+2.678,j||a<1.25?1:2)
   if(l&&q===bays[0][0])bayRail(q,a-.111,y+.102,l)
  }
  q.box(0,3.334,-.144,a,.133,.359,warm,M.STONE)
 }
 f.box(0,3.323,.424,2.062*scale,.124,.906,quoins,M.STONE)
 for(let s of [-1,1]){
  f.beam([s*w/2,3.246,p],[s*(w/2+t),3.246,0],.206,.131,trim,M.STONE)
  f.box(w/2*s,10.182,p,.119,13.733,.113,warm,M.STONE,29)
 }
 f.box(0,16.85,.394,1.489*scale,.636,1.036*scale,adobe,M.STUCCO)
 f.arch(0,16.299,.973*scale,2.023*scale,1.52,warm,M.STUCCO)
 f.ring(0,16.829,.99*scale,1.005*scale,.992,.127,trim,M.STONE,18)
 if(l){
  f.disk(0,17.073,1.008*scale,.331,.326,quoins,M.STONE)
  f.ring(0,17.073,1.022*scale,.255,.251,.063,warm,M.STONE,14,0,TAU)
 }
}
function escape(f,l,gilman=false){
 const metal=0x436051,stair=0x536957,w=5.298
 for(let j=0;j<4;j++){
  let y=y1+j*dY
  for(let x of [-2.073,0,2.073]){
   if(!j&&x===0&&!gilman)continue
   doubleHung(f.sub(x,0),l,gilman&&x===0?.907:1.237,y+.136,y+2.742,2,gilman&&x===0)
   if(j===3)bead(f.sub(x,.103),1.456,y+2.869)
  }
  if(!j)f.box(0,y+1.45,.024,.318,.381,.08,mullion,M.METAL)
  for(let x of [-1,1]){
   f.box(0,y+.011,.666+x*.581,w,.079,.065,metal,M.METAL)
   f.box(0,y+.908,.666+x*.581,w,.047,.053,metal,M.METAL)
   for(let z of [.118,1.239])f.box(x*w/2,y+.482,z,.047,1.018,.055,metal,M.METAL)
   f.box(x*w/2,y+.928,.662,.048,.052,1.201,metal,M.METAL)
   if(l===2)for(let i=1;i<=7;i++)f.box(x*w/2,y+.465,.134*i+.11,.021,.935,.025,metal,M.METAL,13)
  }
  if(l===2){
   for(let i=0;i<=32;i++){
    let x=(i/32-.5)*w
    f.box(x,y+.468,1.232,.019,.897,.021,metal,M.METAL,13)
    if(i<9||i>24||j===0)f.box(x,y,.677,.042,.047,1.219,metal,M.METAL)
   }
   for(let s of [-1,1]){
    f.beam([s*2.373,y-.771,.054],[s*2.373,y-.026,1.233],.061,.068,metal,M.METAL)
    f.box(s*1.102,y+.455,1.226,.051,.968,.054,metal,M.METAL)
   }
  }
  if(j===3)continue
  for(let z of [.332,1.027]){
   f.beam([-1.184,y,z],[1.158,y+dY,z],.121,.068,stair,M.METAL)
   f.beam([-1.184,y+.846,z],[1.158,y+dY+.846,z],.047,.033,metal,M.METAL)
  }
  if(l)for(let i=1;i<=16;i++)f.box(-1.173+i*.146,y+i*dY/16,.679,.189,.043,.741,stair,M.METAL)
 }
 for(let s of [-1,1]){
  f.box(s*.392,15.719,.639,.055,5.214,.061,stair,M.METAL)
  f.ring(s*.391,18.312,.638,.31,.362,.047,metal,M.METAL,11)
 }
 if(l)for(let i=0;i<17;i++)f.box(0,13.322+i*.297,.634,.801,.032,.041,metal,M.METAL)
}
function base(q,w,l){
 if(!l){q.front(0,1.673,.016,w,3.356,quoins,M.LIMESTONE);return}
 let R=rng(q.x*2+q.z*7)
 for(let j=0;j<6;j++){
  let y=.349+j*.532
  q.front(0,y,.015,w,.548,0xa18866,M.STONE)
  let n=round(w/1.427),step=w/n
  for(let k=0;k<n+(j%2);k++){
   let x=(k-n/2+.5-j%2*.5)*step
   let a=max(-w/2,x-step/2),b=min(w/2,x+step/2)
   q.box((a+b)*.5,y,.039,b-a-.014,.512,.06,tint(quoins,R.b(.991,1.039)),M.LIMESTONE,29)
  }
 }
 bead(q,w,3.336)
 q.box(0,.262,.054,w,.325,.175,0xc4a582,M.STONE,29)
 if(l)for(let x of [-.435*w,.435*w]){
  q.box(x,3.035,.085,.342,.567,.283,warm,M.STONE)
  q.box(x,2.717,.089,.21,.143,.247,trim,M.STONE)
 }
}
function edgeTrim(q,w,l){
 q.box(0,16.708,-.123,w,.952,.249,adobe,M.STUCCO)
 q.box(0,17.215,-.037,w,.117,.394,trim,M.STONE)
 q.box(0,17.352,-.038,w,.145,.451,roof,M.TILE)
 if(l===2){
  let n=round(w/.221)
  for(let j=0;j<n;j++){
   q.disk(((j+.5)/n-.5)*w,17.38,.191,.077,.075,j%4===1?0xb56348:0x9f4b38,M.STUCCO,6)
  }
 }
}
function side(q,l,w,count,inside=false){
 base(q,w,min(l,1))
 edgeTrim(q,w,l)
 for(let j=0;j<count;j++){
  let x=((j+.5)/count-.5)*(w-1.147),v=q.sub(x,.025),bay=inside&&j===1
  if(inside&&j===0)continue
  doubleHung(v.sub(0,.055),min(l,1),.747,1.313,2.633,1,true)
  if(bay){cant(v,l,.934);continue}
  for(let k=0;k<4;k++){
   let y=y1+k*dY
   let tall=j%3===2
   doubleHung(v,inside?l:max(0,l-1),tall?1.307:1.106,y+(tall?.228:.791),y+2.618,tall?2:1,!tall)
   if(tall&&inside)bayRail(v,1.536,y+.13,l)
  }
 }
}
function front(q,l,number){
 let w=x1-x0
 base(q,w,l)
 edgeTrim(q,w,l)
 for(let s of [-1,1]){
  cant(q.sub(s*4.696,0),l)
  doubleHung(q.sub(s*4.847,.078),l,1.003,.966,2.677)
  lantern(q,s*1.615,1.977,.323,l,false,deep)
 }
 escape(q,l,number==='664')
 let u=q.sub(0,.117)
 u.box(0,1.541,.05,2.469,2.858,.157,lead,M.METAL)
 u.front(0,1.524,.161,2.332,2.722,0x343d41,M.GLASS)
 for(let s of [-1,1])doubleHung(u.sub(s*.923,.161),l,.514,.257,2.359,1)
 door(u,0,.231,1.243,2.465,forge,l,'',false,23,false,.24)
 sign(u,0,2.634,.199,1.012,.23,number,cream,'Sans',647,3)
 for(let s of [-1,1]){
  let p=u.sub(s*4.472,.699)
  p.box(0,.212,0,4.722,.179,1.185,0xa58e77,M.STONE)
  p.box(0,.302,0,4.563,.026,1.072,0x6b5339,M.SOIL)
  let R=rng(s*551)
  for(let j=-4;j<=4;j++)bush(p,j*.487,.284,R.b(-.237,.194),.355,R.b(.333,.567),0x60732e,R,min(1,l),j%3?0:0xda9c92)
 }
}
function chateauPortal(f,l){
 // Churrigueresque relief and twin, barley-twist columns flanking
 // a dark recessed transom and the glazed inner doors.
 let h=3.671,w=2.336
 f.box(0,2.236,-1.263,4.288,4.472,2.485,adobe,M.STUCCO)
 f.front(0,2.413,0,4.095,4.43,warm,M.STUCCO)
 f.arch(0,4.197,.009,2.641,1.839,warm,M.STUCCO)
 f.ring(0,4.708,.031,1.32,1.328,.109,trim,M.STONE,22)
 f.disk(0,4.917,.068,.437,.453,rose,M.STONE)
 for(let j=0;j<4;j++)f.disk(.391*sin(j*pi/2),4.917+.391*cos(j*pi/2),.073,.293,.313,rose,M.STONE)
 f.disk(0,4.914,.081,.421,.424,warm,M.STONE)
 for(let j=0;j<4;j++)f.disk(.365*sin(j*pi/2),4.917+.365*cos(j*pi/2),.087,.281,.285,warm,M.STONE)
 lancet(f,w,.144,.144+h,.096,trim,l)
 let e=f.sub(0,.131)
 e.arch(0,.168,.073,1.99,3.14,0x312b21,M.PLANK)
 e.ring(0,2.354,.091,.942,.856,.097,mullion,M.METAL,17)
 door(e,0,.127,1.923,2.434,deep,l,'',true,23,true,.336)
 e.disk(0,2.813,.117,.354,.246,0x746044,M.GLASS)
 sign(e,0,2.819,.129,.543,.184,'345',cream,'Serif',489,5)
 for(let s of [-1,1]){
  for(let i=0;i<2;i++){
   let q=f.sub(s*(1.618+.314*i),.166-.198*i)
   twisted(q,l,3.646,s)
   pierCap(q,l,3.701+i*.218,.148)
  }
  f.beam([1.922*s,4.275,.057],[1.317*s,4.768,.056],.152,.163,trim,M.STONE)
  f.pole(s*1.571,.607,.149,2.173,.031,forge,M.METAL,.027,5)
  lantern(f,s*1.571,2.401,.609,l,false,forge)
  f.pole(s*1.58,.607,.137,.257,.139,forge,M.METAL,.067,7)
 }
}
function turret(b,l){
 let C=new Frame(b,230.202,253.072)
 C.box(0,19.067,0,5.912,5.814,5.883,warm,M.STUCCO)
 for(let i=0;i<4;i++){
  let q=C.sub(0,0,i*pi/2).sub(0,2.958)
  for(let s of [-1,1])q.box(s*2.674,19.703,0,.604,5.944,.367,warm,M.STUCCO)
  q.arch(0,17.006,.068,2.228,4.057,0x66503d,M.GLASS)
  q.ring(0,19.962,.102,1.149,1.121,.148,trim,M.STONE,12)
  for(let k=-2;k<=2;k++)q.box(k*.388,18.832,.154,.064,3.658,.082,mullion,M.METAL)
  q.box(0,21.714,.055,6.457,.316,.337,warm,M.STONE)
  for(let s of [-1,1])q.box(s*1.531,22.002,0,1.194,.499,.327,adobe,M.STUCCO)
 }
 for(let [y,h,r,R,c] of [
  [21.627,.338,3.181,3.263,adobe],[21.961,.813,3.177,2.911,cream],
  [22.774,.116,2.98,3.136,trim],[22.89,.177,3.142,3.05,copper],
  [23.065,.576,3.064,3.011,0xaf9c68],[23.641,.615,3.011,2.842,copper],
  [24.256,.532,2.842,2.585,copper],[24.788,.404,2.585,2.151,copper],
  [25.192,.337,2.151,1.493,copper],[25.529,.388,1.493,.041,0xb3a472]
 ])C.pole(0,0,y,h,r,c,M.METAL,R,22)
 if(l===2)for(let j=0;j<20;j++){
  let q=C.sub(0,0,j*pi/10)
  q.pipe([0,22.938,3.128],[0,24.228,2.878],.042,0x9f8550,M.METAL,.048,6)
  q.pipe([0,24.227,2.878],[0,25.182,2.173],.042,0x9f8550,M.METAL,.046,6)
 }
 C.pole(0,0,25.889,.578,.073,copper,M.METAL,.019,8)
}
function fountain(Q,l){
 let R=rng(345)
 Q.pole(0,0,.101,.065,2.692,0x688045,M.GRASS,2.69,34)
 Q.pole(0,0,.168,.311,1.348,0xd4c7aa,M.STONE,1.409,32)
 Q.pole(0,0,.477,.075,1.424,cream,M.STONE,1.428,32)
 Q.pole(0,0,.547,.023,1.308,0x9f9159,M.GLASS,1.31,32)
 for(let j=0;j<25;j++){
  let q=Q.sub(0,0,j*TAU/25)
  bush(q,0,.161,1.626,.279,.317,0x4d6235,R,min(l,1),0xfdf6db)
  if(l===2)tuft(q,.117,.167,1.774,.248,.278,0x87973c,R)
 }
 for(let [y,h,r,R,c] of [
  [.547,.139,.307,.29,0x89753b],[.686,.176,.312,.151,cream],
  [.862,.114,.181,.246,trim],[.976,.166,.219,.271,cream],
  [1.142,.713,.271,.161,cream],[1.855,.22,.192,.219,patina],
  [2.075,.113,.234,.739,patina],[2.188,.102,.739,.816,patina],
  [2.29,.043,.816,.795,0x827e44],[2.333,.126,.834,.823,cream],
  [2.459,.051,.78,.802,patina],[2.51,.091,.248,.19,patina],
  [2.601,.138,.163,.209,trim],[2.739,.406,.209,.134,cream],
  [3.145,.092,.141,.338,trim],[3.237,.059,.342,.409,patina],
  [3.296,.111,.422,.374,0xa99148],[3.407,.136,.132,.081,trim]
 ])Q.pole(0,0,y,h,r,c,M.STONE,R,l?22:13)
 Q.ball(0,3.627,0,.096,cream,M.STONE,.166,.096,8)
 if(l===2){
  for(let j=0;j<26;j++){
   let q=Q.sub(0,0,j*TAU/26)
   q.pipe([0,2.093,.323],[0,2.236,.75],.028,0xa8af77,M.STONE,.039,5,false)
   q.pipe([0,2.236,.75],[0,2.317,.771],.036,0xa8af77,M.STONE,.053,5,false)
   if(j%2===0)q.pipe([0,1.016,.231],[.107,1.711,.146],.035,trim,M.STONE,.024,5,false)
   if(j%3===0){
    q.pipe([0,3.368,.379],[0,3.173,.467],.011,0xbfbf90,M.CHROME,.013,5,false)
    for(let k=0;k<7;k++)q.ball(0,2.511+k*.087,.528-k*.009,.011,0xc4ccae,M.CHROME,.029,.011,4)
   }
  }
 }
}
function courtyard(b,l){
 let F=new Frame(b,cx,cz)
 F.flat(.199,.148,.799,13.584,14.713,0xd4c7ac,M.CONCRETE)
 fountain(F,l)
 for(let [x,z,a] of benches)bench(new Frame(b,x,z,a,.148),1.852,l,0xbaab91,0x9e907c)
 let R=rng(325)
 for(let [x,z,angle,w]of [[233.678,265.562,-pi/2,7.388],[241.829,258.262,0,8.784]]){
  let q=new Frame(b,x,z,angle)
  q.box(0,.235,0,w,.292,1.234,0xb38661,M.BRICKWALK)
  q.flat(0,.388,0,w-.176,1.132,0x624b34,M.SOIL)
  for(let i=0;i<10;i++){
   let u=w*(i/10-.454)
   bush(q,u,.379,.032,.45,.832,0x536236,R,min(l,1),i%3?0:0xd37136)
  }
 }
 let P=new Frame(b,234.821,259.617,-pi/4)
 for(let s of [-1,1])pots(P,s*1.683,.889,R,l,1.27,0xfef9ca,.17)
}
function chateau(b,r,l){
 let W=x1-x0,D=z2-z0
 let F=new Frame(b,(x0+x1)/2,z2)
 F.box(0,lip/2,-D/2,W,lip,D,adobe,M.STUCCO)
 F.box((x2-x0)/2,lip/2,-D+(z1-z0)/2,x2-x1,lip,z1-z0,adobe,M.STUCCO,23)
 front(F,l,'325')
 let Q=new Frame(b,x2,(z1+z0)/2,-pi/2)
 front(Q,l,'664')
 side(new Frame(b,x0,(z2+z0)/2,pi/2),l,D,9)
 side(new Frame(b,(x2+x0)/2,z0,pi),min(l,1),x2-x0,10)
 side(new Frame(b,x1,(z1+z2)/2,-pi/2),l,z2-z1,5,true)
 side(new Frame(b,(x1+x2)/2,z1),l,x2-x1,5,true)
 let P=new Frame(b,234.861,259.378,-pi/4)
 chateauPortal(P,l)
 turret(b,l)
 courtyard(b,l)
}
function chateauWalls(g){
 let q=new Frame(null)
 g.rect(q,(x0+x1)/2,(z0+z2)/2,x1-x0,z2-z0)
 g.rect(q,(x1+x2)/2,(z0+z1)/2,x2-x1,z1-z0)
 g.rect(new Frame(null,234.861,259.378,-pi/4),0,-1.105,4.403,2.724)
 g.rect(q,233.678,265.562,1.331,7.586)
 g.rect(q,241.829,258.262,8.874,1.395)
 for(let s of [-1,1]){
  g.rect(q,(x1+x0)*.5+s*4.472,z2+.82,4.734,1.193)
  g.rect(q,x2+.813,(z1+z0)*.5+s*4.472,1.209,4.801)
  g.post(new Frame(null,234.821,259.617,-pi/4),s*1.683,.889,.452)
 }
 for(let [x,z,a] of benches)g.rect(new Frame(null,x,z,a),0,0,1.882,.639)
 g.disc(cx,cz,1.776)
 return true
}
export const forestChateau={51656:chateau,51685:casaReal,51687:realAnnex}
export function chateauBlocks(g,r){if(r[0]===51656)return chateauWalls(g);return casaWalls(g,r)}

// Casa Real across Forest. The ochre central panel is a façade, not
// an independent tower. Its bell-shaped parapet actually opens to sky.
const cocoa=0xb57955,bisque=0xc38963,shade=0x945f46,lace=0xeadcbc
const body=0xf0e8d4,ground=0xd5c4a7,apricot=0xb2815b
const realX=279.771,realZ=292.364,realW=34.597,realD=19.63
const offset=3.197,story=3.12
function transom(q,l,w,b,t,n,wide=false){
 q.box(0,(b+t)/2,.042,w+.174,t-b+.16,.17,0xc7b79d,M.STONE,29)
 q.front(0,(b+t)/2,.133,w+.085,t-b+.061,0x736b58,M.PLANK)
 q.front(0,(b+t)/2,.144,w,t-b,0xaba596,M.WINDOW,[0,0,1,1])
 for(let k=0;k<=n;k++){
  q.front(w*(k/n-.5),(b+t)/2,.161,k&&k<n?.087:.044,t-b,lace,M.PLANK)
 }
 for(let y of [b,b+(t-b)*.724,t])q.front(0,y,.166,w,.066,body,M.PLANK)
 if(!l)return
 q.box(0,b-.049,.123,w+.303,.109,.273,ground,M.STONE,29)
 if(l===2)for(let k=0;k<n;k++){
  for(let i of [1,2])q.front(w*((k+i/3)/n-.5),b+.865*(t-b),.177,.028,(t-b)*.266,lace,M.PLANK)
 }
 if(wide)for(let s of [-1,1])q.box(s*w*.123,b+.448*(t-b),.176,.022,.51*(t-b),.028,lace,M.PLANK,13)
}
function woodDoors(q,l,w,c=apricot){
 let h=2.531
 q.box(0,1.401,.035,w+.147,h+.137,.125,0xa7886a,M.STONE)
 q.arch(0,.164,.123,w,h,sepia,M.STAINED)
 q.box(0,1.292,.143,w,2.288,.063,c,M.STAINED)
 q.box(0,2.461,.143,w-.501,.186,.062,c,M.STAINED)
 for(let s of [-1,1]){
  q.beam([s*w/2,2.409,.171],[s*(w/2-.284),2.567,.171],.115,.083,c,M.PLANK)
  q.beam([s*w/2+.031*s,2.451,.182],[s*(w/2-.264),2.654,.182],.081,.133,ground,M.STONE)
  q.box((w/2+.066)*s,1.323,.142,.133,2.314,.17,ground,M.STONE)
 }
 if(!l)return
 for(let i=0;i<9;i++)q.front((i/8-.5)*w,1.278,.181,.022,2.242,tint(c,.773),M.PLANK)
 for(let y of [.325,1.119,2.379])q.box(0,y,.185,w,.083,.04,tint(c,.941),M.PLANK,29)
 q.box(0,1.283,.18,.036,2.161,.044,tint(c,.743),M.STAINED)
 q.box(.093,1.218,.225,.111,.052,.041,blackMetal,M.METAL)
}
const blackMetal=0x404238
function parapet(q,l){
 const w=3.741,u=1.006,base=21.796
 // Stepped, swept parapet. A true trefoil cut-out frames the balcony.
 let pts=[[u,24.627],[1.802,24.512],[2.186,24.306],[2.827,23.819],[3.332,23.732],[3.741,23.731]]
 let steps=pts.length-1
 const outer=(i,s,d=0)=>q.p(pts[i][0]*s,pts[i][1],d)
 for(let s of [-1,1]){
  for(let i=0;i<steps;i++){
   let x=pts[i][0]*s,y=pts[i][1],X=pts[i+1][0]*s,Y=pts[i+1][1]
   q.b.quad(q.p(x,base,0),q.p(X,base,0),outer(i+1,s),outer(i,s),bisque,M.STUCCO,[0,0,-1])
   q.b.quad(q.p(X,base,-.491),q.p(x,base,-.491),outer(i,s,-.491),outer(i+1,s,-.491),bisque,M.STUCCO,[0,0,1])
   q.beam([x,y,.009],[X,Y,.019],.151,.289,cocoa,M.STONE)
   q.beam([x,y+.087,.051],[X,Y+.084,.061],.09,.39,bisque,M.STONE)
  }
  q.box(s*w,22.743,-.25,.122,2.026,.502,bisque,M.STUCCO)
  for(let j=0;j<3;j++){
   let x=s*(w-.183),y=23.685-j*.163
   q.box(x,y,.107,.407-j*.037,.096,.312,shade,M.STONE)
  }
  if(l)pierCap(q.sub(s*3.502,-.144),l,23.586,.139)
 }
 // Small stepped opening at roof level cut out of the entire cap.
 arcade(q,2*u,base,23.092,.803,24.642,.491,l,bisque,true)
 q.arch(0,24.455,.003,2.163,1.157,bisque,M.STUCCO)
 q.ring(0,24.569,.069,1.035,1.113,.162,cocoa,M.STONE,23)
 q.ring(0,24.581,.094,1.165,1.251,.091,bisque,M.STONE,23)
 q.box(0,21.781,.114,2.187,.211,.811,cocoa,M.STONE)
 bayRail(q.sub(0,.279),1.891,21.887,l)
 for(let s of [-1,1]){
  q.box(s*1.099,22.558,.079,.187,1.471,.214,cocoa,M.STONE)
  if(l)twisted(q.sub(1.707*s,.082,0,21.489),l,2.659,s,.111)
 }
 q.ring(0,23.133,.164,u,.786,.137,cocoa,M.STONE,22)
}
function realCenter(Q,l){
 let q=Q.sub(0,.837)
 q.box(0,12.485,-.424,7.513,18.628,.892,bisque,M.STUCCO)
 for(let j=0;j<6;j++){
  let y=offset+j*story
  for(let i=-2;i<=2;i++){
   let x=i*1.272,w=i?.864:1.072
   transom(q.sub(x,.038),l,w,y+.673,y+2.65,1)
  }
 }
 for(let s of [-1,1]){
  q.box(s*3.497,12.291,.039,.219,18.351,.154,cocoa,M.STUCCO)
  q.box(s*3.635,12.488,.122,.109,18.56,.146,bisque,M.STUCCO)
 }
 parapet(q,l)
 for(let y of [3.951,19.358]){
  q.box(0,y,.633,4.872,.162,1.353,cocoa,M.STONE)
  q.box(0,y+.129,1.25,4.943,.139,.206,bisque,M.STONE)
  q.box(0,y+.854,1.284,4.77,.061,.071,forge,M.METAL)
  for(let i=0;i<=26;i++)q.box((i/26-.5)*4.77,y+.481,1.262,.034,.741,.032,forge,M.METAL)
  for(let x of [-2.113,-1.063,0,1.063,2.113]){
   q.beam([x,y-.674,.104],[x,y-.141,1.194],.228,.196,bisque,M.STONE)
   q.box(x,y-.176,1.014,.271,.21,.536,shade,M.STONE)
   if(l)q.box(x,y-.327,.942,.288,.109,.393,cocoa,M.STONE)
  }
  for(let s of [-1,1]){
   q.box(s*2.367,y+.479,.632,.047,.735,1.239,forge,M.METAL)
   if(l)for(let i=1;i<=5;i++)q.box(2.374*s,y+.437,i*.221,.057,.746,.074,cocoa,M.STONE)
  }
 }
 for(let s of [-1,1]){
  let v=q.sub(s*3.095,.158)
  v.box(0,2.086,-.393,1.026,4.113,1.131,bisque,M.STUCCO)
  v.box(0,.48,.114,1.138,.683,.627,cocoa,M.STONE)
  twisted(v.sub(-s*.308,.246,0,0),l,3.326,s,.211)
  v.box(0,3.504,.096,1.319,.269,.833,cocoa,M.STONE)
  v.box(0,3.698,.152,1.391,.153,.913,bisque,M.STONE)
  if(l)pierCap(v.sub(s*.163,.392),l,3.786,.163)
  q.beam([s*1.521,3.78,.217],[s*2.519,3.233,.198],.277,.657,cocoa,M.STONE)
 }
}
function entryF(Q,l){
 let q=Q.sub(0,.371)
 q.box(0,1.715,-.667,5.887,3.419,1.491,0x7b5032,M.STUCCO)
 q.arch(0,.134,.095,4.034,3.719,0x43382a,M.GLASS)
 lancet(q,4.329,.147,3.932,.336,bisque,l,false)
 let doorFrame=q.sub(0,.131)
 door(doorFrame,0,.01,2.129,2.72,deep,l,'',true,23,true,.342)
 for(let s of [-1,1]){
  doubleHung(q.sub(s*1.352,.137),l,.522,.331,2.692,1)
  q.box(1.745*s,1.429,.168,.157,2.651,.257,deep,M.PLANK)
  lantern(q,s*2.031,2.269,.739,l,false,0x493522)
 }
 sign(q,0,3.271,.151,1.689,.296,'CASA REAL',cream,'Serif',661,4)
 sign(q,0,2.942,.154,.611,.182,'360',cream,'Serif',531,5)
}
function realWall(q,l,w,n,front=false,back=false){
 q.box(0,1.582,-.146,w,3.146,.312,ground,M.STUCCO)
 q.box(0,3.111,.087,w+.082,.168,.284,body,M.STONE)
 q.box(0,3.238,.081,w+.081,.082,.326,ground,M.STONE)
 q.box(0,21.493,-.117,w,1.091,.266,body,M.STUCCO)
 q.box(0,22.081,.041,w,.116,.41,ground,M.STONE)
 q.box(0,22.202,.035,w,.151,.438,roof,M.TILE)
 for(let j=0;j<n;j++){
  let x=((j+.5)/n-.5)*(w-.438),v=q.sub(x,0),edge=!j||j===n-1
  if(front&&abs(x)<3.809)continue
  for(let k=0;k<6;k++){
   let y=offset+story*k
   transom(v,back?0:l,2.236,y+.672,y+2.617,2,true)
   if(k===5&&edge){
    bayRail(v.sub(0,.315),2.413,y+.561,l)
    v.box(0,y+.491,.302,2.538,.145,.736,warm,M.STONE)
    v.ring(0,y+2.777,.22,1.057,.724,.061,ground,M.STONE,15,pi,TAU)
    for(let s of [-1,1])v.ball(s*1.112,y+2.722,.186,.123,warm,M.STONE,.141,.113,6)
   }
  }
 }
 let u=round(w/.721)
 if(l)for(let j=0;j<u;j++){
  let x=((j+.5)/u-.5)*w
  if(front&&abs(x)<3.891)continue
  q.ring(x,21.414,.089,.265,.198,.082,ground,M.STUCCO,9)
  q.box(x+w/(2*u),21.304,.063,.121,.277,.133,ground,M.STONE,29)
  if(l===2)q.box(x+w/(2*u),21.195,.099,.071,.157,.151,warm,M.STONE,29)
 }
 for(let j=0;j<(front?8:back?8:4);j++){
  let x=((j+.5)/(front?8:back?8:4)-.5)*(w-.444)
  if(front&&abs(x)<3.716)continue
  if(back||front&&abs(x)>9.911)doubleHung(q.sub(x,.054),l,1.63,.961,2.386,2,true)
  else woodDoors(q.sub(x,.047),l,3.107)
 }
}
function courtyardReal(b,l){
 let q=new Frame(b,realX,312.117)
 q.flat(0,.143,17.591,22.084,34.498,0xd2c3aa,M.CONCRETE)
 q.flat(0,.168,15.336,16.773,20.653,0x8a9846,M.GRASS)
 q.flat(0,.173,15.347,1.284,20.711,0xe4d5bd,M.CONCRETE)
 q.flat(0,.178,15.564,16.828,1.231,0xe4d5bd,M.CONCRETE)
 q.box(0,.235,15.564,4.103,.109,3.683,0xd4c6ad,M.PEBBLE)
 let pool=new Frame(b,realX,341.393)
 pool.box(0,.158,0,14.04,.148,6.27,0xbbbaa5,M.STONE)
 pool.flat(0,.239,0,12.756,5.168,0x45838c,M.GLASS)
 for(let s of [-1,1])pool.box(0,.342,2.753*s,13.692,.241,.287,cream,M.STONE)
 for(let s of [-1,1])pool.box(6.546*s,.342,0,.313,.241,5.542,cream,M.STONE)
 let R=rng(360)
 for(let j=0;j<11;j++)bush(q,9.174,.143,2+j*3.226,1.052,1.751,0x526943,R,min(l,1))
 q.box(0,1.534,.626,6.162,2.872,1.014,body,M.STUCCO)
 door(q,0,1.182,1.842,2.51,lead,l,'',true,23)
 q.box(0,3.044,.721,6.427,.262,1.721,ground,M.STONE)
 q.pole(0,15.564,.343,1.072,.198,apricot,M.STONE,.112,9)
 q.pole(0,15.564,1.407,.073,.183,ground,M.METAL,.403,12)
 q.ball(0,1.637,15.564,.237,trim,M.STONE,.391,.237,7)
}
function casaReal(b,r,l){
 let q=new Frame(b,realX,realZ,pi),h=21.317
 q.box(0,h/2,-realD/2,realW,h,realD,body,M.STUCCO)
 realWall(q,l,realW,10,true)
 realCenter(q,l)
 entryF(q,l)
 for(let s of [-1,1])realWall(q.sub(s*realW/2,-realD/2,-s*pi/2),max(0,l-(s<0?1:0)),realD,5)
 realWall(q.sub(0,-realD,pi),min(1,l),realW,9,false,true)
 const stair=q.sub(realW/2,-realD/2,-pi/2)
 for(let i=0;i<6;i++){
  let y=offset+i*story
  stair.box(0,y,.692,3.326,.071,1.181,0x9e7863,M.METAL)
  stair.box(0,y+.908,1.292,3.341,.047,.049,apricot,M.METAL)
  for(let s of [-1,1]){
   stair.box(s*1.663,y+.91,.676,.049,.041,1.246,apricot,M.METAL)
   stair.box(s*1.663,y+.44,1.292,.049,.978,.051,apricot,M.METAL)
  }
  if(l)for(let j=-9;j<=9;j++)stair.box(j*.176,y+.449,1.296,.022,.929,.025,apricot,M.METAL,13)
  if(i===5)continue
  for(let z of [.458,1.034])stair.beam([-.988,y,z],[.942,y+story,z],.094,.068,apricot,M.METAL)
  if(l)for(let j=1;j<=15;j++)stair.box(-.986+.128*j,y+j*story/15,.747,.184,.029,.628,apricot,M.METAL)
 }
 q.box(0,h-.079,-realD/2,realW-.108,.221,realD-.094,0xb6ac94,M.ROOF)
 for(let x of [-7.422,0,7.422]){
  q.box(x,h+.917,-9.337,4.301,1.821,3.836,ground,M.STUCCO)
  q.box(x,h+1.865,-9.337,4.403,.154,4.108,body,M.STONE)
 }
 let R=rng(311)
 q.flat(0,.151,1.202,4.668,2.462,0xc8b299,M.CONCRETE)
 for(let s of [-1,1]){
  for(let j=0;j<6;j++)bush(q,s*(3.207+j*.357),.139,R.b(.743,1.002),.371,.733,0x4a5533,R,min(l,1),j%3===0?0xffc134:0)
  let t=q.sub(s*3.336,1.059)
  for(let y of [.116,.711,1.432,2.152])bush(t,0,y,0,.587-y*.087,.913,0x3d4d2b,R,min(l,1))
 }
 courtyardReal(b,l)
}
function realAnnex(b,r,l){
 const v=new Frame(b,262.291,318.799),u=new Frame(b,262.291,349.693)
 const U=v.sub(0,15.401,pi/2)
 // Gilman is a working service lane. Extend the driveway over the
 // unsurveyed verge to meet the garage thresholds.
 U.flat(-12.841,.151,2.079,56.49,4.402,0x888379,M.ROAD)
 U.flat(-12.838,.156,3.119,56.413,.159,0xa29b8c,M.CONCRETE)
 for(let j=-7;j<5;j++)U.flat(3.42*j,.152,1.068,.029,2.248,0x635e55,M.CONCRETE)
 U.box(0,1.597,-4.485,30.947,3.197,8.971,ground,M.STUCCO)
 U.box(0,3.231,-4.541,31.251,.15,9.272,body,M.STONE)
 for(let j=-4;j<=4;j++)woodDoors(U.sub(3.321*j,0),l,3.082)
 for(let s of [-1,1]){
  let q=U.sub(0,-4.527+s*4.815,s<0?pi:0)
  q.b.quad(q.p(-15.68,3.324,0),q.p(15.68,3.324,0),q.p(15.68,4.779,-4.837),q.p(-15.68,4.779,-4.837),roof,M.TILE)
  q.box(0,3.266,0,31.353,.094,.157,cream,M.PLANK)
  let t=U.sub(s*15.412,-4.531,-s*pi/2)
  t.b.tri(t.p(-4.799,3.216,0),t.p(4.799,3.216,0),t.p(0,4.758,0),body,M.STUCCO)
 }
 for(let j=-3;j<=3;j++)doubleHung(U.sub(3.656*j,-9.014,pi),0,1.13,1.453,2.657,2)
 u.box(16.289,1.542,-1.983,15.391,3.084,4.04,body,M.STUCCO)
 u.box(16.289,3.098,-1.946,15.86,.227,4.594,0xb06348,M.TILE)
 for(let j=0;j<5;j++)doubleHung(u.sub(10.717+j*2.999,-4.053,pi),l,1.441,.71,2.73,2)
}
function casaWalls(g,r){
 if(r[0]===51687){g.poly(r[4]);return true}
 if(r[0]!==51685)return
 let q=new Frame(null,realX,realZ,pi)
 g.rect(q,0,-realD/2,realW+.453,realD+.579)
 g.rect(q,0,1.019,5.203,.331)
 for(let s of [-1,1])g.rect(q,s*4.095,1.069,2.666,1.327)
 g.rect(q,0,-20.57,6.222,.619)
 g.disc(realX,327.681,.403)
 g.rect(q,0,-49.025,13.872,5.938)
 g.wall(289,313.611,289,346.127,.873)
 return true
}

