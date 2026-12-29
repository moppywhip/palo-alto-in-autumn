// The west rooms share a service wall with Justines. Through the
// courtyard doors you can see the square chandeliers and amber carpet.
import {M,pi,cos,sin,tint,rng} from './palette.js'
import {room,entry,glazing} from './display.js'
import {sign} from './atlas.js'
const milk=0xf2ece0,ecru=0xddcfbd,wall=0xd7c2ab,silk=0xeee6cf,steel=0xbab3aa,bronze=0x8e673e,
 oak=0x674331,bean=0x4e362d,iron=0x332725,shade=0xffe5b0,cream=0xffefdc,white=0xffffff

// A rectangular brass cage wraps a diffuser and its recessed light.
function fixture(q,l){
 q.box(0,.334,0,1.276,.044,.889,bronze,M.METAL)
 q.box(0,.203,0,1.302,.274,.911,shade,M.GLOW)
 q.box(0,.037,0,1.371,.035,.971,bronze,M.METAL)
 q.box(0,.012,0,1.293,.027,.893,cream,M.GLOW)
 if(l!==2)return
 for(let k=0;k<4;k++){
  const p=q.sub(0,0,k*pi/2).sub(0,k%2?.682:.483)
  const n=k%2?10:14
  for(let i=0;i<n;i++){
   const x=(i+.5-n/2)*.094
   p.box(x,.194,0,.053,.324,.024,ecru,M.CHROME)
   p.box(x,.194,.013,.012,.328,.022,bronze,M.METAL)
  }
 }
}
// The banquet chairs are cushioned with a thin dark tubular frame.
function seat(q,l){
 q.box(0,.457,0,.469,.104,.421,wall,M.FABRIC)
 q.box(0,.712,-.209,.431,.459,.074,0xd1bd9f,M.FABRIC)
 for(let s of [-1,1]){
  q.box(.214*s,.476,-.197,.028,.95,.037,iron,M.METAL)
  q.box(.214*s,.222,.201,.031,.444,.033,iron,M.METAL)
 }
 q.box(0,.952,-.202,.46,.031,.042,iron,M.METAL)
 if(l===2)q.box(0,.67,-.249,.387,.349,.021,ecru,M.FABRIC)
}
function banquet(q,l,wedding){
 const r=.856
 q.pole(0,0,.054,.703,.902,milk,M.FABRIC,r,20)
 q.pole(0,0,.747,.049,r+.018,silk,M.FABRIC,r,20)
 for(let j=0;j<8;j++){
  const t=q.sub(0,0,j*pi/4)
  seat(t.sub(0,-1.096),l)
  t.pole(0,-.643,.796,.014,.133,white,M.GLAZE,.143,10)
  t.box(.069,.831,-.622,.089,.035,.182,ecru,M.FABRIC)
  if(l===2){
   for(let s of [-1,1])t.box(.171*s,.801,-.639,.013,.008,.182,steel,M.CHROME)
   const a=t.sub(-.118,-.439)
   a.pole(0,0,.795,.118,.008,steel,M.CHROME,.005,6)
   a.pole(0,0,.893,.069,.019,steel,M.CHROME,.046,8)
   a.pole(0,0,.959,.028,.045,milk,M.CHROME,.039,8)
  }
 }
 q.pole(0,0,.799,.208,.079,0xad8958,M.CHROME,.138,12)
 const color=wedding?0xf0dfae:0xae2534
 for(let j=0;j<9;j++){
  const p=q.sub(0,0,j*2.39996)
  p.ball(.136,1.026+.034*cos(j),0,.093,0x657239,M.MATTE,.071,.069,5)
  p.ball(j*.015,1.176-.014*j,0,.069,tint(color,.934+.132*sin(j)),M.FABRIC,.08,.075,5)
 }
}
function conference(q,l){
 q.box(0,.796,0,2.134,.043,.561,0x7d563c,M.MAPLE)
 q.box(0,.436,.254,2.114,.719,.058,bean,M.MAPLE)
 for(let t of [-1,1])q.box(t*.909,.404,0,.053,.785,.087,iron,M.METAL)
 for(let j=-1;j<=1;j++){
  const p=q.sub(j*.693,0)
  seat(p.sub(0,-.481),l)
  if(l===2){
   p.box(0,.821,0,.247,.007,.34,milk,M.MATTE)
   p.box(.145,.824,0,.012,.012,.166,iron,M.MATTE)
   p.pole(.251,.154,.822,.132,.042,steel,M.CHROME,.046,8)
   p.pole(.251,.154,.951,.006,.046,cream,M.CHROME,.044,8)
  }
 }
}
function carpet(q,w,d){
 const colors=[0xac764d,0x99502c,0x795757,0x423e4c,0xb99476,0x8d5f3e],r=rng(5828)
 for(let j=0;j<8;j++)for(let i=0;i<7;i++){
  const x=i*w/7-w*.5,z=-d*j/8,Y=.221
  const a=q.p(x,Y,z),b=q.p(x+w/7,Y,z),c=q.p(x+w/7,Y,z-d/8),e=q.p(x,Y,z-d/8)
  const v=q.p(x+w*r.b(.14,.78)/7,Y,z-d*r.b(.17,.87)/8)
  for(let [s,t] of [[a,b],[b,c],[c,e],[e,a]])q.b.tri(s,t,v,r.pick(colors),M.FABRIC)
 }
}
export function ballroom(f,x,w,name,l){
 const q=f.sub(x,13.892),d=12.926
 room(q,w,3.271,d,wall,0x8e6852,milk,.201)
 carpet(q,w,d)
 const oakRoom=name==='Oak',west=name==='Sequoia'
 for(let s of [-1,1]){
  const p=q.sub(s*w*.5,-d*.5,s*pi/2)
  p.box(0,.759,.034,d,1.021,.053,ecru,M.EGGSHELL)
  p.box(0,1.289,.062,d,.048,.097,milk,M.STUCCO)
  p.box(0,3.067,.452,d,.245,.905,ecru,M.STUCCO)
  p.box(0,3.209,.891,d,.034,.088,shade,M.GLOW)
  for(let j=0;j<5;j++)p.pole((j-2)*2.568,.613,2.926,.031,.087,cream,M.GLOW,.1,9)
  const side=w*.5-1.31,t=q.sub(s*(.992+side/2),0)
  glazing(t,0,side,.288,2.568,3,bean,l,.018,0,.061,.309)
  t.box(0,.244,.021,side,.121,.113,bean,M.METAL)
  t.box(0,2.973,-.049,side,.787,.203,milk,M.STUCCO)
  t.box(-s*side*.5,1.479,.042,.097,2.531,.167,bean,M.METAL)
  q.box(s*(w*.5-.153),1.821,-.043,.328,3.365,.268,milk,M.STUCCO)
  q.box(1.198*s,1.899,.117,.111,.445,.116,shade,M.GLOW)
 }
 q.box(0,2.891,-.082,2.046,.941,.219,milk,M.STUCCO)
 entry(q,0,.041,1.922,2.437,bean,l,'',true,2.274,.211)
 q.box(1.731,1.685,.131,.768,.464,.088,bronze,M.METAL)
 q.front(1.731,1.684,.177,.745,.442,iron)
 if(!l)return
 sign(q,1.731,1.688,.181,.647,.113,name,milk,'Serif',510,5)
 for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){
  const t=q.sub(i*w*.253,-2.314-j*3.998)
  fixture(t.sub(0,0,0,2.879),l)
  if(!oakRoom)banquet(t.sub(0,-.289,.184*j,.225),l,west)
 }
 if(oakRoom){
  for(let i=-1;i<=1;i++)for(let j=0;j<5;j++)conference(q.sub(i*2.839,-1.895-j*1.963,-.032*i,.229),l)
  q.box(0,1.774,-d+.061,4.711,2.492,.072,iron,M.METAL)
  q.front(0,1.784,-d+.107,4.448,2.266,0xecdac1,M.MATTE)
 }else{
  const t=q.sub(0,-d+.504)
  for(let s of [-1,1]){
   t.box(1.677*s,1.369,0,.914,2.225,.119,oak,M.MAPLE)
   t.box(1.677*s,2.614,0,.368,.19,.109,0x116448,M.METAL)
   sign(t,1.677*s,2.611,.059,.308,.122,'EXIT',cream,'Sans',802)
  }
 }
}
