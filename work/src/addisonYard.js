import {Frame} from './mesh.js'
import {M,pi,TAU,sin,cos,hypot,smooth,rng,tint} from './palette.js'
import {swings,picnic} from './parks.js'
import {curve,paint} from './macArthurPaving.js'
import {play} from './addisonCourt.js'
import {bush,tuft} from './garden.js'

// The small blue slide is inset into a grassy hill, rather than
// mounted on another play tower. Its walking surface and the dip
// under the slide are both sampled from this section.
const cx=719.883,cz=747.007,rx=4.45,rz=4.248,base=.161
const height=r=>base+1.284*(1-smooth(.181,.991,r))
export function hillGrade(x,z){
 const r=hypot((x-cx)/rx,(z-cz)/rz)
 return r<=1?height(r):null
}
const grass=0x71873a,green=0x2a5944,rust=0xb0412b,oak=0x996532
const blue=0x245e95,teal=0x236165,clay=0xd0823c,silver=0xbab7a7

// Sweep the floor, curved return and highlights along a centreline.
// Carry section normals around the bend to keep the lip continuous.
function chute(f,points,l,g,color){
 const off=[[-.441,.362],[-.389,.347],[-.346,.139],[-.246,.043],
  [-.117,.011],[0,0],[.117,.011],[.246,.043],[.346,.139],[.389,.347],[.441,.362]]
 function section(i){
  const [x,y,z]=points[i]
  const a=points[Math.max(i-1,0)],b=points[Math.min(i+1,points.length-1)]
  const dx=b[0]-a[0],dz=b[2]-a[2],d=hypot(dx,dz)
  return off.map(([u,v])=>f.p(x+u*dz/d,y+v,z-u*dx/d))
 }
 for(let j=1;j<points.length;j++){
  const a=section(j-1),b=section(j)
  if(g){
   g.wall(a[5][0],a[5][2],b[5][0],b[5][2],.347)
   continue
  }
  for(let i=1;i<b.length;i++)
   f.b.quad(a[i-1],b[i-1],b[i],a[i],tint(color,i===1||i===10?1.161:1),M.METAL)
  for(const k of [0,10])f.b.tube(a[k],b[k],.047,.047,color,M.METAL,l===2?7:4,false)
 }
}
function grassyHill(f,l,g){
 const q=f.sub(cx,cz)
 const n=l===2?44:26
 if(!g){
  const point=(a,r)=>q.p(rx*r*cos(a),height(r),rz*r*sin(a))
  for(let i=0;i<n;i++){
   let a=i*TAU/n,b=(i+1)*TAU/n
   f.b.tri(point(a,0),point(b,.181),point(a,.181),grass,M.GRASS)
   for(let j=1;j<=10;j++){
    const v=.181+.0819*j
    f.b.quad(point(a,v-.0819),point(b,v-.0819),point(b,v),point(a,v),grass,M.GRASS)
   }
  }
  q.box(.599,1.772,0,.146,.768,1.039,blue,M.METAL)
  q.pipe([.61,2.161,-.505],[.611,2.161,.508],.086,blue,M.METAL)
  for(const s of [-1,1]){
   q.pipe([.093,1.696,s*.433],[.573,2.148,s*.422],.062,blue,M.METAL)
   for(let j=0;j<5;j++){
    const x=.946+j*.718,y=height(x/rx)
    q.pole(x,s*.612,y,.289,.031,silver,M.METAL,.03,6)
    q.ball(x,y+.311,s*.612,.094,clay,M.METAL)
   }
  }
  for(let j=0;j<8;j++){
   const x=.967+j*.412
   q.box(x,height(x/rx)+.022,0,.143,.081,.901,oak,M.PLANK,31)
  }
 }
 const pts=Array.from({length:18},(_,i)=>{
  const len=i/17*4.104
  return [-len,height(len/rx)+.063+.124*(len/4.104)**3,.014]
 })
 chute(q,pts,l,g,blue)
}
function tent(f,l,H,R){
 for(let i=0;i<4;i++){
  const t=f.sub(0,0,i*pi/2)
  const P=(x,r,y=0)=>t.p(x*r,H+.653*(R-r)+y,r)
  const s=R*.236
  f.b.quad(P(-1,R),P(1,R),P(1,s),P(-1,s),green,M.SHAKE)
  t.box(0,H-.054,R,2*R,.092,.075,teal,M.METAL,15)
  f.b.tri(P(-1,s,.106),P(1,s,.106),P(0,0,.106),0x406854,M.SHAKE)
  t.beam([-R,H,R],[-s,H+.652*(R-s),s],.046,.048,green,M.METAL)
  if(l)t.pole(-s,s,H+.65*(R-s)-.111,.233,.031,teal,M.METAL)
 }
}
function jungle(q,l,g){
 const path=Array.from({length:23},(_,i)=>{
  const t=i/22
  return [1.576*(1-cos(t*1.64)),1.938-1.482*smooth(.034,.962,t),.813+2.826*sin(t*1.54)]
 })
 chute(q,path,l,g,0x236453)
 if(g){
  g.rect(q,0,-1.588,1.731,4.941,.042)
  g.rect(q,1.843,-2.536,1.882,1.538,.044)
  return
 }
 tent(q,l,3.664,1.129)
 for(const s of [-1,1]){
  for(const z of [.788,-.788,-2.22,-3.88]){
   const top=z< -1?2.58:3.749
   q.pole(.784*s,z,.121,top,.071,blue,M.METAL,.072,9)
   if(z< -1)q.ball(.784*s,top+.119,z,.094,blue,M.METAL)
   if(l)for(const h of [1.881,2.641])q.pole(.784*s,z,h,.099,.082,green,M.METAL,.086,8)
  }
  for(let j=0;j<20;j++){
   const z=.711-j*.229
   if(s===1&&z< -2.113&&z> -3.383)continue
   q.pole(s*.78,z,1.762,1.022,.022,rust,M.METAL,.022,5)
  }
  q.pipe([s*.78,2.754,.68],[s*.78,2.739,-3.88],.041,rust,M.METAL)
  q.pole(s*.784,-4.35,.127,1.749,.052,blue,M.METAL)
 }
 q.box(0,1.809,-1.592,1.571,.206,4.811,0x514335,M.IRON)
 q.pipe([-.784,2.702,-3.88],[.784,2.702,-3.88],.049,rust,M.METAL)
 for(let j=0;j<6;j++)q.pipe([-.784,.369+j*.282,-4.35],[.784,.369+j*.282,-4.35],.031,0xd88733,M.METAL)
 for(let j=0;j<6;j++)q.box(.918+j*.331,1.781-.277*j,-2.56,.343,.116,1.132,0xab9a72,M.METAL,31)
 for(const s of [-1,1])q.pipe([.837,2.671,-2.56+s*.572],[2.926,.944,-2.56+s*.572],.038,blue,M.METAL)
}
const cream=0xe6d9bf
function shade(f,l,g){
 const dims=[28.513,11.282],w=dims[0]/2,d=dims[1]/2
 const y=z=>3.182+.087*(z+d)
 for(const s of [-1,1]){
  const z=s*(d-.711)
  for(let i=0;i<6;i++){
   const x=(w-.649)*(i/2.5-1)
   if(g)g.post(f,x,z,.127)
   else f.pole(x,z,.129,y(z)-.213,.109,silver,M.METAL,.102,8)
  }
  if(!g)f.box(0,y(z)-.208,z,w*2-.126,.274,.158,silver,M.METAL)
 }
 for(let i=0;i<5;i++)for(let s of [-1,1]){
  const q=f.sub((i-2)*5.106,s*2.684,0,play)
  if(g)g.rect(q,0,0,1.992,1.782,.064)
  else if(l)picnic(q,l)
  else q.box(0,.703,0,2.001,.108,1.187,oak,M.PLANK,31)
 }
 if(g)return
 const corners=(s,t,v=0)=>f.p(s*w,y(t*d)+v,t*d)
 for(let v of [0,-.115]){
  const a=v?-1:1
  f.b.quad(corners(-a,1,v),corners(a,1,v),corners(a,-1,v),corners(-a,-1,v),cream,M.TIN)
 }
 for(let s of [-1,1]){
  f.beam([s*w,y(-d)-.064,-d],[s*w,y(d)-.064,d],.178,.164,silver,M.METAL)
  f.box(0,y(d*s)-.058,d*s,w*2,.162,.143,silver,M.METAL)
 }
 if(l)for(let x=-w+.411;x<w;x+=1.06)f.beam([x,y(-d)-.121,-d],[x,y(d)-.121,d],.163,.078,silver,M.METAL)
}
function walk(b){
 const p=[...curve([708.347,741.484],[713.299,738.886],[715.087,745.763],[720.32,741.509]),
  ...curve([720.32,741.509],[722.065,739.755],[726.774,741.89],[726.06,744.491]).slice(1),
  ...curve([726.06,744.491],[725.868,751.163],[719.614,752.737],[715.846,750.294]).slice(1),
  ...curve([715.846,750.294],[707.371,746.333],[704.686,750.964],[705.703,744.518]).slice(1),
  ...curve([705.703,744.518],[705.726,742.932],[707.391,741.799],[708.347,741.484]).slice(1)]
 paint(b,p,0xc0ac90,1.084,.15,M.AGGREGATE)
}
export function yardDraw(b,_,l,g=null){
 const f=new Frame(b)
 grassyHill(f,l,g)
 jungle(f.sub(710.291,819.538,-pi*.5),l,g)
 shade(f.sub(731.166,825.994),l,g)
 for(const z of [721.673,728.297]){
  const q=f.sub(700.207,z,pi/2,.143)
  if(g)for(const s of [-1,1])g.rect(q,s*2.317,0,.139,2.75,.039)
  else swings(q,l)
 }
 if(g)return
 walk(b)
 f.flat(699.276,.143,726.478,8.941,19.349,0xae8e64,M.GRAVEL)
 f.flat(707.403,.163,822.181,17.184,14.051,0x866a4f,M.GRAVEL)
 f.flat(714.432,.127,725.748,19.794,18.788,0x758949,M.GRASS)
 f.flat(723.842,.135,725.407,8.946,18.625,0xbeb3a1,M.CONCRETE)
 f.flat(716.847,.142,735.923,23.924,3.511,0xc1b599,M.AGGREGATE)
 f.flat(708.268,.145,745.771,32.839,15.432,grass,M.GRASS)
 for(let k=0;k<8;k++){
  const x=710.867+(k%4)*1.056,z=733.004+Math.floor(k/4)*1.009
  f.flat(x,.14,z,1.012,.966,0xe8dcbf,M.WHITELINE)
  f.flat(x,.144,z,.918,.868,k%2===0?0xa18d68:0x728379,M.ROAD)
 }
 // Continuous wooden screen below the four arched north lights.
 for(const x of [714.407,716.383,718.359,720.335,722.311,724.287])
  f.pole(x,754.461,.129,1.881,.048,0x3a403a,M.METAL)
 for(let j=0;j<11;j++)f.box(719.347,.311+j*.153,754.406,9.992,.119,.059,j%2===0?0x95603e:0x805338,M.PLANK,19)
 const R=rng(1039)
 for(let i=0;i<9;i++){
  const x=714.722+i*1.101
  bush(f,x,.158,753.957,.446,.531,R.pick([0x637038,0x708739]),R,l,i%5?0:0xd19053)
  tuft(f,x,.162,754.176,.548,.662,0x72913d,R)
 }
}
export function yardWalls(g){
 yardDraw(null,null,0,g)
 g.wall(714.341,754.414,724.345,754.407,.061)
}
