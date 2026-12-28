// The terrace is outside the covered walk. The gap between the two
// rows leads back to the corner and continues around the host station.
import {M,sin,cos,pi,rng,tint,mix} from './palette.js'
import {arcadeGrade,village} from './villagePlan.js'
import {heaters,terraceLamps,stoneWalls} from './wildPlan.js'
import {cotton} from './wildBrush.js'
import {fern} from './wildGreens.js'

const black=0x32322f,soot=0x3f4040,dark=0x35383b,brass=0x7e6045
const teak=0xbb773c,canvas=0xe8e2ce,white=0xf0eee2
const wood=M.MAPLE,metal=M.METAL,stone=M.STONE

function stones(q,w,d,l,r){
 const c=0x8b7361
 q.box(0,.299,0,w,.599,d,c,stone)
 q.box(0,.612,0,w+.029,.052,d+.023,0x594a42,M.SLATE)
 if(!l)return
 for(let j=0;j<3;j++){
  let x=-w*.5
  while(x<w*.5-.035){
   const end=Math.min(x+r.b(.194,.472),w*.5)
   const a=r.pick([0x866552,0x564438,0x705345,0x705949,0x825039,0x83583e,0x725846])
   q.box((x+end)/2,.095+j*.193,0,end-x-.009,.184,d+r.b(.021,.068),a,M.SPLITFACE)
   x=end
  }
 }
 for(let j=0;j<Math.ceil(w/.45);j++){
  const k=w/Math.ceil(w/.45)
  q.box((j+.5)*k-w*.5,.631,0,k-.006,.055,d+.063,tint(0x534c45,r.b(.883,1.037)),M.SLATE)
 }
}
function herbBed(p,L,d,l,r){
 const n=Math.round(L*.819),w=L/n
 for(let i=0;i<n;i++){
  const q=p.sub(w*(i+.5)-L*.5,0)
  q.box(0,.377,0,w-.019,.749,d,white,M.STUCCO)
  q.box(0,.753,0,w-.006,.042,d+.021,0xfdf9ef,M.STUCCO)
  q.flat(0,.775,0,w-.073,d-.053,0x3f341d,M.SOIL)
  if(!l)continue
  const lush=i%3!==1
  for(let j=0;j<5;j++){
   const x=(j-2)*(w-.12)/5,t=q.sub(x,r.b(-.064,.088),r.b(-.78,1.05),.762)
   const c=r.pick(lush?[0x859322,0x59621b,0x758029,0x435a19]:[0x233f21,0x3f5725,0x425938])
   let s=r.b(.081,.177)*(lush?1:.626)
   t.ball(0,.092,0,.157,c,M.MATTE,s,.161,5)
   fern(t,l,r,r.b(.949,1.409),13,j%2===0)
   if(l===2&&j%3===0){
    for(let k=0;k<19;k++){
     const a=k*2.4,z=r.b(.075,.195),v=t.sub(z*sin(a),z*cos(a),a)
     v.b.tri(v.p(0,.041,0),v.p(-.032,.09,.039),v.p(.053,.296+.108*cos(7.83*k),.016),tint(c,r.b(1.021,1.322)))
    }
   }
  }
 }
}
function perimeter(f,l,r){
 for(let [i,[x,z,w,d]]of stoneWalls.entries()){
  const q=f.sub(x,z,d>w?pi/2:0),W=Math.max(w,d),D=Math.min(w,d)
  if(i===4||i===5)herbBed(q,W,D,l,r)
  else stones(q,W,D,l,r)
 }
}
function heat(p,l,on){
 // Ventilated dark steel base, long narrow stem and a pierced emitter
 // with its red core just visible under a spun canopy.
 p.pole(0,0,.008,.044,.184,dark,metal,.175,14)
 p.pole(0,0,.052,.496,.173,soot,metal,.161,14)
 p.pole(0,0,.548,.071,.163,dark,metal,.077,14)
 p.pole(0,0,.596,1.146,.033,dark,metal,.034,9)
 p.pole(0,0,1.629,.269,.074,soot,metal,.127,12)
 p.pole(0,0,1.898,.168,.117,on?0x822314:0x544f44,metal,.163,14)
 p.pole(0,0,2.086,.096,.422,0x52595b,metal,.242,17)
 p.pole(0,0,2.18,.034,.246,0x6d7471,metal,.116,16)
 p.pole(0,0,2.206,.023,.131,0x515554,metal,.059,15)
 p.pole(0,0,2.063,.025,.418,dark,metal,.425,17,false)
 if(!l)return
 p.pole(0,0,.604,.033,.069,0x555452,metal,.067,12)
 p.pole(0,0,1.21,.158,.0355,0xe1dbcc,M.MATTE,.0355,10,false)
 for(let i=0;i<7;i++){
  const u=1.9+i*.023,R=.122+i*.006
  p.pole(0,0,u,.008,R,dark,metal,R+.003,14,false)
 }
 for(let j=0;j<12;j++){
  const q=p.sub(0,0,j*pi/6)
  q.box(.174,.48,0,.009,.047,.031,0x232525,metal)
  q.pipe([.128,1.879,0],[.163,2.075,0],.004,soot,metal,.006,4)
  if(j%4)continue
  q.pipe([.042,1.398,0],[.243,2.067,0],.009,0x939080,metal,.009,5)
  q.pipe([.064,1.684,0],[.101,1.684,0],.018,black,metal,.015,6)
  q.ball(.113,1.684,0,.014,0xa4a7a3,metal,.016,.013,5)
 }
}
function cushion(p,k){
 // A shallow quilted panel. Pull the corners outward and soften the edge
 // where the insert compresses against the backrest.
 const [u,v,U,V]=cotton(k),n=5
 const point=(a,b)=>{
  let x=a/n-.5,y=b/n-.5
  const h=1-(x*x+y*y)*1.952
  return p.p(.466*x+.12*y,.462*y,.071*h+.013-.109*y)
 }
 for(let i=0;i<n;i++)for(let j=0;j<n;j++)p.b.quad(
  point(i,j),point(i+1,j),point(i+1,j+1),point(i,j+1),white,M.SIGN,null,
  [mix(u,U,i/n),mix(v,V,j/n),mix(u,U,(i+1)/n),mix(v,V,(j+1)/n)])
 p.box(0,-.002,-.033,.363,.416,.078,k?canvas:0x294956,M.FABRIC)
}
function cedar(q,w,l,r,k){
 q.box(0,.416,0,w,.089,.497,teak,wood)
 for(let s of [-1,1]){
  const p=q.sub(s*(w*.5-.147),0)
  for(let j of [-1,1])p.box(0,.21,j*.163,.093,.396,.086,teak,wood)
  p.beam([0,.089,-.14],[0,.887,-.312],.067,.052,teak,wood)
 }
 if(!l){q.box(0,.711,-.267,w,.415,.056,teak,wood);return}
 q.box(0,.238,-.159,w-.139,.064,.065,0x9a5e30,wood)
 for(let i=0;i<4;i++){
  const shade=tint(teak,r.b(.863,1.11))
  q.box(0,.516+i*.116,-.258-i*.016,w,.111,.046,shade,wood)
  q.box(0,.452,(i-1.5)*.124,w-.009,.023,.118,tint(shade,1.083),wood)
  if(l===2)for(let s of [-1,1])q.disk(s*(w*.5-.141),.524+i*.116,-.233-i*.016,.007,.007,brass,metal,5)
 }
 if(k>=0&&l===2)cushion(q.sub(w*.5-.24,-.159,-.091,.703),k)
}
function benches(f,l,r){
 const near=[[172.149,173.449,0],[173.925,176.736,-1],[177.161,179.357,-1],[180.104,180.971,1]]
 const far=[[171.135,173.86,0],[174.299,176.864,1],[177.335,179.927,-1],[180.224,180.979,-1]]
 for(let [j,list]of [near,far].entries())for(let [x,X,k]of list)
  cedar(f.sub((x+X)*.5,j?88.573:83.758,j?pi:0),X-x,l,r,k)
}
function walk(f,l,r){
 // The corner is just off square. End the stone paving within its curb.
 const z=83.108,Z=89.494,x=169.791,X=181.53,x2=170.783
 if(!l)return
 const n=13,w=(X-x2)/18
 for(let i=0;i<n;i++){
  const h=(Z-z)/n,t=z+h*(i+.5)
  for(let j=-1;j<18;j++){
   const u=x2+(j+.5)*w
   if(u<x||j<0&&t>87.192)continue
   f.flat(u,.008,t,w-.006,h-.007,tint(0x544c42,r.b(.814,1.117)),M.SLATE)
  }
 }
}

function lights(f,l){
 if(!l)return
 // Cross the open centre twice, with a separate strand along each side.
 const posts=terraceLamps.map(([x,z],i)=>{
  let h=[2.91,3.141,3.315,2.836][i]
  f.pole(x,z,.001,h,.029,black,metal,.022,7)
  f.pole(x,z,h-.047,.106,.031,black,metal,.029,7)
  f.pole(x,z,.007,.142,.056,black,metal,.043,8)
  return [x,h,z]
 })
 const wire=(A,B,sag,stretch=.947)=>{
  const n=Math.ceil(Math.hypot(A[0]-B[0],A[2]-B[2])/stretch)
  let prev=A
  for(let j=1;j<=n;j++){
   const t=j/n,a=A.map((v,i)=>mix(v,B[i],t)-(i===1?sag*t*(1-t)*4:0))
   f.pipe(prev,a,.005,0x2b2620,74,.005,4,false)
   if(j<n){
    const [x,y,z]=a
    f.pole(x,z,y-.078,.078,.018,dark,metal,.013,6)
    f.pole(x,z,y-.105,.026,.016,0xbaa67b,metal,.016,6)
    f.ball(x,y-.134,z,.028,0xffdbaa,73,.04,.03,6)
   }
   prev=a
  }
 }
 for(const [a,b,d]of [[0,3,.238],[3,2,.25],[1,2,.342],[1,0,.183],[1,3,.31],[2,0,.392]])
  wire(posts[a],posts[b],d)
 const tie=[174.554,3.461,91.506]
 wire(posts[2],tie,.217)
 wire(posts[1],tie,.15,.792)
 wire([172.131,2.686,81.355],posts[0],.198)
 wire([176.725,2.694,81.352],tie,.297)
 if(l===2)oak(f.sub(174.14,90.91))
}
function oak(q){
 // Sections through the instanced oak at the bend in the curb. Heights
 // include the trunk taper and vertical crown correction in the shader.
 const rings=[[.043,.097,.018,.47],[.172,1.265,.053,.378],[.331,2.484,.304,.373],
  [.423,3.498,.614,.348],[.946,4.455,.198,.303]]
 const n=191,r=rng(6879)
 let j=1,last
 for(let i=0;i<=n;i++){
  const y=.506+3.658*i/n
  while(j<rings.length-1&&rings[j][1]<y)j++
  const A=rings[j-1],B=rings[j],t=(y-A[1])/(B[1]-A[1])
  const a=i*2*pi*14/n,c=cos(a),s=sin(a),R=mix(A[3],B[3],t)
  const x=mix(A[0],B[0],t)+c*R,z=mix(A[2],B[2],t)+s*R,Y=y+.011*sin(a*.717)
  const p=[x,Y,z]
  if(last)q.pipe(last,p,.004,0x332a22,74,.004,4,false)
  last=p
  if(i%2===1)q.ball(x+.011*c,Y-.012,z+.011*s,.013,r.pick([0xffe3ae,0xffe6b1,0xffcb85]),73,.015,.013,5)
 }
}
export function wildPatio(b,l){
 const f=village(b,arcadeGrade),r=rng(1904)
 walk(f,l,r)
 perimeter(f,l,r)
 benches(f,l,r)
 for(let [i,[x,z]]of heaters.entries())heat(f.sub(x,z),l,i!==0&&i!==4)
 lights(f,l)
}
