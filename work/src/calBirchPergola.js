// Street canopy and courtyard behind it. The canvas pavilion has a
// clear vinyl face along the walking lane and three openings towards the
// umbrellas. The permanent shelter against the restaurant is welded steel.
import {M,pi,rng,tint} from './palette.js'
import {glass} from './display.js'
import {parasol} from './laneTerraces.js'
import {bush,tuft} from './garden.js'
import {fern} from './wildGreens.js'
import {span} from './willowApproachCraft.js'
import {dark,ink,metal,paper,guard,vault} from './calBirchJoinery.js'
import {deck} from './calBirchPlan.js'
import {seatPlan,tent,garden,patio} from './calBirchSeats.js'

const steel=0x3e3b35,linen=0xeee8da,olive=0x74763c,brass=0xc59d61,bulb=0xffdb99
function strand(q,l,n,y,sag){
 const point=i=>{const k=i/n;return [q.len*(k-.5),y-sag*4*k*(1-k),0]}
 let v=point(0)
 for(let i=1;i<=n;i++){
  let a=point(i)
  q.pipe(v,a,.009,ink,M.METAL,.009,4,false)
  if(i!==n){
   q.pole(a[0],0,a[1]-.074,.081,.021,dark,M.METAL,.018,5,false)
   q.pole(a[0],0,a[1]-.126,.064,.023,bulb,M.GLOW,.035,6)
  }
  v=a
 }
}
function fasten(q,z,l){
 for(let s of [-1,1]){
  q.box(s*1.672,1.106,z,.049,2.221,.049,metal,M.METAL,31)
  q.box(s*1.672,.03,z,.157,.05,.174,grey,M.METAL,15)
  q.beam([s*.019,3.144,z+s*.003],[s*1.673,2.184,z+s*.003],.052,.056,grey,M.METAL)
  if(l){
   q.beam([s*1.671,1.735,z],[s*1.189,2.45,z],.041,.046,grey,M.METAL)
   q.box(s*1.641,2.179,z,.092,.128,.128,0xcccbc5,M.METAL,31)
  }
 }
}
const grey=0xbabab3
function end(q,l){
 const a=1.716,y=2.194,high=3.211
 q.b.tri(q.p(-a,y,0),q.p(a,y,0),q.p(0,high,0),linen,M.FABRIC)
 for(let s of [-1,1])q.front(1.102*s,y/2,0,1.228,y,linen,M.FABRIC)
 q.front(0,.406,0,.976,.812,linen,M.FABRIC)
 q.front(0,2.11,0,.976,.168,linen,M.FABRIC)
 glass(q,0,.976,.812,2.026,0,.181)
 if(l){
  for(let i=0;i<4;i++)q.front(0,.811+.405*i,.005,1.006,.022,paper,M.FABRIC)
  for(let i=-1;i<=1;i++)q.front(i*.482,1.423,.009,.021,1.237,paper,M.FABRIC)
  q.front(0,.102,.003,3.399,.091,0xd8d2c2,M.FABRIC)
 }
}
function marquee(f,l,g){
 const q=f.sub(51.142,2.668,-pi/2),w=6.221,d=1.715,eave=2.19
 const clear=q.sub(d,0,-pi/2),open=q.sub(-d,0,pi/2)
 if(g){
  for(let s of [-1,1])guard(g,q,-d,s*w,d,s*w,.049)
  guard(g,q,d,-w,d,w,.049)
  for(let i=-2;i<=2;i++)g.post(q,-1.671,i*w/3,.066)
  return
 }
 for(let j=-3;j<=3;j++)fasten(q,j*(w-.059)/3,l)
 const profile=[[-d-.046,eave],[-.091,3.194],[.082,3.196],[d+.046,eave]]
 vault(q,profile,-w,w,linen,M.FABRIC)
 for(let j=0;j<4;j++)q.box(profile[j][0],profile[j][1]-.023,0,.059,.066,2*w,metal,M.METAL,60)
 for(let s of [-1,1]){
  const p=q.sub(0,s*w,s===1?0:pi)
  end(p,l)
  if(l)for(let t of [-1,1])p.beam([0,3.213,.021],[t*d,eave,.021],.041,.051,grey,M.METAL)
 }
 for(let u of [clear,open]){
  u.front(0,2.147,.063,2*w,.21,0xe8e4da,M.FABRIC)
  if(l)u.front(0,2.054,.069,2*w,.026,0xd3d1c7,M.FABRIC)
  for(let i=-3;i<=3;i++){
   const x=i*w/3
   u.front(x,1.078,.011,.081,2.122,linen,M.FABRIC)
   if(i===3)continue
   const a=x+w/6
   if(u===clear){
    glass(u,a,w/3-.039,.07,2.049,0,.116)
    u.front(a,.121,.006,w/3,.133,linen,M.FABRIC)
    if(l===2)u.front(a,.26,.014,w/3,.012,grey)
   }else if(l)u.pipe([x,2.112,.025],[x+w/3,2.112,.025],.077,linen,M.FABRIC,.078,6,false)
  }
 }
 for(let [a,k]of [[-w,1],[0,1],[w,-1]]){
  const x=a+.044*k
  clear.beam([x,2.146,.079],[x+.449*k,.049,.201],.061,.034,0x92972e,M.FABRIC)
  clear.box(x+.45*k,.054,.209,.22,.087,.143,0x7f7544,M.METAL,31)
  if(l)clear.box(x+.187*k,1.302,.132,.098,.132,.06,brass,M.METAL)
 }
 if(l){
  for(let i=0;i<3;i++){
   const z=-w+.053+i*(w-.053)*2/3
   strand(span(q,-.021,z,-.021,z+(w-.053)*2/3),l,7,3.133,.421)
  }
 }
}
function shelter(f,l,g){
 const x=42.178,X=49.11,z=14.153,Z=20.124,H=3.117,u=(x+X)*.5
 const d=Z-z,w=X-x
 for(let a of [x,45.651,X]){
  if(g){g.post(f,a,z,.097);continue}
  f.box(a,(H+deck)/2,z,.123,H-deck,.134,steel,M.METAL,31)
  f.box(a,deck+.104,z,.202,.213,.214,0x645b4c,M.METAL,29)
  f.beam([a,H-.021,z-.174],[a,H+.491,Z],.117,.107,dark,M.METAL)
  if(l)f.beam([a,H-.466,z],[a,H+.001,z+.566],.064,.072,dark,M.METAL)
 }
 if(g)return
 f.box(u,H-.051,z-.088,w+.242,.161,.108,dark,M.METAL)
 const p=(a,v,y=0)=>f.p(a,H+.044+.496*(v-z)/d+y,v)
 f.b.quad(p(x-.099,Z),p(X+.093,Z),p(X+.093,z-.218),p(x-.099,z-.218),0x5d594f,M.TIN)
 if(!l)return
 for(let i=0;i<=10;i++){
  const v=z+i*d*.1
  f.box(u,H-.056+.0496*i,v,w-.131,.053,.117,steel,M.METAL,47)
 }
 for(let i=0;i<=24;i++){
  const a=x+w*i/24
  f.beam([a,H+.025,z-.219],[a,H+.532,Z-.01],.047,.031,0x383936,M.METAL)
 }
 for(let [a,b]of [[x,45.651],[45.651,X]]){
  strand(span(f,a,z-.053,b,z-.053),l,7,H-.19,.29)
  if(l===2)strand(span(f,a,z+.41,b,Z-.098),l,8,H-.121,.155)
 }
}
export function heater(f,l,g,x,z,y,kind=0){
 const q=f.sub(x,z,0,y)
 if(g){g.post(q,0,0,.222);return}
 let c=kind?0x6e6051:0xaaa698
 q.pole(0,0,.002,.094,.219,ink,M.METAL,.218,8)
 q.pole(0,0,.071,.642,.203,c,M.METAL,.185,9)
 q.pole(0,0,.705,1.243,.046,c,M.METAL,.047,7)
 q.pole(0,0,1.88,.28,.144,dark,M.METAL,.158,8)
 q.pole(0,0,2.143,.093,.386,c,M.METAL,.088,12)
 if(l){
  q.pole(0,0,.667,.076,.194,tint(c,.77),M.METAL,.079,8)
  q.pole(0,0,1.939,.177,.154,0x805743,M.METAL,.164,9)
  for(let a of [1.928,2.048,2.115])q.pole(0,0,a,.021,.169,metal,M.METAL,.171,9,false)
  q.pole(0,0,2.132,.026,.403,c,M.CHROME,.407,12,false)
  q.front(0,.433,.207,.129,.084,0x635446,M.METAL)
 }
}
const heaters=[[40.755,4.273],[43.711,1.835],[44.134,6.462],[48.806,7.958],[53.57,8.753],
 [58.076,5.438],[58.221,8.341],[42.948,14.298,deck],[48.153,18.668,deck],[52.971,14.942,deck],[57.361,16.131,deck]]
const umbrellas=[[41.792,4.369,1.363],[47.615,5.77,1.236],[52.481,5.765,1.284],[54.957,5.49,1.182],
 [51.529,8.379,1.375],[55.554,8.382,1.287],[57.277,7.23,-1.081],[56.408,17.252,1.694,deck],[52.472,16.687,1.553,deck]]
export function courtyard(f,l,g){
 marquee(f,l,g)
 shelter(f,l,g)
 for(let p of [tent,garden,patio])seatPlan(f,l,g,p)
 for(let [u,v,y=0]of heaters)heater(f,l,g,u,v,y,0)
 for(let [i,[u,v,r,y=0]]of umbrellas.entries()){
  if(g){g.post(f,u,v,.183);continue}
  const q=f.sub(u,v,.191+i*.129,y-.003)
  const c=i===6?0x292f5b:i===8?0x395740:linen
  parasol(q,l,Math.abs(r),i>6?3.161:2.654+i*.018,c,false,r<0)
 }
 bed(f,l,g,42.283,19.662,42.303,14.646,deck)
 bed(f,l,g,58.347,19.482,58.354,14.473,deck)
 bed(f,l,g,45.21,9.517,48.126,9.546)
 // Narrow boxes run under the clear panels. Leave space for the three
 // weighted straps, with the far end open by the table entrance.
 for(const [lo,hi] of [[45.967,48.493],[48.633,50.883],[52.061,54.363],[54.456,56.459]])
  bed(f,l,g,lo,.667,hi,.669)
 bed(f,l,g,57.596,4.462,57.623,1.486)
}
function bed(f,l,g,x,z,X,Z,y=0){
 const line=span(f,x,z,X,Z),w=line.len,q=line.sub(0,0,0,y)
 if(g){g.rect(q,0,0,w,.436,.023);return}
 q.box(0,.199,0,w,.414,.434,0x715438,M.PLANK,31)
 q.flat(0,.413,0,w-.113,.38,0x5e4435,M.SOIL)
 q.box(0,.399,.208,w+.027,.074,.059,0x936645,M.PLANK,29)
 const r=rng(31*x)
 for(let i=0;i<w/.585;i++){
  const a=-w/2+.231+i*.551
  const k=r.pick([0x526a37,0x414e2e,0x806c38,0x3c5727,0x59673d])
  if(i%4===1&&l)fern(q.sub(a,0,.268,.408),l,r,1.417,9)
  else bush(q,a,.404,0,r.b(.218,.401),r.b(.41,.845),k,r,1,i%3===1?0xfee9c9:0)
  if(l===2)tuft(q,a,.408,.137,.31,.415,olive,r)
 }
}
