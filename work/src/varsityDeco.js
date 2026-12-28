// Four faces of the late-1920s theatre's projecting marquee. A pair of
// illuminated changeboards meet at the center seam, under the metal and
// tubing. The outer end boards return steeply to the plaster facade.
import {pi,M,sin,cos,tint,atan2,hypot,abs,max} from './palette.js'
import {sign} from './atlas.js'

const wine=0x912637,enamel=0xedebe0,cream=0xfffbec,caseRed=0xad3540
const metal=M.METAL,ropeRed=0xce363a,rose=0xeb7a79,black=0x262124
const sides=[-1,1],front=3.032,corner=3.431,returnZ=2.162,end=4.426
const faces=[[-end,.025],[-corner,returnZ],[0,front],[corner,returnZ],[end,.025]]
// One centerline per stroke. Each letter has metal returns, a shallow
// ivory face and a second insulated run on the face for the glass.
const type=[
 [.391,[[[0,1],[.488,0],[.534,0],[1,1]]]],
 [.396,[[[0,0],[.479,1],[.519,1],[1,0]],[[.212,.289],[.793,.289]]]],
 [.373,[[[.028,0],[.028,1],[.579,1],[.771,.971],[.906,.895],[.96,.812],[.96,.711],[.906,.616],[.797,.557],[.613,.52],[.155,.52]],[[.53,.492],[1,0]]]],
 [.329,[[[.987,.916],[.844,.975],[.657,1.018],[.362,1.018],[.143,.956],[.042,.874],[.029,.746],[.076,.662],[.276,.571],[.777,.45],[.966,.358],[1,.25],[.976,.143],[.872,.047],[.664,-.009],[.396,-.021],[.18,.017],[0,.084]]]],
 [.093,[[[.5,0],[.5,1]]]],
 [.374,[[[.501,0],[.501,.969]],[[0,1],[1,1]]]],
 [.373,[[[0,1],[.492,.508],[1,1]],[[.49,.521],[.49,0]]]]
]
function stroke(q,path,w,z,Z,col){
 // Mitered bends keep the angled type clean from directly below.
 const normal=(a,b)=>{
  const x=b[0]-a[0],y=b[1]-a[1],h=hypot(x,y)
  return[-y/h,x/h]
 }
 const edges=path.map(([x,y],i)=>{
  let [u,v]=normal(path[max(i-1,0)],path[max(i,1)])
  if(i===path.length-1||i===0)return s=>[x+s*u*w,y+s*v*w]
  const [U,V]=normal(path[i],path[i+1]),k=w/max(.707,1+u*U+v*V)
  return s=>[x+s*(u+U)*k,y+s*(v+V)*k]
 })
 const p=(i,s,d)=>q.p(...edges[i](s),d)
 for(let i=1;i<path.length;i++){
  q.b.quad(p(i-1,-1,Z),p(i,-1,Z),p(i,1,Z),p(i-1,1,Z),col,metal)
  for(let s of sides)q.b.quad(p(i-1,s,z),p(i,s,z),p(i,s,Z),p(i-1,s,Z),tint(col,.78),metal)
 }
 for(let i of [0,path.length-1])q.b.quad(p(i,-1,z),p(i,1,z),p(i,1,Z),p(i,-1,Z),col,metal)
}
function title(q,l,w){
 if(!l){sign(q,0,5.502,.084,w,.706,'VARSITY',cream,'Sans',800,4,true,true);return}
 const space=(w-type.reduce((a,[v])=>a+v,0))/(type.length-1)
 let x=-w/2
 for(const [W,pts]of type){
  for(let [k,path]of pts.entries()){
   const y=5.245,H=.504,a=path.map(([u,v])=>[x+W*u,y+H*v])
   const z=.141+k*.003
   stroke(q,a,.054,.013,z,enamel)
   if(l===2){
    for(let i=1;i<a.length;i++){
     const [u,v]=a[i-1],[U,V]=a[i]
     q.pipe([u,v,z+.035],[U,V,z+.035],.009,0xffedcd,M.GLOW,.009,5,false)
     if(i===1||i===a.length-1||hypot(U-u,V-v)>.207)q.pipe([U,V,z-.006],[U,V,z+.037],.012,0x5e554b,metal,.009,5)
    }
   }
  }
  if(l===2)for(let s of sides)q.disk(x+W*.5,5.491+.314*s,.037,.014,.014,black,metal,7)
  x+=W+space
 }
}
function tubing(q,l,line,z,col=ropeRed,r=.012){
 for(let j=1;j<line.length;j++){
  const p=line[j-1],P=line[j]
  q.pipe([...p,z],[...P,z],r,col,metal,r,l===2?6:4,false)
 }
 if(l===2)for(let p of [line[0],line[line.length-1]])q.pipe([...p,z-.049],[...p,z],.013,0x563d34,metal,.009,5)
}
function finial(q,l,b=.404){
 const y=5.878
 // Three stepped registers enclose the vertical neon tubes. Corners
 // and center seam have a slightly different overhang.
 for(let i=0;i<3;i++){
  const w=b*(1-i*.227),h=1.092+i*.081,c=i===1?0xe4cec3:i?caseRed:enamel
  q.box(0,y+.035*i,.063+.017*i,w,h,.144+.037*i,c,metal)
  q.disk(0,y+.035*i+h/2,.141+.036*i,w*.5,.083,c,metal,10)
  if(l&&i===2)q.disk(0,y-.491,.216,w*.501,.046,c,metal,10)
 }
 if(l)for(let j=-2;j<=2;j++){
  const x=j*b*.181,h=.681-abs(j)*.077,a=j%2?4:2
  const u=j>0?1:-1
  tubing(q,l,[[x-u*.013,y-h+.026],[x,y-h],[x+u*.014,y-h+.022],[x+u*.014,y+h-.02],[x,y+h],[x-u*.013,y+h-.013]],.239-.011*a+.006*(j===0),j%2?rose:cream,.012)
 }
}
function fan(q,l,w){
 // Concentric red and ivory radiator scales above the lettering.
 const y=5.971
 for(let i=0;i<4;i++){
  const r=.537-.115*i,h=.45-.091*i
  q.ring(0,y,.062+i*.009,r-.126,h-.116,.128,i%2?caseRed:enamel,metal,18)
  if(!i){
   const n=l===2?20:10,p=(j,z)=>q.p(r*cos(pi*j/n),y+h*sin(pi*j/n),z)
   for(let j=0;j<n;j++)q.b.quad(p(j,-.051),p(j,.051),p(j+1,.051),p(j+1,-.051),enamel,metal)
  }
  if(l){
   const n=l===2?14:8
   tubing(q,l,Array.from({length:n+1},(_,j)=>[(r-.054)*cos(pi*j/n),y+(h-.049)*sin(pi*j/n)]),.134+i*.009,i%2?cream:ropeRed)
  }
 }
 for(let s of sides){
  const x=s*w/2
  for(let i=0;i<3;i++){
   const u=abs(x)-.293*i-.011
   q.box(s*u*.5,5.929+i*.062,-.015,u-.007,.102,.126,enamel,metal)
  }
  if(l)tubing(q,l,[[x*.235,6.03],[x*.66,6.03],[x*.735,5.983],[x*.951,5.983]],.09)
 }
}
function face(q,l,w,main,index){
 const W=w*.5
 // The ridges catching the movable black letter cards are distinct
 // from the fine red glass path on each projecting white band.
 q.box(0,4.699,-.11,w+.009,2.275,.206,0xe0d8c8,metal)
 q.front(0,4.417,.004,w-.113,1.299,0xf2ebd9,metal)
 if(l)for(let i=0;i<=16;i++){
  const y=3.833+i*.073
  q.box(0,y,.011,w-.151,.013,.026,0xc2bfb3,metal,17)
 }
 const d=.03+index*.0002
 for(let s of sides){
  q.box(s*(W-.042),4.431,.032,.083,1.391,.097,enamel,metal)
  q.box(s*(W-.016),5.56,.012,.183,.813,.104,cream,metal)
 }
 for(const [y,h,c]of [[3.639,.221,enamel],[3.778,.056,cream],[5.091,.167,enamel],[5.864,.111,cream]]){
  q.box(0,y,.049,w+.007,h,.132,c,metal)
  if(l&&y>4)tubing(q,l,[[-W,y],[W,y]],.146,ropeRed,.013)
 }
 if(l){
  const N=main?4:3
  for(let i=0;i<N;i++){
   const a=-W+i*w/N,g=w/N
   const row=[0,.312,.384,.674,.746,1]
   for(let j of [0,1])tubing(q,l,row.map((t,k)=>[a+g*t,3.58+j*.104+(k===2||k===3?.048:0)]),.151)
  }
 }
 if(main){
  q.front(0,5.503,.023,w-.338,.696,wine,metal)
  title(q,l,w-.603)
  fan(q,l,w)
  // Last photographed changeboard before the September move to 525.
  for(const [i,t]of ['BLUE BOTTLE COFFEE','MOVING ACROSS THE STREET','JOIN US IN FALL'].entries()){
   sign(q,0,4.662-i*.224,d+.005,w*[.592,.805,.463][i],.173,t,black,'Sans',800,12,false,true)
  }
 }else if(l){
  q.front(0,5.487,.029,w-.141,.654,enamel,metal)
  for(let i=0;i<4;i++)tubing(q,l,[[-W+.032,5.237+i*.156],[W-.032,5.237+i*.156]],.097,i%2?cream:ropeRed)
 }
}
export function marquee(f,l){
 // The angled facets and bulb pattern wrap around to the ticket wall.
 const p=(x,z,h)=>f.p(x,h,z)
 for(let i=0;i<4;i++){
  const [x,z]=faces[i],[X,Z]=faces[i+1]
  const w=hypot(X-x,Z-z),a=atan2(Z-z,X-x)
  const q=f.sub((x+X)/2,(z+Z)/2,a)
  const h=3.509
  f.b.tri(p(x,z,h),p(X,Z,h),p(0,-.029,h),enamel,metal,[0,-1,0])
  f.b.tri(p(X,Z,5.192),p(x,z,5.192),p(0,-.041,5.192),0x807c75,metal,[0,1,0])
  face(q,l,w,i===1||i===2,i)
  if(i>0){
   const [u,v]=faces[i-1]
   finial(f.sub(x,z,(a+atan2(z-v,x-u))*.5),l,i===2?.546:.464)
  }
 }
 for(let s of sides){
  const q=f.sub(s*end,.043,-s*.51)
  finial(q,l,.332)
  f.beam([s*3.186,3.431,0],[s*3.186,3.431,1.712],.141,.136,0x655241,metal)
  for(let i=0;i<2;i++)f.pipe([s*(1.27+i*2.324),5.174,2.062-i*.419],[s*(1.265+i*2.31),8.496,.106],.021,0x766658,metal,.019,6)
 }
 if(!l)return
 // Human-scale details under the sign. Nearly flush white bulbs and
 // a small dark socket on a staggered rectilinear field.
 for(let i=-11;i<=11;i++){
  const x=i*.355,reach=abs(x)<corner?front-(front-returnZ)*abs(x)/corner:returnZ*(end-abs(x))/(end-corner)
  for(let j=0;j<8;j++){
   const z=.254+j*.354
   if(z>reach-.082)continue
   if(j>0&&z<reach-.472&&i%3&&j%3)continue
   if(l===2)f.pole(x,z,3.467,.043,.026,0x5e4f46,metal,.036,6,false)
   f.ball(x,3.455,z,.031,0xffe0a6,M.GLOW,.043,.031,5)
  }
 }
}
