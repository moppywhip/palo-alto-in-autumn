// Homer Avenue bicycle and pedestrian underpass. The light slots in
// the concrete and the interrupted cobalt frieze follow the architects'
// interior views. Local origin is the mouth on the clinic side.
import {Frame,unit,up} from './mesh.js'
import {M,hypot,abs,min,max,ceil,pi,atan2,cos,sin,rng,tint,clamp,mix} from './palette.js'
import {pic,textFit} from './atlas.js'
import {bush,tuft,gardenTree} from './garden.js'
import {position,between,top} from './pathPaving.js'
import {bore,span,width,base,soffit,polar,point,pi2,entrances,flights,ramps,westApproach} from './homerPlan.js'

const concrete=0xbba681,cream=0xd4c09f,metal=0x9c9f9c,steel=0xa2aeaf,dark=0x474f4e,blue=0x273960
const lamp=0xffe2a9,half=width*.5,H=soffit-base,upper=2.352

export const wells=[7.55,16.682],opening=1.68
function skylight(f,x,t,l){
 const a=opening+.07,b=1.183
 f.box(x,upper+.174,t-b/2-.032,a+.124,.388,.064,metal,M.METAL)
 f.box(x,upper+.174,t+b/2+.032,a+.124,.388,.064,metal,M.METAL)
 for(let s of [-1,1])f.box(x+s*(a/2+.036),upper+.169,t,.073,.402,b,metal,M.METAL)
 if(!l)return
 const bar=(u,y,v,U,Y,V)=>f.beam([x+u,upper+y,t+v],[x+U,upper+Y,t+V],.032,.034,dark,M.METAL)
 for(let i=-4;i<=4;i++){
  let u=i*a/8
  bar(u,.364,-b/2,u,.471,0)
  bar(u,.471,0,u,.364,b/2)
 }
 for(let s of [-1,0,1])bar(-a/2,s?.364:.471,s*b/2,a/2,s?.364:.471,s*b/2)
}
function roof(f,l){
 // Separate rectangular voids through the full depth of the deck let
 // the native shadow pass cast the grilles onto both walking strips.
 const panel=(a,b,c,d)=>{
  if(b<=a)return
  f.box(.5*(a+b),.5*(upper+soffit),.5*(c+d),b-a,upper-soffit,d-c,0xae9d84,M.CONCRETE)
 }
 let left=0
 for(let x of wells){
  const a=x-opening/2,b=x+opening/2
  panel(left,a,-half,half)
  panel(a,b,-1.293,1.293)
  for(let s of [-1,1]){
   panel(a,b,s>0?2.471:-half,s>0?half:-2.471)
   skylight(f,x,1.882*s,l)
   if(l)f.box(x,soffit+.052,1.882*s,opening+.004,.086,1.157,0x323835,M.FENCE,32)
  }
  left=b
 }
 panel(left,span,-half,half)
 // The deck fascia is continuous above the opening.
 for(let d of [0,span]){
  const s=d===0?-1:1
  f.box(d+s*.109,1.991,0,.219,.951,width+.459,0xb7a481,M.CONCRETE)
  f.box(d+s*.165,1.533,0,.129,.065,width+.014,0x8f856e,M.STONE)
  f.box(d+s*.125,2.481,0,.333,.047,width+.418,cream,M.STONE)
 }
 if(!l)return
 for(let i=1;i<14;i++){
  const x=i*span/14
  f.box(x,soffit-.002,0,.014,.007,wells.some(a=>abs(a-x)<.865)?2.584:width,0x74614a,M.STUCCO)
 }
}
function wallTiles(f,s,l){
 // The +z face of each new frame points across the cycle lane.
 const q=f.sub(span*.5,s*half,s<0?0:pi,base)
 const length=span,steps=12,w=length/steps
 q.box(0,H/2,-.167,length,H+.15,.325,concrete,M.CONCRETE)
 q.box(0,.062,.003,length,.083,.034,0x8d7c67,M.STONE)
 q.box(0,H-.269,.058,length,.183,.102,blue,M.METAL)
 q.box(0,H-.162,.062,length,.035,.128,0xffedbc,M.GLOW)
 q.box(0,H-.152,.123,length,.051,.019,0xbfb294,M.METAL)
 q.box(0,H-.037,.054,length,.044,.112,0xe7d1a2,M.STUCCO)
 if(!l)return
 const R=rng(s*7363)
 for(let i=0;i<steps;i++){
  const x=(i+.5)*w-length*.5
  const a=q.sub(x,0)
  a.front(0,.923,.007,w-.018,1.778,tint(0xbca580,R.b(.951,1.053)),M.CONCRETE,[i*.477,0,(i+1)*.477,.488])
  a.front(0,1.81,.016,w-.026,.018,0x92826b,M.STONE)
  a.front(0,.848,.023,.053,1.559,0x61574f,M.METAL)
  a.front(0,.824,.03,.022,1.421,0xffd88c,M.GLOW)
  a.box(0,1.623,.041,.081,.226,.083,0xc0ad88,M.STONE)
  a.box(0,1.49,.067,.058,.017,.061,lamp,M.GLOW)
  for(let j=0;j<2;j++){
   const u=w*(j*.5-.25)
   a.box(u,H-.268,.111,w*.488,.156,.021,tint(blue,j?1.19:1.01),M.TILE)
   a.box(u-.247*w,H-.207,.085,.027,.421,.183,cream,M.STONE)
   if(l>1){
    a.box(u-.251*w,H-.217,.167,.018,.396,.025,metal,M.METAL)
    for(let k=0;k<7;k++)a.front(u-.203*w+.117*k,H-.261,.125,.007,.134,0x506081,M.METAL)
   }
  }
  const n=l===2?17:8
  for(let j=0;j<n;j++){
   let edge=t=>[.876*cos(pi*t),.083+1.591*sin(pi*t),.014]
   a.beam(edge(j/n),edge((j+1)/n),.009,.009,0x836d50,M.STONE)
  }
  a.flat(0,.026,.814,.016,1.424,0x736a5d,M.STONE)
 }
 for(let end of [-1,1]){
  const t=q.sub(end*(length/2-.163),0)
  t.box(0,H*.5,.046,.29,H,.116,cream,M.STONE)
  t.box(0,1.441,.11,.179,.265,.009,metal,M.METAL)
  for(let j=0;j<4;j++)t.front(0,1.423+j*.021,.118,.132,.006,dark)
 }
}
function icon(which){
 return pic('homer-path-'+which,148,278,(c,w,h)=>{
  c.strokeStyle='#f6ebd5';c.fillStyle=c.strokeStyle;c.lineCap='round';c.lineJoin='round';c.lineWidth=7
  for(let x of [38,110]){
   c.beginPath();c.arc(x,221,28,0,2*pi);c.stroke()
  }
  c.beginPath()
  for(let [x,y]of [[38,221],[66,182],[83,221],[38,221],[83,221],[104,177],[110,221],[101,161],[89,161]])c.lineTo(x,y)
  c.moveTo(66,182);c.lineTo(104,177);c.moveTo(60,178);c.lineTo(72,178);c.stroke()
  c.beginPath();c.moveTo(55,129);c.lineTo(55,81);c.lineTo(19,81);c.lineTo(74,19);c.lineTo(129,81);c.lineTo(93,81);c.lineTo(93,129);c.fill()
 })
}
function passage(b,t,l){
 const f=new Frame(b,bore.x,bore.z,bore.a)
 roof(f,l)
 for(let s of [-1,1]){
  wallTiles(f,s,l)
  for(let start of [2.246,span-2.246]){
   const q=f.sub(start,-s*.586,s>0?pi*.5:-pi*.5,base)
   q.flat(0,.009,0,.601,1.267,0xe9dfc8,M.SIGN,icon('direction'))
  }
  f.box(span*.5,base+.007,s*1.265,span,.018,.026,0xa79480,M.STONE)
 }
 for(let i=0;i<10;i++)f.flat(1.07+2.1336*i,base+.008,0,.81,.051,0xe7cf96,M.WHITELINE)
 if(l)for(let u of [.218,span-.218])for(let d of [-1,1]){
  let x=f.sub(u,d*1.853,0,base+.021)
  x.box(0,.005,0,.309,.01,.491,0x544e48,M.METAL)
  for(let j=0;j<12;j++)x.box(0,.014,-.225+j*.041,.29,.016,.012,0x827a69,M.METAL)
 }
}


// Skewed retaining walls. The sill, coping and pipe rail follow the
// slope independently. A closed prism keeps the section intact as the
// camera passes the end cap or looks over it from the upper trail.
export function parapet(b,a,c,y,h,Y,H,w,col=concrete,l=1){
 const dx=c[0]-a[0],dz=c[1]-a[1],length=hypot(dx,dz)
 if(length<.002)return
 const tx=-dz*w/(2*length),tz=dx*w/(2*length)
 const p=(q,d,g)=>[q[0]+tx*d,g,q[1]+tz*d]
 for(const s of [-1,1]){
  b.quad(p(a,s,y),p(c,s,h),p(c,s,H),p(a,s,Y),col,M.CONCRETE,[tx*2/w*s,0,tz*2/w*s],[0,0,length/2.671,(H-h)/2.671],[.58,.58,1,1])
 }
 b.quad(p(a,-1,y),p(a,1,y),p(a,1,Y),p(a,-1,Y),col,M.CONCRETE,[-dx/length,0,-dz/length])
 b.quad(p(c,-1,h),p(c,1,h),p(c,1,H),p(c,-1,H),col,M.CONCRETE,[dx/length,0,dz/length])
 b.quad(p(a,1,Y),p(c,1,H),p(c,-1,H),p(a,-1,Y),cream,M.STONE)
 if(l&&w>.127)new Frame(b).beam(position(a,Y+.015),position(c,H+.015),.037,w+.024,0xd2c3a6,M.STONE)
}
const pipe=(b,a,c,r,m=metal,n=7)=>b.tube(a,c,r,r,m,M.METAL,n)
function hand(b,u,v,y,h,l,last=false,edge,end){
 const a=position(u,y+.91),c=position(v,h+.91)
 pipe(b,a,c,.026,steel,l===2?9:5)
 for(let i=0;i<=(last?1:0);i++){
  const p=i?c:a
  const [x,z]=between(i?v:u,i?end:edge,.399)
  const q=[x,p[1]-.922,z],r=[x,p[1]-.419,z]
  pipe(b,q,r,.017,metal)
  const pos=k=>[mix(x,p[0],k*k),mix(r[1],p[1],k),mix(z,p[2],k*k)]
  for(let j=0;j<4;j++)pipe(b,pos(j/4),pos((j+1)/4),.017,metal)
  if(l===2){
   pipe(b,q,top(q,.026),.062,dark)
   pipe(b,top(q,.026),top(q,.042),.035,metal)
  }
 }
}
function stair(b,flight,l){
 const {p,rows,a,top:outer}=flight
 const dark=0x605646
 const n=p.side<0?14:18
 for(let [k,t]of rows.entries()){
  if(t.kind==='landing')continue
  for(let j=0;j<n;j++){
   const arc=(u,r=t.r)=>polar(p,r,(u*2/n-1)*t.a)
   const A=arc(j),B=arc(j+1),C=arc(j+1,t.r+.054),D=arc(j,t.r+.054)
   const x=position(A,t.y-.024),y=position(B,t.y-.024)
   b.quad(x,y,position(B,t.Y),position(A,t.Y),0x968978,M.CONCRETE,unit(bore.x-x[0]+bore.u*p.u,0,bore.z-x[2]+bore.v*p.u),null,[.57,.57,.927,.927])
   if(l){
    const pt=g=>position(g,t.Y+.005)
    b.quad(pt(A),pt(B),pt(C),pt(D),0x6b665f,M.AGGREGATE,up)
   }
   if(l===2&&j%4===0){
    pipe(b,position(A,t.Y+.003),position(arc(j,t.R),t.Y+.003),.006,0x7d746a,4)
   }
  }
 }
 // Bronze slot drain at the bottom and flared side rails.
 for(let j=0;j<n;j++){
  const at=(j,r)=>position(polar(p,r,(j*2/n-1)*p.opening),base+.006)
  b.quad(at(j,p.r-.196),at(j+1,p.r-.196),at(j+1,p.r-.082),at(j,p.r-.082),dark,M.METAL,up)
  if(l>1)for(let i=0;i<7;i++)pipe(b,at(j+i/7,p.r-.194),at(j+i/7,p.r-.082),.008,0x957453,4)
 }
 for(let side of [-1,1]){
  for(let t of rows){
   const low=polar(p,t.r,side*t.a),hi=polar(p,t.R,side*t.a)
   parapet(b,low,hi,base-.056,base-.056,t.y+.433,t.Y+.433,.215,0xbdad8c,l)
  }
  let A=polar(p,p.r,side*(p.opening-.064)),y=base
  for(let [i,t]of rows.entries()){
   let a=t.a-.064
   if(i+1<rows.length&&Math.abs(rows[i+1].a-t.a)>.001)a=rows[i+1].a-.064
   const B=polar(p,t.R,side*a)
   const u=position(A,y+.942),v=position(B,t.Y+.942)
   pipe(b,u,v,.028)
   if(i%4===0||i===rows.length-1)pipe(b,position(B,t.Y),v,.019)
   if(!i)pipe(b,position(A,y),u,.019)
   A=B;y=t.Y
  }
 }
 if(p.side>0){
  const low=polar(p,p.r,0),high=polar(p,outer,0)
  parapet(b,low,high,base-.073,base-.073,base+1.251,p.top+.648,.31,0xc9b996,l)
 }else{
  for(let s of [-1,1]){
   const k=rows[8].r
   let A=polar(p,k,s*p.opening)
   for(let i=1;i<=6;i++){
    const B=polar(p,k,s*mix(p.opening,p.landing,i/6))
    parapet(b,A,B,base-.03,base-.03,rows[8].y+.66,rows[8].y+.66,.184,0xbaa284,l)
    A=B
   }
  }
 }
}
function luminaire(b,u,h,l){
 const f=new Frame(b,...u,0,h)
 f.pole(0,0,.01,3.318,.056,0x879093,M.METAL,.043,10)
 f.pole(0,0,0,.181,.127,metal,M.METAL,.091,10)
 f.pole(0,0,.209,.092,.072,metal,M.METAL)
 f.pole(0,0,3.178,.263,.063,steel,M.METAL,.171,10)
 f.pole(0,0,3.435,.031,.158,0xffeeca,M.GLOW,.16,12)
 f.pole(0,0,3.742,.062,.4,steel,M.METAL,.444,16)
 if(l){
  for(let s of [-1,1]){
   const pt=t=>[s*.391*(t*(2-t)),3.031+t*.731,0]
   for(let j=0;j<7;j++)f.pipe(pt(j/7),pt((j+1)/7),.021,steel,M.METAL)
  }
  f.pole(0,0,3.718,.025,.28,0xffe9b3,M.GLOW,.373,16)
 }
}
function incline(b,ramp,l){
 const {rows,west}=ramp,N=rows.length

 let j=0
 for(const {A,B,C,D,G,H} of rows){
  let u=j/N,v=(j+1)/N
  const lip=t=>.42+.226*(1-t)
  const Y=mix(G+lip(u),west?westApproach(A[1])+.112:.277,clamp((1-u)*1.6)*.24)
  const h=mix(H+lip(v),west?westApproach(D[1])+.112:.277,clamp((1-v)*1.6)*.24)
  // The first curb sits just below the pipe rail. A second wall
  // carries the narrow planting terrace below the railway fence.
  parapet(b,A,D,min(G-.123,0),min(H-.123,0),Y,h,.178,concrete,l)
  parapet(b,B,C,min(G-.117,0),min(H-.117,0),G+.637,H+.637,.184,concrete,l)
  if(l){
   hand(b,between(A,B,.059),between(D,C,.059),G,H,l,j===N-1,A,D)
   hand(b,between(B,A,.062),between(C,D,.062),G,H,l,j===N-1,B,C)
   const U=position(between(A,B,.03),G+.003),V=position(between(A,B,.97),G+.003)
   pipe(b,U,V,.006,0x78716d,5)
  }
  j++
 }
 if(l){
  const i=Math.min(N-1,Math.floor(N*.48)),r=rows[i],p=between(r.A,r.B,.5),q=between(r.D,r.C,.5)
  const T=new Frame(b,p[0],p[1],atan2(q[1]-p[1],q[0]-p[0])-pi/2,r.G+.012)
  const n=b.vi
  T.flat(0,0,0,1.556,.714,0xf1ece1,M.SIGN,pic('homer-slow',348,128,(c,w,h)=>{
   textFit(c,'SLOW',w/2,h/2,w-.5,113,'Narrow',720,'#fff',8)
  }))
  for(let j=n*5;j<b.vi*5;j+=5){
   const dx=b.v[j]-r.A[0],dz=b.v[j+2]-r.A[1],u=r.B[0]-r.A[0],v=r.B[1]-r.A[1]
   b.v[j+1]+=(r.H-r.G)*(dz*u-dx*v)/((r.D[1]-r.A[1])*u-(r.D[0]-r.A[0])*v)
  }
 }
}


import {trackX,border,railRise} from './track.js'
import {trailX,trailWidth,plinth} from './trackWalk.js'

const ends=p=>[-1,1].map(s=>point(p.u,s*half))
function embankment(p){
 const d=-p.side
 const [a,b]=ends(p)
 const w=z=>border(z,d)
 const line=p.side<0?
  [[w(366),366],[-212.86,379.514],[-211.28,401.404],[-209.66,411.582],a,b,[-210.412,427.31],[-208.01,452.81],[w(462),462]]:
  [[w(366),366],[-192.808,384.126],[-190.351,407.94],a,b,[-188.855,441.33],[w(462),462]]
 const x=z=>{
  if(z<=366||z>=462)return w(z)
  let j=line.findIndex(v=>v[1]>=z),u=line[j-1],v=line[j]
  return mix(u[0],v[0],(z-u[1])/(v[1]-u[1]))
 }
 return {p,d,x,a,b,line}
}
const abutments=entrances.map(embankment)
const pickets=(b,a,c,y,h,l,tall=1.326,color=0xa3aca9,w=.029)=>{
 const length=hypot(a[0]-c[0],a[1]-c[1]),N=ceil(length/2.54)
 const f=new Frame(b)
 for(const u of [.083,tall])f.beam(position(a,y+u),position(c,h+u),.048,.059,color,M.METAL)
 if(!l)return
 const q=Math.ceil(length/N/.115)
 for(let j=0;j<N*q;j++){
  const k=j/(N*q),[x,z]=between(a,c,k),v=j%q?.5:1.32
  if(l===1&&j%q&&j%2)continue
  const W=2*v*w*(l===1&&j%q?1.45:1)
  f.box(x,mix(y,h,k)+tall*.5+.021,z,W,tall-.016,W,color,M.METAL,15)
 }
}
function terrace(b,{ab,z,Z},l){
 const {d,x,a,b:last,p}=ab
 const u=[x(z),z],v=[x(Z),Z],y=railRise(z)+.113,h=railRise(Z)+.113
 const c=z=>[trackX(z,d),z]
 // The sloped face below the original chain-link becomes a smooth
 // cast wall beside each ramp. No wall runs across either portal.
 const low=z=>z<366||z>462
 const plain=low(.5*(z+Z)),over=z>=a[1]-.0001&&Z<=last[1]+.0001
 if(!plain&&!over){
  parapet(b,u,v,base-.084,base-.084,y+.086,h+.086,.214,concrete,l)
 }else if(plain){
  const ground=(v,s)=>[v[0]-d*min(1.275,s*.88),.078,v[1]]
  b.quad(ground(u,y),ground(v,h),position(v,h),position(u,y),0x8c7255,M.GRAVEL,unit(-d,.8,0),null,[.68,.68,.966,.966])
  if(l&&h>.84){
   const R=rng(z*186+d*271),f=new Frame(b)
   for(let i=0;i<6;i++){
    const k=R(),at=between(u,v,k),factor=R.b(.12,.912),level=mix(y,h,k)
    tuft(f,at[0]-d*factor*min(1.275,level*.88),level*(1-factor),at[1],R.b(.646,1.294),R.b(.31,.698),R.pick([0x84854a,0xa1974f,0x726f3d,0x9b8f4c]),R)
   }
  }
 }
 if(!plain)pickets(b,u,v,y+.115,h+.115,l)
 if(z<408||Z>426)b.quad(position(u,y),position(v,h),position(c(Z),h),position(c(z),y),0x847968,M.GRAVEL,up)
}
function fillDeck(b,t,l){
 const loop=[]
 for(const ab of abutments){
  let v=[408,...ab.line.filter(a=>a[1]>408&&a[1]<426).map(a=>a[1]),426]
  if(ab.d<0)v.reverse()
  for(let z of v)loop.push(ab.x(z),z)
 }
 const holes=[]
 for(let x of wells)for(let s of [-1,1]){
  const X=opening/2,Z=.593
  holes.push([[-X,-Z],[-X,Z],[X,Z],[X,-Z]].flatMap(([u,v])=>point(x+u,s*1.882+v)))
 }
 b.poly([loop,...holes],2.361,0x8e8475,M.GRAVEL)
 for(const p of entrances){
  for(const s of [-1,1]){
   const a=point(p.u,half*s),c=point(p.u,s*p.r)
   parapet(b,a,c,base-.031,base-.031,upper+.035,upper+.035,.272,0xb39f7e,l)
  }
 }
}
function landing(b,p,l){
 stair(b,p,l)
 const {rows,a,top:r}=p
 for(let s of [-1,1]){
  const P=p.p,west=P.side<0
  const corner=polar(P,r,a*s)
  const C=[west?-224.23:-182.426,corner[1]]
  if(west)parapet(b,corner,C,.069,.069,P.top-.021,P.top-.033,.127,0xb3a38b,l)
  const at=polar(P,r+.185,(a+.039)*s)
  luminaire(b,at,west?P.top:.137,l)
  if(!l)continue
  const R=rng(632*s+(west?63:34)),f=new Frame(b)
  const bunch=(x,z,y,r,c)=>{
   bush(f,x,y-.09,z,r,R.b(.477,.817)*r+.226,c,R,l,R()<.217?0xe89365:0)
   if(l>1)for(let j=0;j<5;j++)tuft(f,x+R.b(-.273,.273),y-.087,z+R.b(-.299,.299),R.b(.382,.736),R.b(.221,.634),R.pick(foliage),R)
  }
  if(west){
   const group=s<0?[
    [-215.542,410.298,.37,.563],[-216.871,409.641,.687,.708],[-217.358,408.719,1.105,.78],
    [-218.628,408.675,1.452,.927],[-219.876,408.297,1.51,.885],[-221.188,408.263,1.516,.823],
    [-222.55,408.453,1.553,.631],[-216.807,409.145,.617,.515]]:[
    [-215.049,418.941,.172,.612],[-216.218,419.346,.448,.846],[-217.015,418.826,.484,.713],
    [-218.084,418.943,.563,.769],[-219.537,419.496,1.181,1.066],[-220.817,419.743,1.531,.745],
    [-216.888,420.281,.527,.679],[-217.728,420.528,.68,.879],[-218.739,421.367,1.161,.888],
    [-217.014,421.716,.809,.989],[-220.545,422.362,1.473,1.199],[-219.186,423.036,1.403,1.091]]
   for(let q of group)bunch(...q,R.pick(R()<.414?autumn:foliage))
  }else{
   for(let j=0;j<6;j++){
    const q=polar(P,P.r+.611+j*.307,(P.opening+.121)*s)
    if(!pathLevel(...q,true))bunch(...q,.087,.403,R.pick(foliage))
   }
  }
 }
}
export function homerTunnel(world,add){
 const insert=(x,z,fn,v,r)=>add(x,z,(b,v,l)=>{
  let j=b.vi
  fn(b,v,l)
  for(;j<b.vi;j++)if(b.n[j*4+3]===M.CONCRETE)b.v[j*5+3]+=4096
 },v,r)
 gardens(world,insert)
 insert(-200.25,417.81,passage,null,19)
 insert(-200.25,417.81,fillDeck,null,19)
 for(let a of flights)insert(...point(a.p.u,0),landing,a,14)
 for(const ramp of ramps){
  const q=ramp.rows[Math.floor(ramp.rows.length/2)]
  insert(...q.A,incline,ramp,21)
 }
 for(const ab of abutments){
  const zs=new Set([157,682,...ab.line.map(a=>a[1])])
  for(let z=162;z<682;z+=6)zs.add(z)
  let z
  for(let Z of [...zs].sort((a,b)=>a-b)){
   if(z!==undefined&&Z-z>.001){
    const v=(z+Z)*.5
    insert(ab.x(v),v,terrace,{ab,z,Z},9)
    if(z>=366&&Z<=462)world.nav.wall(ab.x(z),z,ab.x(Z),Z,.097,1)
   }
   z=Z
  }
 }
 for(const [A,B,y,h] of plinth){
  const render=(b,t,l)=>parapet(b,A,B,.045,.045,y-.021,h-.021,.123,0x978872,0)
  insert(...between(A,B,.5),render,null,11)
 }
}


import {beds} from './homerBeds.js'
import {fallen} from './leaf.js'
import {pathLevel} from './pathPaving.js'
const foliage=[0x838a42,0x536d38,0x7c923e,0x607841,0x728537]
const autumn=[0xaf5839,0xada04b,0xc15432,0x999447,0x8b6532]
const dahlia=[0xf3bf86,0xba392a,0xd86544,0xd4ac84,0xe7d5b8]
function drifts(b,bed,l){
 const {row,s,inner,west,d}=bed
 const f=new Frame(b),R=rng(s*547+17*d+(west?838:117))
 const hedge=R.pick([0x788547,0x546636,0x72834c])
 for(let j=1;j<row.length;j++){
  const {u,y,v,Y,w,r}=row[j-1],{u:c,y:h,v:a,Y:H,w:W,r:q}=row[j]
  if(max(w,W)<.133)continue
  parapet(b,v,a,min(.074,y-.163),min(.074,h-.163),Y+.091,H+.091,.149,0xb69d79,l)
  if(inner)parapet(b,r,q,.028,.028,Y-.014,H-.014,.144,0x978361,0)
  if(j===row.length-1){
   parapet(b,c,a,min(.039,h-.094),min(.039,h-.094),h+.083,h+.083,.151,concrete,l)
   if(inner)parapet(b,a,q,.045,.045,H+.061,H+.061,.166,concrete,l)
  }
  if(!l)continue
  const region=(x,z,p,radius,high,tone,flower=0)=>{
   bush(f,x,p-.063,z,radius,high,tone,R,l,flower)
   if(l===2&&R()<.88)tuft(f,x+d*.077,p-.03,z+high*.636,radius,.179,R.pick(foliage),R)
  }
  const t=R.b(.231,.753),P=between(u,c,t),Q=between(v,a,t)
  const dist=mix(w,W,t)
  if(dist>.338){
   const [x,z]=between(P,Q,.568),p=mix(y,h,t)
   const exposed=west&&s>0&&!inner&&j<7
   const r=min(R.b(.421,.735),dist*.576)
   const color=tint(exposed?0xac5e2f:hedge,R.b(.918,1.16))
   region(x,z,p,r,r*R.b(.803,1.406),color,R()<.413?R.pick(dahlia):0)
   if(l>1&&dist>.664){
    region(x-.137*d,z+.547*s,p+(h-y)*.376,.376,.355,R.pick(R()<.836?foliage:autumn),R()<.125?0xffd2a7:0)
   }
  }
  const V=inner?between(r,q,t):[west?trailX(Q[1])+1.825:-182.031,Q[1]]
  const deep=abs(V[0]-Q[0])
  if(deep>.576&&j>1&&(inner||j>4)){
   const p=mix(Y,H,t)
   for(let i=0;i<Math.ceil(deep/1.563);i++){
    const amount=(i+R.b(.226,.783))/Math.ceil(deep/1.563)
    const [x,z]=between(Q,V,amount)
    const k=min(1.337,deep*.547)*R.b(.574,1.07)
    let color=R.pick(inner?foliage:R()<.647?foliage:autumn)
    region(x,z,p,k,k*R.b(.79,1.344),color,R()<.081?R.pick(dahlia):0)
    if(l===2&&i===0&&inner){
     for(let a=0;a<6;a++){
      const z0=z+R.b(-.38,.38),x0=Q[0]+d*R.b(.037,.396)
      tuft(f,x0,p-.072,z0,.379,R.b(.342,.622),R.pick(foliage),R)
     }
    }
   }
  }
  if(l>1)for(let k=0;k<6;k++){
   let g=R(),at=between(u,c,g),x=at[0]-d*R.b(.162,k<4?.441:1.013),z=at[1]
   const ground=pathLevel(x,z,true)
   if(ground?.q.tag==='ramp')fallen(b,x,ground.y+.013,z,8,R,0xca983c,R.b(.069,.164),true)
  }
 }
}
function smallBasin(b,tree,l){
 const {x,z,y,height,spread,tone,guard}=tree
 const f=new Frame(b,x,z,0,y),seed=Math.floor(x*5.647+z*9.461)
 gardenTree(new Frame(b,x,z,0,y-.133),0,0,height,spread,tone,seed,l)
 if(!l)return
 const col=0x604535,iron=0x4e4c45
 if(guard){
  const ring=(r,Y)=>t=>[r*sin(t),Y,r*cos(t)]
  f.pole(0,0,-.019,.033,.654,0x4b392d,M.SOIL,.65,32)
  for(let j=0;j<32;j++){
   const t=j*pi/16,a=(j+1)*pi/16
   for(let i=0;i<=(l===2?6:2);i++){
    const at=ring(.208+i*(l===2?.071:.215),.029)
    f.pipe(at(t),at(a),.018,col,M.IRON,.017,5)
   }
   if(j%4===0)f.beam(ring(.142,.032)(t),ring(.669,.032)(t),.021,.019,iron,M.METAL)
  }
  for(let s of [-1,1]){
   for(let i of [-1,1])f.box(.158*s,.742,.136*i,.023,1.39,.024,iron,M.METAL)
   for(let Y of [.166,.69,1.408]){
    f.box(.158*s,Y,0,.032,.047,.352,iron,M.METAL)
    f.box(0,Y,s*.136,.35,.047,.032,iron,M.METAL)
   }
  }
 }
}
function gardens(world,insert){
 for(let t of beds)insert(...t.row[Math.floor(t.row.length/2)].u,drifts,t,19)
 for(let [x,z,y,h,r,c,k]of [
  [-218.629,402.726,1.503,5.61,2.12,0xb39141],[-221.718,406.917,1.623,6.424,2.66,0x808834],
  [-218.789,420.424,1.553,6.918,2.156,0xb24b27],[-218.756,428.564,1.441,6.914,1.965,0x71813b],
  [-218.857,436.672,1.197,5.147,2.14,0x9a922e],[-214.691,400.136,1.405,4.846,1.879,0x829239],
  [-215.217,390.687,1.25,6.489,2.155,0x53763b],[-210.641,438.456,1.239,5.919,2.377,0x627d37],
  [-211.596,445.58,1.121,6.991,2.417,0xab8f2e],
  [-184.134,412.671,.158,7.986,2.569,0xb25129],[-183.218,427.064,.164,6.294,2.689,0xa88e32],
  [-183.786,430.115,.184,5.674,2.226,0x729343],[-187.873,405.321,.129,8.045,3.476,0x608035],
  [-186.648,437.722,.129,7.961,3.149,0xa04322],[-184.189,424.282,.149,4.833,1.731,0x98a342,1],
  [-182.982,417.816,.149,4.636,1.79,0x9a8d35,1]
 ]){
  if(pathLevel(x,z)?.q?.tag==='ramp')continue
  insert(x,z,smallBasin,{x,z,y,height:h,spread:r,tone:c,guard:k},7)
  world.nav.disc(x,z,k?.251:.145)
 }
 for(let [x,z,y]of [
  [-215.69,408.97,1.652],[-212.32,419.731,.997],[-218.846,399.199,1.493],
  [-218.355,429.576,1.438],[-218.817,438.682,1.106],[-221.49,393.169,1.17],
  [-184.156,414.594,.175],[-184.142,428.468,.163]
 ]){
  if(pathLevel(x,z)?.q?.tag==='ramp')continue
  insert(x,z,(b,u,l)=>luminaire(b,u,y,l),[x,z],6)
  world.nav.disc(x,z,.091)
  world.light.add(x,z,3.95,.69)
 }
}
