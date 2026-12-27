import {Frame,projectToSegment,inside} from './mesh.js'
import {pi,abs,sin,cos,hypot,atan2,clamp,ceil,max,min,mix,smooth} from './palette.js'

// X is along the bore from PAMF towards downtown. Two half-round landings
// join four cycle ramps and two flights of fan-shaped steps. Operate on
// exactly the same treads here and in the renderer.
export const bore=new Frame(null,-210.576,415.826,.1958)
export const width=5.4864,span=21.336,base=-1.046,soffit=1.492
export const wEntrance={side:-1,u:0,r:4.249,opening:.687,landing:.496,top:1.617,steps:17}
export const eEntrance={side:1,u:span,r:4.431,opening:.744,landing:.69,top:.141,steps:7}
export const entrances=[wEntrance,eEntrance]
export const point=(u,t)=>[bore.x+bore.u*u-bore.v*t,bore.z+bore.v*u+bore.u*t]
export const polar=(p,r,t)=>point(p.u+p.side*r*cos(t),r*sin(t))
export const local=(x,z)=>[(x-bore.x)*bore.u+(z-bore.z)*bore.v,(z-bore.z)*bore.u-(x-bore.x)*bore.v]
export const pi2=pi*.5

import {M} from './palette.js'
import {position,wall,ribbon,between,buildPatch,pathLevel,level} from './pathPaving.js'

const paving=0xbeb8aa,walk=0xcbad88
export const head='Homer Tunnel',ramps=[],flights=[]
export const tunnel={street:head,grade:(x,z)=>pathLevel(x,z,true)?.y??base}
export const withinHomer=(x,z)=>x> -224&&x< -179&&z>380&&z<454&&!!pathLevel(x,z,true)
export const cuts={cut:true,lower:true}
const h=width*.5
for(let s of [-1,1])wall(point(0,s*h),point(span,s*h),.073,-1)
for(let [a,b,c,m,k] of [
 [-h,-1.268,walk,M.CONCRETE,9],[-1.268,-1.204,0xede3ca,M.WHITELINE,12],
 [-1.204,1.204,0x575b59,M.ROAD,11],[1.204,1.268,0xf1e5ce,M.WHITELINE,12],
 [1.268,h,walk,M.CONCRETE,9]
]){
 const y=m===M.CONCRETE?base+.021:base
 ribbon(point(0,a),point(0,b),point(span,b),point(span,a),y,y,'bore',c,m,k,cuts)
}
// A long west flight with a concentric landing and a short fan facing
// Homer. Set out the arc lengths at their walking line, not the chord.
const profile=(p,i)=>{
 if(p.side===1)return p.r+.344*i
 return p.r+.318*i+(i>8?1.016:0)
}
function steps(p){
 let west=p.side===-1
 const lift=(p.top-base)/p.steps,foot=p.r,top=profile(p,p.steps)
 const rows=[]
 const add=(r,R,y,Y,a,kind)=>{
  const n=west?14:18
  for(let j=0;j<n;j++){
   const t=(2*j/n-1)*a,k=(2*(j+1)/n-1)*a
   const [A,B,C,D]=[polar(p,r,t),polar(p,r,k),polar(p,R,k),polar(p,R,t)]
   ribbon(A,B,C,D,Y,Y,'steps',kind==='landing'?0xbfb9ac:0xb8b5a9,M.CONCRETE,17,cuts)
  }
  rows.push({r,R,y,Y,a,kind})
  for(let s of [-1,1])wall(polar(p,r,a*s),polar(p,R,a*s),.081,-1)
 }
 for(let i=0;i<p.steps;i++){
  const r=profile(p,i),R=profile(p,i+1),y=base+lift*i
  if(west&&i===8){
   add(r,r+1.016,y,y,p.landing,'landing')
   for(let s of [-1,1]){
    const arc=t=>polar(p,r,s*mix(p.landing,p.opening,t))
    for(let j=0;j<5;j++)wall(arc(j/5),arc((j+1)/5),.092,-1)
   }
   add(r+1.016,R,y,y+lift,p.landing,'riser')
  }else add(r,R,y,y+lift,west&&i>=8?p.landing:p.opening,'riser')
 }
 const a=rows.at(-1).a
 const edge=t=>{
  const v=polar(p,top,t)
  return [west?-224.23:-182.426,v[1]]
 }
 for(let j=0;j<20;j++){
  const t=(2*j/20-1)*a,T=(2*(j+1)/20-1)*a
  ribbon(polar(p,top,t),polar(p,top,T),edge(T),edge(t),p.top,west?p.top-.016:.142,'landing',0xc9c3b8,M.CONCRETE,10,{cut:west})
 }
 if(!west)wall(polar(p,foot,0),polar(p,top,0),.098)
 flights.push({p,rows,a,top})
}
function plaza(p){
 const u=p.u
 for(let s of [-1,1]){
  const q=t=>polar(p,p.r,s*p.opening*t)
  for(let j=0;j<16;j++)buildPatch([point(u,0),q(j/16),q((j+1)/16)].map(a=>position(a,base)),'apron',paving,M.CONCRETE,9,cuts)
  const a=q(1),v=polar(p,p.r,s*pi2)
  buildPatch([point(u,0),a,v].map(t=>position(t,base)),'apron',paving,M.CONCRETE,9,cuts)
  wall(point(u,h*s),v,.117,-1)
 }
}
export const westApproach=z=>z<407.75?
 mix(level,.915,smooth(324,383,z))+.702*smooth(382,407.75,z):
 mix(1.617,.627,smooth(420,455,z))-.459*smooth(455,506,z)
// The two eastern ramps turn outward at street level. A and B at each
// station run from the planters on the outside to the railway side.
const heads=[
 [[-216.594,407.923,-213.212,406.633],[-221.136,395.49,-217.571,394.23],[-223.145,387.36,-219.652,386.09]],
 [[-215.176,423.273,-211.66,423.792],[-216.84,437.393,-213.246,437.814],[-218.034,447.984,-214.5,448.413]],
 [[-185.705,414.413,-189.308,414.027],[-185.526,410.145,-189.034,408.009],[-183.334,410.145,-184.009,406.628],[-181.927,410.351,-181.896,406.879]],
 [[-185.921,426.459,-189.353,427.049],[-184.515,432.845,-187.364,435.528],[-182.989,432.927,-183.337,436.542],[-181.874,432.783,-181.899,436.235]]
]
function slope(p,s,points){
 let a=polar(p,p.r,p.opening*s),b=polar(p,p.r,pi2*s)
 const west=p.side<0,h0=base
 const end=west?westApproach(points.at(-1)[1]):.139
 const sections=[[a,b,h0]],left=[a],right=[b]
 let len=0
 for(let [x,z,X,Z] of points){
  const c=[x,z],d=[X,Z]
  len+=hypot(x+X-a[0]-b[0],z+Z-a[1]-b[1])*.5
  sections.push([c,d,len])
  a=c;b=d
 }
 for(let j=1;j<sections.length;j++)sections[j][2]=mix(h0,end,sections[j][2]/len)
 const rows=[]
 for(let i=0;i<sections.length-1;i++){
  const [a,b,y]=sections[i],[d,c,Y]=sections[i+1]
  const n=ceil(max(hypot(a[0]-d[0],a[1]-d[1]),hypot(b[0]-c[0],b[1]-c[1]))/1.842)
  for(let j=0;j<n;j++){
   const k=j/n,h=(j+1)/n,G=mix(y,Y,k),H=mix(y,Y,h)
   const A=between(a,d,k),B=between(b,c,k),C=between(b,c,h),D=between(a,d,h)
   ribbon(A,B,C,D,G,H,'ramp',0xbebaae,M.CONCRETE,10,cuts)
   wall(A,D,.107);wall(B,C,.107)
   rows.push({A,B,C,D,G,H})
  }
 }
 ramps.push({p,s,rows,west,end,len})
}
for(const p of entrances){
 plaza(p);steps(p)
 for(const s of [-1,1])slope(p,s,heads[ramps.length])
}
