import {M,TAU,sin,cos,min,max,ceil,rng,tint,blend} from '../palette.js'
import {bush,tuft} from '../garden.js'

// Low edging of silver leaf in front of taller mums. In autumn the
// gardeners work in drifts, with a second colour breaking the border.
export const planting=[
 [0xad2540,0xdf3a37,0xff7648,0xffc362,0xffebc8],
 [0xffd239,0xffae27,0xfffcda,0xf48728,0xffcb3e],
 [0x793474,0xae4783,0xe595ae,0xffdfdb,0x9c3663],
 [0x845eae,0x7762ad,0xb2a9e1,0xfff5e8,0x835065],
 [0xe8e3cc,0xdadfcf,0xd8deb4,0xffebde,0xfcfded],
 [0xbb582e,0xebb444,0xdb7324,0x95384b,0xc73a31]]
const leaf=[0x40733d,0x526f33,0x3c643e,0x799543,0x697c32,0x58713b,0x597446]
const silver=[0xa4af83,0x959e79,0x9aaa81,0x92a88d]
function flower(b,p,r,c,R){
 // A tilted disk, alternately short and long at the tips. A second,
 // smaller ring folds inward around the pollen. No camera-facing sprites.
 const n=R()<.5?8:11
 const a=R()*TAU,lean=R.b(.16,1.12)
 const s=sin(lean),g=cos(lean),v=sin(a),u=cos(a)
 const N=[s*u,g,s*v]
 const [x,y,z]=p
 b.space(n*3+1,n*12)
 const core=b.vert([x+r*.105*N[0],y+r*.105*N[1],z+r*.105*N[2]],N,R.pick([0x8d3314,0xfbd443,0xd28023]),M.PLA,.5,.5,.913)
 for(let j=0;j<n;j++){
  const phi=j*TAU/n,t=phi+TAU*.5/n
  const point=(angle,w,h,color,light)=>{
   const C=cos(angle)*w*r,S=sin(angle)*w*r,K=h*r
   return b.vert([x+v*C+g*u*S+u*s*K,y-s*S+g*K,z-u*C+g*v*S+v*s*K],N,color,M.PLA,.25,.33,light)
  }
  const k=point(phi,.29,.195,0xffb634,1.02)
  point(phi,.761,R.b(.061,.193),tint(c,R.b(.83,1)),.93)
  point(t,R.b(.951,1.181),R.b(.289,.469),blend(c,0xffe7cd,R.b(.083,.291)),1.07)
  const next=j===n-1?core+1:k+3
  b.idx(core,k,next);b.idx(k,k+1,k+2);b.idx(k,k+2,next)
  b.idx(k+2,next+1,next)
 }
}
// Ornamental grass and sword-shaped leaves catch back light at the
// ends of planting strips. There are no player-facing rotations.
export function blades(f,x,y,z,w,h,c,R,n=7){
 for(let i=0;i<n;i++){
  let a=i*2.39996+R()*.34
  let u=cos(a),v=sin(a),D=w*R.b(.51,1.1),H=h*R.b(.66,1.116)
  let t=w*R.b(.054,.149)
  const p=f.p(x+u*.013,y,z+v*.013)
  const A=f.p(x+u*D*.43-v*t,y+H*.719,z+v*D*.43+u*t)
  const B=f.p(x+u*D*.43+v*t,y+H*.719,z+v*D*.43-u*t)
  const C=f.p(x+u*D,y+H,z+v*D)
  f.b.tri(p,A,B,tint(c,R.b(.68,.88)),M.PLA,null,null,.741)
  f.b.tri(A,C,B,tint(c,R.b(.91,1.17)),M.PLA)
 }
}
export function drifts(f,x,y,z,w,d,l,scheme=1,seed=0,h=.44){
 const n=max(1,ceil(w/.534)),rows=max(1,ceil(d/.536))
 const R=rng((x+f.x)*63.434+(z+f.z)*154.16+seed*13),c=planting[scheme%planting.length]
 for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
  const a=(i+R.b(.35,.64))/n-.5,b=(j+R.b(.31,.67))/rows-.5
  const r=min(.446,max(.191,(w/n+d/rows)*R.b(.26,.326)))
  const X=x+a*w,Z=z+b*d
  const edge=j===rows-1&&rows>1
  const height=h*R.b(.791,1.32)*(edge?.691:1)
  const color=tint(c[(Math.floor(i*.34)+j+seed)%c.length],R.b(.95,1.049))
  const hue=R.pick(edge?silver:leaf)
  bush(f,X,y,Z,r,height,hue,R,l,edge?0:color)
  if(l<2)continue
  if(edge){
   if(R()<.63)blades(f,X,y,Z,r,height*1.34,hue,R)
   continue
  }
  if(R()<.216)tuft(f,X,y,Z,r*1.94,height*1.38,hue,R)
  for(let k=0;k<4;k++){
   const a=k*2.39996+i*1.73
   const xx=X+cos(a)*r*R.b(.183,.882),zz=Z+sin(a)*r*R.b(.146,.877)
   const mid=height*R.b(.59,.87)
   flower(f.b,f.p(xx,y+mid,zz),R.b(.049,.11),color,R)
  }
 }
}
export function urn(f,x,y,z,l,scheme=0,k=1,c=0x514942){
 // Rolled concrete lip, inset dark soil, bronzy strap leaves and
 // trailing flowers. Three rings keep the curve in the silhouette.
 let q=f.sub(x,z,0,y)
 q.pole(0,0,0,.096*k,.393*k,tint(c,.671),M.CONCRETE,.41*k,14)
 q.pole(0,0,.093*k,.347*k,.388*k,c,M.CONCRETE,.582*k,15)
 q.pole(0,0,.434*k,.183*k,.581*k,tint(c,1.072),M.CONCRETE,.603*k,15)
 q.pole(0,0,.608*k,.043*k,.619*k,tint(c,1.173),M.STONE,.619*k,15)
 q.pole(0,0,.638*k,.017*k,.563*k,0x58422f,M.SOIL,.57*k,15)
 const r=rng(scheme+x*43.419+z*38.716)
 if(l)blades(q,0,.646*k,0,.38*k,.68*k,0x975a43,r,l===2?14:7)
 drifts(q,0,.612*k,0,.97*k,.788*k,l,scheme,1,.308*k)
 for(let j=0;j<(l?9:5);j++){
  const a=j*TAU/(l?9:5)
  bush(q,.523*k*cos(a),r.b(.415,.529)*k,.524*k*sin(a),.171*k,.273*k,r.pick(leaf),r,l,planting[scheme][j%5])
 }
}
