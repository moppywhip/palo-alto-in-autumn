// Survey outlines are intentionally independent. Neither edge of
// Mitchell is a constant offset of the other, especially at the depot.
import {Frame,segment,up} from './mesh.js'
import {M,pi,cos,sin,atan2,abs,hypot,round,ceil,min,max,mix,rng,tint} from './palette.js'
import {sign,pic,textFit} from './atlas.js'
export const concrete=0xc0b9aa,cream=0xece7d4,fire=0xba3832,
 yellow=0xeeb73a,blue=0x3b73ac,steel=0x48545c
export const asphalt=.124,walk=.139,paver=.154,paintY=.131,top=.215
export const box=(x,z,X,Z)=>[[x,z],[X,z],[X,Z],[x,Z]]
export const rev=p=>p.slice().reverse()
export const join=(a,b)=>a.concat(b.slice(1))
export const surf=(data,k,p,...holes)=>data.s.push([k,p.flat(),...holes.map(r=>r.flat())])
export const cut=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)]
export function curve(a,b,c,d,n=8){
 let p=[]
 for(let i=0;i<=n;i++){
  const t=i/n,s=1-t
  p.push([0,1].map(k=>s*s*(s*a[k]+3*t*b[k])+t*t*(3*s*c[k]+t*d[k])))
 }
 return p
}
export function arc(x,z,rx,rz,a,b,n=12){
 return Array.from({length:n+1},(_,i)=>[x+rx*cos(mix(a,b,i/n)),z+rz*sin(mix(a,b,i/n))])
}
// Offsets share a miter at every joint, including joined curves.
export function inset(p,offset){
 const unit=(a,b)=>{
  const x=b[0]-a[0],z=b[1]-a[1],l=hypot(x,z)||1
  return [-z/l,x/l]
 }
 const end=p.length-1,closed=p[0][0]===p[end][0]&&p[0][1]===p[end][1]
 return p.map((pt,i)=>{
  let a=i?unit(p[i-1],pt):closed?unit(p[end-1],pt):unit(pt,p[1])
  let c=i<end?unit(pt,p[i+1]):closed?unit(pt,p[1]):a
  let t=(typeof offset==='function'?offset(pt,i):offset)/max(.18,1+a[0]*c[0]+a[1]*c[1])
  return [pt[0]+t*(a[0]+c[0]),pt[1]+t*(a[1]+c[1])]
 })
}
export function band(p,w){return [...p,...rev(inset(p,w))]}
export function curb(b,p,c=concrete,w=.174,h=top,y=.088,open=true){
 if(!open)p=p.concat([p[0]])
 const A=inset(p,-w*.5),B=inset(p,w*.5)
 const P=(u,H)=>[u[0],H,u[1]]
 const H=(i)=>typeof h==='function'?h(p[i],i):h
 const joint=i=>[P(A[i],H(i)),P(B[i],H(i)),P(B[i],y),P(A[i],y)]
 let v=joint(0)
 if(open)b.quad(...v,c,M.CONCRETE)
 for(let i=1;i<A.length;i++){
  let t=joint(i)
  b.quad(v[1],t[1],t[0],v[0],c,M.CONCRETE)
  b.quad(v[3],v[0],t[0],t[3],c,M.CONCRETE)
  b.quad(t[2],t[1],v[1],v[2],c,M.CONCRETE)
  v=t
 }
 if(open)b.quad(...v.reverse(),c,M.CONCRETE)
}
export function paint(b,p,c=cream,w=.107,y=paintY,m=M.WHITELINE){
 const A=inset(p,w*.5),B=inset(p,-w*.5),P=([x,z])=>[x,y,z]
 let at=0
 for(let j=1;j<p.length;j++){
  const l=hypot(p[j][0]-p[j-1][0],p[j][1]-p[j-1][1])
  if(l<.001)continue
  b.quad(P(A[j-1]),P(A[j]),P(B[j]),P(B[j-1]),c,m,up,[at,0,at+l,w])
  at+=l
 }
}
export function slabJoints(b,p,w,pitch=2.14){
 const u=inset(p,w)
 let at=pitch*.5
 for(let i=1;i<p.length;i++){
  const L=hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])
  while(at<L){
   const a=cut(p[i-1],p[i],at/L),c=cut(u[i-1],u[i],at/L)
   paint(b,[a,c],0x938977,.019,.142,M.MATTE)
   at+=pitch
  }
  at-=L
 }
}
export function striped(q,w,d,n=6,c=cream,h=paintY,t=.087){
 const W=w*.5,D=d*.5
 for(let s of [-1,1]){
  q.flat(s*W,h,0,t,d,c,M.WHITELINE)
  q.flat(0,h,s*D,w+t,t,c,M.WHITELINE)
 }
 for(let i=1;i<n;i++){
  const z=(w+d)*i/n-(W+D)
  const x=max(-W,-D-z),X=min(W,D-z)
  const [x1,,z1]=q.p(x,h,x+z),[x2,,z2]=q.p(X,h,X+z)
  paint(q.b,[[x1,z1],[x2,z2]],c,t,h+.002)
 }
}
export function zebra(b,a,c,d=3.18,n=15,full=true){
 const f=segment(b,...a,...c),w=f.len/n
 for(let i=0;i<n;i++){
  f.flat((i+.5)*w-f.len*.5,paintY+.001,0,w*.538,d,cream,M.WHITELINE)
 }
 if(full)for(let s of [-1,1])f.flat(0,paintY,d*.5*s,f.len,.126,cream,M.WHITELINE)
}
export function warning(q,l,w=1.414,d=.635,h=walk+.009){
 q.flat(0,h,0,w,d,0xf5bd3a,M.MATTE)
 if(!l)return
 const n=round(w/.069),m=round(d/.066)
 for(let j=0;j<n;j++)for(let i=0;i<m;i++){
  const x=w*((j+.5)/n-.5),z=d*((i+.5)/m-.5)
  if(l===1)q.flat(x,h+.004,z,.033,.033,0xe49830)
  else q.pole(x,z,h,.007,.017,0xf2a22b,M.MATTE,.013,5)
 }
}
export function pavementWord(q,value,w,d,h=paintY,c=cream){
 const uv=pic('Mitchell paint '+value,352,115,(ctx,W,H)=>{
  textFit(ctx,value,W/2,H/2,W-9,H*.92,'Narrow',810,'white',3.5)
 })
 q.flat(0,h,0,w,d,c,M.SIGN,uv)
}
export function arrow(q,side=0,h=paintY){
 q.flat(0,h,0,.19,1.726,cream,M.WHITELINE)
 const tip=(x,z,X,Z,A,B)=>q.b.tri(q.p(x,h,z),q.p(X,h,Z),q.p(A,h,B),cream,M.WHITELINE,up)
 if(!side||abs(side)>1)tip(-.55,-.731,.55,-.731,0,-1.623)
 else q.flat(0,h,-.668,.22,.474,cream,M.WHITELINE)
 if(side){
  let s=side>0?1:-1
  q.flat(.266*s,h+.001,-.817,.653,.188,cream,M.WHITELINE)
  tip(s*.453,-1.339,s*1.378,-.817,s*.453,-.315)
 }
}
export function grate(f,l){
 f.flat(0,.129,0,.637,.406,0x2d2b2a)
 f.flat(0,.133,0,.584,.357,0x494339,M.METAL)
 if(l)for(let j=0;j<10;j++)f.flat(.055*j-.2475,.137,0,.032,.318,0x1b1917)
}

