// The crossing at Tasso has a concrete extension. Keep both generated
// crosswalks and move their landings out from the parking line. The
// bicycle bay is paired with the plane tree at the western end.
import {pi,M,sin,cos,abs,max,rng} from './palette.js'
import {Frame} from './mesh.js'
import {roadBike,cityBike} from './roadbike.js'
import {strapLeaves} from './straps.js'

export const curbCuts=[590.5749,604.3]
const a=583.348,b=610.92,A=5.625,B=7.637,L=1.389,half=1.132,D=.158
// Parallel parking ends before the rounded extension and its gutter.
export const tassoStripEnd=a-.146
const rack=(b,x,i)=>new Frame(b,x,6.917,pi*.708-i*.027,.159)
const hoops=[586.612,587.931]
export function tassoSurvey(data){
 for(let r of data.ramps)if(r[1]===7.62&&r[2]===0&&curbCuts.includes(r[0]))r[1]=A
}
export function tassoCurb(x,z){
 if(z<A||z>B||x<a||x>b)return false
 const dx=max(0,a+L-x,x-b+L),dz=max(0,A+L-z)
 return dx*dx+dz*dz<=L*L
}
export function tassoGrade(x,z){
 if(z<A||z>10.875||x<a||x>b)return null
 if(z<=B&&!tassoCurb(x,z))return null
 // The installed ramps supply the toe, slopes and lateral flares.
 for(let u of curbCuts)if(abs(x-u)<half&&z<A+1.499)return null
 if(z<7.878)return D
 if(x<597.49&&z>8.013)return .162
 if(abs(x-604.3)<half&&z<=9.18)return D-.001
 return null
}
export function bayWalls(g){
 for(let [i,x] of hoops.entries()){
  const f=rack(null,x,i)
  g.rect(f,0,0,.721,.098,.062)
  if(!i)g.rect(f,.008,.169,1.746,.382,.069)
 }
}

const slate=0x66584b,plate=0x827769,m=M.METAL,con=M.AGGREGATE
const paving=0xbeb7a9,stone=0x99948c,red=0x984a41
function endCap(f,s){
 const x=s<0?a+L:b-L,z=A+L
 const p=(t,y,u=0)=>f.p(x+s*(L+u)*sin(t),y,z-(L+u)*cos(t))
 const c=f.p(x,D,z)
 for(let i=0;i<14;i++){
  const t=i*pi/28,v=(i+1)*pi/28
  const N=[s*sin(t+.054),0,-cos(t+.054)]
  f.b.tri(c,p(t,D),p(v,D),paving,con,[0,1,0])
  f.b.quad(p(t,.023),p(t,D),p(v,D),p(v,.023),stone,con,N)
  f.b.quad(p(t,D+.004),p(t,D+.004,-.138),p(v,D+.004,-.138),p(v,D+.004),
    s>0&&i>3?red:stone,con,[0,1,0])
 }
 f.flat(x+s*L/2,D,(z+B)/2,L,B-z,paving,con)
 const u=f.sub(x+s*L,(z+B)/2,-s*pi/2)
 u.front(0,(D+.021)/2,0,B-z,D-.021,stone,con)
 u.flat(0,D+.004,-.069,B-z,.138,s>0?red:stone,con)
}
function lip(q,s,t,i,l){
 const w=t-s,d=B-A
 q.flat((s+t)/2,D,A+d*.5,w,d,paving,con)
 const color=i===1?red:stone
 q.front((s+t)/2,(D+.02)*.5,A,w,D-.02,color,con)
 q.flat((s+t)/2,D+.004,A+.075,w,.15,color,con)
 q.flat((s+t)/2,.013,A-.119,w,.214,0x999384,con)
 if(!l)return
 const n=Math.round(w/1.405)
 for(let j=0;j<n;j++){
  const k=s+j*w/n
  q.flat(k,D+.003,A+d*.5,.008,d,0x766f64,con)
  if(i===1&&j>0){
   q.flat(k+.066,D+.006,A+.104,.107,.044,0x9e6457,con)
   q.flat(k+.079,D+.008,A+.078,.043,.036,stone,con)
  }
 }
}
function vent(f,l){
 f.flat(0,D+.005,0,.564,.405,slate,m)
 f.flat(0,D+.007,0,.51,.372,plate,m)
 if(l)for(let j=0;j<11;j++){
  f.flat(-.207+j*.0414,D+.009,0,.015,.351,0x575248,m)
 }
 if(l===2)for(let s of [-1,1])for(let j of [-1,1])f.pole(s*.26,j*.163,D+.007,.004,.012,0x494740,m)
}
function pit(q,l,u){
 const h=q.sub(u,6.905)
 const r=rng(u*314)
 h.flat(0,D+.005,.365,1.41,.787,0x615444,M.SOIL)
 h.pole(0,-.007,D+.001,.005,.698,0x604f3e,M.SOIL,.699,24)
 for(let s of [-1,1]){
  h.box(s*.726,D+.025,.35,.103,.053,.825,0xab9e8d,con,1|2|4|8|16)
 }
 for(let i=0;i<16;i++){
  const t=i*pi/16,v=(i+1)*pi/16
  const p=(u,w)=>h.p(w*cos(u),D+.046,-w*sin(u))
  q.b.quad(p(t,.776),p(v,.776),p(v,.687),p(t,.687),0xafa498,con,[0,1,0])
 }
 if(l)for(let i=0;i<11;i++){
  const k=pi*.182*i
  strapLeaves(h,.485*cos(k),.17,.46*sin(k)+.047,r.b(.141,.242),r.b(.213,.536),i%2?0x64754b:0x887a38,r)
 }
}
function racks(b,l){
 for(let [i,x]of hoops.entries()){
  const f=rack(b,x,i),blue=0x29394a
  for(let s of [-1,1]){
   f.pole(s*.319,0,0,.596,.031,blue,m,.031,9)
   f.pole(s*.319,0,0,.021,.066,0x323638,m,.068,8)
   if(l)f.pole(s*.319,0,.018,.051,.054,0x4e4d48,m,.032,8)
  }
  for(let j=0;j<11;j++){
   const point=i=>[.319*cos(pi*i/11),.595+.267*sin(pi*i/11),0]
   f.pipe(point(j),point(j+1),.031,blue,m,.031,8)
  }
  if(!i&&l){
   roadBike(f.sub(-.02,.161,.036),l,cityBike,1,0x32434a)
   // A thick rubber-clad U-lock passes through the rear triangle.
   f.pipe([-.294,.463,-.079],[-.292,.463,.239],.012,slate,m)
   f.pipe([-.397,.454,-.079],[-.397,.454,.239],.012,slate,m)
   f.pipe([-.397,.454,.239],[-.299,.463,.239],.013,slate,m)
   f.pipe([-.431,.45,-.079],[-.247,.463,-.079],.028,0x2b2621,m)
  }
 }
}
export function tassoPaving(f,l){
 endCap(f,-1)
 endCap(f,1)
 let u=a+L
 for(let [i,x] of curbCuts.entries()){
  lip(f,u,x-half,i,l)
  // Cover the previous cutouts retained in the city's sidewalk polygons.
  f.flat(x,D,(A+1.726+B)*.5,half*2,B-A-1.726,paving,con)
  f.flat(x,D-.001,8.51,2*half+.038,1.343,0xbeb3a7,con)
  f.flat(x,D+.001,8.079,2*half+.011,.386,0xa65b44,M.BRICKWALK)
  const p=f.sub(x,A-.091,pi)
  for(let s of [-1,1]){
   const x=s*(half-.203)
   p.front(x,.021,.001,.394,.016,slate,con)
   p.front(s*half,.083,.002,.014,.138,slate,con)
  }
  u=x+half
 }
 lip(f,u,b-L,2,l)
 f.flat((a+b)*.5,D-.002,7.754,b-a,.234,paving,con)
 for(let u of [584.91,609.9])pit(f,l,u)
 if(l)for(let u of [590.5749,604.3]){
  const v=f.sub(u,7.758)
  v.flat(0,D+.001,0,3.683,.057,0x4b4d51,m)
  for(let i=0;i<13;i++)v.flat(i*.28-1.679,D+.004,0,.013,.062,plate,m)
 }
 if(l)vent(f.sub(601.981,8.171))
 racks(f.b,l)
}
