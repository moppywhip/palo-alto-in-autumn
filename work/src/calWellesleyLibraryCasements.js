// Casements and the pair of fanlights marking the reading-room axis.
// Each reveal has a room side, a deep steel frame and a plaster return.
import {M,sin,cos,pi} from './palette.js'
import {glass} from './display.js'
import {floor} from './calWellesleyLibraryPlan.js'

export const white=0xf6f0e0,plaster=0xf0e8d8,cream=0xe2cfae,
 iron=0x463b34,wood=0x664331,frame=0x513d2e,bronze=0x8a693f
export const shell=.194,eave=3.571
export function mass(q,a,b,y,h,ends=0,c=white,t=shell){
 if(b<=a+.0001||h<=y+.0001)return
 q.box((a+b)/2,(y+h)/2,t/2,b-a,h-y,t,c,M.STUCCO,3|ends)
 if(y<floor+.112&&h>floor+.162)q.box((a+b)/2,floor+.054,-.008,b-a,.111,.031,wood,M.PLANK,3)
}
// Brick thickness and arch rise remain independent at the narrow
// entry. The soffit has its own inward-facing strip in every segment.
export function fan(q,l,width,head,rise,h,panes=true,metal=frame,t=shell){
 const n=l===2?24:12,W=width/2,y=head,z=t*.646
 const at=(i,v)=>q.p(-W*cos(i*pi/n),y+rise*sin(i*pi/n),v)
 for(let k=0;k<n;k++){
  let a=at(k,t),b=at(k+1,t),c=at(k+1,0),d=at(k,0)
  const high=a=>[a[0],h,a[2]]
  q.b.quad(a,b,high(b),high(a),white,M.STUCCO)
  q.b.quad(c,d,high(d),high(c),plaster,M.STUCCO)
  q.b.quad(a,d,c,b,0xdbcdb5,M.STUCCO)
  if(!panes)continue
  const A=at(k,z),B=at(k+1,z)
  q.b.tri(q.p(0,y,z),B,A,0x620000,78,null,[.5,0,(k+1)/n,sin((k+1)*pi/n),k/n,sin(k*pi/n)])
  q.beam([-W*cos(k*pi/n),y+rise*sin(k*pi/n),z],
   [-W*cos((k+1)*pi/n),y+rise*sin((k+1)*pi/n),z],.05,.085,metal,M.METAL)
 }
 if(!panes||!l)return
 for(let j=1;j<6;j++)q.beam([0,y,z-.007],[.987*W*cos(pi*j/6),y+.984*rise*sin(pi*j/6),z-.007],.021,.035,metal,M.METAL)
}
export function casement(q,l,w,b,t,n=2,m=4,c=frame){
 const at=shell*.646,h=t-b
 glass(q,0,w-.025,b+.021,t-.012,at,.343)
 for(let s of [-1,1]){
  q.box(s*(w-.052)*.5,(b+t)/2,at,.062,h,.106,c,M.METAL,15)
  q.box(0,s>0?t-.017:b+.026,at,w,.062,.116,c,M.METAL,51)
 }
 q.box(0,b-.013,.102,w+.113,.068,.286,0xc9ad86,M.LIMESTONE,63)
 if(l){
  for(let i=1;i<n;i++){
   const x=w*(i/n-.5),central=i*2===n
   q.box(x,(b+t)/2,at,central?.038:.021,h-.056,central?.083:.068,c,M.METAL,15)
  }
  for(let i=1;i<m;i++)q.box(0,b+h*i/m,at,w-.044,.019,i===m-1?.059:.047,c,M.METAL,51)
 }
 if(l===2){
  q.box(w*.355,b+.079,.069,.066,.094,.048,bronze,M.METAL,31)
  q.box(w*.339,b+.121,.053,.096,.034,.032,0xb08c52,M.METAL)
 }
}
// The profile is a list of centres, clear widths and sill heights.
// The moulded cap around each opening is kept clear of the books.
export function wallRun(q,l,w,bays,h=eave){
 let a=-w/2
 for(let [x,W,b,t,n,m,rise]of bays){
  const left=x-W/2,right=x+W/2
  mass(q,a,left,.065,h,a===-w/2?4:12)
  const r=q.sub(x,0)
  mass(r,-W/2,W/2,.063,b,16)
  if(rise)fan(r,l,W,t,rise,h)
  else mass(r,-W/2,W/2,t,h,32)
  casement(r,l,W,b,t,n,m)
  a=right
 }
 mass(q,a,w/2,.068,h,8)
}
export const topArch=3.171
export function palladian(q,l,w){
 const W=1.788,side=.738,off=1.423,k=side/2,a=W/2
 mass(q,-w/2,-off-k,.055,eave,4)
 mass(q,off+k,w/2,.055,eave,8)
 for(let s of [-1,1]){
  const r=q.sub(off*s,0)
  mass(r,-k,k,.052,1.23,16)
  mass(r,-k,k,3.002,eave,32)
  casement(r,l,side,1.23,3.002,2,5)
  mass(q,s>0?a:-off+k,s>0?off-k:-a,.054,eave,12)
 }
 mass(q,-a,a,.055,1.225,16)
 casement(q,l,W,1.225,topArch,4,5)
 fan(q,l,W,topArch,.824,4.044)
 gableHead(q,w,eave,5.08,.354,a,4.044)
 if(!l)return
 for(let x of [-1.924,1.924]){
  q.box(x,2.114,.208,.121,2.162,.097,cream,M.STUCCO,61)
  q.box(x,3.111,.269,.19,.095,.206,0xd5bc94,M.CUT_STONE)
 }
}

export function gableHead(q,w,h,peak,slope,step=0,cap=h){
 const at=(x,v)=>q.p(x,peak-Math.abs(x)*slope,v)
 function fill(a,b,y){
  if(b<=a)return
  q.b.quad(q.p(a,y,shell),q.p(b,y,shell),at(b,shell),at(a,shell),white,M.STUCCO)
  q.b.quad(q.p(b,y,0),q.p(a,y,0),at(a,0),at(b,0),plaster,M.STUCCO)
 }
 for(let s of [-1,1]){
  fill(s<0?-w*.5:step,s<0?-step:w*.5,h)
  if(step)fill(s<0?-step:0,s<0?0:step,cap)
 }
}
