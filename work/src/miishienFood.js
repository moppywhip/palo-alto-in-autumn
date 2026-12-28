// 575 Miishien. The chair transform is shared with the seated actor, so
// chopsticks descend directly into the bowl, including at the end seats.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {iron,paper} from './millwork.js'
import {diningPlan} from './miishienPlan.js'

const ceramic=M.STONE,wood=M.PLANK,metal=M.METAL
const white=0xf9ebce,navy=0x23417d,brass=0xc38e4d,bamboo=0xcd9058
const honey=0xa66939,elm=0x67402e,chairLeg=0x342527
const table=.769,foot=.429
const toasted=[0x754127,0x8f4922,0x60352a,0x744126,0x52281d,0x693415]
const peppers=[0xaf281b,0xc23c1b,0xc23216],herbs=[0x51902c,0x4b5a11,0x395f22,0x427225,0x61933b]
// Dish colours follow the beef, pork, chicken and green-pepper soups.
const broths=[0xae5624,0xca7b32,0xdaa756,0xa67224,0xb33717,0xcb8540]
const plating=[0x713911,0xa9814b,0xeec587,0x779136,0x84421b,0x934a27]
function strand(q,r,seed){
 const radius=r.b(.071,.103),phase=r.b(0,pi),k=r.b(.64,1.247)
 const p=(i,d)=>{
  const a=phase+.701*i,b=radius+.013*sin(seed+2*a)+d
  return q.p(b*cos(a),.136+.002*seed+.008*sin(a*1.625),k*b*sin(a))
 }
 for(let j=0;j<8;j++)q.b.quad(p(j,0),p(j,.005),p(j+1,.005),p(j+1,0),0xf3db97,M.MATTE,[0,1,0])
}
function soup(f,r,type){
 const q=f.sub(0,.424,r.b(.12,6.1),table),n=15
 q.pole(0,0,0,.023,.086,white,ceramic,.091,n)
 q.pole(0,0,.022,.121,.087,white,ceramic,.157,n,false)
 q.pole(0,0,.11,.007,.138,navy,ceramic,.141,n,false)
 q.pole(0,0,.138,.014,.157,white,ceramic,.161,n,false)
 q.pole(0,0,.134,.004,.149,broths[type],M.MATTE,.15,n)
 const P=(i,d,y)=>q.p(d*cos(TAU*i/n),y,d*sin(TAU*i/n))
 for(let i=0;i<n;i++){
  q.b.quad(P(i,.162,.153),P(i,.154,.153),P(i+1,.154,.153),P(i+1,.162,.153),white,ceramic)
  q.b.quad(P(i,.148,.135),P(i+1,.148,.135),P(i+1,.154,.153),P(i,.154,.153),0xd8b985,ceramic)
 }
 // Strands surface around the meat in the middle, greens to one side.
 for(let i=0;i<4;i++)strand(q,r,i)
 for(let i=0;i<5;i++){
  const a=TAU*i/5+r.b(-.139,.121),p=q.sub(.048*cos(a),.045*sin(a),r.b(.28,2.799))
  const c=type===0?r.pick(toasted):tint(plating[type],r.b(.837,1.293))
  p.box(0,r.b(.14,.149),0,r.b(.031,.051),r.b(.024,.048),r.b(.037,.063),c,M.STONE,31)
  if(i%2===1)p.flat(.012,.171,0,.008,.031,0xd3a267)
 }
 for(let i=0;i<2;i++){
  const a=.374*i-.213,p=q.sub(-.051+.021*i,.062,a)
  p.pipe([.028,.14,.006],[-.028,.15,.025],.008,0xe1d576,M.MATTE,.013,5)
  const u=p.p(-.019,.142,.022),v=p.p(-.069,.166,.043),w=p.p(-.049,.156,.06)
  p.b.quad(u,p.p(-.026,.177,.013),v,w,r.pick(herbs),M.MATTE)
  p.b.tri(u,w,v,r.pick(herbs),M.MATTE)
 }
 for(let i=0;i<14;i++){
  let a=r.b(0,TAU),k=r.b(.034,.106),p=q.sub(k*cos(a),k*sin(a),r.b(.02,5.59))
  p.flat(0,.169-.193*k+r.b(.002,.006),0,r.b(.004,.012),r.b(.013,.023),r.pick(i%4?herbs:peppers),M.MATTE)
 }
}
function place(f,r,type,choice){
 const to=f.sub(.197,.594,r.b(-.09,.036),table)
 to.pole(0,0,.001,.102,.034,brass,metal,.041,9)
 to.pole(0,0,.102,.008,.042,0xeec581,metal,.042,9)
 to.pole(0,0,.108,.004,.036,0x8c521d,M.MATTE,.036,8)
 if(!choice){
  const t=f.sub(.003,.425,r.b(-.122,.129),table)
  t.flat(0,.005,0,.147,.233,0xece1c6,M.FABRIC)
  for(let j of [-1,1])t.pipe([.008*j,.012,.138],[.009*j,.013,-.114],.003,elm,wood,.006,4)
  return
 }
 soup(f,r,type)
 const S=f.sub(-.203,.443,r.b(.106,.294),table)
 S.ball(0,.019,.055,.026,white,ceramic,.013,.052,6)
 S.pipe([0,.024,.031],[0,.038,-.116],.009,white,ceramic,.012,5)
 if(choice<0){
  for(let j of [-1,1])f.pipe([.17+.008*j,.782,.531],[.168+.009*j,.786,.287],.003,elm,wood,.005,4)
 }
 if(r()>.56){
  const c=f.sub(.264,.509,r.b(-.211,.138),table)
  c.box(0,.009,0,.073,.015,.144,iron,metal)
  c.flat(0,.017,0,.065,.139,0x343638,M.GLASS)
 }
}
function seat(f,l,tone){
 f.box(0,foot,0,.437,.069,.402,chairLeg,wood)
 f.box(0,foot+.034,0,.431,.044,.399,tone,M.FABRIC)
 if(l<2){
  f.box(0,.716,-.212,.423,.352,.053,elm,wood)
  return
 }
 // Short pierced backs and the dark squarish rails visible under the tables.
 for(let x of [-.189,.189]){
  f.beam([x,.011,-.161],[x,.916,-.243],.044,.041,chairLeg,wood)
  f.box(x,.212,.169,.043,.426,.044,chairLeg,wood)
  f.box(x,.191,-.007,.024,.036,.328,chairLeg,wood)
  f.box(x*.966,.881,-.216,.017,.041,.049,brass,metal)
 }
 f.box(0,.875,-.234,.427,.081,.047,elm,wood)
 f.box(0,.601,-.211,.358,.041,.024,chairLeg,wood)
 for(let j=-1;j<=1;j++)f.beam([.11*j,.559,-.211],[.109*j,.843,-.234],.042,.023,chairLeg,wood)
}
function plate(q,r){
 q.pole(0,0,.004,.031,.054,white,ceramic,.091,11)
 q.pole(0,0,.033,.009,.072,0x432a19,M.MATTE,.073,9)
 for(let i=0;i<6;i++){
  const a=i*TAU/6,p=q.sub(.041*cos(a),.039*sin(a),a+.2)
  p.box(0,.049,0,.032,.026,.021,r.pick([0x281e19,0x251d16,0x416228,0x37471c]),M.STONE,31)
 }
}
function communal(q,w,l,r,i){
 q.box(0,table-.043,0,w,.086,.929,honey,wood)
 q.box(0,.663,0,w-.051,.143,.871,elm,wood)
 for(let s of [-1,1]){
  const p=q.sub(s*w*.277,0)
  p.box(0,.338,0,.096,.616,.312,chairLeg,metal)
  p.box(0,.033,0,.404,.053,.681,chairLeg,metal)
 }
 if(l<2)return
 for(let d of [-1,1])q.box(0,table-.021,d*.461,w+.009,.035,.016,0xc89054,wood)
 for(let j=-1;j<=1;j++)q.flat(0,table+.0009,.233*j,w-.022,.003,0x935b36)
 const a=q.sub((i%2?1:-1)*(w/2-.166),0,r.b(-.072,.062),table)
 a.box(0,.061,0,.209,.119,.12,0x805330,wood)
 a.box(0,.116,0,.197,.022,.122,bamboo,wood)
 a.box(0,.138,0,.114,.073,.033,white,M.FABRIC)
 const p=a.sub(-.212,0)
 p.pole(0,0,.003,.127,.044,0xbc3617,M.MATTE,.046)
 p.pole(0,0,.122,.044,.045,navy,metal,.018)
 p.pole(0,0,.159,.039,.017,0xdca552,metal,.009)
 const t=q.sub(0,0,r.b(-.059,.089),table)
 t.box(0,.106,0,.041,.197,.035,elm,wood)
 t.box(0,.181,0,.132,.127,.038,0xd3ae70,M.STONE)
 for(let s of [0,pi]){
  const u=t.sub(0,0,s)
  sign(u,0,.193,.026,.112,.037,'575',navy,'Sans',756,2)
  sign(u,0,.151,.026,.108,.026,'MIISHIEN',navy,'Narrow',700,2)
 }
 if(i%3!==0)plate(q.sub(i%2?-.367:.396,0,0,table),r)
}
export function tables(b,l){
 if(!l)return
 diningPlan(b,(q,w,i)=>communal(q,w,l,rng(7163+i),i),(q,c,k,i,s)=>{
  const r=rng((i+1)*103+k*7+s)
  seat(q,l,r.pick([0x4a3223,0x422c22,0x482f1a]))
  if(l===2&&(c||r()>.388))place(q,r,r.pick([0,1,2,3,4,5]),c)
 })
}
