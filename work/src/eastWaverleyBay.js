// The 1981 group between Waverley and Forest. These repeated opaque
// lower panels, copper-brown sash and upright soldier courses tie the
// taller wings and the pair of low houses together.
import {M,pi,abs,max,min,rng,tint,round} from './palette.js'
import {wall} from './eastMasonry.js'
import {reveal} from './millwork.js'
import {pair} from './eastHomeParts.js'
import {sconce} from './woodwork.js'
import {pots} from './garden.js'
import {chair} from './props.js'

export const sand=0xeee5d8,soap=0xf7f0e6,clay=0xa88178,bronze=0x55443d
export const zinc=0x94a099,top=0xdce1d7,rail=0x453f3c,glass=0x777e75
const h=pi/2,slate=0x777971,shadow=0xb3a593,plum=0x8b655d,iron=0x46413c

export function soldier(q,l,w,y,d=.293){
 q.box(0,y,.014,w,d,.059,clay,M.STONE,61)
 if(!l)return
 q.box(0,y+d*.5+.021,.038,w+.009,.037,.057,soap,M.STONE,29)
 q.front(0,y-d*.5-.026,.007,w,.052,0xb69e8e,M.STUCCO)
 const n=round(w/.109),dx=w/n,R=rng(q.x+q.z+y)
 if(l===2)for(let i=0;i<n;i++)q.front(dx*(i+.5)-w/2,y,.048,dx-.01,d-.013,tint(plum,R.b(.962,1.18)),M.STONE)
}
function shutters(f,l,w,b,t,R){
 let color=tint(R.pick([0x9ca18d,0xbcc0ad,0xb5ae97,0xa7af9b,0xc7c2b6]),R.b(.906,1.02))
 f.front(0,(b+t)/2,-.073,w,t-b,color,M.FABRIC)
 if(l!==2)return
 let n=max(3,round((t-b)/.119)),s=(t-b)/n
 for(let j=0;j<n;j++){
  const y=b+s*(j+.5),u=R.b(.862,.972)
  f.front(0,y,-.061,w-.015,s*.842,tint(color,u),M.PLANK)
  f.front(0,y+s*.391,-.054,w-.021,.022,tint(color,1.099),M.PLANK)
 }
 for(let s of pair)f.front(s*w*.316,(t+b)*.5,-.049,.019,t-b,tint(color,.846),M.PLANK)
}
function sash(q,l,R,w,b,t,n,shut){
 const y=(b+t)/2,H=t-b
 if(l&&shut){
  shutters(q,l,w+.031,b-.018,t+.018,R)
 }else q.front(0,y,-.021,w+.023,H+.027,tint(glass,R.b(.844,1.116)),M.WINDOW,[0,0,1,1])
 for(let j=0;j<=n;j++){
  const w0=(j===0||j===n)?.054:.035
  q.box(w*(j/n-.5),y,.011,w0,H+.028,.07,bronze,M.METAL,13)
 }
 for(let yy of [b,t])q.box(0,yy,.022,w+.073,.05,.081,bronze,M.METAL,29)
 if(l===2){
  q.box(0,b-.015,.048,w+.111,.036,.137,0x85786e,M.METAL,29)
  if(n>1)q.box(w*(1/n-.5)+.018,b+.247,.042,.017,.108,.033,rail,M.METAL,29)
 }
}
// Apertures and wall are built together. Where present, the three or
// four lower inserts are opaque. The rail directly above them is narrow.
export function side(q,l,w,b,t,cuts,seed){
 const R=rng(seed||q.x*7.035+q.z),a=q.sub(-w/2,0)
 let prev=0
 for(let [cx,width,b0,t0,n=2,k=0,shut=false] of cuts){
  const x=cx+w/2,left=x-width/2,right=x+width/2
  wall(a,prev,left,b,t,sand)
  wall(a,left,right,b,b0,sand)
  wall(a,left,right,t0,t,sand)
  const base=reveal(a,x,width,b0,t0,.11,shadow)
  if(k){
   const y=b0+.658
   base.front(0,b0+.324,-.061,width+.035,.693,soap,M.STUCCO)
   for(let i=0;i<=k;i++)base.box(width*(i/k-.5),b0+.335,.028,.037,.682,.059,bronze,M.METAL,13)
   base.box(0,b0+.021,.027,width+.043,.043,.075,bronze,M.METAL,29)
   sash(base,l,R,width,y,t0,n,shut)
  }else sash(base,l,R,width,b0,t0,n,shut)
  prev=right
 }
 wall(a,prev,w,b,t,sand)
}
export function balconyRail(f,l,w,y,H=.922,c=rail){
 for(let u of [.092,H-.057])f.box(0,y+u,.004,w+.029,.037,.041,c,M.METAL)
 f.box(0,y+H,.001,w+.078,.056,.078,c,M.METAL)
 for(let t of pair)f.box(w*.5*t,y+.496*H,0,.056,H,.054,c,M.METAL,31)
 if(!l)return
 const n=round(w/(l===2?.128:.243))
 for(let j=1;j<n;j++){
  const x=w*(j/n-.5),d=j%6?.021:.033
  f.box(x,y+.5*H,0,d,H-.087,d,c,M.METAL,13)
  if(l===2&&j%3===1){
   f.box(x,y+H-.204,0,.047,.037,.046,c,M.METAL)
   f.box(x,y+H-.26,0,.036,.021,.033,c,M.METAL)
  }
 }
}
// Each alcove is open on both sides of the narrow corner post. A
// transverse door looks onto the patio through its deeper return.
export function loggia(q,l,w,d,b,t,hand,seed){
 const R=rng(seed),floor=b+.168,under=t-.146
 const inner=q.sub(0,-d)
 inner.front(0,(b+t)*.5,0,w,t-b,0xd1c8bd,M.STUCCO)
 const jamb=q.sub(-hand*w/2,-d*.5,-hand*h)
 jamb.front(0,(b+t)*.5,0,d,t-b,0xd4cbbd,M.STUCCO)
 if(b>.512)q.box(0,b+.014,-d/2,w-.009,.308,d-.023,0xcec4b4,M.STUCCO)
 else q.flat(0,floor-.008,-d/2,w,d,slate,M.AGGREGATE)
 if(b>1)soldier(q,l,w,b,.271)
 q.box(0,t-.169,-d*.5,w-.018,.055,d-.018,sand,M.STUCCO,32)
 const a=inner.sub(0,.109)
 sash(a,l,R,w-.284,floor+.028,t-.302,2,R()<.441)
 if(l){
  a.box(.126,floor+.937,.076,.041,.252,.088,rail,M.METAL)
  sconce(jamb,-hand*.413,t-.494,.119,l)
  q.pole(-.154,-1.014,t-.216,.034,.111,0xffddbc,M.GLOW,.112,9)
 }
 const cx=hand*(w/2-.108)
 q.box(cx,(b+t)*.5,-.135,.26,t-b,.282,soap,M.STUCCO,15)
 balconyRail(q.sub(-hand*.088,.052),l,w-.273,floor,.94)
 balconyRail(q.sub(hand*(w*.5-.016),-d*.5-.112,-hand*h),l,d-.298,floor,.94)
 if(l&&R()>.222){
  pots(q,hand*(w*.5-.478),-.503,R,l,.704,R()<.771?R.pick([0xb94952,0xcc866b,0xe1a5bd]):0,floor)
  if(l===2&&R()>.457)chair(q.sub(-hand*.294,-.881,hand*.274,floor-.144),l,0x77564a,rail)
 }
}
export function stack(q,l,w,d,b,t,duo=false){
 q.box(0,(t+b)*.5,0,w,t-b,d,sand,M.STUCCO,31)
 q.box(0,t-.224,0,w+.121,.109,d+.126,0xcebea6,M.STONE)
 q.box(0,t-.112,0,w+.164,.128,d+.169,soap,M.STUCCO)
 for(let x of duo?[-.222,.222]:[0]){
  q.pole(x,0,t-.023,.187,.15,iron,M.METAL,.15,l?10:7)
  if(l)q.pole(x,0,t+.154,.038,.182,rail,M.METAL,.168,10)
 }
}
function triangle(f,x1,y1,x2,y2,x3,y3,z,c,m){
 f.b.tri(f.p(x1,y1,z),f.p(x2,y2,z),f.p(x3,y3,z),c,m,[-f.v,0,f.u])
}
export function dormer(q,l,w,b,e,t,d,opaque=false){
 const r=w/2,g=.073
 const high=opaque?e-.164:e-.198
 q.front(0,(b+e)/2,0,w,e-b,sand,M.STUCCO)
 triangle(q,-r,e,r,e,0,t,0,sand,M.STUCCO)
 for(let s of pair){
  const a=q.sub(s*r,-d/2,-s*h)
  a.front(0,(b+e)*.5,0,d,e-b,sand,M.STUCCO)
  const start=[s*(r+.069),e-.027,.061],end=[0,t+.083,.061]
  let pitch=(t-e+.11)/(r+.069),normal=Math.hypot(pitch,1)
  q.b.quad(q.p(...start),q.p(...end),q.p(0,t+.083,-d),q.p(start[0],start[1],-d),zinc,M.METAL,[q.u*s*pitch/normal,1/normal,q.v*s*pitch/normal])
  q.beam(start,end,.087,.079,zinc,M.METAL)
  if(l){
   q.beam([s*(r+.061),e-.063,.11],[0,t+.073,.11],.041,.031,top,M.METAL)
   for(let j=.576;j<d-.05;j+=.589)q.beam([s*(r+.051),e-.01,-j],[0,t+.103,-j],.051,.034,slate,M.METAL)
  }
 }
 // Two small trapezoidal lights under the apex. Following the rake
 // with both top bars is particularly visible over the Juliet rail.
 const R=w*.277,a0=opaque?e+.201:b+.282,a1=t-.391,a2=a1-R*(t-e)/r
 for(let s of pair){
  let x=s*g,u=s*R
  let p=(x,y)=>q.p(x,y,.037)
  q.b.quad(p(x,a0),p(u,a0),p(u,a2),p(x,a1),opaque?0x899986:0x62716b,M.GLASS,[-q.v,0,q.u])
  for(let [v,y] of [[x,a1],[u,a2]])q.box(v,(a0+y)/2,.062,.041,y-a0+.021,.049,bronze,M.METAL)
  q.beam([x,a1,.059],[u,a2,.059],.049,.039,bronze,M.METAL)
  q.box((x+u)/2,a0,.063,abs(u-x),.041,.051,bronze,M.METAL)
  if(opaque&&l===2)for(let y=a0+.091;y<a1-.071;y+=.091){
   const end=min(R,(a1-y)*(R-g)/(a1-a2)+g)
   q.front(s*(g+end)/2,y,.047,end-g,.027,0xa9b19f,M.PLANK)
  }
 }
 if(opaque){
  const sw=w*.589
  sash(q.sub(0,.147),l,rng(685),sw,b+.213,high,2,true)
  balconyRail(q.sub(0,.362),l,sw+.064,b+.229,.874,iron)
  for(let s of pair){
   q.box(s*sw*.483,b+.237,.187,.055,.065,.378,iron,M.METAL)
   q.box(s*sw*.49,b+1.099,.211,.043,.055,.33,iron,M.METAL)
  }
 }
}
// The broad slopes stop at the edges of flat roof decks. Form each
// sheet around the dormer flanks and run the seams up the pitch.
export function metalHip(q,l,W,D,b,t,offset,seed){
 const R=rng(seed)
 const w=W/2,d=D/2
 const r=max(.107,w-offset),s=max(.104,d-offset)
 q.flat(0,t+.011,0,2*r,2*s,0xc1c4b9,M.CONCRETE)
 for(let [f,a,k]of [[q.sub(0,d),w,r],[q.sub(w,0,-h),d,s],[q.sub(0,-d,pi),w,r],[q.sub(-w,0,h),d,s]]){
  f.box(0,b-.073,-.071,2*a,.159,.161,zinc,M.METAL)
  f.box(0,b+.012,-.006,2*a+.044,.033,.035,slate,M.METAL)
  const p=(x,y,z)=>f.p(x,y,z)
  f.b.quad(p(-a,b,0),p(a,b,0),p(k,t,-offset),p(-k,t,-offset),tint(zinc,R.b(.96,1.068)),M.METAL)
  if(!l)continue
  f.beam([-a,b+.028,0],[-k,t+.034,-offset],.046,.048,0x79827b,M.METAL)
  if(l===2)for(let j=-a+.5;j<a-.056;j+=.576){
   const u=min(1,(a-abs(j))/(a-k)),v=b+(t-b)*u
   f.beam([j,b+.019,0],[j,v+.019,-offset*u],.034,.034,0x929e97,M.METAL)
  }
 }
 if(!l)return
 for(let p of pair){
  q.box(0,t+.029,p*s,2*r,.058,.093,slate,M.METAL)
  q.box(p*r,t+.031,0,.094,.068,2*s,slate,M.METAL)
 }
}
