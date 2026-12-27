// First United Methodist Church, Webster and Hamilton. The transects through
// the 3DEP returns are widest at the two central pairs of lights. Tile and
// concrete meet along a common zigzag, with a second fold below the lights.
import {M,pi,cos,sin,hypot,abs,mix,clamp,tint,rng} from './palette.js'
import {Frame,dist,normal,sub,mul,add} from './mesh.js'
import {entry} from './display.js'
import {sign} from './atlas.js'
export const nave=b=>new Frame(b,703.012,129.864,.06435)
const sand=0xd7c4af,edge=0xe1cfb7,cast=0xcab39c,rim=0xc6b6a4,wall=0xbba189
const brass=0x8e7754,dark=0x342c2a
const point=(a,b,t)=>a.map((x,i)=>mix(x,b[i],t))
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const colorGlass=[0x283940,0x39384a,0x223741,0x28414f,0x64302c,0x514029,0x3a2d35]
const lights=[1,2,2,2,3,3,3,4,4,4,5,6,7,8,9,10,8,6,3]
const gableLights=[3,2,4,3,3,2,4,3,4,4,3,3,2,2]
// Centre, projection at the foot, peak and ridge in longitudinal section.
const sections=[[-5.211,8.753,1.86,21.565],[-11.957,9.756,2.127,21.817],[-18.739,10.178,2.324,22.106],
 [-25.51,10.121,2.287,22.062],[-32.268,9.599,2.076,21.667],[-39.028,8.907,1.85,21.267]]
const seamZ=[-1.798,-8.578,-15.351,-22.124,-28.889,-35.649,-42.419]
const seamR=[4.79,5.63,6.302,6.495,6.221,5.591,4.782]
const seamH=[6.685,7.066,7.342,7.401,7.318,7.018,6.662]
const peak=[21.432,21.73,21.955,22.169,21.925,21.467,21.12]
const foot=2.284
const join=(i,s)=>[s*seamR[i],seamH[i],seamZ[i]]
const anchor=(i,s)=>[s*sections[i][1],foot,sections[i][0]]
const base=[[-7.631,.041],...sections.map(([z,r])=>[-r,z]),...Array.from({length:4},(_,i)=>[-10.172*cos((i+.5)*pi/4),-45.733-10.172*sin((i+.5)*pi/4)]),
 ...sections.slice().reverse().map(([z,r])=>[r,z]),[7.631,.041]]
export function naveFootprint(){
 const f=nave(null)
 return base.flatMap(([u,v])=>{const [x,,z]=f.p(u,0,v);return[x,z]})
}

// The points of the diamonds are shared by the clay faces and concrete
// fins. All calculations here are in aisle coordinates until submission.
function mason(f,l){
 const b=f.b,p=a=>f.p(...a)
 function face(a,c,d,e,t,m=M.CONCRETE,out=[0,1,0]){
  const A=p(a),B=p(c),C=p(d),D=e&&p(e)
  const u=sub(B,A),v=sub(C,A),n=normal(u,v)
  const dir=[out[0]*f.u-out[2]*f.v,out[1],out[0]*f.v+out[2]*f.u]
  const N=dot(n,dir)<0?mul(n,-1):n
  if(e)b.quad(A,B,C,D,t,m,N)
  else b.tri(A,B,C,t,m,N)
 }
 function tile(a,c,d,out,seed=1){
  const A=p(a),B=p(c),C=p(d)
  const n=normal(sub(B,A),sub(C,A))
  // Equal-height courses all the way around the apse, including the
  // short sections on either side of the two Webster doorways.
  const uv=[a,c,d].flatMap(([x,y,z])=>[(x*out[2]-z*out[0])/2.66+seed*.194,y/2.47])
  b.tri(A,B,C,tint(0xa15f47,.988+sin(seed)*.039),M.SHAKE,n[1]<0?mul(n,-1):n,uv)
  if(l<2)return
  for(let i=Math.ceil(Math.min(a[1],c[1],d[1])/.273);i*.273<Math.max(a[1],c[1],d[1]);i++){
   let h=i*.273
   const v=[]
   for(const [m,n] of [[a,c],[c,d],[d,a]])if((h<m[1])!==(h<n[1]))v.push(point(m,n,(h-m[1])/(n[1]-m[1])))
   if(v.length!==2||dist(...v)<.12)continue
   const vec=mul(out,.021),q=add(v[0],vec),r=add(v[1],vec)
   face(q,r,add(r,[0,-.026,0]),add(q,[0,-.026,0]),0x623929,M.MATTE,out)
  }
 }
 // Cut actual tapered recesses in the cast panel. Rejoin the surrounding
 // concrete exactly at each corner so raking light never causes wall crawl.
 function panel(A,B,C,D,rows,out,seed,cap=false){
  const random=rng(seed),shade=mul(out,-.129)
  const cor=mul(out,.031)
  const left=t=>point(A,D,t),right=t=>point(B,C,t)
  function slab(a,c,d,e){
   if(dist(a,c)<1e-5)face(a,d,e,null,sand,M.STUCCO,out)
   else if(dist(d,e)<1e-5)face(a,c,d,null,sand,M.STUCCO,out)
   else face(a,c,d,e,sand,M.STUCCO,out)
  }
  if(!l)return slab(A,B,C,D)
  let last=0
  for(let i=0;i<rows.length;i++){
   const n=rows[i]
   const v=(i+.73)/(rows.length+.52),u=(i+1.373)/(rows.length+.52)
   const aa=left(v),bb=right(v),cc=right(u),dd=left(u)
   const width=Math.min(dist(aa,bb),dist(dd,cc))
   slab(left(last),right(last),bb,aa)
   let start=aa,end=dd
   for(let k=0;k<n;k++){
    const group=(i%3===2?.078:i%3===1?-.053:0)
    const j=clamp((k+.5+random.b(-.186,.184))/n+(cap?group:0),.319/n,1-.319/n)
    const off=random.b(-.055,.055)/n
    const w=Math.min((cap?.106:.139)/width,.239/n)
    const t=random()>.48?.638:1.014,r=t<.9?1.064:.662
    const a=point(aa,bb,j-w*t),c=point(aa,bb,j+w*t)
    const d=point(dd,cc,j+w*r+off),e=point(dd,cc,j-w*r+off)
    slab(start,a,e,end)
    const glass=random.pick(colorGlass)
    if(l<2)face(a,c,d,e,0x292728,M.MATTE,out)
    else{
     const m=add(a,shade),n0=add(c,shade),o=add(d,shade),q=add(e,shade)
     face(m,n0,o,q,glass,M.GLASS,out)
     face(a,c,n0,m,0xb6987c,M.CONCRETE,[0,1,0])
     face(c,d,o,n0,0x765b47,M.MATTE,sub(a,c))
     face(e,d,o,q,0x65544a,M.MATTE,[0,-1,0])
     face(a,e,q,m,0x886f60,M.MATTE,sub(c,a))
    }
    start=c;end=d
   }
   slab(start,bb,cc,end)
   if(i%3===1&&i<rows.length-1){
    const k=(i+1.54)/(rows.length+.52),a=left(k),b=right(k)
    if(cap)f.beam(add(a,mul(out,.009)),add(b,mul(out,.009)),.027,.022,0x8e7260)
    else f.beam(add(a,cor),add(b,cor),.122,.216,edge,M.CONCRETE)
   }
   last=u
  }
  slab(left(last),right(last),C,D)
 }
 function diamond(L,R,H,T,out,seed,scale=1){
  const top=add(T,mul(out,-1.815*scale))
  top[1]-=.948
  const low=add(H,mul(out,-.173))
  const a=add(L,mul(out,-.436)),b=add(R,mul(out,-.436))
  // Splitting about the middle kink keeps the lower lights facing up
  // into the sky rather than cutting through the underside of the roof.
  panel(a,b,top,top,lights.slice(0,13).reverse(),out,seed)
  panel(low,low,b,a,lights.slice(13).reverse(),out,seed+314)
  for(const [u,w,s] of [[a,L,1],[b,R,-1]]){
   const normal=[out[2]*s,.16,-out[0]*s]
   face(w,T,top,u,cast,M.CONCRETE,normal)
   face(w,H,low,u,cast,M.CONCRETE,normal)
   f.beam(w,T,.121,.171,edge,M.CONCRETE)
   f.beam(w,H,.14,.15,edge,M.CONCRETE)
  }
  f.beam(a,b,.169,.127,rim,M.CONCRETE)
  face(H,low,add(low,[0,-.196,0]),add(H,[0,-.196,0]),cast,M.CONCRETE,out)
 }
 return {face,tile,diamond,panel}
}

function plinth(f,l,A,B,portal=0){
 const dim=dist(A,B)
 const m=f.sub(A[0],A[2],Math.atan2(B[2]-A[2],B[0]-A[0]))
 const panels=Math.round(dim/1.297)
 const run=dim/panels
 function length(a,w){
  m.box(a+w*.5,1.16,-.142,w,2.264,.284,wall,M.CONCRETE,31)
  if(!l)return
  m.box(a+w*.5,2.273,.009,w,.091,.209,rim,M.CONCRETE)
  for(let i=0;i<panels;i++){
   const x=i*run
   if(x<a||x>a+w)continue
   m.front(x,1.16,.007,.017,2.1,0x816a59)
   m.front(x+.013,1.16,.008,.009,2.1,0xcead90)
  }
 }
 if(!portal)return length(0,dim)
 const mid=dim*.5,r=1.413
 length(0,mid-r);length(mid+r,mid-r)
 m.box(mid,2.289,-.745,r*2,.182,1.66,wall,M.CONCRETE)
 for(let s of [-1,1])m.box(mid+s*(r-.084),1.16,-.658,.17,2.26,1.452,cast,M.CONCRETE)
 m.box(mid,1.15,-1.405,2.784,2.262,.066,dark)
 entry(m,mid,-1.338,2.201,2.221,0x5b4a3f,l,'',true,2.104,.16,true)
 const runout=portal===1?2.944:4.689
 m.box(mid,.14,(runout-1.451)*.5,3.15,.049,runout+1.451,0xc7b9ab,M.CONCRETE,31)
 if(l){
  m.box(mid,2.328,.27,3.173,.092,.77,brass,M.METAL)
  for(let j=.196;j<runout;j+=1.47)m.flat(mid,.168,j,3.156,.019,0x867f75)
  for(let s of [-1,1]){
   const e=mid+s*1.493
   m.beam([e,2.313,.637],[mid,3.508,.313],.109,.114,edge,M.CONCRETE)
   let a=m.p(e,2.318,.635),c=m.p(e,2.338,-1.131),d=m.p(mid,3.599,-1.239),v=m.p(mid,3.504,.336)
   if(s<0)m.b.quad(a,v,d,c,0x975945,M.SHAKE)
   else m.b.quad(a,c,d,v,0x975945,M.SHAKE)
   m.b.tri(m.p(mid,2.319,.642),a,v,0x715042,M.PLANK,[-m.v,0,m.u])
  }
  sign(m,mid,2.193,-.945,1.341,.145,'SANCTUARY',0xf1e1c7,'Sans',603,9)
 }
}

function hamilton(f,l,{face,panel,tile}){
 const spine=[0,21.543,.067],top=[0,20.884,-1.876],out=[0,0,1]
 const ends=[-1,1].map(s=>[s*4.536,6.676,-1.212])
 panel(ends[0],ends[1],top,top,gableLights,out,8391,true)
 const cut=[-4.536,-1.512,1.512,4.536]
 for(let s of [-1,1]){
  const j=join(0,s),a=ends[s<0?0:1]
  const rim=[s*4.916,6.682,.044],bot=[s*7.631,foot,.041]
  const r=anchor(0,s)
  tile(j,rim,spine,[s,0,0],7)
  tile(j,bot,r,[s,0,0],8)
  tile(j,rim,bot,[s,0,0],8)
  tile(spine,[0,peak[0],seamZ[0]],j,[s,0,0],5)
  face(spine,rim,a,top,cast,M.CONCRETE,[-s,-.2,0])
  face(rim,bot,[s*7.631,foot,-.758],a,cast,M.CONCRETE,[-s,-.2,0])
  f.beam(spine,rim,.158,.215,edge,M.CONCRETE)
  f.beam(rim,bot,.17,.208,edge,M.CONCRETE)
 }
 // Three perforated teeth hang in front of the continuous timber screen.
 // Terminate the blades at the soffits of the two outside triangles.
 const Z=-1.261
 face([-7.631,foot,Z],[-4.536,foot,Z],[-4.536,6.676,Z],null,dark,M.PLANK,out)
 face([7.631,foot,Z],[4.536,foot,Z],[4.536,6.676,Z],null,dark,M.PLANK,out)
 face([-4.536,foot,Z],[4.536,foot,Z],[4.536,6.676,Z],[-4.536,6.676,Z],dark,M.PLANK,out)
 for(const x of cut){
  for(let i=-4;i<=4;i++){
   const c=x+i*.276,d=c+(i<0?.025:-.025)
   const y=6.659-Math.abs(i)*.934
   const color=tint(0x765a49,.964+sin(1.92*i+x)*.087)
   const a=[c-.048,foot,-.405],b=[c+.048,foot,-.405],p=[d-.048,y,-1.021],q=[d+.048,y,-1.021]
   face(a,b,q,p,color,M.PLANK,out)
   for(let [m,n]of [[a,p],[b,q]])face(m,n,[n[0],n[1],Z],[m[0],foot,Z],0x645041,M.PLANK,[m===a?-1:1,0,0])
  }
 }
 for(let i=0;i<3;i++){
  const a=cut[i],d=cut[i+1],m=(a+d)*.5
  const A=[a,6.676,-1.212],B=[d,6.676,-1.212],C=[m+.291,foot,-.758],D=[m-.291,foot,-.758]
  panel(D,C,B,A,[1,1,2,1,1],out,234+i,true)
  for(const [a,c,s] of [[A,D,-1],[B,C,1]])face(a,c,[c[0],foot,Z],[a[0],a[1],Z],cast,M.CONCRETE,[s,-.28,0])
 }
 plinth(f,l,[-7.631,foot,.041],[7.631,foot,.041])
 if(l){
  f.box(4.35,1.465,.091,1.552,.827,.089,0x74402f,M.METAL)
  f.front(4.35,1.465,.138,1.425,.686,0x4a3330)
  sign(f,4.35,1.613,.148,1.194,.156,'FIRST PALO ALTO',0xd2b794,'Serif',590,3)
  sign(f,4.35,1.42,.15,1.277,.13,'United Methodist Church',0xe5cfaa,'Serif',542,2)
  sign(f,4.35,1.251,.15,.524,.085,'625 HAMILTON',0xe5cfaa,'Serif',548,4)
 }
}
function apse(f,l,parts){
 const {diamond,tile}=parts
 const z=-45.733,hub=[0,21.048,z]
 const ray=(i,r,h)=>[-r*cos(pi*i/4),h,z-r*sin(pi*i/4)]
 const feet=Array.from({length:4},(_,i)=>ray(i+.5,10.172,foot))
 const lip=[join(6,-1),ray(1,5.733,6.771),ray(2,5.793,6.776),ray(3,5.733,6.771),join(6,1)]
 const centre=[0,peak[6],seamZ[6]]
 for(let i=0;i<4;i++){
  const H=feet[i],out=[H[0]/10.172,0,(H[2]-z)/10.172]
  const T=ray(i+.5,1.96,20.963)
  diamond(lip[i],lip[i+1],H,T,out,681+i,.888)
  for(let j of [i,i+1])tile(hub,T,lip[j],out,17+i)
  if(i<3){
   tile(H,lip[i+1],feet[i+1],out,17+i)
   plinth(f,l,feet[i+1],H)
  }
 }
 for(let s of [-1,1]){
  const H=feet[s===-1?0:3],A=anchor(5,s),out=[s,0,0]
  tile(centre,hub,join(6,s),out,11)
  tile(H,join(6,s),A,out,16)
  plinth(f,l,s===-1?H:A,s===-1?A:H)
 }
}

export function sanctuary(b,l){
 const f=nave(b),parts=mason(f,l)
 for(const s of [-1,1]){
  const out=[s,0,0]
  for(let i=0;i<6;i++){
   const [z,,r,h]=sections[i]
   const T=[s*r,h-.058,z],H=anchor(i,s)
   const L=join(i,s),R=join(i+1,s)
   parts.diamond(s===-1?R:L,s===-1?L:R,H,T,out,612+i)
   for(let j of [i,i+1]){
    const ridge=[0,peak[j],seamZ[j]]
    parts.tile(join(j,s),ridge,T,out,i*2+j)
   }
   parts.tile([0,peak[i],seamZ[i]],[0,peak[i+1],seamZ[i+1]],T,out,52+i)
   if(i<5){
    const next=anchor(i+1,s)
    parts.tile(H,R,next,out,33+i)
    plinth(f,l,s===-1?next:H,s===-1?H:next,s===-1&&(i===0||i===4)?i+1:0)
   }
  }
  const F=[s*7.631,foot,.041],B=anchor(0,s)
  plinth(f,l,s===-1?B:F,s===-1?F:B)
 }
 hamilton(f,l,parts)
 apse(f,l,parts)
}
