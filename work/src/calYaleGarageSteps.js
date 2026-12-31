// Floor openings, rails and stair rises share one plan. Return paths
// stay clear down both one-way ramps. The planter separates just the
// top ends, leaving a short flat landing beyond each climb.
import {M,pi,mix,rng} from './palette.js'
import {facet,ring} from './willowApproachCraft.js'
import {bush,tuft} from './garden.js'
import {wall,outline} from './calAshPlan.js'
import {slab,upper,stairs,bank,split,rise,fall,lip} from './calYaleGaragePlan.js'

const steel=0x545556,pipe=0x787c73,rail=0xb3b0a4
const concrete=0xb4aa99,soffit=0x948d7d,asphalt=0x78746c,cream=0xe8d8b8
const wedge=[-116.417,split+2.209,-116.413,split-2.241,-113.793,split-.891,
 -111.939,split-.213,-111.945,split+.244,-113.775,split+.933]
const height=x=>mix(upper,slab,(x-rise)/(fall-rise))
const N=split-bank,S=split+bank
// At the tall end of the slope the two ground aisles communicate
// underneath it. A short retaining wall keeps heads clear of the low
// end. The sloping surface overhead has already switched to layer 1.
const opening=-105.427,pier=-109.751
function abutment(f,l){
 const h=height(opening)-.161
 f.box(opening+.121,h/2,split,.241,h,bank*2-.26,concrete,M.CONCRETE,15)
 const p=f.sub(opening,split,pi/2)
 p.box(0,h-.181,.041,bank*2-.207,.169,.071,0xdcac3c,M.METAL,45)
 if(l===2)for(let j=-7;j<=7;j++)p.front(j*.502,h-.179,.081,.224,.147,0x282925,M.METAL)
 for(let s of [-1,1]){
  const z=split+s*(bank-.116),Z=z-s*.184
  const a=opening+.158,b=fall-.743,y=height(a)-.076
  const side=(x,y)=>f.p(x,y,z)
  const A=side(a,.089),B=side(b,.089),C=side(b,.205),D=side(a,y)
  if(s>0)f.b.quad(A,B,C,D,concrete,M.CONCRETE)
  else f.b.quad(B,A,D,C,concrete,M.CONCRETE)
  f.box(pier,1.558,Z,.38,3.015,.355,concrete,M.CONCRETE,15)
  if(l)f.box(pier,1.042,Z,.394,.221,.371,0xdbad46,M.METAL,15)
 }
 f.box(pier,1.531,split,.352,3.011,.363,concrete,M.CONCRETE,15)
 f.box(pier,2.942,split,.421,.376,2*bank-.094,soffit,M.CONCRETE,47)
 if(l)for(let i=0;i<10;i++)
  f.flat(-107.252,slab+.007,split+(i-4.5)*.737,1.447,.233,cream,M.WHITELINE)
}
function climb(f,l,{x,start,end,n,width}){
 const q=f.sub(x,start,end>start?0:pi)
 const len=Math.abs(end-start),u=width/2,dy=(upper-slab)/n,dz=len/n
 for(let i=0;i<n;i++){
  const y=slab+(i+1)*dy,z=i*dz
  q.flat(0,y,z+dz/2,width,dz,concrete,M.CONCRETE)
  q.b.quad(q.p(u,y-dy,z),q.p(-u,y-dy,z),q.p(-u,y,z),q.p(u,y,z),concrete,M.CONCRETE)
  if(l)q.flat(0,y+.005,z+.029,width-.038,.049,i===0||i===n-1?0xc5a24f:0x776858,M.AGGREGATE)
 }
 q.b.quad(q.p(-u,slab-.196,0),q.p(u,slab-.196,0),q.p(u,upper-.196,len),q.p(-u,upper-.196,len),soffit,M.CONCRETE)
 for(let s of [-1,1]){
  const x=s*u
  q.beam([x,slab-.033,0],[x,upper-.033,len],.367,.154,rail,M.CONCRETE)
  q.pipe([x,slab+1.091,.018],[x,upper+1.091,len-.012],.031,steel,M.METAL,.031,l?8:5)
  q.pipe([x,slab+.142,.017],[x,upper+.142,len-.011],.021,pipe,M.METAL,.021,5,false)
  if(l){
   const h=slab+.906,H=upper+.906
   q.pipe([x-.073*s,h,.001],[x-.073*s,H,len],.025,pipe,M.METAL,.025,6,false)
   q.pipe([x-.073*s,h,-.283],[x-.073*s,h,.027],.025,pipe,M.METAL,.025,6)
   q.pipe([x-.073*s,H,len],[x-.073*s,H,len+.286],.025,pipe,M.METAL,.025,6)
  }
  const count=l?36:5
  for(let i=0;i<=count;i++){
   const w=i%6===0||!l?.042:.017,z=i*len/count,y=slab+(upper-slab)*i/count
   q.box(x,y+.606,z,w,w>.03?1.122:.924,w,pipe,M.METAL,15)
  }
  // A level guard sits at the head of the opening. The rail above
  // the sloping part is separate so there is no drop from the deck.
  q.box(x+.091*s,upper+.469,len/2,.12,.944,len+.113,concrete,M.CONCRETE,31)
  q.box(x+.094*s,upper+1.105,len/2,.067,.059,len+.213,steel,M.METAL)
  for(let j=0;j<6;j++)q.box(x+.091*s,upper+.989,j*len/5,.066,.231,.047,pipe,M.METAL,15)
 }
 q.box(0,upper+.471,-.046,width+.211,.946,.194,concrete,M.CONCRETE,31)
 q.box(0,upper+1.107,-.046,width+.329,.064,.065,steel,M.METAL)
}
function direction(q,l,s){
 const z=split+s*bank*.5
 function pt(x,v){return q.p(x,height(x)+.012,z+v)}
 if(!l)return
 for(const x of [-93.513,-107.669]){
  const b=x+.449*s,c=x-.833*s,t=x-1.516*s
  if(s===1){
   q.b.quad(pt(c,-.123),pt(c,.123),pt(b,.123),pt(b,-.123),cream,M.WHITELINE)
   q.b.tri(pt(c,-.519),pt(t,0),pt(c,.519),cream,M.WHITELINE)
  }else{
   q.b.quad(pt(b,-.123),pt(b,.123),pt(c,.123),pt(c,-.123),cream,M.WHITELINE)
   q.b.tri(pt(c,-.519),pt(c,.519),pt(t,0),cream,M.WHITELINE)
  }
 }
}
function ramps(f,l){
 facet(f,[rise,N,rise,S,fall,S,fall,N],height,asphalt,M.CONCRETE,.236,soffit)
 abutment(f,l)
 for(const s of [-1,1]){
  const z=split+s*bank
  f.beam([rise,upper+.294,z],[fall,slab+.294,z],.889,.188,concrete,M.CONCRETE)
  f.beam([rise,upper+.777,z],[fall,slab+.777,z],.092,.209,cream,M.AGGREGATE)
  direction(f,l,s)
  if(!l)continue
  for(let i=0;i<=13;i++){
   const x=mix(rise+.611,fall-.456,i/13)
   f.box(x,height(x)+.847,z,.051,.097,.196,0xe3aa4c,M.METAL,31)
  }
 }
 // The heel of the planter connects to a thin divider, a raised
 // yellow kerb along the full incline. A guard closes the free edge.
 f.beam([rise,upper+.019,split],[fall,slab+.021,split],.179,.162,0xd4ad4d,M.CONCRETE)
 if(l)for(let i=0;i<5;i++){
  const x=rise+1.205+i*4.784
  f.pole(x,split,height(x)+.089,.809,.041,0xd1a034,M.METAL,.041,6,'end')
  f.pole(x,split,height(x)+.763,.082,.044,0xe3ded1,M.METAL,.044,6,false)
 }
 f.box(lip+.055,upper+.428,split,.179,.907,2*bank+.408,concrete,M.CONCRETE,31)
 for(let s of [-1,1]){
  const z=split+s*(bank+.09),len=lip-rise
  f.box(rise+len/2,upper+.429,z,len,.893,.172,concrete,M.CONCRETE,31)
  f.box(rise+len/2,upper+.908,z,len+.044,.096,.192,0xdfb744,M.AGGREGATE,63)
  f.box(rise+len/2,upper+1.074,z,len+.017,.061,.054,steel,M.METAL)
  if(l)for(let i=0;i<10;i++)f.box(rise+.799+i*(len-1.521)/9,upper+1.014,z,.047,.162,.045,steel,M.METAL,15)
 }
 f.b.poly([ring(f,wedge)],upper+.521,0x564e35,M.SOIL)
 for(let i=0;i<wedge.length;i+=2){
  const j=(i+2)%wedge.length,[x,z,X,Z]=[wedge[i],wedge[i+1],wedge[j],wedge[j+1]]
  const y=upper+.251+i%4*.003
  f.beam([x,y,z],[X,y,Z],.576,.191,concrete,M.CONCRETE)
 }
 const r=rng(4166)
 for(let j=0;j<5;j++){
  const x=-115.848+j*.686,count=5-j
  for(let i=0;i<count;i++){
   const z=split+(i-(count-1)*.5)*.636
   bush(f,x,upper+.457,z,r.b(.328,.556),r.b(.378,.722),
    r.pick([0x426031,0x466833,0x536a31]),r,l,j===3?0xb8522c:0)
  }
 }
 if(l===2)for(let z of [split-1.209,split+.916])
  tuft(f,-116.161,upper+.47,z,.437,.268,0x9e893e,r)
}
export function inclines(f,l,g,layer=0){
 if(!g){
  for(const stair of stairs)climb(f,l,stair)
  ramps(f,l)
  return
 }
 for(const {x,start,end,width}of stairs){
  const a=x-width/2,b=x+width/2
  for(let u of [a,b])wall(g,f,u,start,u,end,.059)
  wall(g,f,a,layer?start:end,b,layer?start:end,.067)
 }
 for(const z of [N,split,S])wall(g,f,layer?rise:opening,z,layer?lip:fall,z,.09)
 // Layer handoff occurs uphill of the deck lip. This leaves both
 // through lanes on the upper deck free behind the end rail.
 if(layer){
  outline(g,f,wedge)
  wall(g,f,lip,N,lip,S,.084)
 }else{
  wall(g,f,opening,N,opening,S,.106)
  for(let z of [N+.299,split,S-.299])g.rect(f,pier,z,.389,.364,.053)
 }
}
