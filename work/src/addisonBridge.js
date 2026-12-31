// Magical Bridge playground, between the lower field and Middlefield.
// The three joined arches, circular climbing frame, and slide hill are
// laid out along the diagonal from Lincoln to the east classroom wing.
import {Frame,inside,add,mul,unit,normal} from './mesh.js'
import {pi,TAU,sin,cos,hypot,smooth,M,rng} from './palette.js'
import {arc,curve,paint} from './macArthurPaving.js'
import {tuft,bush} from './garden.js'

const spring=0xadba5f,green=0x689337,blue=0x286daf,indigo=0x2c3887
const steel=0x878c92,iron=0x342e29,aqua=0x3aaac0,white=0xe5e8db,lime=0x84bb3d
const soft=.174
const zone=[
 [823.809,778.174],[834.247,778.178],
 ...arc(834.24,781.823,3.346,3.652,-pi/2,0),
 [837.586,816.642],
 ...arc(834.381,816.642,3.205,3.105,0,1.018,6).slice(1),
 [827.202,824.941],
 ...arc(825.837,822.128,3.155,3.126,1.12,pi,10).slice(1),
 [822.69,818.388],
 ...curve([822.69,818.388],[822.63,811.364],[826.731,804.449],[824.821,799.882]),
 ...curve([824.821,799.882],[824.141,796.392],[822.82,796.119],[823.021,790.446]).slice(1),
 [820.921,784.134],
 ...curve([820.921,784.134],[819.764,780.815],[820.618,778.381],[823.809,778.174]).slice(1,-1)
].flat()
const ax=829.245,az=785.213,rad=6.216
const slope=r=>soft+.016+1.836*(1-smooth(.995,rad,r))
const globe=[830.172,797.496],spinner=[833.296,805.475],chair=[828.012,811.64]
const swing=[830.753,819.526,-.589],third=3.617
export function accessibleYard(x,z){
 if(x<819||x>838||z<778||z>826)return null
 const r=hypot(x-ax,z-az)
 if(r<=rad)return slope(r)
 if(inside(x,z,zone))return soft
 return null
}
// Rings with their local axes in the tangent plane of the climbing
// hemisphere. Points and connecting struts are independent of detail.
function loop(q,fn,width,c,n){
 let a=fn(0)
 for(let i=1;i<=n;i++){
  const p=fn(i*TAU/n)
  q.pipe(a,p,width,c,M.METAL,width,5,false)
  a=p
 }
}
function web(q,l,g){
 const rad=2.32
 if(g){g.disc(q.x,q.z,rad-.03);return}
 const up=[0,1,0],stem=0x434448
 const direction=(i,n)=>[cos(TAU*i/n),0,sin(TAU*i/n)]
 const pt=(i,n,a)=>add(mul(direction(i,n),rad*cos(a)),[0,soft+rad*sin(a),0])
 const path=(a,n,r,off,j)=>{
  const mid=pt(j+off,n,a),wing=direction(j+off,n)
  const U=normal(up,wing),V=add(mul(wing,-sin(a)),[0,cos(a),0])
  return angle=>add(mid,add(mul(U,r*cos(angle)),mul(V,r*sin(angle))))
 }
 const rows=[[.207,12,.411,0],[.63,12,.37,.5],[1.022,8,.349,0],[1.332,6,.223,.5]]
 for(let k=0;k<rows.length;k++){
  const [a,n,r,off]=rows[k]
  for(let j=0;j<n;j++){
   const t=path(a,n,r,off,j),next=path(a,n,r,off,j+1)
   loop(q,t,.023,white,l===2?17:l?13:8)
   q.pipe(t(pi),next(0),.021,white,M.METAL,.021,5,false)
   if(!k)q.pipe(t(-pi/2),pt(j,n,-.022),.031,white,M.METAL)
   if(k){
    const [A,N,R,O]=rows[k-1]
    const below=Math.round((j+off)/n*N-O),u=path(A,N,R,O,below)
    q.pipe(t(-pi/2),u(pi/2),.023,white,M.METAL,.023,5,false)
   }
  }
 }
 const top=soft+rad-.064
 loop(q,t=>[.546*cos(t),top,.546*sin(t)],.035,white,l?24:15)
 q.pole(0,0,soft+.768,.062,.493,stem,M.MATTE,.498,16)
 for(let j=0;j<5;j++){
  const [x,,z]=direction(j,5)
  q.pipe([x*.425,soft-.034,z*.425],[x*.501,top,z*.501],.017,iron,M.FABRIC,.017,5)
  if(l)q.ball(x*.51,top-.035,z*.51,.057,aqua,M.METAL,.076,.059,5)
 }
 for(let j=0;j<5;j++)loop(q,t=>[.47*cos(t),soft+.467+j*.411,.47*sin(t)],.014,iron,10)
}
function cone(q,l,g){
 if(g){g.disc(q.x,q.z,1.855);return}
 const h=4.532,r=1.774
 const at=(i,t)=>[cos(i*TAU/20)*r*(1-t),soft+.236+t*h,sin(i*TAU/20)*r*(1-t)]
 q.pole(0,0,soft,h+.246,.102,steel,M.METAL,.081,12)
 q.pole(0,0,soft+.114,.102,r,0x484742,M.MATTE,r,l?28:17)
 q.ball(0,h+.376,0,.176,0xb8b9bc,M.CHROME,.142,.176,9)
 for(let j=0;j<20;j++){
  q.pipe(at(j,0),at(j,.986),.021,blue,M.FABRIC,.02,5,false)
  if(l===2)for(let k=1;k<=6;k++)q.ball(...at(j,k/8),.035,steel,M.METAL,.035,.035,4)
 }
 for(let j=0;j<8;j++){
  const rail=j===0||j===3
  loop(q,t=>at(t/TAU*20,j/8),rail?.047:.018,rail?steel:blue,20)
 }
 q.pole(0,0,soft-.015,.021,2.291,spring,M.PLAY_MAT,2.291,32)
}
function carousel(q,l,g){
 if(g){g.disc(q.x,q.z,1.169);return}
 q.pole(0,0,soft-.014,.019,1.884,spring,M.PLAY_MAT,1.884,28)
 q.pole(0,0,soft-.033,.071,1.179,iron,M.MATTE,1.18,24)
 q.pole(0,0,soft+.036,.031,1.134,steel,M.IRON,1.134,24)
 for(let i=0;i<2;i++){
  const p=q.sub(0,0,i*pi)
  for(let x of [-.741,.741])p.pole(x,.433,soft+.064,.69,.03,blue,M.METAL)
  p.pipe([-.74,.753+soft,.431],[.74,.753+soft,.431],.029,blue,M.METAL)
  p.box(0,soft+.427,.696,1.074,.08,.399,aqua,M.METAL,31)
  p.box(0,soft+.533,.862,1.086,.228,.061,blue,M.METAL)
 }
}
function swings(q,l,g){
 // Each blue rib joins the next one at a single foot.
 for(let i=-1;i<=1;i++){
  const f=q.sub(i*third,0),span=third/2
  if(g){
   g.disc(f.x,f.z,.571)
   g.post(f,-span,0,.139)
   if(i===1)g.post(f,span,0,.139)
   continue
  }
  const at=(t,r=0)=>[t*span,soft+.53+2.627*(1-.486*t*t-.514*t**4)+r,0]
  const n=l===2?24:l?16:11
  for(let j=0;j<n;j++)
   f.beam(at(2*j/n-1),at(2*(j+1)/n-1),.12,.194,indigo,M.METAL)
  f.box(-span,soft+.298,0,.189,.596,.196,indigo,M.METAL,15)
  if(i===1)f.box(span,soft+.298,0,.189,.596,.196,indigo,M.METAL,15)
  const y=soft+.474
  f.pole(0,0,y-.048,.069,.557,0xd6d9ce,M.IRON,.56,22)
  loop(f,a=>[.535*cos(a),y,.535*sin(a)],.06,blue,l?23:13)
  for(let s of [-1,1]){
   const hook=at(s*.719,-.065)
   f.ball(...hook,.068,steel,M.METAL,.07,.086,7)
   for(let t of [-1,1]){
    const from=[s*.354,y+.019,t*.362]
    f.pipe(from,hook,.013,steel,M.CHROME,.013,5,false)
    if(l===2)for(let j=1;j<30;j+=2){
     const pt=add(mul(from,j/30),mul(hook,1-j/30))
     f.pipe([pt[0],pt[1]-.015,pt[2]],[pt[0],pt[1]+.016,pt[2]],.02,0x6e6b5e,M.CHROME,.019,5,false)
    }
   }
  }
  q.pole(i*third,0,soft-.01,.018,1.689,spring,M.PLAY_MAT,1.689,24)
 }
}

function slides(f,l,g){
 const sides=[-1,1]
 for(const dir of sides){
  const p=f.sub(0,0,dir===1?-1.142:1.057)
  const end=6.494,span=l===2?20:12
  if(g){
   for(const k of sides){
    const [x,,z]=p.p(k*.606,0,.968)
    const [X,,Z]=p.p(k*.606,0,end-.273)
    g.wall(x,z,X,Z,.058)
   }
   // The plastic tunnel and the roller bed have raised bottom lips.
   // Keep the walking route up the mound between their railings.
   g.rect(p,0,3.617,1.066,5.916,.051)
   continue
  }
  const H=t=>slope(t)+.083+Math.max(0,t-5.331)*.114
  for(const s of sides){
   p.pole(s*.65,.685,1.966,1.382,.078,dir===1?aqua:lime,M.METAL,.081,9)
   p.ball(s*.65,3.348,.685,.082,dir===1?aqua:lime,M.METAL)
  }
  if(dir===1){
   p.box(0,2.986,.707,1.269,.373,.142,indigo,M.METAL)
   p.ring(0,2.702,.799,.529,.285,.106,indigo,M.METAL,12)
   for(let j=0;j<span;j++){
    const a=.744+(end-.744)*j/span,b=.744+(end-.744)*(j+1)/span
    const P=(s,t,y=0)=>p.p(s*.632,H(t)+y,t)
    p.b.quad(P(-1,b),P(1,b),P(1,a),P(-1,a),blue,M.IRON)
    for(let s of sides){
     p.b.quad(P(s,a),P(s,b),P(s,b,.151),P(s,a,.151),aqua,M.METAL)
     p.pipe([s*.636,H(a)+.151,a],[s*.636,H(b)+.151,b],.051,aqua,M.METAL,.05,6,false)
    }
   }
   if(l)for(let z=.744;z<=end;z+=.0944)p.pipe([-.619,H(z),z],[.619,H(z),z],.044,indigo,M.METAL,.046,6,false)
   for(const s of sides)p.pole(s*.413,end-.274,soft,.32,.045,aqua,M.METAL)
   p.pole(0,end+.375,soft-.009,.02,1.288,spring,M.PLAY_MAT,1.291,24)
  }else{
   // Open lip at the run-out of the green slide. The inside of the
   // tubular part has its own shade, and raised bands at the joints.
   const profile=(x,a,k=0)=>[sin(a)*(.562+k),H(x)+.553+cos(a)*(.561+k),x]
   const n=l===2?20:12
   for(let j=0;j<span;j++){
    const a=.783+(end-.783)*j/span,b=.783+(end-.783)*(j+1)/span
    for(let i=0;i<n;i++){
     const u=TAU*i/n,v=TAU*(i+1)/n
     if(j>span*.763&&(u<1.743||v>4.541))continue
     const Q=(x,t,k=0)=>p.p(...profile(x,t,k))
     p.b.quad(Q(a,u),Q(b,u),Q(b,v),Q(a,v),lime,M.METAL)
     if(l)p.b.quad(Q(a,v,-.046),Q(b,v,-.046),Q(b,u,-.046),Q(a,u,-.046),0x537434,M.METAL)
    }
    if(j<=.763*span&&j%(span/4)===0)loop(p,t=>profile(a,t,.012),.043,0x759c2d,n)
   }
  }
 }
 if(g)return
 const n=l?48:28
 for(let i=0;i<n;i++){
  const a=i*TAU/n,b=a+TAU/n
  const P=(a,r)=>f.p(cos(a)*r,slope(r),sin(a)*r)
  f.b.tri(P(a,0),P(b,.995),P(a,.995),green,M.PLAY_MAT)
  for(let j=0;j<12;j++){
   let r=.995+(rad-.995)*j/12,t=.995+(rad-.995)*(j+1)/12
   f.b.quad(P(a,r),P(b,r),P(b,t),P(a,t),green,M.PLAY_MAT)
  }
 }
 for(const a of [-.261,-.94,-1.532,-2.281,pi]){
  const t=f.sub(0,0,a)
  for(let j=0;j<10;j++){
   const u=j*pi/10,v=(j+1)*pi/10
   const h=b=>[cos(b)*.411,soft+.613*sin(b),rad]
   t.pipe(h(u),h(v),.033,white,M.METAL,.033,5,false)
  }
 }
}
function edge(f,l,g){
 const path=curve([836.73,778.546],[837.538,784.31],[837.81,787.45],[837.788,792.594])
 const side=curve([837.788,795.175],[837.885,809.117],[837.791,811.584],[837.793,817.577])
 const lawn=curve([821.973,788.27],[821.661,798.511],[825.99,793.802],[822.115,812.146],19)
 if(g)return
 for(const a of [path,side])paint(f.b,a,0xc3b48e,1.056,soft+.005,M.GRAVEL)
 const r=rng(8326)
 for(const [x,z]of lawn){
  for(let j=0;j<3;j++)tuft(f,x-r.b(.037,1.408),.167,z+r.b(-.478,.448),1.206,r.b(.717,1.17),r.pick([0x799248,0x72752c,0x5c7a41]),r)
 }
 for(const [x,z,X,Z]of [[839.313,776.677,839.342,792.103],[839.344,795.865,839.561,829.765],[839.562,829.765,797.63,830.136]]){
  const n=Math.ceil(hypot(X-x,Z-z)/1.122)
  for(let j=0;j<n;j++){
   const t=(j+.5)/n
   bush(f,x+(X-x)*t,.134,z+(Z-z)*t,1.074,r.b(1.834,2.443),r.pick([0x416029,0x36552a,0x475932]),r,l)
  }
 }
}
export function bridgeYard(b,_,l,g=null){
 const f=new Frame(b)
 if(!g)b.poly([zone],soft,0x729738,M.PLAY_MAT)
 swings(f.sub(...swing),l,g)
 web(f.sub(...globe),l,g)
 cone(f.sub(...spinner),l,g)
 carousel(f.sub(...chair,-.276),l,g)
 slides(f.sub(ax,az),l,g)
 edge(f,l,g)
}
export function bridgeWalls(g){bridgeYard(null,null,0,g)}
