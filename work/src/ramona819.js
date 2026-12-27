// 819 Ramona. Street local X runs from Homer toward Channing, Z toward
// the curb. The top tread and the porch form a single walkable surface.
// See references/commerce.md for measurements and later alterations.
import {Frame} from './mesh.js'
import {M,rng,pi,sqrt,sin,cos,min,max,abs,floor,tint} from './palette.js'
import {wall,letters,openings} from './eastMasonry.js'
import {sign} from './atlas.js'
import {bush,tuft} from './garden.js'

// A negative U in the glass channel selects mouth-blown colored panes.
const glassUV=[-32,0,-31,1],triangleUV=[-32,0,-31,0,-31.5,1]
// Sheet A2.01 dimensions, 35 ft 4 in by 49 ft 5 in.
const X=95.218,Z=464.727,A=pi/2+.0032,W=424*.0254,D=593*.0254
const q0=b=>new Frame(b,X,Z,A)
const face=0xeddcc2,base=0xd4be9d,flax=0xcdb993,rose=0x924e36,peach=0xbc7151,umber=0x5b3527,
 lead=0x888477,iron=0x373431,ironEdge=0x514d45,ash=0xb3afa6,bronze=0x916d4c
const grade=.152,n=5,d=.354,h=.0254*31/n,start=.046,porch=grade+h*n,entry=3.543,lip=1.534,depth=2.187
const run=start+d*n,head=grade+18*.3048,ridge=11.046,middle=W/2
const tread=k=>lip+k*.276
export function zionHeight(x,z){
 const f=q0(null)
 let u=(x-X)*f.u+(z-Z)*f.v,v=-(x-X)*f.v+(z-Z)*f.u
 if(u< -3.917||u>15.809||v>2.365||v< -D-1.61)return null
 if(u<0||u>W||v>=run)return grade
 const i=max(0,floor((v-start)/d))
 if(abs(u-entry)>tread(i))return grade
 return v>=-depth?grade+h*(n-i):null
}

function fence(g,q,x,z,a,b,r){
 const [X,,Z]=q.p(x,0,z),[U,,V]=q.p(a,0,b)
 g.wall(X,Z,U,V,r)
}
export function zionWalls(g){
 const q=q0(null)
 const u=entry-lip,v=entry+lip
 // One notched footprint leaves the stair and the covered landing free.
 const p=[]
 for(let [x,z]of [[0,0],[u,0],[u,-depth],[v,-depth],[v,0],[W,0],[W,-D],[0,-D]]){
  let [a,,b]=q.p(x,0,z)
  p.push(a,b)
 }
 g.poly(p,.067)
 for(let s of [-1,1]){
  fence(g,q,entry+s*lip,0,entry+s*(tread(4)+.131),run+.066,.039)
 }
 g.rect(q,10.213,.815,1.191,.451,.064)
 g.rect(q,7.733,.539,1.937,.846,.046)
 g.rect(q,1.965,-D-.517,1.467,.893,.066)
 for(let x of [-.578,W+.579])g.rect(q,x,-11.242,1.046,4.866,.033)
 fence(g,q,W+3.611,-D-.434,W+3.611,1.818,.047)
}

function outline(q,x,y,w,t,z,color=rose,th=.066){
 for(let s of [-1,1]){
  q.box(x+w*s*.5,y+t/2,z,th,t+.061,th*1.49,color,M.PLANK)
  q.box(x,y+(s<0?0:t),z,w+.043,th,th*1.58,color,M.PLANK)
 }
}

// Segmental arches struck from their actual chord, with a continuous
// soffit down both jambs and a choice of reveal depth.
function arc(q,w,y,r,deep,l,glazed){
 const a=w*.5,R=(a*a+r*r)/(2*r),m=l===2?32:l?18:10,T=y+r-R
 const top=x=>T+sqrt(max(0,R*R-x*x))
 const b=glazed?1.402:porch
 for(let s of [-1,1]){
  const v=q.sub(s*a,-deep/2,s*pi/2)
  v.front(0,(b+y)/2,0,deep,y-b,face,M.STUCCO,null,[.657,.786,.89,.738])
 }
 const p=(u,v)=>q.p(u,top(u),v)
 for(let i=0;i<m;i++){
  let x=(i/m-.5)*w,u=((i+1)/m-.5)*w
  let Y=top(x),V=top(u)
  q.b.quad(p(x,0),p(u,0),q.p(u,head,0),q.p(x,head,0),face,M.STUCCO,
   undefined,[x/2.4,Y/2.4,u/2.4,head/2.4],[.919,.919,.985,.985])
  q.b.quad(p(x,-deep),p(u,-deep),p(u,0),p(x,0),face,M.STUCCO,undefined,null,[.657,.657,.933,.933])
  if(glazed){
   q.b.tri(q.p(0,y,-deep),p(u,-deep),p(x,-deep),0x915728,M.GLASS,undefined,triangleUV)
   q.beam([x,Y,-.019],[u,V,-.019],.065,.143,rose,M.PLANK)
   if(l)q.pipe([x,Y+.021,.062],[u,V+.021,.062],.013,peach,M.PLANK,.013,5)
  }
 }
 if(glazed)return top
}

// Lead cames of two distinct patterns. The tall glass is rectangular
// with small diamonds in the fan. The glass above it is a rosette.
function leaded(q,w,b,t,l,small=false){
 const cols=small?6:16,R=rng(t+w)
 const hi=t-b,d=w/cols
 const rows=small?5:7
 if(l<2)q.front(0,(b+t)*.5,0,w,hi,0x834422,M.GLASS,glassUV)
 else for(let i=0;i<cols;i++){
  const x=(i+.5)*d-w/2
  for(let j=0;j<rows;j++){
   const h=hi/rows
   let color=tint((i%4===0||j===rows-1)?0x825533:0x8d572d,R.b(.928,1.082))
   q.front(x,b+(j+.5)*h,0,d,h,color,M.GLASS,glassUV)
  }
 }
 outline(q,0,b,w,hi,.031,rose,small?.049:.076)
 if(!l)return
 for(let i=1;i<cols;i++){
  if(l===1&&i%4)continue
  const bold=i%4===0&&!small
  q.front(i*d-w/2,(b+t)/2,bold?.046:.021,bold?.029:.011,hi,lead,M.METAL)
 }
 for(let j=1;j<rows;j++){
  if(l===1&&j%3)continue
  q.front(0,b+hi*j/rows,.03,w,j%3?.013:.024,lead,M.METAL)
 }
}
function fan(q,l){
 const w=3.178,a=w/2,y=3.383,b=1.402,g=.088
 let top=arc(q,w,y,.991,g,l,true)
 q.sub(0,-g/2).flat(0,b,.004,w,g+.049,rose,M.PLANK)
 leaded(q.sub(0,-g),w,b,y,l)
 if(!l)return
 q.box(0,y,.004,w+.017,.098,.058,peach,M.PLANK)
 q.pipe([0,y,.009],[0,top(0),.009],.022,rose,M.PLANK)
 if(l!==2)return
 // Clip both sets of oblique bars to the segment.
 for(let s of [-1,1]){
  let slope=1.431*s
  for(let j=-10;j<=10;j++){
   const x0=j*.236
   let lo=y,hi=top(0)
   const ok=k=>{let u=x0+(k-y)/slope;return abs(u)<a&&k<top(u)}
   if(!ok(y))continue
   for(let k=0;k<11;k++){let t=(lo+hi)/2;if(ok(t))lo=t;else hi=t}
   q.pipe([x0,y,-.052],[x0+(lo-y)/slope,lo,-.052],.007,lead,M.METAL,.007,5)
  }
 }
}
function trefoil(q,l){
 const a=1.939,b=6.031,t=7.929,h=t-b,z=.018
 const P=(x,y,d)=>q.p(x,y,d)
 q.b.tri(P(-a,b,z),P(a,b,z),P(0,t,z),0x4f3828,M.GLASS,undefined,triangleUV)
 for(let s of [-1,1]){
  q.beam([s*a,b,.033],[0,t,.033],.072,.11,rose,M.PLANK)
  if(l)q.beam([s*(a-.082),b+.017,.061],[0,t-.073,.061],.029,.034,umber,M.PLANK)
 }
 q.box(0,b,.04,2*a+.074,.076,.138,rose,M.PLANK)
 if(!l)return
 q.box(0,b+h*.501,.053,.029,h,.025,lead,M.METAL)
 q.box(0,b-.047,.044,2*a+.106,.034,.141,peach,M.PLANK)
 const R=.636,Y=b+.731
 // Clip every point of the ornament to the actual triangular opening.
 const fit=(x,y)=>y>=b+.026&&abs(x)<a*(t-.026-y)/h
 const line=(x,y,u,v,r=.0084)=>{
  if(!fit(x,y)||!fit(u,v))return
  q.pipe([x,y,.053],[u,v,.053],r,lead,M.METAL,r,5)
 }
 function curve(x,y,r,u,v,n=18,ell=1){
  for(let i=0;i<n;i++){
   const a=u+(v-u)*i/n,k=u+(v-u)*(i+1)/n
   line(x+cos(a)*r,y+sin(a)*r*ell,x+cos(k)*r,y+sin(k)*r*ell)
  }
 }
 for(let r of [R,R+.066]){
  if(r>R&&l<2)continue
  curve(0,Y,r,0,2*pi,l===2?40:20)
 }
 if(l<2)return
 // Four pairs of bent leaves around the vertical tie.
 for(let i=0;i<4;i++){
  const a=(i+.5)*pi/2,dx=cos(a),dy=sin(a)
  for(let s of [-1,1]){
   let x=0,y=Y
   for(let j=1;j<=14;j++){
    let v=j/14,k=R*v,d=.129*sin(pi*v)*s
    let u=dx*k+dy*d,w=Y+dy*k-dx*d
    line(x,y,u,w)
    x=u;y=w
   }
  }
  line(R*dx,Y+R*dy,(R+.066)*dx,Y+(R+.066)*dy)
 }
 for(let s of [-1,1]){
  line(.536*s,b+.259,.672*s,b+.03)
  line(s*.793,b+.037,1.546*s,b+.31)
  line(s*.712,b+.637,s*.921,b+.948)
  line(0,b+.164,s*.602,b+.033)
  line(0,b+.164,s*.357,b+.164)
  for(let r of [.321,.382])curve(.999*s,b+.265,r,-pi*.5,pi*1.5,39,.818)
 }
}
// Entrance rails continue down the stair cheeks. Five treads flare
// toward the street like the cast concrete steps in the survey.
function stair(q,l){
 for(let i=0;i<n;i++){
  const y=porch-h*i,z=start+(i+.5)*d
  const w=2*tread(i)
  q.box(0,(y+grade)/2-.009,z,w,y-grade+.018,d,0x8c8c89,M.CONCRETE,29)
  if(l)q.box(0,y-.021,z+d/2,w+.023,.037,.036,ash,M.STONE,13)
 }
 q.box(0,porch/2,(start-depth)*.5,lip*2,porch,start+depth,ash,M.CONCRETE,17)
 if(!l)return
 for(let s of [-1,1]){
  const a=[s*1.484,porch+.876,.016],b=[s*2.773,grade+.908,run+.082]
  q.pipe(a,b,.023,iron,M.METAL,.023,10)
  q.box(a[0],a[1],.003,.086,.083,.082,ironEdge,M.METAL)
  for(let t of [.544,1]){
   const u=a[0]+(b[0]-a[0])*t,z=a[2]+(b[2]-a[2])*t,y=a[1]+(b[1]-a[1])*t
   q.pole(u,z,grade,y-grade,.021,iron,M.METAL,.021,9)
   q.pole(u,z,t===1?grade:porch-h*2,.024,.057,ironEdge,M.METAL,.044,9)
  }
 }
}
function vestibule(q,l){
 arc(q,2*lip,3.388,.986,depth,l,false)
 stair(q,l)
 const t=q.sub(0,-depth)
 t.front(0,(head+porch)*.5,0,lip*2+.023,head-porch,0xdfceaf,M.STUCCO,null,[.67,.714,.654,.619])
 t.box(0,4.198,.858,2*lip,.079,depth-.316,0xd0be9e,M.STUCCO)
 t.box(0,porch+.056,.054,2*lip,.122,.111,0xad9073,M.STONE)
 t.box(1.028,2.034,.057,.979,2.213,.123,umber,M.PLANK)
 t.front(1.028,2.123,.121,.862,2.035,iron,M.STAINED)
 t.front(1.031,2.249,.134,.731,1.673,0x49392c,M.GLASS)
 let v=t.sub(-lip+.015,.994,-pi/2)
 v.front(0,2.198,0,1.651,2.316,iron,M.PLANK)
 outline(v,0,1.048,1.676,2.323,.084,rose)
 for(let s of [-1,1]){
  v.front(s*.396,2.254,.026,.706,1.896,0x513e2a,M.GLASS)
  if(l)v.pole(s*.116,.114,1.828,.55,.019,bronze,M.METAL)
 }
 v.box(0,2.123,.047,.048,2.237,.114,iron,M.PLANK)
 if(!l)return
 t.pole(0,.831,3.753,.445,.011,iron,M.METAL)
 t.pole(0,.831,3.776,.091,.189,iron,M.METAL,.046,12)
 t.ball(0,3.747,.831,.179,0xffe8ac,M.GLOW,.124,.179,14)
 t.box(.72,2.046,.227,.081,.182,.08,bronze,M.METAL)
 t.pole(.72,.302,1.932,.251,.016,0xca9e6a,M.METAL)
 t.box(-.229,porch+.012,.339,.902,.028,.455,0x4d4136,M.FABRIC)
 t.box(.446,2.139,.088,.132,.233,.079,iron,M.METAL)
 t.front(.444,2.168,.132,.093,.054,0x56737b,M.GLOW)
 if(l===2)for(let i=0;i<4;i++)t.front(.441,2.041+i*.022,.132,.084,.011,ash,M.METAL)
}

function plaque(q,l){
 letters(q,1.125,3.431,.043,.521,.359,'819',iron,'Narrow',680,19)
 if(!l)return
 const v=q.sub(1.059,.044,0,2.037)
 v.box(0,0,0,.463,.671,.064,0x44362b,M.METAL)
 for(let s of [-1,1]){
  v.box(s*.216,0,.037,.012,.639,.006,bronze,M.METAL)
  v.box(0,s*.319,.037,.429,.011,.008,bronze,M.METAL)
  for(let k of [-1,1])v.disk(.188*s,.279*k,.04,.013,.013,0xc8ab71,M.METAL,7)
 }
 sign(v,0,.197,.046,.378,.089,'A.M.E. ZION',0xd4ac72,'Serif',640,1)
 sign(v,0,.12,.046,.241,.056,'1925',0xd4ac72,'Serif',682,9)
 if(l===2)for(let j=0;j<12;j++)v.front(0,.059-j*.024,.047,j===11?.184:.343,.008,0xa68b61,M.METAL)
}

function facade(q,l){
 const x=7.447,r=1.589
 for(let [a,b,y]of [[0,entry-lip,head],[entry+lip,x-r,head],[x-r,x+r,1.402],[x+r,W,head]]){
  wall(q,a,b,.018,.747,base)
  wall(q,a,b,.747,y,face)
  if(l)q.box((a+b)*.5,.749,.003,b-a,.021,.041,0xc0a883,M.STUCCO)
 }
 q.b.tri(q.p(0,head,0),q.p(W,head,0),q.p(middle,ridge,0),face,M.STUCCO)
 vestibule(q.sub(entry,0),l)
 fan(q.sub(x,0),l)
 trefoil(q.sub(middle,0),l)
 plaque(q,l)
}

function belfry(q,l){
 const w=2.629,k=w/2,cap=8.831,t=11.459,r=1.657
 q.box(0,(cap+head)/2-.027,0,w,cap-head+.054,w,face,M.STUCCO,15)
 const v=q.sub(-k,0,pi/2)
 for(let [y,d,h]of [[6.547,1.487,1.364],[8.216,.579,.466]]){
  v.front(0,y,.016,d,h,0x3e3027)
  outline(v,0,y-h/2,d,h,.041,rose,.069)
  if(l)for(let u=y-h/2+.061;u<y+h/2;u+=.089){
   v.box(0,u,.057,d,.044,.055,umber,M.PLANK)
   if(l===2)v.front(0,u+.021,.093,d,.012,peach,M.PLANK)
  }
 }
 for(let i=0;i<4;i++){
  const f=q.sub(0,0,pi*i*.5)
  f.b.tri(f.p(-r,cap,r),f.p(r,cap,r),f.p(0,t,0),0x646462,M.SHAKE,undefined,[0,0,1.868,0,.934,1.859])
  f.pipe([r,cap,r],[0,t,0],.045,0x595654,M.SLATE,.056,7)
  f.box(0,cap-.029,r-.033,r*2,.104,.107,rose,M.PLANK)
  if(l)f.box(0,cap+.027,r-.009,r*2+.018,.038,.061,umber,M.METAL)
 }
 q.box(0,cap-.137,0,2*r-.117,.124,2*r-.117,0xb68663,M.PLANK)
 q.box(0,cap-.214,0,w+.189,.047,w+.189,umber,M.PLANK)
 q.box(0,cap-.261,0,w+.143,.051,w+.143,peach,M.PLANK)
}

function roofs(f,l){
 const r=middle+.316,y=head-.29,z=.342,d= D+z+.28
 const q=f.sub(middle,0),V=ridge+.041
 for(let s of [-1,1]){
  const front=s>0?z:z-d,back=s>0?z-d:z
  q.b.quad(q.p(0,V,front),q.p(s*r,y,front),q.p(s*r,y,back),q.p(0,V,back),0x6e6860,M.SHAKE,
    undefined,[0,0,d/2.516,4.322])
  q.box(s*(r-.179),y-.019,z-d/2,.343,.164,d,0xb8936a,M.PLANK)
  q.box(s*r,y-.016,z-d/2,.083,.16,d,rose,M.PLANK)
  for(let v of [front,back]){
   q.beam([s*r,y+.019,v],[0,V+.018,v],.183,.141,rose,M.PLANK)
   q.beam([s*(r-.214),y+.041,v*.998-.089],[0,V-.171,v*.998-.089],.071,.074,umber,M.PLANK)
   if(l){
    q.beam([s*r,y+.074,v+.033],[0,V+.077,v+.033],.038,.117,peach,M.PLANK)
    q.beam([s*(r-.088),y+.026,v],[0,V-.067,v],.041,.169,0xab654f,M.PLANK)
   }
  }
  if(l){
   q.box(s*(r-.077),y-.098,z-d/2,.092,.094,d,umber,M.PLANK)
   q.box(s*(r-.151),y-.157,z-d/2,.141,.041,d,peach,M.PLANK)
   q.box(s*r,y+.094,z-d/2,.164,.106,d,0x785548,M.METAL)
   {
    const dx=-.279,w=.997
    q.box(s*(r+dx),y+.039,z-.128,w,.091,.652,rose,M.PLANK)
    q.box(s*(r+dx),y+.106,z-.133,w+.048,.053,.694,umber,M.METAL)
   }
  }
 }
 q.pipe([0,V,z],[0,V,z-d],.081,0x5a534d,M.SLATE,.081,8)
 // The central glazed strip is also visible in the 2025 county imagery.
 if(l)for(let s of [-1,1]){
  const a=s*1.128,v=V-.991,x=-7.166,k=x-3.404
  q.b.quad(q.p(0,V+.174,s>0?x:k),q.p(a,v,s>0?x:k),q.p(a,v,s>0?k:x),q.p(0,V+.174,s>0?k:x),0x899394,M.GLASS)
  q.box(a,v-.042,(x+k)/2,.11,.221,x-k,0x8b837a,M.METAL)
  for(let z=k;z<=x+.001;z+=.851)q.beam([a,v+.014,z],[0,V+.177,z],.065,.068,ash,M.METAL)
 }
 belfry(f.sub(1.332,-1.389),l)
}

function flank(q,l,right){
 const slot=(u,w,b,t)=>{let x=right?u:D-u;return [x-w/2,x+w/2,b,t,.139]}
 const cas=[slot(1.608,1.079,right?2.021:.156,right?3.064:2.308),
   ...[5.574,9.686,13.768].map(u=>slot(u,1.314,2.021,4.158))]
 if(!right)cas.reverse()
 const bays=openings(q,D,0,head,face,M.STUCCO,cas)
 for(let [i,v]of bays.entries()){
  if(!right&&i===3){
   v.box(0,1.235,0,1.074,2.145,.102,0x6d4731,M.PLANK)
   v.front(0,1.254,.062,.937,1.952,0x3c3936,M.GLASS)
   if(l){
    for(let j=0;j<3;j++)v.box(0,.757+.492*j,.085,.964,.051,.049,rose,M.PLANK)
    v.box(0,1.254,.082,.042,1.978,.053,rose,M.PLANK)
   }
   if(l)v.pole(.433,.144,1.062,.613,.026,bronze,M.METAL)
   continue
  }
  leaded(v,v.w,v.s,v.h,l,true)
  v.box(0,(v.h+v.s)/2,.061,v.w,.084,.083,rose,M.PLANK)
 }
 for(let [u,v]of right?[[0,D]]:[[0,D-2.125],[D-.811,D]]){
  q.front((u+v)/2,.397,.006,v-u,.688,base,M.STUCCO)
  q.box((u+v)/2,.762,.007,v-u,.048,.039,0xc0a883,M.STUCCO)
 }
 if(!l)return
 const x=right?4.123:D-4.123
 q.front(x,4.755,.017,.305,.346,iron)
 for(let i=0;i<6;i++)q.front(x,4.621+.052*i,.038,.302,.016,bronze,M.METAL)
 for(let x of [5.027,13.563]){
  q.front(x,.435,.027,1.093,.419,iron)
  for(let i=0;i<17;i++)q.front(x-.485+.061*i,.038+.394,.033,.024,.387,ironEdge,M.METAL)
 }
 for(let x of [right?.092:D-.093,right?D-.088:.063]){
  q.pole(x,.044,.16,5.141,.046,flax,M.METAL)
  q.pipe([x,5.03,.046],[x,5.33,.315],.049,flax,M.METAL)
  for(let y of [.428,2.143,4.823])q.pole(x,.044,y,.033,.062,base,M.METAL)
 }
 const v=q.sub(right?11.241:D-11.241,.587)
 v.box(0,.145,0,4.816,.093,1.076,ash,M.STONE)
 v.flat(0,.196,0,4.726,.975,0x403d34,M.CONCRETE)
 v.box(0,.742,.469,4.861,.059,.054,iron,M.METAL)
 v.box(0,1.24,.469,4.861,.068,.067,iron,M.METAL)
 for(let i=0;i<=35;i++){
  let x=(i/35-.5)*4.789
  const w=i%7===0?.047:.019
  v.pole(x,.463,.189,1.045,w,iron,M.METAL,w,5)
 }
 for(let s of [-1,1])v.box(s*2.404,1.24,.04,.047,.061,.923,iron,M.METAL)
}
function rear(q,l){
 // A3.01 calls for four bronze-clad wood windows aligned with the
 // main sash heads. The center spacings are 6 ft, 11 ft 8 in and 6 ft.
 const centers=[-142,-70,70,142].map(t=>middle+t*.0254)
 const a=openings(q,W,0,head,face,M.STUCCO,centers.map(x=>[x-.381,x+.381,2.0244,4.158,.141]))
 for(let v of a){
  v.front(0,3.091,0,.762,2.134,0x847b6b,M.GLASS)
  outline(v,0,2.0244,.762,2.1336,.03,umber,.061)
  v.box(0,1.992,.046,.881,.057,.299,base,M.STONE)
 }
 q.b.tri(q.p(0,head,0),q.p(W,head,0),q.p(middle,ridge,0),face,M.STUCCO)
 if(!l)return
 q.box(W-1.965,.674,.517,1.467,.948,.893,0xa49e8f,M.METAL)
 q.box(W-1.965,1.127,.517,1.498,.076,.936,ash,M.METAL)
 for(let j=0;j<13;j++)q.front(W-1.965,.406+j*.05,.979,1.281,.028,iron,M.METAL)
 for(let [x,y]of [[6.7,1.462],[7.237,1.311],[.433,2.237]]){
  q.box(x,y,.141,.46,.67,.285,flax,M.METAL)
  q.pole(x,.081,.146,y,.027,ash,M.METAL)
 }
}
function grounds(f,l){
 const v=f.sub(10.213,.815)
 v.box(0,.306,0,1.182,.337,.423,0x837c6e,M.STONE)
 v.box(0,.806,0,1.166,.677,.397,0xe5e0cd,M.PLANK)
 v.box(0,.889,0,1.197,.026,.412,ash,M.STONE)
 for(let i=0;i<8;i++){
  const x=(i/7-.5)*1.018
  v.box(x,1.134+.052*cos(x*pi),0,.145,.063,.404,0xe7e2d5,M.STONE)
 }
 sign(v,0,1.002,.211,.898,.137,'819 RAMONA',iron,'Serif',650,6)
 f.flat(W/2-1.746,grade,1.143,W+4.113,2.372,0xc4b9aa,M.CONCRETE)
 f.flat(-1.946,grade,-D/2,3.896,D,0xd8cab5,M.AGGREGATE)
 f.flat(W+1.839,grade,-D/2,3.673,D,0xc9b799,M.CONCRETE)
 f.flat(W/2,grade,-D-.991,W+6.57,2.033,0xc1b6a6,M.AGGREGATE)
 f.flat(8.796,grade+.014,.731,4.127,1.544,0x88603b,M.SOIL)
 if(!l)return
 let r=rng(51714)
 for(let i=0;i<10;i++){
  const z=i%2?.426:1.073,x=6.953+floor(i/2)*.513
  bush(f,x,.166,z,.382,r.b(.303,.531),r.pick([0x5a763d,0x587143,0x60734a]),r,l)
 }
 for(let i=0;i<16;i++)tuft(f,7.01+r()*3.76,.172,1.324+r()*.27,.14,r.b(.152,.336),0x797c4a,r)
 let v0=f.sub(W+3.611,1.831,-pi/2)
 for(let i=0;i<8;i++)v0.box(i*2.197,.671,0,.115,1.056,.116,face,M.PLANK)
 for(let y of [.435,.879])v0.box(7.72,y,-.022,15.492,.076,.061,0xd5d1c2,M.PLANK)
 const white=0xe6e3d6
 for(let i=0;i<104;i++){
  let x=.151*i
  v0.box(x,.663,.047,.132,.908,.053,white,M.PLANK)
  if(l===2)v0.b.tri(v0.p(x-.066,1.116,.073),v0.p(x+.066,1.116,.073),v0.p(x,1.186,.073),white,M.PLANK)
 }
}

export function ramona819(b,rec,l){
 const q=q0(b)
 grounds(q,l)
 facade(q,l)
 flank(q.sub(0,-D,pi/2),l,false)
 flank(q.sub(W,0,-pi/2),l,true)
 rear(q.sub(W,-D,pi),l)
 roofs(q,l)
}

