// The sheltered end of Sand Hill Walk, at the turn onto Palantine
// Court. Set the bowl into the curved back wall of the planted strip.
import {M,rng,sin,cos,TAU,tint} from '../palette.js'
import {site} from './axis.js'
import {blades,drifts} from './flowers.js'
const stone=0xbfae8e,lip=0xdccaa5,brass=0x978254,dark=0x2c3430
const sea=0x3e6957,sedge=0x679753,ochre=0x948041,shell=0x595039
const jet=0x98c1c1
const X=-49.21,Z=-62.384,floor=.146
// The small casts have a different head tilt and hand position. Keep
// the folded rear legs, webbing and bumpy skin visible from above.
function frog(f,l,a,size,c,arm){
 const h=size,k=f.sub(0,0,a),n=l===2?15:l?11:7
 function blob(p,x,y,z,w,H,d,b=c,m=M.PATINA,N=n){
  p.ball(h*x,h*y,h*z,h*w,b,m,h*H,h*d,N)
 }
 function limb(side,p,q,r,R,b){
  const s=t=>[h*t[0]*side,h*t[1],h*t[2]]
  k.pipe(s(p),s(q),r*h,b,M.PATINA,R*h,l?9:6)
 }
 const head=k.sub(.008*h,.062*h,.114*arm)
 blob(k,0,.092,-.022,.138,.154,.15)
 blob(k,0,.107,.034,.128,.151,.125,tint(c,1.16))
 blob(head,0,.249,-.007,.148,.118,.154)
 blob(head,0,.239,.046,.142,.063,.122,tint(c,1.09))
 blob(head,0,.216,.062,.131,.034,.106,dark)
 blob(head,0,.201,.051,.134,.038,.119,tint(c,1.11))
 for(let s of [-1,1]){
  // Broad springing limbs pressed back alongside the belly.
  blob(k,.122*s,.074,-.053,.076,.089,.139,tint(c,.924))
  limb(s,[.146,.067,-.083],[.17,.006,.104],.065,.028,c)
  const u=arm===s?.037:0
  const w=[.178,.081+u,.073],v=[.155,.006+u,.171]
  limb(s,[.084,.17,.032],w,.047,.037,c)
  limb(s,w,v,.038,.027,tint(c,1.072))
  blob(k,.178*s,.081+u,.073,.039,.041,.042)
  blob(k,v[0]*s,v[1],v[2],.043,.025,.039,tint(c,.857))
  blob(head,.075*s,.335,.052,.056,.058,.058,tint(c,1.13))
  blob(head,.079*s,.351,.085,.036,.039,.034,0x2d3435,M.CHARCOAL)
  if(!l)continue
  blob(head,.038*s,.29,.153,.009,.01,.006,sea,M.MATTE,6)
  for(let i=-1;i<2;i++){
   const w=[.146+i*.038,v[1]-.019,.227-i*i*.017]
   limb(s,v,w,.016,.009,tint(c,1.13))
   blob(k,w[0]*s,w[1],w[2],.013,.009,.013,tint(c,1.35),M.PATINA,6)
  }
  for(let j=0;j<6;j++)blob(k,(.145+.023*cos(j)) *s,.153-.012*j,-.048-.013*j,.013,.012,.014,tint(c,.742),M.PATINA,6)
 }
}
function casts(f,l){
 const k=f.sub(-.041,.153,.18)
 k.pole(0,0,.206,.271,.632,shell,M.BLACK_TERRAZZO,.49,l?24:11)
 k.ball(0,.472,.027,.561,shell,M.PATINA,.132,.529,l?24:11)
 if(l)for(let i=0;i<13;i++){
  const t=k.sub(0,0,TAU*i/13)
  t.ball(.38,.513,0,.166,i%2?0x6c6052:0x4c4934,M.PATINA,.067,.103,8)
 }
 frog(k.sub(-.238,-.086,.002,.583),l,.614,1,0x57924e,1)
 frog(k.sub(.051,.199,.022,.603),l,-.226,1.043,0x5f9b58,-1)
 frog(k.sub(.213,-.114,.126,.657),l,-.527,.948,0x71a966,-1)
 for(let q of [k.sub(.015,.329,-.476,.567),k.sub(-.341,-.141,1.934,.523)]){
  q.ball(0,-.006,0,.137,sedge,M.PATINA,.071,.196,11)
  q.pipe([0,0,0],[0,-.065,.293],.082,ochre,M.PATINA,.047,10)
  for(let s of [-1,1]){
   const p=q.sub(0,0,s*.121)
   p.ball(0,-.082,.29,.049,sedge,M.PATINA,.021,.113,9)
   p.pipe([0,-.049,.194],[s*.045,-.091,.431],.036,ochre,M.PATINA,.004,7)
  }
  if(l)for(let i=0;i<6;i++)for(let j=-2;j<=2;j++){
   let x=(j+(i%2)*.35)*(.041-.0033*i)
   q.ball(x,.075-i*.013-x*x*1.31,.045*i,.024,i%2?0x99904c:0x809445,M.PATINA,.009,.032,7)
  }
 }
}
function pond(f,l){
 const n=l===2?56:l?39:26
 f.pole(0,0,.012,.308,1.321,stone,M.AGGREGATE,1.362,n)
 // Front half of the rim and the low guard follow the edge of the bowl.
 const pt=(a,y,r)=>[r*sin(a),y,r*cos(a)]
 const rail=(a,b,y,r,w,t,c,m)=>{
  const A=pt(a,y,r),B=pt(b,y,r)
  f.beam(A,B,w,t,c,m)
 }
 for(let j=0;j<n;j++){
  const a=(j/n-.5)*TAU,b=a+TAU/n
  rail(a,b,.33,1.262,.131,.218,lip,M.AGGREGATE)
  if(a< -1.477||b>1.477)continue
  f.pipe(pt(a,.604,1.236),pt(b,.604,1.236),.022,0xc0bfb7,M.METAL,.022,7,false)
 }
 for(let j=-3;j<=3;j++){
  const a=j*.459
  f.pipe(pt(a,.394,1.236),pt(a,.618,1.236),.018,0xb1afa2,M.METAL,.018,7)
 }
 const top=.358
 f.pole(0,0,.316,top-.316,1.183,0x303d37,M.MILLPOND,1.176,n)
 if(l){
  const R=rng(383114)
  // The coin faces disappear under the reflected sky at shallow angles.
  for(let j=0;j<241;j++){
   const a=R.b(-2.018,2.018),r=j%4===0?R.b(.586,1.14):R.b(.56,.821)
   let [x,y,z]=pt(a,top+.0022+R.b(0,.002),r)
   const k=R.b(.009,.016)
   const c=R.pick([0xb37646,0xcda576,0xc58c68,0xaaa49b])
   const n=l===2?9:6
   const p=u=>f.p(x+k*cos(TAU*u/n),y,z+k*sin(TAU*u/n))
   for(let i=0;i<n;i++)f.b.tri(f.p(x,y,z),p(i+1),p(i),c,M.MILLPOND,[0,1,0])
  }
  for(let a of [.63,-.704]){
   const q=f.sub(0,0,a)
   q.box(0,.205,1.367,.343,.139,.014,brass,M.METAL)
   for(let j=0;j<3;j++)q.box(0,.237-.029*j,1.377,.161-.026*j,.011,.012,dark,M.MATTE)
  }
 }
 casts(f,l)
}
function screen(f,l){
 // A curtain over reeds of green glass, with limestone end piers.
 f.box(0,1.12,-.863,2.253,1.958,.251,sea,M.TILE)
 f.box(0,2.098,-.809,2.286,.126,.359,stone,M.AGGREGATE)
 for(let side of [-1,1])f.box(side*1.041,1.079,-.726,.343,2.143,.591,lip,M.AGGREGATE)
 const h=2.064,N=l?31:14,k=1.742/N
 const pt=(i,j)=>f.p(k*i-.871,h-(h-.342)*j*j,-.678+.211*j)
 for(let i=0;i<N;i++){
  const x=k*(i+.5)-.871
  const c=i%2===1?0x508981:0x416961
  f.box(x,1.173,-.714,k*.937,1.711,.058,c,M.GLASS)
  for(let t=0;t<6;t++){
   let a=t/6,b=(t+1)/6
   f.b.quad(pt(i,b),pt(i+1,b),pt(i+1,a),pt(i,a),c,M.SPILLWAY,null,[i*k,.592*b,(i+1)*k,.592*a])
  }
 }
 if(!l)return
 const R=rng(27151)
 for(let i=0;i<35;i++){
  let x=R.b(-.884,.884)
  f.pipe([x,2.027,-.655],[x+.005,.373,-.427],.005,jet,M.CROSS,.003,4,false)
  f.ball(x,.379,R.b(-.477,-.322),R.b(.035,.075),0x86b2b0,M.CROSS,.019,.043,5)
 }
}
function fountain(b,_,l){
 const f=site(b,floor).sub(X,Z,-.006)
 pond(f,l)
 screen(f,l)
 const R=rng(83114)
 for(let s of [-1,1]){
  const q=f.sub(1.543*s,-.934)
  if(l)drifts(q,0,.477,0,.727,.647,l,2,311*s,.321)
  for(let i=0;i<8;i++)blades(q,s*R.b(-.214,.164),.351,R.b(-.245,.227),.226,R.b(.477,.849),0x868458,R,5)
 }
}
export function frogGarden(plan){
 plan.add(X,Z,2.231,fountain)
 const q=site(null,floor).sub(X,Z,-.006)
 plan.nav.push(g=>{
  g.post(q,0,0,1.362)
  g.rect(q,0,-.838,2.38,.413)
 })
}
