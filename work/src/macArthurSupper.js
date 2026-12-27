// Table, chair, actor and barrier placement share the same transforms.
// Espresso-brown slatted dining chairs inside, metal café seating on the
// arbor terrace. Long banquettes leave the cross aisle open by the bar.
import {M,pi,TAU,sin,cos,rng,abs,tint} from './palette.js'
import {post,cream,white,iron,cherry,brass,cinder} from './macArthurMillwork.js'
import {macFloor as F,gardenFloor,house} from './macArthurPlan.js'
import {pic,textFit,sign} from './atlas.js'
const oak=0x5b311e,raisin=0x472320,seat=0x90462f,brandy=0x8a512a
const dish=0xfff5d7,silver=0xcac8bc,linen=0xfcf3e4
const seats=[],arrangements=[]
function place(x,z,a,n,type,guests=[]){
 const terrace=type==='arbor',outdoor=terrace||type==='deck'
 const booth=type==='booth'||type==='leather',round=n>4
 const w=round?1.582:n===4?1.423:.894,d=round?w:.883
 const f=house(null).sub(x,z,a,terrace?gardenFloor:F)
 const setting={x,z,a,n,type,booth,outdoor,round,w,d,index:arrangements.length,chairs:[]}
 const R=rng(89123+arrangements.length)
 for(let i=0;i<n;i++){
  const v=i<n/2?-1:1
  const t=round?TAU*i/n:v===-1?0:pi
  const u=round?0:(i%(n/2)-(n/2-1)/2)*.643
  const dist=round?1.003:.682
  const X=u+dist*sin(t),Z=-dist*cos(t)
  const g=f.sub(X,Z,t+R.b(-.048,.048))
  const bench=booth&&i===0
  const k=guests[i],chair={X,Z,t,a:g.a-f.a,g,bench,k}
  seats.push(chair)
  setting.chairs.push(chair)
 }
 arrangements.push(setting)
}
for(let [i,z]of [-.371,1.171,2.873,4.597].entries()){
 place(2.782,z,-pi/2,2,'booth',[[51,50],[],[25,26],[]][i])
 place(-2.782,z,pi/2,2,'leather',[[],[49,48],[],[32,51]][i])
}
place(6.382,-.13,.023,6,'linen',[50,29,0,0,21])
place(6.293,3.684,-.143,6,'linen')
place(9.597,-2.71,-pi/2,4,'linen')
place(9.642,4.565,-pi/2,4,'linen',[48,0,51])
place(7.596,7.959,0,4,'linen',[26,0,49])
place(4.22,7.749,-.03,2,'linen')
place(-6.632,4.159,.119,4,'lounge',[33,0,50])
place(-6.24,-.995,-.021,4,'lounge')
place(-9.71,-2.673,pi/2,2,'lounge',[21,49])
place(-4.383,7.782,0,2,'lounge')
place(-8.734,7.783,.101,4,'lounge')
place(-9.398,-10.31,.133,4,'deck',[25,0,26])
place(9.527,-9.52,.068,4,'deck')
place(-2.982,-12.024,-.021,4,'deck',[51,50,0,33])
place(2.648,-11.819,.127,4,'deck')
place(-8.933,-18.63,-.238,6,'arbor',[0,49,21,25,0,51])
place(-2.73,-18.351,.085,6,'arbor')
place(3.851,-18.667,-.161,6,'arbor',[48,25,0,50])
const staff=[[1.34,6.385,1.892,44],[-8.674,1.236,.184,46]]
export function diningGuests(at){
 for(let {g,k}of seats)if(k)at(g,0,.051,pi/2,0,k,.994)
 const q=house(null).sub(0,0,0,F)
 for(let [x,z,a,k]of staff)at(q,x,z,a,1,k,.99)
}
export function diningWalls(g,q){
 for(let {x,z,a,round,w,d}of arrangements){
  if(round)g.post(q,x,z,w/2)
  else g.rect(q.sub(x,z,a),0,0,w,d,.036)
 }
 for(let {g:f,bench}of seats)if(!bench)g.post(f,0,0,.295)
 for(let d of [-1,1])g.rect(q,d*1.914,2.126,.791,6.724,.049)
 for(let [x,z]of staff)g.post(q,x,z,.211)
}
function banquette(f,l,d){
 const accent=d<0?0x643d32:0x81502e
 f.box(0,.583,-.25,6.731,1.117,.168,cream,M.PLANK)
 f.box(0,1.169,-.25,6.836,.109,.268,white)
 f.box(0,1.097,-.25,6.821,.017,.242,brass,M.METAL)
 f.box(0,.225,.014,6.564,.347,.664,raisin,M.PLANK)
 for(let i=0;i<8;i++){
  const x=(i-3.5)*.822
  f.box(x,.41,.057,.813,.142,.573,accent,M.FABRIC)
  f.box(x,.793,-.063,.82,.632,.219,tint(accent,.948),M.FABRIC)
  if(l===2)for(let j=-2;j<=2;j++)for(let k=0;k<3;k++){
   f.ball(x+.147*j,.591+k*.175+(j%2===0?.036:-.041),.051,.021,0x4a281b,M.STAINED,.021,.012,5)
  }
  f.box(x,.127,.337,.818,.05,.091,cherry)
 }
 for(let s of [-1,1]){
  f.box(s*3.312,.558,.016,.116,1.073,.754,cream,M.PLANK)
  f.box(s*3.318,1.103,.013,.141,.104,.758,post)
 }
 if(l)for(let i=-10;i<=10;i++)f.box(.301*i,.599,-.341,.025,.969,.028,post)
}
function chair(f,l,yard){
 const c=yard?0xd1c7ae:oak
 f.box(0,.443,.008,.446,.078,.43,yard?0xe0d3bd:seat,M.FABRIC)
 if(!l)return
 f.box(0,.387,-.008,.457,.064,.418,c,M.PLANK)
 for(let d of [-1,1]){
  f.beam([.22*d,.006,-.205],[.213*d,.392,-.172],.034,.033,c,yard?M.METAL:M.PLANK)
  f.beam([.223*d,.007,.201],[.209*d,.406,.196],.03,.034,c,yard?M.METAL:M.PLANK)
  f.beam([.206*d,.399,-.172],[.264*d,.951,-.278],.046,.043,c,yard?M.METAL:M.PLANK)
  if(yard){
   f.pipe([.238*d,.667,-.22],[.251*d,.65,.206],.017,silver,M.METAL,.016,6)
   f.pipe([.25*d,.65,.208],[.21*d,.391,.195],.015,silver,M.METAL,.014,5)
  }
 }
 f.box(0,.935,-.277,.516,.062,.051,c,M.PLANK)
 if(l>1)for(let j=-3;j<=3;j++)f.beam([j*.048,.453,-.189],[j*.062,.914,-.267],.019,.017,c,yard?M.METAL:M.PLANK)
}
function gingham(){
 return pic('Mac Park garden gingham',180,180,(c,w,h)=>{
  c.fillStyle='#fcf2db';c.fillRect(0,0,w,h)
  c.fillStyle='rgba(167,19,27,.51)'
  for(let j=0;j<18;j+=2){
   c.fillRect(10*j,0,10,h);c.fillRect(0,10*j,w,10)
  }
 })
}
function cloth(q,w,d,round,yard,l){
 const R=w/2,n=24
 if(round){
  const uv=yard?gingham():null
  const tex=a=>[(uv[0]+uv[2])*.5+(uv[2]-uv[0])*.489*cos(a),(uv[1]+uv[3])*.5+(uv[3]-uv[1])*.489*sin(a)]
  const r=j=>R+.047+.024*sin(j*2.494)
  const hem=j=>.46+.061*cos(3.14159*j)+.061*sin(j*1.313)
  const circle=(a,p,y)=>q.p(p*cos(a),y,p*sin(a))
  for(let i=0;i<n;i++){
   const a=i*TAU/n,b=(i+1)*TAU/n,v=circle(a,R,.774),u=circle(b,R,.774)
   if(yard)q.b.tri(q.p(0,.774,0),u,v,0xffffff,M.SIGN,[0,1,0],[(uv[0]+uv[2])*.5,(uv[1]+uv[3])*.5,...tex(b),...tex(a)])
   else q.b.tri(q.p(0,.774,0),u,v,linen,M.FABRIC)
   q.b.quad(v,u,circle(b,r((i+1)%n),hem((i+1)%n)),circle(a,r(i),hem(i)),yard?0xd6a295:linen,M.FABRIC)
  }
 }else{
  q.box(0,.748,0,w+.031,.052,d+.026,linen,M.FABRIC)
  for(let s of [-1,1]){
   const b=q.sub(0,d*.5*s,s>0?0:pi)
   b.box(0,.656,0,w-.058,.196,.023,linen,M.FABRIC)
   const edge=q.sub(w*.5*s,0,-s*pi/2)
   edge.box(0,.63,0,d+.018,.274,.063,linen,M.FABRIC)
   for(let t of [-1,1]){
    const x=t*d*.5
    edge.b.tri(edge.p(x,.771,.027),edge.p(x*.49,.758,.038),edge.p(x*1.041,.367,.059),linen,M.FABRIC,[-edge.v,0,edge.u])
    if(l)edge.beam([x*.714,.757,.029],[x*1.046,.364,.056],.019,.019,0xe4d8c3,M.FABRIC)
   }
  }
 }
}
function setting(q,k,l,R){
 const r=.122,n=l===2?12:7
 q.pole(0,0,.006,.026,.098,dish,M.MATTE,r,n)
 q.pole(0,0,.032,.009,.118,0xf4eada,M.MATTE,.099,n)
 if(l>1){
  for(let d of [-1,1]){
   const x=d*.16
   q.box(x,.009,.017,.014,.009,.146,silver,M.METAL)
   q.box(x,.011,.107,d<0?.028:.019,.01,.066,silver,M.METAL)
  }
  if(k){
   const menu=k%3
   q.ball(.022,.057,.02,.068,[0x7b3625,0x9bb241,0xcd8143][menu],M.MATTE,.023,.046,7)
   for(let i=0;i<12;i++){
    const x=sin(i*.52)*R.b(.061,.091),z=cos(i*.52)*R.b(.054,.081)
    q.ball(x,.055,z,.017,R.pick([0x85a344,0x8b5324,0xe3b268,0xc8be81,0x5d773d,0xb43224]),M.MATTE,.014,.021,4)
   }
  }else{
   q.box(.011,.058,0,.112,.031,.154,white,M.FABRIC)
   q.box(.031,.076,0,.076,.018,.16,linen,M.FABRIC)
  }
  const x=.158,z=.176
  q.pole(x,z,.009,.007,.044,silver,M.METAL,.033,8)
  q.pole(x,z,.012,.077,.005,silver,M.METAL,.004,6)
  q.pole(x,z,.082,.087,.025,0x87ff05,78,.046,8,false)
  q.pole(x,z,.163,.011,.044,silver,M.METAL,.045,8,false)
  if(k)q.pole(x,z,.093,.044,.024,R.pick([wineRed,0xa26c3b]),M.METAL,.032,7)
 }
}
const wineRed=0x6a2b2b
function table(f,p,l){
 const {w,d,round,type,outdoor,chairs,index}=p
 const R=rng(index*18+6553),timber=type==='leather'||type==='lounge'
 f.pole(0,0,.008,.071,.267,iron,M.METAL,.163,10)
 f.pole(0,0,.066,.672,.071,cherry,M.PLANK,.077,8)
 if(round)f.pole(0,0,.693,.073,w*.465,cherry,M.PLANK,w*.46,24)
 else f.box(0,.726,0,w,.078,d,timber?0x86482c:cherry,timber?M.STAINED:M.PLANK)
 if(!timber)cloth(f,w,d,round,type==='arbor',l)
 for(let {X,Z,t,a,bench,k}of chairs){
  const g=f.sub(X,Z,a)
  if(!bench)chair(g,l,outdoor)
  if(l)setting(f.sub(X,Z,t).sub(0,.429,0,.774),k,l,R)
 }
 if(!l)return
 const v=f.sub(0,0,0,.779)
 v.pole(0,0,.003,.077,.037,brass,M.METAL,.038,7)
 v.ball(0,.091,0,.026,0xffdc88,M.GLOW,.041,.023,5)
 for(let d of [-1,1])v.pole(.114*d,0,.002,.094,.022,d>0?0xe1d8bf:0x7c5634,M.MATTE,.016,6)
 if(index%3===0){
  v.box(-.178,.048,.088,.12,.087,.067,raisin,M.PLANK)
  v.front(-.178,.137,.071,.122,.165,cream)
  if(l>1)sign(v,-.178,.166,.075,.115,.034,'DINNER',cinder,'Georgia',600,2)
 }
}
export function diningWork(q,l){
 for(let s of [-1,1])banquette(q.sub(s*1.914,2.126,-s*pi/2,F),l,s)
 for(let p of arrangements)table(q.sub(p.x,p.z,p.a,p.type==='arbor'?gardenFloor:F),p,l)
}
