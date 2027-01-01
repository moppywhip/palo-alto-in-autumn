// Oxford face of the former Stanford Terrace Inn. The fieldstone is
// the same at every distance. Close up the individual edges and offsets
// from the mortar bed catch the low afternoon sun.
import {M,abs,min,max,hypot,mix,tint,rng} from './palette.js'
import {clip} from './stoneCut.js'

const boards=[[2.477,5.886,1.645,.946],[4.42,5.886,1.619,.958],[4.418,3.579,1.644,1.079]]
export const door=2.263,width=1.342
const lintel=2.826,widthStone=14.206,low=1.634,high=6.5
const masonry=[0xd4c7b5,0xd8cebd,0xbdb3ac,0xccc7ba,0xd7c3b6,
 0x928176,0xb2a397,0xe3d9ca,0xe0d4be,0xc5b7a2,0xb49689]
const tan=0xb8aa87,seam=0x73675f
function pieces(){
 const r=rng(531),nx=76,ny=15
 const seeds=Array.from({length:ny},(_,j)=>Array.from({length:nx},(_,i)=>[
   (i+r.b(.048,.952))*2*widthStone/nx-widthStone,low+(j+r.b(.08,.92))*(high-low)/ny]))
 const rock=[]
 function split(pts,x,y,c,z){
  if(pts.length<3)return
  const a=pts.reduce((acc,t)=>acc+t[0],0)/pts.length,b=pts.reduce((acc,t)=>acc+t[1],0)/pts.length
  if(abs(a-x)+abs(b-y)>.725)return
  const ring=[]
  for(let [u,v]of pts){
   const prev=ring[ring.length-1]
   if(!prev||hypot(prev[0]-u,prev[1]-v)>.008)ring.push([u,v])
  }
  if(ring.length<3||hypot(ring[0][0]-ring.at(-1)[0],ring[0][1]-ring.at(-1)[1])<.007)return
  const area=ring.reduce((s,[u,v],j)=>{
   const [U,V]=ring[(j+1)%ring.length]
   return s+(u-a)*(V-b)-(v-b)*(U-a)
  },0)
  if(area<.003)return
  rock.push({a,b,c,z,ring})
 }
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
  const [x,y]=seeds[j][i]
  let p=[[-widthStone,low],[widthStone,low],[widthStone,high],[-widthStone,high]]
  for(let row=max(j-2,0);row<=min(j+2,ny-1);row++){
   for(let col=max(i-2,0);col<=min(i+2,nx-1);col++){
    if(row===j&&col===i)continue
    const [u,v]=seeds[row][col]
    p=clip(p,u-x,v-y,((u+x)*(u-x)+(v+y)*(v-y))*.5)
   }
  }
  const c=tint(r.pick(masonry),r.b(.925,1.089)),z=r.b(.039,.093)
  // Trim the stones to the jambs instead of covering the boarded
  // windows or bringing the door forward through a solid stone wall.
  let chunks=[p]
  for(let [u,v,w,h] of [...boards,[door,lintel*.5,width,lintel]]){
   if(abs(u-x)>w*.5+.62||abs(v-y)>h*.5+.62)continue
   const left=u-w*.5,right=u+w*.5,bottom=v-h*.5,top=v+h*.5
   const out=[]
   for(let q of chunks){
    if(!q.some(([X,Y])=>X>left&&X<right&&Y>bottom&&Y<top)){out.push(q);continue}
    const strip=clip(clip(q,1,0,right),-1,0,-left)
    out.push(clip(q,1,0,left),clip(q,-1,0,-right),clip(strip,0,1,bottom),clip(strip,0,-1,-top))
   }
   chunks=out.filter(p=>p.length>2)
  }
  for(let piece of chunks)split(piece,x,y,c,z)
 }
 return rock
}
let stones
function veneer(q,l){
 if(!stones)stones=pieces()
 const normal=[-q.v,0,q.u]
 for(const {a,b,c,z,ring}of stones){
  const n=ring.length
  function point(j,base=false){
   const [u,v]=ring[j],k=min(.184,(base?.005:.015)/max(.01,hypot(a-u,b-v)))
   return q.p(mix(u,a,k),mix(v,b,k),base?.008:z)
  }
  for(let j=1;j<n-1;j++){
   q.b.tri(point(0),point(j),point(j+1),c,M.CUT_STONE,normal,
    [...ring[0],...ring[j],...ring[j+1]])
  }
  if(l===2)for(let j=0;j<n;j++){
   const k=(j+1)%n
   q.b.quad(point(j,true),point(k,true),point(k),point(j),tint(c,.831),M.CUT_STONE)
  }
 }
}
function board(q,l,x,y,w,h){
 q.box(x,y,.048,w+.079,h+.089,.274,tan,M.PLANK,13)
 q.front(x,y,.187,w-.093,h-.069,0xc39765,M.MAPLE)
 if(!l)return
 for(let s of [-1,1]){
  q.box(x+s*w*.5,y,.192,.093,h+.129,.069,0xbb9263,M.PLANK,29)
  q.box(x,y+s*h*.5,.195,w-.091,.084,.064,0xac7d4d,M.PLANK,49)
  for(let j of [-1,1])q.disk(x+s*w*.5,y+j*(h*.5-.072),.231,.017,.017,seam,M.METAL,6)
 }
 for(let v of [-.263,.114]){
  q.front(x+v,y,.191,.009,h-.16,0xa98058,M.PLANK)
 }
}
function corner(q,l,x){
 const c=0xcbb589
 q.box(x,4.174,-.392,1.127,8.391,1.067,c,M.STUCCO,31)
 q.box(x,.862,-.295,1.143,1.762,.965,tan,M.STUCCO,31)
 q.box(x,1.757,-.212,1.189,.149,.842,0xd7c299,M.CONCRETE,61)
 if(!l)return
 for(let i=0;i<24;i++)q.front(x,1.86+i*.267,.146,1.116,.014,0x8a7959,M.STUCCO)
 for(let i=-1;i<2;i++)q.front(x+i*.27,5.062,.15,.013,6.456,0x948367,M.STUCCO)
}
function apron(q,l){
 const A=door-width/2,B=door+width/2
 for(let [a,b] of [[-14.472,A],[B,14.397]]){
  q.box((a+b)*.5,.822,-.028,b-a,1.665,.305,tan,M.STUCCO,13)
  q.box((a+b)*.5,1.619,.072,b-a-.026,.134,.169,0xbca472,M.CONCRETE,61)
  q.front((a+b)/2,4.047,.005,b-a,4.985,seam,M.CONCRETE)
  if(l){
   q.front((a+b)/2,.948,.131,b-a-.018,.034,0x866d4c,M.STUCCO)
   for(let x=a+1.074;x<b-.67;x+=1.727)q.front(x,.584,.132,.018,.682,0x867154,M.STUCCO)
  }
 }
 q.front(door,(lintel+6.551)*.5,.005,width,6.551-lintel,seam,M.CONCRETE)
 q.front(door,1.471,-.477,width+.023,2.794,0x513929,M.PLANK)
 q.box(door,lintel+.024,-.178,width+.041,.068,.638,0xb19468,M.CONCRETE,49)
 for(let s of [-1,1]){
  q.box(door+s*(width/2+.039),1.479,-.191,.083,2.779,.641,0xa4835d,M.STUCCO,13)
  if(l)q.box(door+s*(width/2-.039),1.482,-.406,.084,2.786,.149,0x80623e,M.PLANK,13)
 }
}
function shingle(q,l){
 const base=6.519,H=8.284,a=-14.494,b=14.494
 const end=(x,t)=>q.p(x,mix(base,H,t),.489-.387*t)
 q.b.quad(end(a,0),end(b,0),end(b,1),end(a,1),0x985d50,M.SHAKE)
 q.box(0,6.51,.247,b-a,.139,.587,0x664532,M.PLANK,49)
 q.box(0,H,-.079,b-a,.134,.454,0xc0ac90,M.METAL,49)
 if(!l)return
 const r=rng(7844)
 for(let i=0;i<8;i++){
  const t=i/8
  q.box(0,mix(base,H,t),.502-.387*t,b-a,.031,.03,0x70493d,M.SHAKE,49)
  if(l===2){
   for(let u=a+.086+(i%2)*.297;u<b;u+=r.b(.39,.743)){
    q.beam([u,mix(base,H,t),.497-.387*t],[u,mix(base,H,t+.124),.497-.387*(t+.124)],
     .012,.019,0x805448,M.SHAKE)
   }
  }
 }
}
export function innFront(q,l){
 for(let s of [-1,1])corner(q,l,s*(q.len*.5-.564))
 apron(q,l)
 veneer(q,l)
 shingle(q,l)
 for(let b of boards)board(q,l,...b)
}
