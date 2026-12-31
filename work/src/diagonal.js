// A single fan-shaped ramp across the join of two residential sidewalks.
// The two verge depths are sampled independently from the curb return.
import {Frame} from './mesh.js'
import {abs,max,min,clamp,M,cos,sin,pi,mix,tint,floor} from './palette.js'
const W=1.574,H=.141,V=.889,S=.022
export function reserveDiagonal(nav,add){
 for(let [x,z,a,depth,left,right] of nav.city.diagonal||[]){
  add(x,z,[x,z,cos(a),sin(a),W,depth,left,right])
 }
}
const front=(x,L,R)=>(x<0?L:R)*abs(x)/W-.073
function grade(x,z,d,L,R){
 let start=front(x,L,R),f=clamp((abs(x)-V)/(W-V))
 const toe=mix(.047,start,f)
 return mix(S,H,f+(1-f)*clamp((z-toe)/(d-toe)))
}
export function diagonalSurface(k,a,b){
 if(abs(a)>W||b>k[5]||b<front(a,k[6],k[7])-.017)return null
 return grade(a,b,k[5],k[6],k[7])
}
export function diagonal(b,record,l){
 const [x,z,angle,d,L,R,finish]=record,f=new Frame(b,x,z,angle)
 const yellow=finish==='yellow'
 const concrete=0xc8c2b5,slate=yellow?0xe4ae36:0x94918d,cut=0x918d85
 const pt=(a,j,h=0)=>f.p(a,grade(a,j,d,L,R)+h,j)
 const patch=(x0,x1,z0,z1,y,c,m=M.AGGREGATE)=>{
  b.quad(pt(x0,z1,y),pt(x1,z1,y),pt(x1,z0,y),pt(x0,z0,y),c,m)
 }
 const grid=[-W,-1.259,-V,-.612,-.325,0,.325,.612,V,1.259,W]
 for(let j=1;j<grid.length;j++){
  const a=grid[j-1],c=grid[j],p=front(a,L,R),q=front(c,L,R)
  const A=pt(a,p),B=pt(c,q)
  const cell=abs((c+a)/2)>V?0xc7bfae:concrete
  b.quad(A,B,f.p(c,.003,q),f.p(a,.003,p),0x9b958a,M.AGGREGATE)
  let h=A,i=B
  for(let k=1;k<=6;k++){
   const e=pt(a,mix(p,d,k/6)),u=pt(c,mix(q,d,k/6))
   b.quad(e,u,i,h,cell,M.AGGREGATE)
   h=e;i=u
  }
 }
 // Raised border and joints separate the newly poured fan from the path.
 patch(-W,W,d-.103,d+.01,.004,0xbcb4a5)
 if(!l)return
 const warning=.796,frontZ=.334,backZ=1.017
 for(let i of [-1,1]){
  patch(i*.893-.01,i*.893+.01,.258,d-.1,.005,cut)
  patch(warning*i-.008,warning*i+.008,frontZ,backZ,.007,0x606060)
 }
 for(let j of [frontZ,backZ])patch(-warning,warning,j-.016,j+.013,.007,cut)
 patch(-warning,warning,frontZ,backZ,.006,slate)
 for(let k=1;k<3;k++){
  const t=mix(frontZ,backZ,k/3)
  patch(-warning,warning,t-.005,t+.005,.008,yellow?0xa17531:0x626467)
 }
 patch(-warning,warning,.299,.311,.007,cut)
 patch(-.89,.89,1.121,1.134,.005,cut)
 if(l===2){
  for(let j=-12;j<=12;j++)for(let k=0;k<10;k++){
   const u=j*.061,v=frontZ+.042+k*.066
   const y=grade(u,v,d,L,R)+.009
   f.pole(u,v,y,.006,.014,yellow?0xf9c546:0xbebdc0,M.MATTE,.009,5,false)
   f.flat(u,y+.006,v,.019,.019,yellow?0xffdb72:0xdbd8cd,M.MATTE)
  }
 }
}

