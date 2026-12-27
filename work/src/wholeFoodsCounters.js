// Refrigerated showcases and the rear specialty departments. The long
// counters use matching profiles, with different stock, equipment and
// fittings for the meat, seafood, cheese, bakery and prepared food areas.
import {M,pi,TAU,max,min,tint,mix,blend,round,sin,cos,rng} from './palette.js'
import {pic,sign} from './atlas.js'
import {forest,ink,leaf,paper,grain,silver,steel,wood,gilt,board,price,suspended,brand,letters,motif,shelfCard} from './wholeFoodsPrint.js'
import {pack} from './wholeFoodsAisles.js'
const coal=0x282723,oak=0x864d29,lightOak=0xc59361,black=0x282625,chrome=0xc0c3bc,cream=0xf1e9d9,linen=0xe2dbcd
export function cabinet(q,w,d,h,l,woodFront=true){
 const c=woodFront?lightOak:steel
 q.box(0,.093,0,w-.071,.192,d-.099,ink,M.METAL,31)
 q.box(0,(h+.101)/2,0,w-.058,h-.111,d-.042,c,woodFront?M.PLANK:M.METAL,31)
 q.box(0,h-.033,0,w,.069,d,silver,M.METAL)
 q.box(0,h-.093,d*.48,w,.049,.045,ink,M.METAL,31)
 q.box(0,.157,d*.471,w-.036,.086,.062,chrome,M.METAL,31)
 if(!l)return
 const n=max(1,round(w/.81)),s=w/n
 for(let j=0;j<n;j++){
  const x=s*(j+.5-n*.5)
  q.box(x,h*.473,d*.5-.018,s-.041,h-.335,.021,tint(c,.926+.076*sin(j*18.13)),woodFront?M.PLANK:M.METAL,31)
  if(!woodFront)q.box(x+.19,h*.684,d*.5+.011,.171,.028,.033,ink,M.METAL,31)
 }
 if(woodFront&&l===2)for(let i=0;i<3;i++)q.box(0,.211+i*.079,d*.5-.005,w-.064,.009,.011,0x866040,M.PLANK,17)
}
export function vitrine(q,w,d,l,h=1.414,b=.579){
 const z=d*.5,m=h-.181,p=q.p.bind(q)
 cabinet(q,w,d,b,l)
 q.box(0,b+.032,0,w-.056,.061,d-.084,ink,M.METAL)
 q.box(0,b+.081,z-.041,w,.133,.091,chrome,M.METAL)
 q.box(0,b+.076,z+.009,w,.092,.029,coal,M.METAL)
 q.box(0,b+.154,-z+.037,w,.307,.076,steel,M.METAL)
 const n=max(1,round(w/1.324)),s=w/n
 // Rounded shoulder over a vertical front and a deeper flat writing ledge.
 const points=[[b+.126,z-.024],[m,z-.067],[h-.057,z-.161],[h,z-.273],[h,-z+.037]]
 for(let j=0;j<4;j++){
  let [y,Z]=points[j],[Y,T]=points[j+1]
  q.b.quad(p(-w*.5,y,Z),p(w*.5,y,Z),p(w*.5,Y,T),p(-w*.5,Y,T),0x4aff00,78)
 }
 for(let k=0;k<=n;k++){
  const x=s*(k-n*.5)
  const thick=k===0||k===n?.038:.018
  for(let j=0;j<4;j++){
   const [y,Z]=points[j],[Y,T]=points[j+1]
   q.beam([x,y,Z],[x,Y,T],thick,thick,silver,M.METAL)
  }
  if(!k||k===n){
   q.b.quad(p(x,b+.082,-z),p(x,b+.097,z-.051),p(x,m,z-.073),p(x,h,-z),0x63ff08,78)
   q.box(x,(h+b)/2,-z+.034,.068,h-b,.083,steel,M.METAL)
  }
 }
 q.box(0,h-.023,-z+.062,w,.069,.103,chrome,M.METAL)
 q.box(0,h-.017,z-.225,w,.024,.067,silver,M.METAL)
 q.box(0,h-.052,z-.221,w,.022,.023,0xf9e1ac,M.GLOW)
 if(l===2)for(let k=0;k<n;k++){
  let x=s*(k+.5-n*.5)
  q.front(x,(h+b)/2,-z+.039,s-.016,h-b-.021,0x4aff00,78)
  q.box(x-s*.42,b+.524,-z+.012,.029,.142,.029,coal,M.METAL)
 }
}

const special={
 meat:['MEAT & POULTRY','Butcher counter','meat',0x7d392e],
 seafood:['SEAFOOD','Fish & shellfish','fish',0x2e6468],
 cheese:['SPECIALTY','Cheese & olives','cheese',0x794525]
}
const names={
 meat:['BEEF','GROUND BEEF','SAUSAGE','PORK','CHICKEN','RIB EYE','SHORT RIBS','PORK CHOPS','ITALIAN SAUSAGE','TURKEY','DRY AGED'],
 seafood:['SALMON','TROUT','SHRIMP','ROCKFISH','SOCKEYE','HALIBUT','SOLE'],
 cheese:['AGED CHEDDAR','BRIE','GOUDA','PARMESAN','BLUE CHEESE','FETA','GOAT CHEESE','OLIVES']
}
export function backdrop(f,w,h,title,subtitle,icon,c,l){
 const depth=-.033
 f.box(0,h*.5,depth,w-.003,h,.053,0xe6dfd1,M.STUCCO)
 f.box(0,h-.034,.046,w+.023,.081,.159,oak,M.PLANK)
 if(!l)return
 const mid=h-.53
 f.box(0,mid,.019,w-.037,.849,.092,c,M.PLANK)
 f.box(0,mid+.447,.043,w-.014,.057,.151,grain,M.PLANK)
 f.box(0,mid-.448,.043,w-.014,.051,.155,wood,M.PLANK)
 // A contrasting hand-painted icon is repeated only at each department.
 const id='whole.back.'+title
 const uv=pic(id,581,127,(ctx,W,H)=>{
  motif(ctx,icon,63,63,59,'#feecc6','#334638')
  letters(ctx,title,348,45,435,46,'#fff7e7','Georgia',675,1)
  letters(ctx,subtitle,348,95,405,22,'#f8d697','Sans',560,1.6)
 })
 sign(f,0,mid,.072,min(w-.137,4.956),.782,uv)
 const n=round(w/.219)
 if(l===2){
  // Glazed subway-tile joints. Offset courses behind the cutting board.
  for(let j=0;j<13;j++){
   let y=.897+j*.119
   f.box(0,y,.004,w,.006,.009,0xbbb6a7,M.METAL,17)
   if(j===12)break
   for(let k=0;k<n;k++){
    let x=w*((k+.25+.5*(j%2))/n-.5)
    f.front(x,y+.059,.011,.005,.112,0xb3aa94,M.MATTE)
   }
  }
 }
 f.box(0,2.268,.073,w,.081,.173,steel,M.METAL)
 f.box(0,2.224,.131,w-.051,.014,.033,0xffdfac,M.GLOW)
 f.box(0,h+.139,.223,w,.178,.535,lightOak,M.PLANK)
}
function fish(q,x,y,z,r,flesh,skin,l){
 const f=q.sub(x,z,-.147)
 f.ball(0,y,0,.146*r,skin,M.VINYL,.046*r,.064*r,7)
 f.ball(.092*r,y+.013,0,.074*r,tint(skin,1.104),M.VINYL,.042,.058,6)
 const A=f.p(-.121*r,y,0)
 f.b.tri(A,f.p(-.187*r,y+.009,.072*r),f.p(-.183*r,y+.009,-.066*r),skin,M.MATTE)
 f.b.tri(A,f.p(-.178*r,y+.033,0),f.p(-.181*r,y+.014,.069*r),flesh,M.MATTE)
 if(l===2){
  f.ball(.12*r,y+.041,.019,.011,ink,M.VINYL,.008,.009,5)
  f.pipe([-.111*r,y+.023,.042*r],[.073*r,y+.047,.039*r],.008,0xcbb29a,M.VINYL,.007,5,false)
 }
}
function fillet(q,x,y,z,flesh,l,R){
 const v=q.sub(x,z,R.b(-.164,.164))
 const u=R.b(.21,.28),t=R.b(.064,.109)
 const contour=[[-u*.5,-t*.41],[.039,-t*.54],[u*.477,-t*.16],[u*.361,t*.433],[-u*.313,t*.441]]
 for(let i=0;i<contour.length;i++){
  const [a,b]=contour[i],[c,d]=contour[(i+1)%contour.length]
  v.b.quad(v.p(a,y,b),v.p(c,y,d),v.p(c,y+.043,d),v.p(a,y+.043,b),tint(flesh,.898),M.MATTE)
  v.b.tri(v.p(0,y+.054,0),v.p(c,y+.043,d),v.p(a,y+.043,b),flesh,M.VINYL)
 }
 if(l===2)for(let i=-2;i<=2;i++){
  let a=u*i*.127
  v.b.quad(v.p(a,y+.056,-t*.355),v.p(a-.026,y+.054,t*.344),v.p(a-.032,y+.054,t*.344),v.p(a-.005,y+.056,-t*.355),tint(flesh,1.42),M.MATTE)
 }
}
function cheese(q,x,y,z,k,l,R){
 let body=[0xe6a73d,0xf3e8c6,0xd49b46,0xe5c893,0xf0dab5,0xdcd5b1,0xf2ddbb][k%7]
 const v=q.sub(x,z,R.b(-.481,.481))
 if(k===1||k===5){
  const r=R.b(.071,.091)
  v.pole(0,0,y,.055,r,body,M.MATTE,r,10)
  if(l===2)v.pole(0,0,y+.053,.003,.052,oak,M.PLANK,.056,7)
 }else{
  const Y=y+.076
  const A=t=>v.p(-.106,t,-.047),B=t=>v.p(.1,t,-.042),C=t=>v.p(.062,t,.057)
  v.b.tri(A(Y),C(Y),B(Y),body,M.VINYL)
  for(let [a,b,c]of [[A,B,body],[B,C,0xb67b36],[C,A,body]])v.b.quad(a(y),a(Y),b(Y),b(y),c,M.MATTE)
  if(l===2)v.flat(.026,Y+.002,-.002,.061,.031,0xf6e9ce,M.MATTE)
 }
}
function meat(q,x,y,z,k,l,R){
 let v=q.sub(x,z,R.b(-.11,.11)),c=tint([0xb43c33,0xae4435,0xa0422d,0xd68268,0xeab197][k%5],R.b(.94,1.108))
 if(k%5===2){
  for(let j=-1;j<=1;j++)v.ball(0,y+.032,.039*j,.118,c,M.VINYL,.031,.023,6)
 }else if(k%5===4){
  v.ball(.012,y+.056,0,.084,c,M.VINYL,.057,.067,6)
  v.pipe([-.089,y+.035,0],[.006,y+.051,0],.017,cream,M.MATTE,.041,6)
 }else{
  const r=R.b(.107,.127)
  v.ball(0,y+.036,0,r,0xe8b79a,M.MATTE,.043,.072,7)
  v.ball(-.009,y+.054,0,r*.861,c,M.VINYL,.038,.059,7)
  if(l===2&&k%5===0){
   v.pipe([-.043,y+.084,.042],[.037,y+.092,-.031],.004,0xf1cdb4,M.MATTE,.006,4,false)
   v.pipe([-.071,y+.076,.029],[-.029,y+.089,-.026],.006,0xe8c3a3,M.MATTE,.003,4,false)
  }
 }
}
export function scaleHead(q,l,h=1.42){
 q.box(0,h+.043,0,.427,.081,.339,ink,M.METAL)
 q.box(0,h+.097,0,.386,.043,.331,chrome,M.CHROME)
 q.pole(.146,-.134,h+.053,.278,.022,steel,M.METAL)
 q.box(.021,h+.333,-.131,.322,.158,.087,coal,M.METAL)
 q.front(.024,h+.333,-.084,.286,.112,0x89b5a6,M.GLOW)
 if(l)sign(q,.025,h+.335,-.082,.231,.066,'0.00   0.00',ink,'Narrow',650,1)
}
function specialty(q,o,l,R){
 const {w,d,v}=o,[title,subtitle,icon,c]=special[v],list=names[v]
 const b=.589
 vitrine(q,w,d,l,1.418,b)
 const back=q.sub(0,-1.982)
 backdrop(back,w,3.289,title,subtitle,icon,c,l)
 cabinet(back.sub(0,.293),w-.077,.56,.907,l,false)
 if(!l)return
 const count=list.length,dx=w/count
 // A few surface-mounted price cards sit on the divider rails. The
 // contrast is deliberately low behind the sloped front of the case.
 for(let i=0;i<count;i++){
  const x=(i+.5-count/2)*dx,f=q.sub(x,0)
  const sea=v==='seafood',dairy=v==='cheese'
  f.box(0,b+.112,0,dx-.019,.113,d-.216,sea?0xcfdee1:0x4b4640,sea?M.STONE:M.METAL)
  if(l===2&&sea)for(let j=0;j<22;j++)f.ball(R.b(-.399,.377),b+.167,R.b(-.429,.421),.057,0xe6eeed,M.VINYL,.03,.063,4)
  f.box(0,b+.167,-.246,dx-.024,.087,.455,sea?0xdbebec:0x736c5e,M.MATTE)
  f.box(-dx*.5,b+.162,0,.022,.237,d-.092,steel,M.METAL)
  const items=dairy?4:3,rows=l===2?5:3
  for(let j=0;j<rows;j++)for(let t=0;t<items;t++){
   let X=dx*((t+.5)/items-.5)+R.b(-.012,.011),Z=(j+.5-rows*.5)*.876/rows,y=b+(Z<0?.209:.17)
   if(dairy){
    if(i===7){
     for(let a=0;a<4;a++)f.ball(X+R.b(-.087,.088),y+.025,Z+R.b(-.074,.072),.03,R.pick([0x34312d,0x808449]),M.VINYL,.027,.028,5)
    }else cheese(f,X,y,Z,i,l,R)
   }else if(sea){
    if(i===1||i===6)fish(f,X,y+.036,Z,.872,0xd3b292,0x879a92,l)
    else if(i===2)for(let j=0;j<3;j++)f.ball(X+.064*(j-1),y+.035,Z,.029,0xe3aa8b,M.VINYL,.03,.061,5)
    else fillet(f,X,y,Z,i===0||i===4?0xeb865c:0xd7c49f,l,R)
   }else meat(f,X,y,Z,i,l,R)
  }
  price(f,0,.88,.446,.29,.164,list[i],['9.99','6.49','7.99','8.49','12.99','14.99'][i%6],'lb',c,l)
  if(i%3===0){
   f.box(.124,.927,-1.619,.527,.039,.358,grain,M.PLANK)
   f.box(.057,.956,-1.54,.294,.017,.073,chrome,M.METAL)
  }
 }
 scaleHead(q.sub(-w*.274,-.248),l)
 const f=back.sub(w*.318,.28)
 if(v==='cheese'){
  for(let j=0;j<4;j++){
   f.pole(0,0,.915+j*.149,.148,.228,tint(gilt,.896+.027*j),M.MATTE,.231,13)
   f.box(0,1+j*.149,.23,.159,.047,.007,paper,M.MATTE)
  }
 }else{
  f.box(.081,1.164,.04,.909,.526,.445,chrome,M.METAL)
  f.box(.077,1.246,.117,.738,.294,.349,steel,M.METAL)
  f.box(.079,1.187,.303,.599,.192,.078,ink,M.METAL)
  f.box(.067,1.141,.317,.512,.038,.039,chrome,M.METAL)
  f.disk(-.261,1.202,.351,.023,.024,0xbf3e23,M.MATTE,8)
 }
 for(let x of [-w*.453,w*.404]){
  const f=back.sub(x,.054)
  f.box(0,1.713,0,.987,.726,.047,oak,M.PLANK)
  board(f,0,1.713,.048,.922,.657,v==='seafood'?'SEAFOOD':v==='meat'?'BUTCHER':'CHEESE',
   'Ask our team','',c,l)
 }
}

function mochi(q,o,l,R){
 const {w,d}=o
 cabinet(q,w,d,.903,l)
 q.box(0,.957,0,w-.058,.122,d-.044,ink,M.METAL)
 q.box(0,1.172,-d*.473,w,.493,.066,ink,M.METAL)
 board(q,0,1.341,-d*.443,w-.061,.362,'MOCHI','Ice cream','',0x8d4154,l)
 for(let s of [-1,1])q.box(s*(w*.5-.011),1.064,0,.033,.253,d,steel,M.METAL)
 if(!l)return
 // Six varieties in a covered freezer and the small cardboard sleeves.
 const colors=[0xe4acc0,0xe5ce8d,0xb0bf71,0xdfdbc8,0xa97660,0xc4a0c3]
 for(let j=0;j<3;j++)for(let k=0;k<2;k++){
  const u=q.sub((j-1)*.711,(k-.5)*.623)
  const c=colors[j*2+k]
  u.box(0,1.048,0,.681,.058,.595,silver,M.METAL)
  for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){
   if(R()>.946)continue
   u.ball(a*.119,1.111,b*.104,.056,tint(c,R.b(.944,1.063)),M.MATTE,.047,.05,l>1?6:5)
  }
  if(l===2)shelfCard(u,0,1.153,.287,j*2+k,false,.126,.063)
 }
 q.flat(0,1.193,0,w-.042,d-.046,0x62ff00,78)
 for(let u of [-.448,.478])q.box(u,1.224,.386,.287,.043,.078,chrome,M.METAL)
 q.box(0,1.204,0,.026,.048,d-.022,steel,M.METAL)
 q.box(0,1.224,-.609,1.103,.067,.145,0xd1ad79,M.PLANK)
}
function wall(q,o,l){
 const {w,d}=o
 const h=w>5?4.271:4.367
 q.box(0,h*.5,0,w,h,d,0xddd3bd,M.STUCCO)
 if(l&&w>5){
  q.box(0,3.639,d*.5-.01,w,.29,.119,oak,M.PLANK)
  q.box(0,3.837,d*.5-.01,w,.037,.197,lightOak,M.PLANK)
  for(let x of [-12.6,-8.4,-4.2,0,4.2,8.4,12.6]){
   q.box(x,3.659,d*.5+.061,.207,.263,.077,steel,M.METAL)
   q.disk(x,3.671,d*.5+.117,.033,.036,ink,M.METAL,6)
  }
 }
}
function returns(q,o,l){
 const {w,d,v}=o
 if(v==='deli'){
  q.box(0,.603,0,w,1.174,d,oak,M.PLANK)
  q.box(0,1.179,0,w,.074,d+.013,silver,M.METAL)
  for(let s of [-1,1])q.box(.381*s,.538,.086,.032,.899,.031,black,M.METAL)
  if(l)sign(q,0,.769,.091,.59,.112,'TEAM ONLY',paper,'Narrow',730,1.2)
 }else{
  const rear=v==='fish',h=rear?3.112:2.249
  q.box(0,h*.5,0,w,h,d,0xdedbd1,M.STUCCO)
  const z=d*.5
  q.box(0,.096,z,w,.177,.013,silver,M.METAL)
  if(!l)return
  if(rear){
   q.box(0,1.193,z+.016,1.109,2.376,.054,chrome,M.METAL)
   q.box(0,1.181,z+.043,1.003,2.317,.016,steel,M.METAL)
   q.box(0,1.706,z+.073,.497,.491,.057,chrome,M.METAL)
   q.front(0,1.706,z+.106,.437,.437,0x495e5a,M.GLASS)
   q.box(.386,1.092,z+.086,.103,.376,.047,chrome,M.CHROME)
   sign(q,0,1.264,z+.069,.693,.108,'TEAM ONLY',paper,'Narrow',682,.9)
   q.box(0,.203,z+.072,.943,.342,.019,silver,M.METAL)
  }else{
   q.box(0,2.191,z+.072,w,.111,.162,lightOak,M.PLANK)
   for(let s of [-1,1]){
    q.box(.731*s,1.766,z+.017,.475,.713,.054,0x996449,M.PLANK)
    sign(q,.731*s,1.752,z+.053,.313,.313,brand())
   }
  }
 }
}
export function rearCounters(q,o,l){
 const R=rng(o.x*774.5+o.z*.367)
 if(o.kind==='stockRoom')wall(q,o,l)
 else if(o.kind==='case')specialty(q,o,l,R)
 else if(o.kind==='return')returns(q,o,l)
 else mochi(q,o,l,R)
}
