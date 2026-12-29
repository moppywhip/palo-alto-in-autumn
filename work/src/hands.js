// Measurements in millimetres in the open hand, with positive X toward
// the thumb. A continuous surface follows each finger over the knuckles
// to the pad. A separate nail sits on the back of that same surface.
import {TAU,pi,cos,sin,sqrt,hypot,blend,tint,smooth} from './palette.js'
import {curve,bell,patch} from './tailor.js'
const skin=76

function cap(b,start,n,reverse){
 b.space(0,3*(n-2))
 for(let j=1;j<n-1;j++){
  if(reverse)b.idx(start,start+j+1,start+j)
  else b.idx(start,start+j,start+j+1)
 }
}
function digit(b,tone,side,Z,path,index,fine){
 const n=fine?13:9,thumb=index===4
 const nail=tint(blend(tone,0xd19a85,.45),1.049)
 const station=t=>{
  const [x,y,z,w,h]=curve(path,t)
  const a=curve(path,t-.008),c=curve(path,t+.008)
  let dx=c[0]-a[0],dy=c[1]-a[1],dz=c[2]-a[2]
  const r=hypot(dx,dy),length=hypot(dx,dy,dz)
  const u=-dy/r,v=dx/r
  // The second axis points outward over the nail even when the fingers
  // bend down against the table. Rotate it further around the thumb.
  const i=-dx*dz/(r*length),j=-dy*dz/(r*length),k=r/length
  return (angle,lift=0)=>{
   angle-=thumb?.742*smooth(.22,.676,t):0
   const W=cos(angle)*(w+lift),H=sin(angle)*(h+lift)
   return [(x+u*W+i*H)*.001,(y+v*W+j*H)*.001,Z+side*.001*(z+k*H)]
  }
 }
 let section
 const rows=fine?25:17,base=b.vi
 patch(b,n,rows,(u,v,i)=>{
  // Spend three rings on the pad and the rounded end of the nail.
  const t=v<1-3/rows?.913*v/(1-3/rows):1-.087*((1-v)*rows/3)**1.54
  if(!i)section=station(t)
  const a=u*TAU
  const fold=bell(t-.438,.042)+bell(t-.705,.029)
  const edge=.047*fold+.026*bell(t-.161,.041)
  const warmth=.154*fold+.162*smooth(.746,.96,t)+.072*(1-sin(a))
  return [section(a),blend(tone,0xb66958,warmth),skin,.967-edge-.127*(1-smooth(0,.253,t))]
 },true,side>0)
 cap(b,base,n,side>0);cap(b,b.vi-n,n,side<0)
 patch(b,fine?8:5,fine?9:5,(u,v)=>{
  const x=2*u-1
  const t=(thumb?.71:.757)+.18*v+(.032-.049*v)*x*x
  const a=pi/2+x*(thumb?.771:.729)*(.932+.077*sin(v*pi))
  const p=station(t)(a,.265+.133*sin(v*pi))
  const c=blend(nail,0xf2dfcc,.41*smooth(.871,.998,v))
  return [p,c,skin,.947+.047*sin(pi*u)-.159*bell(v,.138)]
 },false,side>0)
}

// Non-gripping hands retain the same wrist pivot as the sleeve and
// held-prop poses. Use finer rings on the player at photo distance.
export function restingHand(b,tone,d,z,fine,tool=false){
 const palm=[
  [744,1,-7.5,29,5],[751,.5,-6,34,10.4],[757,.1,-4.3,36,12.85],
  [764,-.5,-1.4,38.7,15.83],[775,-.4,.1,38.44,17.58],
  [793,1.8,.2,38.03,19.61],[808,1.3,-.56,34.38,20.5],
  [827,.2,.02,29.9,20.32],[842,0,0,29.46,21.93],[865,.2,0,30.377,24.49]]
 const width=[9.19,9.289,8.642,7.79]
 const centers=[27.32,8.39,-10.12,-27.035]
 const end=[67.1,74,67.85,52.94]
 let section
 const base=b.vi,n=fine?41:21
 patch(b,n,fine?24:12,(u,t,j)=>{
  const y=744+121*t,a=u*TAU,C=cos(a),S=sin(a)
  if(!j)section=curve(palm,y)
  const [ox,h,w,r]=section,x=ox+w*C
  let ridge=0
  if(S>.02)for(let col=0;col<4;col++){
   const c=centers[col]*(1-.469*t),g=bell(x-c,6.11)
   ridge+=g*(1.519*bell(y-764,6.48)+.884*bell(y-783,29.44))
  }
  const flat=S*sqrt(1+.37*C*C)
  const p=[x*.001,y*.001,z+d*.001*(h+flat*(r+ridge))]
  return [p,blend(tone,0xb0624c,.095*ridge),skin,.869+.131*smooth(749,773,y)]
 },true,d<0)
 cap(b,base,n,d<0);cap(b,b.vi-n,n,d>0)
 for(let j=0;j<4;j++){
  const x=centers[j],l=end[j],r=width[j],splay=4.5-2.77*j
  const y=764-l,depth=[-28.81,-31.28,-31.61,-32.36][j]
  const path=[
   [0,x*.868,778,-1.01,r*.776,9.3],
   [.147,x,765,-.61,r*1.045,r*1.206],
   [.24,x+.1,757,-2.743,r*1.032,r*1.106],
   [.371,x+.11*splay,764-.298*l,-5.391,r*.953,r*1.026],
   [.445,x+.242*splay,764-.393*l,-7.77,r*.992,r*1.042],
   [.529,x+.31*splay,764-.486*l,-10.41,r*.927,r*.966],
   [.673,x+.398*splay,764-.687*l,-16.842,r*.883,r*.912],
   [.745,x+.619*splay,764-.784*l,-20.09,r*.894,r*.929],
   [.869,x+.871*splay,y+4.66,depth+4.09,r*.824,r*.88],
   [.928,x+splay,y+.181,depth,r*.765,r*.775],
   [.973,x+splay,y-3.98,depth-2.13,r*.484,r*.546],
   [1,x+splay,y-5.706,depth-2.97,1.014,1.078]]
  if(tool){
   // Curve the middle and distal phalanges around the two bows or
   // the comb spine. Keep each radius continuous across the joints.
   const pinch=d<0?.27:.067
   for(let p of path){
    const a=p[0],u=smooth(.211,1,a)
    p[1]+=((d<0?11:7)-x)*u*pinch
    p[2]+=u*(25+8.2*sin(j)-3*j)
    p[3]-=(7.71+4.23*sin(j*2.19))*sin(u*pi*.81)
   }
  }
  digit(b,tone,d,z,path,j,fine)
 }
 if(tool){
  digit(b,tone,d,z,[[0,17,817,-.69,11.2,12.6],[.281,29,794,-8.816,14.3,13.6],
   [.51,36,771,-21.5,11.42,10.314],[.724,29,751,-29.2,10.06,10.69],
   [.88,19,744,-29.6,8.839,8.3],[.961,14,741,-30,5.617,5.863],
   [1,12.35,739,-30,.327,.39]],4,fine)
  return
 }
 digit(b,tone,d,z,[
  [0,17,817,-.69,11.2,12.6],[.213,28,799,-4.358,14.4,14.1],
  [.36,36,790,-10.239,13.81,12.4],[.47,41,782,-14.818,12.5,11.2],
  [.611,46.2,769,-21.1,10.24,9.7],[.697,47,763,-23.31,10.92,10.46],
  [.825,46.62,753,-27.67,9.536,9.914],[.918,45.35,746,-30.943,8.39,8.982],
  [.973,44,741,-32.43,5.77,6.14],[1,43,738,-33.37,1.21,1.376]],4,fine)
}
