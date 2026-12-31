// 233 and 235. Keep both old shop signs on the brick shell. The
// divided windows, garage door and the Ramona entrances are all closed.
import {Frame} from './mesh.js'
import {tapRecess} from './uniTheatreWalkPlan.js'
import {M,pi,sin,cos,hypot,atan2,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
import {glass} from './display.js'
import {shell,course,reveal,tiles} from './millwork.js'

const brick=0x9a6453,old=0xa7725c,clay=0xb2684d,wood=M.PLANK,metal=M.METAL
const white=0xf6f1e7,putty=0xe3dbcb,ash=0x6a5449,iron=0x322f2e,green=0x4b514a
const bronze=0x927751,sides=[-1,1]

// A shallow segmental arch with radial joints. The brick ends spring
// from each side of the board and taper into a slightly recessed tympanum.
function arch(q,l,y,w,h,d,n){
 const r=(h*h+w*w/4)/(h*2),a=Math.asin(w/(2*r))
 const p=(t,k,z)=>q.p((r+k)*sin((2*t-1)*a),y+h-r+(r+k)*cos((2*t-1)*a),z)
 const R=rng(q.x*5248+q.z*325)
 if(!l)n=Math.max(6,Math.round(n/5))
 for(let j=0;j<n;j++){
  const x=j/n,t=(j+1)/n
  q.b.quad(p(x,0,.036),p(t,0,.036),p(t,d,.036),p(x,d,.036),0xd8bf9e,M.STUCCO)
  q.b.quad(p(t,0,.036),p(x,0,.036),p(x,0,-.115),p(t,0,-.115),0x6a473b,M.PLANK)
  const c=R.pick([0xa66951,0xa36f56,0x8d594b,0x995941,0x985340])
  const u=x+.068/n,v=t-.055/n,z=l===2?R.b(.04,.053):.042
  q.b.quad(p(u,.007,z),p(v,.007,z),p(v,d-.007,z),p(u,d-.007,z),c,M.STUCCO)
  if(l===2){
   q.b.quad(p(v,.006,z),p(u,.006,z),p(u,.006,.036),p(v,.006,.036),tint(c,.67),M.STUCCO)
   q.b.quad(p(v,.006,z),p(v,.006,.036),p(v,d-.006,.036),p(v,d-.006,z),tint(c,.73),M.STUCCO)
  }
 }
}

function beamFace(){
 return pic('233 beam',768,101,(g,w,h)=>{
  const R=rng(233235)
  g.fillStyle='#675749';g.fillRect(0,0,w,h)
  for(let j=0;j<247;j++){
   const x=R.b(-166,w),y=R.b(-2,h)
   g.strokeStyle=R.pick(['#bfb49747','#2b242048','#9c8d8272','#cbbeae5c'])
   g.lineWidth=R.b(.44,4.96)
   g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+104,y+R.b(-8,8),x+R.b(34,672),y);g.stroke()
  }
  for(let y of [12,57,77]){
   const x=R.b(85,w-49)
   for(let i=0;i<4;i++){
    g.strokeStyle=i?'#a0876cbd':'#362824'
    g.beginPath();g.ellipse(x,y,11+9*i,2.1+i,.012*i,0,2*pi);g.stroke()
   }
  }
  for(let i=0;i<4;i++){
   const y=R.b(25,95)
   g.fillStyle='#281f1c7d';g.fillRect(0,y,R.b(12,155),1.52);g.fillRect(w-R.b(9,166),y+2,185,1.18)
  }
 })
}
function pecked(){
 // The older side is heavily pitted between the joints where a coat
 // of plaster was removed. Leave much of the underlying bond visible.
 return pic('235 Ramona brick scars',652,529,(g,w,h)=>{
  const R=rng(894354)
  for(let j=0;j<221;j++){
   const x=R.b(-44,w+9),y=R.b(-37,h+8),span=R.b(4,68)
   for(let k=0;k<28;k++){
    const X=x+R.b(-span,span),Y=y+R.b(-span*.34,span*.43)
    const color=R.pick(['#bb8869','#986249','#774635','#774937','#875244'])
    const w=R.b(1.21,4.82),h=R.b(1.51,3.84)
    g.fillStyle='#d59971'
    g.fillRect(X,Y+1,w,h)
    g.fillStyle=color
    g.fillRect(X,Y,w,h)
   }
  }
  for(let j=0;j<5;j++){
   g.fillStyle='#774435';g.fillRect(R.b(0,w),R.b(0,h),R.b(2,9),4)
  }
 })
}

function gooseneck(q,l,x,y,z){
 if(!l)return
 const a=q.sub(x,z,0,y)
 a.disk(0,0,.006,.064,.062,green,metal,13)
 const p=t=>[0,.167*sin(t*pi)-.081*t,.551*t]
 for(let j=0;j<5;j++)a.pipe(p(j/5),p((j+1)/5),.014,green,metal,.014,5,false)
 a.pole(0,.551,-.197,.118,.046,green,metal,.038,8)
 a.pole(0,.551,-.288,.11,.155,0x626c5d,metal,.057,11)
 a.pole(0,.551,-.302,.018,.159,green,metal,.157,12)
 a.pole(0,.551,-.309,.01,.145,0xe4d3ae,metal,.145,11)
 if(l===2)a.ball(0,-.316,.551,.055,0xf3e3c2,metal,.044,.055,7)
}

function timber(q,l){
 course(q,0,4.758,0,15.233,old,[[0,.077,.041,.902],[.072,.076,.076],[.141,.042,.112,.882],
  [.822,1.304,.021],[1.437,.058,.087,.821],[1.485,.05,.097,1.141]],M.BRICK)
 q.box(0,5.621,.079,14.723,.317,.144,ash,wood)
 if(l)for(let j=-3;j<=3;j++){
  const a=q.sub(j*2.013,.155)
  const uv=beamFace()
  a.front(0,5.616,0,1.979,.308,0xcec0ae,M.SIGN,j%2?[uv[2],uv[1],uv[0],uv[3]]:uv)
 }
 for(let i=0;i<8;i++){
  const x=(i-3.5)*2.013
  q.box(x,5.603,.167,.127,.398,.327,0x59443a,wood)
  if(l){
   q.box(x,5.659,.304,.101,.256,.072,0x513d32,wood)
   for(let s of sides)q.disk(x+s*.129,5.576,.161,.019,.019,iron,metal,8)
  }
 }
}

function paperedLights(a,l,width,count,s,inside){
 const y=1.969,H=1.519,b=y-H/2,t=y+H/2,dx=width/count
 a.box(0,.596,-.117,width,1.198,.241,brick,M.BRICK)
 a.box(0,1.153,-.041,width,.109,.245,0xd4bd9d,M.STONE)
 a.box(0,1.233,-.026,width,.069,.154,white,wood)
 for(let y of [1.95,2.702])a.box(0,y,-.039,width,.069,.111,white,wood)
 a.front(0,y,-.216,width,H,0x382f29,M.MATTE)
 glass(a,0,width,b,t,-.037,.436)
 for(let j=0;j<=count;j++)a.box(dx*(j-count/2),y,-.028,.056,H+.012,.114,white,wood)
 if(!l)return
 for(let j=0;j<count;j++)for(let k=0;k<=1;k++){
  if(!inside&&s<0&&j===1&&k===0||!inside&&s>0&&j===3&&k===0)continue
  const X=dx*(j+.5-count/2),Y=k?2.326:1.588
  const c=tint(k?0xe4e1db:0xd1d0c8,.874+.12*sin(j*3.46+s+k))
  const f=a.sub(X,-.096,.024*sin(j+k))
  for(let t of sides)f.sub(t*dx*.241,0,-t*.149).front(0,Y,0,dx*.489,.695,c,M.FABRIC)
  if(l===2){
   for(let t of sides)f.front(t*dx*.306,Y+.31,.013,.078,.023,0xd5c5a9,M.FABRIC)
   if(j%2===1)f.front(0,Y-.055,.014,dx*.861,.006,tint(c,.883),M.FABRIC)
  }
 }
}
function tapRoom(v,l){
 sign(v,0,3.121,.109,2.329,.278,'THE TAP ROOM',iron,'Sans',500,7,false,true)
 // The narrow side lights turn inwards with the brick sill, opening
 // onto a door nearly a metre back from the main plate of glass.
 const {half,depth,door}=tapRecess
 const q=v.sub(0,-depth)
 q.box(0,1.486,-.166,1.734,2.739,.189,iron,wood)
 q.box(0,2.489,.004,1.484,.428,.144,white,wood)
 q.box(0,.663,.001,1.041,1.003,.105,white,wood)
 q.box(0,1.69,.001,1.001,.082,.093,white,wood)
 for(let s of sides){
  q.box(s*.627,1.436,.009,.207,2.625,.165,putty,wood)
  q.box(s*.472,1.219,.008,.108,2.158,.104,white,wood)
  q.front(s*.218,.678,.057,.335,.598,putty,wood)
  q.front(s*.218,.678,.064,.286,.551,white,wood)
  const angle=atan2(s*depth,half-door),m=v.sub(s*(half+door)/2,-depth/2,angle)
  paperedLights(v.sub(s*2.011,0),l,1.863,4,s,false)
  paperedLights(m,l,hypot(half-door,depth),2,s,true)
 }
 q.flat(0,.163,.47,2.259,.978,0xaba295,M.CONCRETE)
 q.box(0,2.799,.451,5.961,.177,.976,putty,wood)
 glass(q,0,.913,1.059,2.292,.003,.273)
 sign(q,0,2.481,.082,.38,.155,'233',iron,'Serif',530,9)
 if(l){
  q.box(.434,1.146,.107,.081,.354,.07,bronze,metal)
  q.box(.428,1.156,.138,.032,.298,.098,iron,metal)
  q.front(.047,1.881,-.017,.153,.173,putty,M.FABRIC)
  q.front(.042,1.932,-.013,.107,.028,iron,M.FABRIC)
  q.box(0,.158,.089,1.232,.037,.216,0x776355,M.STONE)
  for(let s of sides)q.box(s*.517,.701,.047,.019,1.041,.032,putty,wood)
 }
}

// The lettered banner is visible next to the faded name in the 2024
// panorama. Use the current published address on a new floral design.
function transfer(){
 return pic('235 florist relocation',529,230,(g,w,h)=>{
  g.fillStyle='#f5eee1';g.fillRect(0,0,w,h)
  g.strokeStyle='#544734';g.lineWidth=1.815
  g.strokeRect(11,11,w-22,h-22)
  for(let s of sides){
   g.save();g.translate(w*.5,0);g.scale(s,1)
   g.strokeStyle='#70684b';g.lineWidth=2.135
   g.beginPath();g.moveTo(-188,181);g.quadraticCurveTo(-234,114,-199,36);g.stroke()
   for(let i=0;i<8;i++){
    const x=-209-5*sin(i*.741),y=61+i*14
    g.fillStyle=i%3?'#47573e':'#994642'
    g.beginPath();g.ellipse(x+(i%2?-8:8),y,6,13,i%2?-.865:.714,0,2*pi);g.fill()
   }
   for(let j=0;j<5;j++){
    g.fillStyle='#ad4939';g.beginPath();g.ellipse(-201+10*cos(j*2*pi/5),44+10*sin(j*2*pi/5),7,8,0,0,2*pi);g.fill()
   }
   g.restore()
  }
  textFit(g,'Mills Florist',w/2,52,265,41,'Fraunces',640,'#463232')
  textFit(g,'NOW IN MOUNTAIN VIEW',w/2,99,285,20,'Narrow',670,'#5f6c43',7)
  textFit(g,'2134 Old Middlefield Way',w/2,144,332,22,'Serif',520,'#392a23')
  textFit(g,'Suite A',w/2,180,172,21,'Serif',520,'#392a23')
 })
}

function florist(v,l){
 sign(v,-1.172,3.121,.109,2.434,.284,'MILLS FLORIST',iron,'Sans',540,2,false,true)
 const a=reveal(v,0,5.795,.144,2.721,.284,white,wood)
 const yellow=0xab9c45,green=0x817838
 for(let s of sides){
  v.box(s*2.97,1.471,-.055,.159,2.744,.194,white,wood)
  v.box(s*2.963,.36,-.078,.189,.473,.274,0x835635,metal)
 }
 v.box(0,2.762,-.044,6.031,.27,.207,white,wood)
 tiles(v,0,2.528,-.083,5.725,.388,.201,0xae6342,l)
 // Five panel leaves. The two central courses carry three triplets of
 // little double lights with the emptiness of the former shop beyond.
 const W=5.782,dx=W/5,dy=.494
 a.box(0,1.472,-2.238,5.961,2.716,.211,0x362b23,M.MATTE)
 a.box(0,2.35,-.879,5.804,.045,.075,0x695043,metal)
 a.box(0,.159,-1.32,5.882,.059,2.621,0x826f61,M.CONCRETE)
 for(let s of sides)a.box(s*2.896,1.406,-1.223,.121,2.662,2.518,0x9b8977,M.STUCCO)
 for(let i=0;i<=5;i++){
  a.box((i-2.5)*dx,1.397,.018,.087,2.52,.089,yellow,wood)
  a.box(0,.161+dy*i,.021,W,.081,.098,yellow,wood)
 }
 for(let j=-2;j<=2;j++)for(let i=0;i<5;i++){
  const x=j*dx,y=.161+(i+.5)*dy
  const w=dx-.086,h=dy-.081
  const q=a.sub(x,0)
  if(Math.abs(j)<2&&(i===2||i===3)){
   q.box(0,y-.173,-.024,w,.072,.119,green,wood)
   q.box(0,y+.174,-.024,w,.081,.119,green,wood)
   glass(q,0,w,y-.161,y+.161,-.034,.219)
   q.box(0,y,.002,w,.027,.058,yellow,wood)
   for(let s of sides){
    q.box(s*w/2,y,-.007,.063,.356,.102,green,wood)
    q.box(s*w/6,y,.003,.026,.309,.062,yellow,wood)
   }
   if(l===2)for(let h of [-.147,.147])q.front(0,y+h,.049,w,.011,0xd2bd6e,wood)
  }else{
   q.box(0,y,-.049,w,h,.076,tint(yellow,1+.047*sin(i-j*2.644)),wood)
   if(l)for(let s of sides){
    q.box(s*(w/2-.014),y,.002,.027,h,.049,green,wood)
    q.box(0,y+s*(h/2-.014),.002,w,.027,.049,green,wood)
   }
  }
 }
 a.box(0,2.683,-.084,5.943,.21,.199,green,wood)
 if(l){
  a.box(1.531,1.911,.056,.224,.226,.011,white,M.FABRIC)
  a.front(1.53,1.931,.064,.17,.028,iron,M.METAL)
  a.front(1.53,1.865,.064,.17,.028,iron,M.METAL)
  for(let s of sides)v.box(2.26+s*.195,.853,-.219,.026,.142,.11,iron,metal)
 }
 // Slightly bowed lower edge. Both top corners are pinned to the fascia
 // and the middle folds away from the projecting course of barrel tiles.
 const p=(u,t)=>{
  const z=.144+.517*Math.min(t,2/3)+.033*t*sin(4*u*pi)
  return v.p(1.429+2.524*(u-.5),3.348-1.117*t-.055*sin(u*pi)*t,z)
 }
 const uv=transfer()
 for(let j=0;j<3;j++)for(let i=0;i<14;i++){
  const x=i/14,X=(i+1)/14,y=j/3,Y=(j+1)/3
  const U=x=>uv[0]+(uv[2]-uv[0])*x,V=y=>uv[3]+(uv[1]-uv[3])*y
  v.b.quad(p(x,Y),p(X,Y),p(X,y),p(x,y),0xf6f1e2,M.SIGN,null,[U(x),V(Y),U(X),V(y)])
 }
 for(let s of sides)v.disk(1.429+s*1.214,3.307,.169,.015,.015,iron,metal,8)
}
function pintles(q,l,w,marks=false,hand=1){
 // Oak planks with the square bolt heads and glazing common to all
 // four old doors. The lower panel is three lapped horizontal boards.
 const door=0x62503f
 q.box(0,1.293,-.064,w,2.275,.079,0x332b24,wood)
 for(let s of sides)q.box(s*(w*.5-.061),1.293,0,.131,2.257,.103,door,wood)
 q.box(0,2.276,.004,w-.206,.274,.09,tint(door,.94),wood)
 q.box(0,.876,.004,w-.206,.168,.089,tint(door,1.12),wood)
 for(let j=0;j<3;j++)q.box(0,.282+j*.208,.005,w-.209,.2,.092,tint(door,1+j*.039),wood)
 q.box(0,1.911,.024,w-.198,.066,.055,door,wood)
 glass(q,0,w-.185,.957,2.141,.016,.419)
 if(!l)return
 for(let s of sides){
  q.box(s*(w/2-.133),1.544,.044,.039,1.192,.039,ash,wood)
  q.box(0,1.544+s*.59,.044,w-.212,.042,.039,ash,wood)
  for(let y of [.349,.695,2.227])q.disk(s*(w/2-.183),y,.067,.019,.019,iron,metal,6)
 }
 q.box(hand*(w/2-.076),1.064,.079,.085,.234,.039,0x423329,metal)
 q.ball(hand*(w/2-.071),1.079,.129,.037,bronze,metal,.043,.024,6)
 if(marks){
  q.front(-.074,1.4,-.006,.507,.22,0xe1d3ba,M.FABRIC)
  q.front(.032,1.734,-.006,.24,.109,0xe8e3cc,M.FABRIC)
  q.front(-.084,1.432,-.003,.351,.017,0x705853,M.MATTE)
  q.front(.024,1.758,-.003,.183,.022,0x573337,M.MATTE)
 }
}
function lantern(q,l,x,y){
 if(!l)return
 const f=q.sub(x,.187,0,y)
 f.pipe([0,0,-.211],[0,-.028,.016],.017,iron,metal,.014,6)
 f.pole(0,0,-.302,.283,.008,iron,metal,.009,5)
 if(l===2)for(let i=0;i<7;i++)f.sub(0,0,i*pi/2).box(0,-.042-i*.037,.003,.027,.036,.011,0x584233,metal)
 f.pole(0,0,-.473,.149,.059,0xe6d2a4,M.MATTE,.071,6)
 f.pole(0,0,-.331,.088,.101,iron,metal,.017,6)
 f.pole(0,0,-.53,.062,.022,iron,metal,.077,6)
 f.pole(0,0,-.569,.044,.013,bronze,metal,.021,5)
 if(l===2)for(let j=0;j<6;j++)f.sub(0,0,j*pi/3).pole(0,.067,-.485,.166,.009,iron,metal,.008,4)
}
function sideFrame(q,l,entry){
 // The lower portion of a window is closed by shutters. The bars
 // are outboard of them and the sill is laid in a row of headers.
 const w=entry?1.561:1.273,b=entry?.148:2.431,t=entry?2.962:3.663
 const h=t-b,y=b+h/2
 const a=reveal(q,0,w,b,t,.196,putty,wood)
 for(let s of sides)q.box(s*(w/2-.073),y,-.058,.173,h,.162,white,wood)
 arch(q,l,t+.064,w+.096,.092,.219,20)
 q.box(0,t,.011,w,.102,.073,white,wood)
 for(let i=0;i<9;i++){
  const u=i/8-.5
  q.box(u*w*.883,t+.043,-.041,w*.115,.064+.146*(1-4*u*u),.102,white,wood)
 }
 const Y=entry?2.467:b
 a.box(0,(Y+t)/2,-.075,w,t-Y,.101,0x2e2722,wood)
 q.box(0,Y,-.011,w,.138,.135,putty,wood)
 if(entry){
  pintles(a,l,w-.311,true)
  q.front(0,2.461,.076,.265,.115,iron,metal)
  sign(q,0,2.461,.083,.236,.093,'235',white,'Serif',610,1)
 }else{
  a.box(0,y,-.046,w,h,.102,0x3a302a,wood)
  for(let s of sides)a.box(s*w*.199,y,.021,w*.393,h-.084,.063,0x423933,wood)
  q.box(0,b-.122,.011,w+.1,.154,.217,0x83513b,M.BRICK)
  if(l)for(let j=-8;j<=8;j++)q.box(j*.079,b-.122,.103,.071,.12,.091,tint(old,1+.176*sin(j*21)),M.STUCCO)
 }
 if(l){
  for(let i=-2;i<=2;i++)q.box(i*(w-.304)/6,(t+Y)/2,-.059,.024,t-Y,.027,iron,metal)
  for(let t of entry?[2.743]:[b+.241,b+.901])q.box(0,t,-.037,w-.203,.032,.037,iron,metal)
 }
 lantern(q,l,0,t+.115)
}

function ramonaFront(q,l){
 arch(q,l,3.348,2.319,.298,.459,34)
 q.box(0,3.126,.031,2.378,.412,.112,white,wood)
 const f=reveal(q,0,1.803,.158,2.964,.228,white,wood)
 for(let s of sides)q.box(s*.813,1.491,-.013,.199,2.667,.127,putty,wood)
 q.box(0,2.764,-.001,1.831,.315,.12,white,wood)
 q.box(0,2.467,-.073,1.623,.334,.196,putty,wood)
 pintles(f,l,1.412,true)
 tiles(q,0,2.508,-.057,1.502,.452,.179,clay,l)
 sign(q,0,2.832,.068,.251,.107,'235',iron,'Serif',612,1)
 for(let s of sides)q.box(s*.836,.393,.036,.182,.473,.069,0x786252,M.STONE)
}

function lounge(q,l){
 // Four bays, with the two narrow door leaves under the second one.
 // The stained glass sign and the lounge lettering were gone by 2024.
 const W=6.939,dx=W/4
 const f=reveal(q,0,W,.164,4.162,.221,putty,wood)
 q.box(0,4.136,-.012,W+.053,.126,.166,white,wood)
 q.box(0,3.02,-.012,W+.053,.452,.166,white,wood)
 q.box(0,2.773,-.019,W+.12,.13,.192,putty,wood)
 q.box(0,3.273,-.019,W+.12,.113,.192,putty,wood)
 for(let i=0;i<=4;i++){
  let x=dx*(i-2)
  q.box(x,1.439,-.042,.173,2.76,.221,white,wood)
  q.box(x,3.691,-.056,.137,.911,.214,putty,wood)
  q.box(x,.267,-.008,.219,.417,.178,putty,wood)
 }
 for(let j=0;j<4;j++){
  const x=(j-1.5)*dx,v=f.sub(x,0)
  v.box(0,3.696,-.068,dx,.821,.096,0x362f2d,wood)
  glass(v,0,dx-.067,3.227,4.146,.017,.238)
  if(l)for(let i=-2;i<=2;i++)v.box(i*.283,3.691,.084,.022,.817,.026,iron,metal)
  if(j===1){
   for(let s of sides)pintles(v.sub(s*(dx-.117)/4,0),l,(dx-.132)/2,false,-s)
   q.box(x,2.588,-.063,dx-.098,.363,.221,putty,wood)
   tiles(q,x,2.438,-.067,dx-.042,.534,.226,clay,l)
   for(let s of sides)gooseneck(q,l,x+s*dx/2,3.636,-.055)
   continue
  }
  q.box(x,.346,-.068,dx-.098,.692,.204,brick,M.BRICK)
  q.box(x,.697,.016,dx-.083,.094,.194,putty,M.STONE)
  v.box(0,1.753,-.807,dx,2.477,.146,0x312722,wood)
  for(let s of sides)v.box(s*(dx-.15)/2,1.679,-.349,.066,2.217,.788,putty,wood)
  v.box(0,2.729,-.349,dx,.14,.792,putty,wood)
  v.box(0,.709,-.349,dx,.06,.792,putty,wood)
  if(l){
   for(let i=0;i<14;i++){
    const p=(i,y)=>v.p((i/14-.5)*dx,y,-.329+.053*sin(i*2.671))
    v.b.quad(p(i,.786),p(i+1,.783),p(i+1,2.693),p(i,2.693),0x793c39,M.FABRIC)
   }
  }
  if(j!==2)for(let s of sides)v.sub(s*(dx-.099)/4,-.054,s*.031)
   .front(0,1.737,0,(dx-.1)/2,1.971,tint(putty,.783+.062*s),M.FABRIC)
  glass(v,0,dx-.118,.722,2.748,-.012,.48)
 }
}
function ramona(b,l){
 const q=new Frame(b,77.74,-26.66,-pi/2)
 const A=-11.441
 // Deep enough to expose the returns and retain the side of the 233
 // brickwork where the newer front and the pecked old side meet.
 q.box(0,5.175,-.196,30.397,1.923,.352,old,M.BRICK)
 q.box(0,6.129,-.042,30.401,.096,.214,0x82513d,M.BRICK)
 course(q,0,4.68,-.026,30.387,0x98614d,[[0,.13,.073],[.084,.084,.051,.811]],M.BRICK)
 const field=(x,X,b,t,z,c,m=M.BRICK,uv)=>q.front((x+X)*.5,(b+t)*.5,z,X-x,t-b,c,m,uv)
 const wall=(x,X,b=0,t=4.227)=>field(x,X,b,t,-.102,old)
 const opening=(x,w,b,t)=>{
  wall(x-w*.5,x+w*.5,0,b)
  wall(x-w*.5,x+w*.5,t)
 }
 field(-15.199,A,2.944,4.657,0,brick)
 for(let s of sides)q.box(-13.299+s*1.391,1.512,-.134,.996,3.024,.268,brick,M.BRICK)
 q.box(A-.073,2.089,-.103,.148,4.178,.194,brick,M.BRICK)
 ramonaFront(q.sub(-13.299,0),l)
 const windows=[-7.981,-3.672,.637,4.918]
 let last=A
 for(let x of windows){
  const entry=x===windows[3]
  const w=entry?1.56:1.273
  wall(last,x-w*.5)
  opening(x,w,entry?.138:2.421,entry?2.951:3.612)
  last=x+w*.5
  sideFrame(q.sub(x,-.102),l,entry)
 }
 const start=7.714
 wall(last,start);wall(start+6.94,15.201)
 if(l===2){
  const uv=pecked()
  const coat=(x,X,b,t)=>{
   const U=i=>uv[0]+(uv[2]-uv[0])*i,V=i=>uv[1]+(uv[3]-uv[1])*i
   for(let a=x;a<X;a+=3.781){
    const d=Math.min(3.781,X-a)
    field(a,a+d,b,t,-.095,0xf8e9df,M.SIGN,[U(0),V(b/4.227),U(d/3.781),V(t/4.227)])
   }
  }
  let at=A
  for(let x of windows){
   const entry=x===windows[3],w=entry?1.571:1.29
   coat(at,x-w*.5,0,4.201)
   coat(x-w*.5,x+w*.5,entry?2.973:3.663,4.201)
   if(!entry)coat(x-w*.5,x+w*.5,0,2.3)
   at=x+w*.5
  }
  coat(at,start,0,4.201)
 }
 lounge(q.sub(start+3.47,-.083),l)
 if(l)for(let j of [0,1]){
  const x=14.768+j*.158,r=j?.039:.066
  q.pole(x,.032,.124,5.967,r,0x938c7d,metal,r,8)
  for(let y of [.426,2.702,4.738,5.977]){
   q.box(x,y,-.048,.066,.058,.164,ash,metal)
   q.pole(x,.032,y,.062,r+.012,0x65503d,metal,r+.012,8)
  }
 }
}

function alley(b,l){
 const q=new Frame(b,70.12,-41.86,pi)
 const red=0x914b44
 q.box(0,3.036,-.077,15.24,6.137,.146,red,M.STUCCO)
 q.box(0,6.129,.003,15.24,.096,.149,0x7b4b41,M.STONE)
 if(!l)return
 // Painted hollow clay blocks have much wider courses than the
 // regular brick on University.
 for(let j=0;j<31;j++){
  const y=.206+j*.197
  q.front(0,y,.001,15.227,.009,0x7a4338,M.STUCCO)
  if(l===2)for(let i=-18;i<=18;i++)q.front((i+(j%2)*.5)*.406,y+.095,.001,.009,.182,0x83433b,M.STUCCO)
 }
 q.box(0,1.274,.039,1.235,2.489,.076,iron,metal)
 q.front(0,1.251,.081,1.097,2.351,0x6e4340,wood)
 for(let j=-4;j<=4;j++)q.box(j*.117,1.271,.126,.022,2.412,.024,iron,metal)
 for(let y of [.158,1.101,1.243,2.428])q.box(0,y,.123,1.137,.042,.049,iron,metal)
 q.box(.491,1.109,.166,.128,.149,.055,0x795e44,metal)
 q.box(0,4.618,.026,.158,.243,.121,iron,metal)
 q.pipe([0,4.558,.055],[0,4.682,.472],.022,iron,metal)
 q.pipe([0,4.682,.472],[0,4.616,.676],.022,iron,metal)
 q.pole(0,.666,4.491,.135,.136,0xbdb4a0,metal,.074,10)
 q.pole(0,.666,4.414,.087,.131,0xf3deba,M.MATTE,.137,10)
}

export function mills(b,rec,l){
 // Roof and party wall. All three public elevations have their own
 // geometry so no generic side door or service awning gets added.
 shell(b,rec,l,brick,M.BRICK,'NES','W')
 const q=new Frame(b,70.12,tapRecess.z)
 q.box(0,4.491,-.142,15.224,3.315,.278,brick,M.BRICK)
 for(let [x,w]of [[-7.187,.866],[-.071,1.763],[7.236,.768]])
  q.box(x,1.468,-.169,w,2.936,.332,brick,M.BRICK)
 for(let s of sides){
  const v=q.sub((q.x-tapRecess.x)*s,0)
  arch(v,l,3.364,6.252,.624,.443,77)
  v.box(0,3.118,.026,6.262,.476,.152,white,wood)
  for(let y of [2.863,3.379])v.box(0,y,.061,6.286,.043,.131,putty,wood)
  for(let j=-1;j<=1;j++)gooseneck(v,l,j*.797,3.745,.012)
  if(s<0)tapRoom(v,l)
  else florist(v,l)
 }
 timber(q,l)
 ramona(b,l)
 alley(b,l)
}
