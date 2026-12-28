import {Frame} from './mesh.js'
import {M,pi,TAU,rng,tint,cos,sin} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {bush,tuft} from './garden.js'
import {newTrees,hoops,rampZ,rampX,run,landing,rise} from './eastNobuSite.js'
import {copper} from './eastNobuTower.js'
const stone=0xd8c39d,ink=0x2e2925,black=0x272422,silver=0xb5af9f,oak=0xad7a53
const dark=0x5a3d2e,walnut=0x7d5038,glow=0xffdda2

export function name(f,l,x,y,z,w,lit=false){
 // Tilted brass letters and a very short offset shadow.
 let uv=pic('NOBU / serif',348,92,(ctx,A,B)=>textFit(ctx,'NOBU',A/2,B/2,.945*A,.922*B,'Fraunces',490,'#fff',4,true))
 if(l)sign(f,x+.014,y-.012,z+.005,w,w*.25,uv,0x48311f)
 sign(f,x,y,z+.041,w,w*.25,uv,lit?0xfff4e5:0x413129,'Serif',480,4,lit)
}
export function ashlar(f,l,w,b=.131,t=3.362,n=2,c=stone,base=.012){
 const D=w/n
 f.box(0,(b+t)/2,-.124,w-.009,t-b,.222,0x8e7e68,M.STONE)
 if(!l){
  f.front(0,(b+t)/2,base,w,t-b,c,M.LIMESTONE)
  return
 }
 const rows=Math.max(1,Math.round((t-b)/.904)),h=(t-b)/rows,R=rng(Math.round(f.z*10+f.x))
 for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
  const q=f.sub((i+.5-n*.5)*D,base-.02)
  const tone=tint(c,R.b(.982,1.035))
  q.box(0,b+(j+.5)*h,0,D-.011,h-.012,.039,tone,M.LIMESTONE,61)
  if(l===2&&w<16)for(let a=0;a<14;a++){
   // The stone is sawn horizontally and the weathering skips across courses.
   let y=b+(a+.216+R.b(.021,.603))*h/14+j*h
   q.front(R.b(-.283,.283)*D,y,.024,R.b(.052,.416)*D,R.b(.003,.009),tint(tone,R.b(.836,1.142)),M.LIMESTONE)
  }
 }
}
export function spots(f,l,n=5,w=6,t=3.238){
 for(let i=0;i<n;i++){
  const x=w*((i+.5)/n-.5)
  if(l)f.pole(x,0,t-.013,.045,.085,black,M.METAL,.092,10)
  f.pole(x,0,t-.018,.018,.051,glow,M.GLOW,.058,9)
 }
}
function bikeRing(f,l){
 if(!l)return
 const R=.345
 const p=i=>[R*cos(i*TAU/21),.562+R*sin(i*TAU/21),0]
 for(let j=0;j<21;j++)f.pipe(p(j),p(j+1),.024,silver,M.CHROME,.024,6,false)
 for(let d of [-1,1]){
  f.pole(.133*d,0,.146,.119,.023,0x817e74,M.METAL)
  f.pole(.133*d,0,.142,.021,.042,silver,M.CHROME)
 }
}
function sidewalk(f,l){
 for(let x of hoops)bikeRing(f.sub(x,148.476),l)
 bikeRing(f.sub(-6.348,181.794,pi/2),l)
 if(!l)return
 for(let x of newTrees){
  const q=f.sub(x,148.697)
  q.flat(0,.151,0,1.331,1.154,ink,M.METAL)
  q.flat(0,.155,0,1.241,1.065,0x554232,M.SOIL)
  for(let d of [-1,1]){
   q.box(0,.161,d*.565,1.336,.024,.043,0x564c43,M.METAL)
   q.box(.648*d,.161,0,.042,.024,1.091,0x564c43,M.METAL)
   q.pole(d*.328,-.137,.13,1.694,.033,0x73604c,M.PLANK)
   if(l===2)q.beam([d*.334,1.607,-.129],[.02,1.604,.078],.039,.028,0x393329,M.FABRIC)
  }
  if(l===2){
   const R=rng(x)
   for(let i=0;i<32;i++){
    let a=q.sub(R.b(-.587,.594),R.b(-.492,.481),R()*pi)
    a.flat(0,.161,0,.084,.036,R.pick([0x452f21,0x6f4f31,0x8e7049]),M.SOIL)
   }
  }
 }
}
function bronzePlanter(f,l,x,z,w,d){
 const p=f.sub(x,z)
 p.box(0,.405,0,w,.519,d,0x6f4836,M.METAL)
 p.box(0,.677,.006,w+.035,.047,d+.017,0x4a3628,M.METAL)
 p.flat(0,.708,0,w-.068,d-.047,0x4a3123,M.SOIL)
 if(!l)return
 const R=rng(Math.floor(f.x*1000)+z+x)
 const n=Math.round(w/.549)
 for(let i=0;i<n;i++){
  const X=w*((i+.5)/n-.5)
  const c=R.pick([0x515e37,0x474f2d,0x676d37,0x667648])
  bush(p,X,.684,R.b(-.047,.039),R.b(.321,.426),R.b(.252,.578),c,R,l,R()<.109?0xb88643:0)
  if(l===2)tuft(p,X,.682,.181,.363,R.b(.194,.392),0x7c843b,R)
  if(l===2&&i%3===0)p.front(X-.234,.403,d/2+.003,.011,.502,0x4b3529,M.STONE)
 }
}
function ramp(b,l){
 const r=new Frame(b,rampX,rampZ),width=2.57
 const point=(d,z)=>r.p(d*width/2,landing-rise+rise*z/run,z)
 b.quad(point(-1,run),point(1,run),point(1,0),point(-1,0),0xd8d1bf,M.TRAVERTINE)
 for(let s of [-1,1]){
  const k=r.sub(width*s/2,0)
  const y=landing-rise
  if(s<0)b.quad(k.p(0,.139,0),k.p(0,.139,run),k.p(0,landing,run),k.p(0,y,0),stone,M.STONE)
  else b.quad(k.p(0,.139,run),k.p(0,.139,0),k.p(0,y,0),k.p(0,landing,run),stone,M.STONE)
  const x=1.141*s
  const a=r.sub(x,0)
  for(let z of [.054,run*.5,run-.053]){
   a.box(0,y+z*rise/run+.446,z,.034,.902,.036,ink,M.METAL)
   if(l)a.box(0,y+z*rise/run+.03,z,.069,.062,.083,black,M.METAL)
  }
  a.beam([0,y+.899,.036],[0,landing+.891,run],.037,.051,ink,M.METAL)
  a.box(0,landing+.889,run+.079,.051,.037,.195,ink,M.METAL)
 }
 r.box(0,landing-.12,run+.182,width,.24,.39,stone,M.STONE)
 if(!l)return
 const V=(x,z,gap=.007)=>r.p(x,landing-rise+rise*z/run+gap,z)
 b.quad(V(-.454,run),V(.454,run),V(.454,.513),V(-.454,.513),0x272628,M.FABRIC)
 for(let j=1;j<=5;j++){
  const a=j*run/6
  b.quad(V(-1.263,a+.012,.003),V(1.263,a+.012,.003),V(1.263,a,.003),V(-1.263,a,.003),0x978775,M.STONE)
 }
}
function band(q,l,w,y,d=.204){
 q.box(0,y,0,w,.815,d,0x5f3721,M.METAL)
 for(let s of [-1,1])q.box(0,y+.414*s,d/2,w+.016,.044,.048,0x533d2d,M.METAL)
 const R=rng(w)
 let t=-w/2
 for(let i=0;i<70&&t<w/2-.027;i++){
  const dw=Math.min(w/2-t,R.b(.518,1.389))
  q.box(t+dw/2,y,d/2+.018,dw-.011,.789,.047,R.pick(copper),M.METAL,29)
  t+=dw
 }
}
export function nobuStreet(b,l){
 const f=new Frame(b)
 sidewalk(f,l)
 ramp(b,l)
 bronzePlanter(f,l,-23.884,151.111,15.861,.749)
 bronzePlanter(f,l,-11.332,151.148,3.811,.786)
 const h=new Frame(b,-23.347,149.481,pi)
 // Flush line of copper panels turning onto Emerson. Only the corner lobby
 // is under a solid soffit. The dining side has an open pergola below it.
 h.box(.118,3.849,-2.491,32.261,.571,4.812,oak,M.PLANK)
 h.box(.032,3.538,-2.429,32.309,.229,4.721,walnut,M.PLANK)
 h.box(-4.039,3.934,-12.297,24.135,.344,19.561,deck,M.STONE)
 band(h,l,32.396,3.771)
 const e=new Frame(b,-7.253,154.786,-pi/2)
 band(e,l,10.683,3.769)
 f.box(-8.146,3.852,156.289,1.912,.523,7.891,oak,M.PLANK)
 const s=new Frame(b,-8.852,168.626,-pi/2)
 band(s,l,17.683,3.729)
 f.box(-8.088,3.743,160.141,1.541,.788,.153,dark,M.METAL)
 if(!l)return
 for(let i=0;i<16;i++){
  const u=h.sub(-15.924+i*.513,-1.668)
  u.box(0,3.426,0,.501,.085,3.028,copper[(i+3)%8],M.PLANK,47)
 }
 spots(h.sub(-12.284,-1.49),l,4,7.793,3.383)
 for(let j=0;j<14;j++){
  const p=e.sub(j*.419-4.613,-1.091)
  p.box(0,3.438,0,.407,.316,1.978,copper[j%8],M.PLANK)
 }
 spots(e.sub(-2.031,-1.014),l,3,5.211,3.279)
}
const deck=0x958267
