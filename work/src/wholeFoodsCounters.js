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
function fish(q,x,y,z,r,flesh,skin,l,R){
 const f=q.sub(x,z,R.b(-.287,.114)+(R()<.146?pi:0))
 const side=blend(skin,0xb4b5a3,R.b(.066,.508))
 f.ball(0,y,0,.146*r,side,M.VINYL,.046*r,.064*r,7)
 f.ball(.092*r,y+.013,0,.074*r,tint(side,1.104),M.VINYL,.042,.058,6)
 const A=f.p(-.121*r,y,0)
 f.b.tri(A,f.p(-.187*r,y+.009,.072*r),f.p(-.183*r,y+.009,-.066*r),skin,M.MATTE)
 f.b.tri(A,f.p(-.178*r,y+.033,0),f.p(-.181*r,y+.014,.069*r),flesh,M.MATTE)
 if(l===2){
  f.ball(.12*r,y+.041,.019,.011,ink,M.VINYL,.008,.009,5)
  f.pipe([-.111*r,y+.023,.042*r],[.073*r,y+.047,.039*r],.008,0xcbb29a,M.VINYL,.007,5,false)
  f.pipe([-.097*r,y+.028,-.018*r],[.062*r,y+.048,-.011*r],.008,tint(skin,.692),M.MATTE,.017,5,false)
  for(let j=0;j<4;j++){
   let X=(j*.033-.064)*r
   f.pipe([X,y+.039,.023],[X-.012,y+.041,-.02],.0024,0x344e50,M.MATTE,.002,4,false)
  }
 }
}
function fillet(q,x,y,z,flesh,l,R){
 const v=q.sub(x,z,R.b(-.304,.235)+(R()<.245?pi:0))
 const u=R.b(.193,.296),t=R.b(.083,.144)
 const contour=[[-u*.5,-t*.41],[.039,-t*.54],[u*.477,-t*.16],[u*.361,t*.433],[-u*.313,t*.441]]
 for(let i=0;i<contour.length;i++){
  const [a,b]=contour[i],[c,d]=contour[(i+1)%contour.length]
  v.b.quad(v.p(a,y,b),v.p(c,y,d),v.p(c,y+.043,d),v.p(a,y+.043,b),tint(flesh,.898),M.MATTE)
  v.b.tri(v.p(0,y+.054,0),v.p(c,y+.043,d),v.p(a,y+.043,b),flesh,M.VINYL)
 }
 if(l===2)for(let i=-2;i<=2;i++){
  let a=u*i*.119
  v.b.quad(v.p(a,y+.054,-t*.365),v.p(a-.027,y+.054,t*.344),v.p(a-.032,y+.054,t*.344),v.p(a-.005,y+.054,-t*.355),tint(flesh,1.31),M.MATTE)
 }
}
function shrimp(q,x,y,z,l,R){
 const size=l===2?6:3
 for(let j=0;j<size;j++){
  let f=q.sub(x+R.b(-.096,.096),z+R.b(-.044,.046),R()*TAU)
  let h=y+R.b(.013,.057)+j*.003
  let p=i=>[.028*cos(i),h,.03*sin(i)]
  const c=tint(0xe3aa8b,R.b(.796,1.214))
  for(let s=0;s<4;s++)f.pipe(p(s),p(s+1),.018-s*.0027,s%2===1?tint(c,1.121):c,M.VINYL,.015-s*.0026,5,false)
  f.b.tri(f.p(...p(4)),f.p(.027,h+.013,-.046),f.p(.012,h+.017,-.016),0xbf7953,M.VINYL)
 }
}
function cheese(q,x,y,z,k,l,R){
 const base=[0xe6a73d,0xf3e8c6,0xd49b46,0xe5c893,0xebe0ba,0xe4daba,0xf2ddbb][k%7]
 let body=tint(base,R.b(.926,1.089))
 const v=q.sub(x,z,R.b(-.681,.538)+(R()>.725?pi:0))
 const h=R.b(.046,.081)
 if(k===1||k===5||k===2&&R()<.417){
  const r=R.b(.065,.092),wax=k===2
  v.pole(0,0,y,h,r,wax?0x8f3925:body,M.MATTE,r,10)
  if(l===2){
   const c=R.pick([0x386158,oak,0x8d412e,0x576c83])
   v.pole(0,0,y+h,.004,.63*r,c,M.PLANK,.62*r,9)
   v.pole(0,0,y+h+.004,.002,.454*r,paper,M.MATTE,.474*r,7)
   v.flat(0,y+h+.0066,0,r*.561,r*.157,c,M.MATTE)
  }
 }else if(k===6){
  v.pipe([-.092,y+.042,0],[.092,y+.042,0],.044,body,M.MATTE,.044,8)
  v.pipe([-.032,y+.042,0],[.032,y+.042,0],.046,tint(0x607d6c,R.b(.75,1.232)),M.MATTE,.046,8,false)
 }else{
  const Y=y+.016+h
  const A=t=>v.p(-.106,t,-.047),B=t=>v.p(.1,t,-.042),C=t=>v.p(.062,t,.063)
  v.b.tri(A(Y),C(Y),B(Y),body,M.VINYL)
  for(let [a,b,c]of [[A,B,body],[B,C,k===2?0xad3426:0xb67b36],[C,A,body]])v.b.quad(a(y),a(Y),b(Y),b(y),c,M.MATTE)
  if(l===2){
   v.flat(.026,Y+.002,-.004,.059,.031,0xf6e9ce,M.MATTE)
   v.flat(.024,Y+.003,-.004,.036,.007,k===4?slate:oak,M.MATTE)
   if(k===4)for(let i=0;i<6;i++){
    let t=R.b(.21,.769),x=-.105+.168*t
    v.front(x,y+R.b(.019,.066),-.047+t*.112,.021,.006,slate,M.MATTE)
   }
  }
 }
}
const slate=0x67746f
// The case lights bring out marbling on the older dry cuts. The pork
// chops have lighter flesh and a short crescent of bone near the rim.
function marbling(pork,aged,seed){
 return pic('whole.butcher.'+[pork,aged,seed].join('.'),109,76,(c,w,h)=>{
  const R=rng(774+seed*51)
  const g=c.createRadialGradient(w*.48,h*.53,3,w*.47,h*.52,w*.571)
  g.addColorStop(0,pork?'#e99c89':aged?'#972a25':'#c2362d')
  g.addColorStop(.82,pork?'#e4937d':aged?'#7a2322':'#a52827')
  g.addColorStop(1,pork?'#edb498':'#c25749')
  c.fillStyle=g
  c.fillRect(0,0,w,h)
  for(let i=0;i<(pork?8:29);i++){
   const x=R.b(-27,w),y=R.b(13,h+11),d=R.b(10,61),e=R.b(-37,-18)
   c.beginPath()
   c.moveTo(x,y)
   c.bezierCurveTo(x+d*.312,y+e*.726,x+d*.619,y+e*.494,x+d,y+e)
   c.strokeStyle=i%2?'rgba(253,201,176,.55)':'rgba(101,35,32,.26)'
   c.lineWidth=R.b(.57,1.883)
   c.stroke()
  }
  c.beginPath()
  c.moveTo(6,R.b(12,34));c.bezierCurveTo(35,17,46,R.b(48,77),104,26)
  c.strokeStyle='#edb4a0';c.lineWidth=R.b(1.54,3.94);c.stroke()
 })
}
function chop(v,y,k,l,R){
 const pork=k===3||k===7,aged=k===10||k===5
 const w=R.b(.096,.133),d=R.b(.059,.077),h=R.b(.041,.082)
 const shade=tint(pork?0xdb9282:aged?0x972e22:0xb33027,R.b(.837,1.117))
 const c=tint(0xf0b99e,R.b(.896,1.099)),r=R.b(.018,.051),phase=R()*TAU
 const n=l===2?11:8
 const uv=l===2?marbling(pork,aged,Math.floor(R()*4)):null
 const P=(i,s=1)=>{
  let a=i*TAU/n,f=1+r*sin(a*3+phase)
  return [f*s*(cos(a)+.061*sin(a*2)),f*s*sin(a)]
 }
 const p=(a,y)=>v.p(a[0]*w,y,a[1]*d)
 const map=([x,z])=>[(uv[0]+uv[2])/2+x*(uv[2]-uv[0])*.424,(uv[1]+uv[3])/2+z*(uv[3]-uv[1])*.437]
 const Y=y+h
 for(let i=0;i<n;i++){
  const a=P(i),b=P(i+1),u=P(i,.824),t=P(i+1,.824)
  const fat=sin(i*TAU/n+phase)>.046
  v.b.quad(p(a,y),p(a,Y-.007),p(b,Y-.007),p(b,y),fat?c:shade,M.VINYL)
  v.b.quad(p(a,Y-.007),p(u,Y),p(t,Y),p(b,Y-.007),fat?c:shade,M.VINYL)
  const C=v.p(0,Y+.01,0)
  if(uv)v.b.tri(C,p(t,Y),p(u,Y),0xfff9f2,M.SIGN,null,[...map([0,0]),...map(t),...map(u)])
  else v.b.tri(C,p(t,Y),p(u,Y),shade,M.VINYL)
 }
 if(pork&&l===2){
  v.pipe([-.067,Y-.006,.031],[.044,Y+.004,.041],.007,linen,M.MATTE,.016,5)
  v.pipe([.044,Y+.004,.041],[.088,Y-.003,.013],.016,linen,M.MATTE,.01,5)
 }
}
function poultry(v,y,turkey,l,R){
 const c=tint(turkey?0xd69a81:0xe9b394,R.b(.896,1.087))
 const r=R.b(.046,.061)
 if(turkey||R()>.502){
  v.ball(-.024,y+.044,.006,.089,c,M.VINYL,.042,.064,8)
  v.ball(.032,y+.036,-.014,.071,tint(c,.952),M.VINYL,.039,.046,7)
  if(l===2)v.pipe([-.082,y+.041,.043],[.056,y+.027,.028],.012,0xebc4a5,M.VINYL,.008,5,false)
  return
 }
 const tip=[.101,y+.026,.016]
 v.ball(-.049,y+.046,-.009,r*1.148,c,M.VINYL,r,r,7)
 v.pipe([-.041,y+.062,-.011],[.064,y+.029,.008],r*.847,tint(c,.978),M.VINYL,r*.391,8,false)
 v.pipe([.022,y+.031,.004],tip,.016,cream,M.MATTE,.011,6)
 for(let d of [-1,1])v.ball(.097,y+.029,.016+.008*d,.016,0xe4c6a7,M.MATTE,.014,.011,5)
}
function meat(q,x,y,z,k,l,R){
 const v=q.sub(x,z,R.b(-.461,.344)+(R()<.17?pi:0))
 const c=tint(k===2?0xad5142:0x973922,R.b(.869,1.124))
 if(k===2||k===8){
  for(let j=-1;j<=1;j++){
   const r=R.b(.019,.024),z0=j*.044,y0=y+r+.006
   const C=tint(c,R.b(.883,1.118))
   const a=[-.104,y0,z0-.012],b=[0,y0+.003,z0+.012],d=[.108,y0,z0-.011]
   v.pipe(a,b,r*.867,C,M.VINYL,r,6,false)
   v.pipe(b,d,r,C,M.VINYL,r*.841,6,false)
   for(let u of [a,d])v.ball(...u,r*.844,C,M.VINYL,r*.879,r*.879,5)
  }
 }else if(k===4||k===9)poultry(v,y,k===9,l,R)
 else if(k===1){
  const c=tint(0xc64f47,R.b(.847,1.186))
  v.ball(0,y+.025,0,.113,c,M.MATTE,.042,.065,7)
  if(l===2)for(let j=-4;j<=4;j++){
   const u=j*.013,h=y+.067-j*j*.0013
   const f=tint(c,R.b(.874,1.156))
   v.pipe([-.087,h-.019,u],[0,h,u+.007],.007,f,M.MATTE,.009,4,false)
   v.pipe([0,h,u+.007],[.089,h-.024,u],.009,f,M.MATTE,.007,4,false)
  }
 }else if(k===6){
  for(let n=-1;n<=1;n++){
   let c1=tint(c,R.b(.884,1.301)),z=n*.052
   v.box(0,y+.031,z,.178,.05,.049,c1,M.MATTE)
   v.box(.012,y+.059,z,.149,.012,.023,0xecc7a4,M.MATTE)
   v.box(-.023,y+.064,z,.133,.014,.046,c1,M.VINYL)
  }
 }else chop(v,y,k,l,R)
}
function garnish(f,x,y,z,R,lemon){
 if(lemon){
  const r=.041
  f.pole(x,z,y,.008,r,0xe4bd48,M.MATTE,r,8)
  f.pole(x,z,y+.008,.004,r*.836,0xf1de9e,M.MATTE,r*.836,8)
  for(let j=0;j<3;j++){
   const a=pi*j/3
   f.pipe([x+cos(a)*r*.76,y+.013,z+sin(a)*r*.76],[x-cos(a)*r*.76,y+.013,z-sin(a)*r*.76],.0014,paper,M.MATTE,.001,4,false)
  }
 }
 const g=f.sub(x-.041,z,R()*TAU)
 for(let j=0;j<9;j++){
  const a=j*2.4,s=R.b(.032,.074),h=R.b(.019,.048)
  const p=(d,y1,t)=>g.p(cos(a)*d-sin(a)*t,y+y1,sin(a)*d+cos(a)*t)
  const A=p(0,0,0),T=p(s,h,0)
  const c=tint(0x4a7a35,R.b(.703,1.239))
  g.b.quad(A,p(s*.578,h*.604,.016),T,p(s*.729,h*.931,-.019),c,M.MATTE)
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
  const items=sea?(i===2?4:3):dairy?4:i===4||i===9?4:3
  const rows=l===2?(i===4&&!dairy?4:5):3
  const rowStep=.868/rows,step=(dx-.032)/items,phase=R.b(-.03,.027),partial=R()>.417?R.b(-.346,.336):3
  for(let j=0;j<rows;j++)for(let t=0;t<items;t++){
   const shift=(j%2-.5)*min(step*.16,.033)
   let X=step*(t+.5-items*.5)+R.b(-.016,.014)+shift,Z=(j+.5-rows*.5)*rowStep+R.b(-.015,.014)
   let y=b+(Z<0?.209:.17)
   if(j===rows-1&&Math.abs(X-partial)<.151||R()<.029)continue
   if(dairy){
    if(i===7){
     for(let a=0;a<7;a++)f.ball(X+R.b(-.083,.079),y+R.b(.012,.049),Z+R.b(-.073,.061),.027,R.pick([0x44312d,0x808449]),M.VINYL,.028,.022,5)
    }else cheese(f,X,y,Z,i,l,R)
   }else if(sea){
    if(i===1||i===6)fish(f,X,y+.036,Z,R.b(.764,.937),0xd3b292,tint(0x749392,R.b(.81,1.129)),l,R)
    else if(i===2)shrimp(f,X,y,Z,l,R)
    else fillet(f,X,y,Z,tint(i===0||i===4?0xeb865c:0xd7c49f,R.b(.821,1.139)),l,R)
   }else meat(f,X,y,Z,i,l,R)
  }
  if(l===2&&!dairy){
   garnish(f,dx*.399,b+.206,.362,R,sea)
   if(R()>.413)garnish(f,-dx*.389,b+.247,-.331,R,sea)
  }
  const ticket=f.sub(phase*2,.449,phase*2.3)
  price(ticket,0,.879,0,.287,.159,list[i],['9.99','6.49','7.99','8.49','12.99','14.99'][i%6],'lb',i%7===4?0x446d43:c,l)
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
