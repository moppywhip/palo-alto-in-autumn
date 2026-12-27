import {Frame} from './mesh.js'
import {pi,cos,sin,min,max,abs,round,floor,tint,rng,M} from './palette.js'
import {sign} from './atlas.js'
import {paper,pane,door} from './millwork.js'
import {entry,counter} from './display.js'
import {pots,bush} from './garden.js'
import {arcade} from './ramona.js'
import {aged,walls,sash,bracket,balcony,lantern} from './laneDetails.js'

import {display} from './laneGlass.js'

// 245 Lytton. Bank and brokerage flank the arched wood entry.
// The outside towers step down one floor and have a continuous
// colonnade of half-round sandstone windows on both streets.
const cream=0xede2c9,stone=0xe6c496,gold=0xcaa878,terra=0x9e4e31
const dark=0x3c3833,green=0x435653,wood=0x694133,teak=0x804733,tile=0x774435

// Tiled roof with a ridge parallel to local X.
export function clayHip(q,l,w,d,y,h,c=tile,curve=.051){
 const a=w*.5,b=d*.5,k=max(.09,a-b)
 for(let s of [-1,1]){
  let f=q.sub(0,0,s===1?0:pi)
  let L=f.p(-a,y,b),R=f.p(a,y,b),A=f.p(-k,y+h,0),B=f.p(k,y+h,0)
  f.b.quad(L,R,B,A,c,M.TILE)
  f.b.tri(R,f.p(a,y,-b),B,tint(c,.918),M.TILE)
  f.box(0,y-.088,b-.107,w,.185,.214,aged,M.PLANK)
  f.box(a-.085,y-.079,0,.186,.166,d,aged,M.PLANK)
  if(l){
   f.pipe([k,y+h+.025,0],[a+.072,y-.052,b+.072],curve*1.467,c,M.STUCCO,curve*1.71,6)
   f.pipe([k,y+h+.025,0],[a+.072,y-.052,-b-.072],curve*1.467,c,M.STUCCO,curve*1.71,6)
  }
  if(l===2&&y<8){
   let n=round(w/.271),m=round(d/.271)
   for(let j=0;j<n;j++){
    let x=w*((j+.5)/n-.5),v=min(1,(a-abs(x))/(a-k),1.27/b)
    f.pipe([x,y-.008,b+.021],[x,y+h*v+.007,b-b*v],curve,tint(c,j%3?.936:1.077),M.STUCCO,curve,5)
   }
   for(let j=0;j<m;j++){
    let z=d*((j+.5)/m-.5),v=min(1,(b-abs(z))/b,1.27/b)
    f.pipe([a+.031,y-.011,z],[a-(a-k)*v,y+h*v+.008,z],curve,c,M.STUCCO,curve,5)
   }
  }
 }
 q.pipe([-k,y+h,0],[k,y+h,0],curve*1.8,tint(c,1.051),M.STUCCO,curve*1.8,7)
}
function bankChandelier(f,l){
 if(!l)return
 f.pole(0,0,3.907,1.567,.033,aged,M.METAL,.034,5)
 for(let i=0;i<8;i++){
  let q=f.sub(0,0,i*pi/4)
  q.pipe([0,3.907,0],[0,3.725,.543],.021,aged,M.METAL)
  q.pipe([0,3.718,.543],[0,3.861,.828],.018,aged,M.METAL)
  q.pole(0,.828,3.842,.072,.132,aged,M.METAL,.092,7)
  q.pole(0,.828,3.912,.264,.064,0xffdea6,M.GLOW,.053,7)
  q.pipe([0,4.625,.047],[0,3.734,.504],.014,aged,M.METAL,.014,4)
 }
}
function sandstone(q,l,w,B,entry=false){
 const R=w/2,h=R,N=l===2?28:l?18:9
 let v=arcade(q,w,.151,B,h,entry?6.421:5.367,.32,l,cream)
 let f=v.sub(0,.022),c=entry?teak:green
 // A glazed fanlight sits above the horizontal transom, with a single
 // wide mullion in the ceremonial opening.
 if(entry){
  display(q,l,0,w-.022,B,0,1.933,'',{depth:.304,d:5.676,spacing:1.17,sill:.206,frame:stone,trim:teak,lower:wood,wall:cream,paving:0xcda784,cross:2.514,beam:.11,coating:.312})
  // Carry the lobby up behind the fanlight.
  q.front(0,B+1.163,-.297,w,2.375,0x473f35,M.WINDOW,[0,0,1,1])
  q.box(0,B+1.131,-.218,.19,2.341,.143,teak,M.PLANK)
  q.box(0,B,-.205,w,.193,.174,wood,M.PLANK)
  let desk=q.sub(-.183,-4.31)
  counter(desk,2.416,1.039,.83,teak,stone)
  sign(desk,0,2.178,-1.285,1.717,.246,'245  LYTTON',wood,'Fraunces',645,5)
  bankChandelier(q.sub(0,-2.651,0,-1.344),l)
  q.front(0,2.777,-.112,1.966,.376,dark,M.PLANK)
  sign(q,0,2.781,-.102,.631,.302,'245',paper,'Fraunces',582,4)
 }else{
  f.front(0,(B+.173)/2,0,w,B-.173,0xc4c0ad,l?M.WINDOW:M.GLASS,[0,0,1,1])
  for(let j=0;j<4;j++)f.front((j-1.5)*w/4,(B+.321)/2,.033,w/4-.066,B-.351,0xc9c9b9,M.BLINDS)
  f.box(0,.242,.048,w,.245,.141,c,M.METAL)
  f.box(0,B,.067,w,.148,.136,c,M.METAL)
  for(let j=-2;j<=2;j++)f.box(j*(w-.114)/4,(B+.175)/2,.061,.127,B-.121,.147,c,M.METAL)
  for(let i=0;i<N;i++)f.b.tri(f.p(0,B,0),f.p(R*cos(pi*i/N),B+h*sin(pi*i/N),0),f.p(R*cos(pi*(i+1)/N),B+h*sin(pi*(i+1)/N),0),0x5c605a,M.WINDOW)
  f.box(0,B+h*.5,.049,.128,h,.123,c,M.METAL)
 }
 q.ring(0,B,.026,R,h,.668,stone,M.STONE,N)
 q.ring(0,B,.033,R+.381,h+.381,.037,0xbc9d7d,M.STONE,N)
 q.ring(0,B,.052,R+.649,h+.649,.065,gold,M.STONE,N)
 q.ring(0,B,.075,R+.003,h+.003,.095,0xb68e64,M.STONE,N)
 f.ring(0,B,.091,R-.104,h-.104,.109,c,M.PLANK,N)
 if(l===2){
  for(let k=0;k<50;k++){
   let a=(k+.5)*pi/50
   q.disk((R+.529)*cos(a),B+(h+.529)*sin(a),.045,.052,.052,0xd5b080,M.STONE,7)
  }
 }
 for(let s of [-1,1]){
  let u=q.sub(s*(R+.314),.09)
  u.box(0,(B+.173)*.5,-.222,.642,B-.166,.348,stone,M.STONE)
  u.box(0,.262,.005,.76,.267,.619,gold,M.STONE)
  u.box(0,B-.047,-.033,.718,.128,.632,gold,M.STONE)
  u.pole(0,0,.39,B-.517,.251,stone,M.STONE,.241,l?16:9)
  if(l)for(let y of [.417,.511,B-.243,B-.143])u.pole(0,0,y,.064,.292,gold,M.STONE,.289,12)
 }
}
function wing(q,l,w){
 q.flat(0,.148,.659,w+.097,1.435,0xbaad97,M.CONCRETE)
 q.box(0,3.172,-.637,w,6.187,.13,cream,M.STUCCO)
 let a=w*.243,b=w*.351
 walls(q,-w/2,w/2,.056,5.367,[[-a,b,.148,5.367],[a,b,.148,5.367]],cream)
 for(let s of [-1,1])sandstone(q.sub(a*s,0),l,b,2.46)
 q.front(0,5.554,0,w,.376,cream,M.STUCCO)
 q.box(0,5.191,.05,w+.079,.036,.136,tint(cream,.834),M.STONE)
 q.box(0,5.74,.037,w+.109,.086,.151,stone,M.STONE)
 q.box(0,7.991,-.06,w,.407,.227,cream,M.STUCCO)
 let d=(w-.32)/4
 for(let i=0;i<4;i++)pane(q,d*(i-1.5),d-.223,5.749,7.846,3,dark,23,l,-.113,7.456,.072,0xa09484)
 for(let i=-2;i<=2;i++){
  q.pole(d*i,-.051,5.794,2.012,.182,cream,M.STONE,.17,11)
  if(l)q.pole(d*i,-.043,7.726,.108,.198,stone,M.STONE,.227,10)
 }
 lantern(q,0,3.684,.312,l,false,wood)
 q.box(0,7.852,.271,w,.149,.598,dark,M.PLANK)
 if(l)bracket(q,l,w,7.858,.624,.611,dark,.108)
}
function third(q,l,w,n){
 let d=w/n
 q.front(0,9.614,0,w,5.533,cream,M.STUCCO)
 for(let i=0;i<n;i++){
  let v=q.sub((i+.5-n/2)*d,.014)
  v.box(0,10.231,.009,d-.286,2.896,.041,aged,M.PLANK)
  pane(v,0,d-.354,8.864,11.618,3,green,23,l,.046,11.123,.067)
  v.pole(d*.5,.056,8.817,2.94,.15,cream,M.STONE,.131,11)
 }
 q.box(0,8.618,0,w+.087,.119,.228,stone,M.STONE)
}
function center(q,l){
 let xs=[-6.212,-3.094,0,3.094,6.212],w=15.619
 let low=[[-4.321,1.366,.419,2.971],[4.321,1.366,.419,2.971],[0,4.682,.151,6.421]]
 let top=xs.map(x=>[x,2.097,8.65,11.314])
 walls(q,-w/2,w/2,.039,6.421,low,cream)
 walls(q,-w/2,w/2,6.421,12.453,top,cream)
 sandstone(q,l,4.682,3.133,true)
 for(let [x,W,b,t]of top){
  sash(q,l,x,W,b,t,cream,dark,2,10.784,.186,.064)
  balcony(q.sub(x,0),l,2.348,8.638,.562,0x663c32,.992)
 }
 for(let s of [-1,1]){
  let u=q.sub(s*4.321,0)
  sash(u,l,0,1.366,.419,2.971,stone,wood,2,0,.234,.096)
  pane(u,0,1.366,3.247,4.796,2,wood,23,l,.015,4.036,.111,0xa89272)
  lantern(q,s*3.449,2.182,.213,l,false,aged)
  q.box(s*3.457,1.243,.073,.543,.369,.118,aged,M.METAL)
  if(l)q.box(s*3.457,1.243,.148,.499,.312,.046,gold,M.METAL)
  if(l===2)sign(q,s*3.457,1.246,.173,.384,.102,'245',dark,'Fraunces',691,7)
  pots(q,s*3.347,.761,rng(205+s),l,1.188)
 }
 q.box(0,12.364,.623,w+.591,.136,1.432,dark,M.PLANK)
 if(l)bracket(q,l,w,12.353,1.331,.621,aged,.106)
}
function flank(q,l,w,s,bank){
 let n=5,d=w/n,holes=[]
 for(let j=0;j<n;j++){
  let x=(j-2)*d
  if(bank&&j===2)holes.push([x,2.132,.151,3.174])
  else holes.push([x,1.471,.51,3.169])
  for(let [b,t]of [[5.009,7.016],[8.932,11.38]])pane(q,x,1.614,b,t,2,green,23,l,.019,t-.437,.061)
 }
 walls(q,-w/2,w/2,.062,12.33,holes,cream)
 for(let [x,W,b,t]of holes){
  if(W>2){
   q.flat(x,b,0,W,.663,0x9c8c7b,M.STONE)
   q.front(x,1.675,-.376,W,3.111,cream,M.STONE)
   door(q,x,-.139,W,3.137,green,l,'',true,23,true)
   for(let s of [-1,1])q.box(x+s*(W*.5-.076),1.655,-.145,.138,3.126,.347,cream,M.STUCCO)
  }else sash(q,l,x,W,b,t,cream,green,2,2.786,.161,.066)
 }
 for(let y of [4.313,7.446,7.776])q.box(0,y,.021,w,.068,.104,tint(cream,.926),M.STONE)
 let label=bank?'CITY NATIONAL BANK':'Morgan Stanley'
 sign(q,.166*s,3.751,.106,bank?6.269:5.581,.464,label,dark,'Sans',bank?716:640,bank?2:1)
 q.box(0,12.317,.514,w+.402,.139,1.302,dark,M.PLANK)
 if(l)bracket(q,l,w,12.306,1.116,.679,dark,.099)
 let R=rng(245+s)
 for(let j of [-1,1]){
  let v=q.sub(j*4.249,.993)
  v.box(0,.236,0,3.321,.232,1.222,stone,M.STONE)
  v.flat(0,.358,0,3.147,1.124,0x7c5f42,M.SOIL)
  for(let k=-2;k<=2;k++)bush(v,.636*k,.287,R.b(-.096,.096),.694,R.b(.701,1.53),R.pick([0x6c763d,0x3c562f,0x51582c]),R,l,j===k?0xd7a08b:0)
 }
}
export function mozart(b,r,l){
 let f=new Frame(b,42.396,-158.482)
 f.box(0,6.197,-17.921,40.311,12.346,23.504,cream,M.STUCCO)
 f.box(0,9.017,-3.671,40.311,6.522,6.589,cream,M.STUCCO)
 f.box(0,.114,2.412,40.518,.077,5.019,0xb6a395,M.STONE)
 f.flat(0,.157,2.422,9.816,4.967,0xbf9473,M.BRICKWALK)
 center(f,l)
 for(let s of [-1,1]){
  flank(f.sub(s*13.991,-.066),l,12.393,s,s<0)
  let x=s<0?15.301:69.54,w=s<0?14.251:13.681,z=s<0?-154.99:-154.854
  let a=new Frame(b,x,z)
  // A solid stepped-back top storey links the blocks across the two
  // rear bays. Low porticos return a full two bays on Emerson and Ramona.
  a.box(-s*2.196,6.243,-17.122,11.169,12.404,30.139,cream,M.STUCCO)
  a.box(0,3.871,-6.997,w-.582,7.612,13.096,cream,M.STUCCO)
  a.box(0,3.856,-30.68,w-.646,7.628,13.211,cream,M.STUCCO)
  wing(a,l,w)
  wing(a.sub(w*s/2,-6.821,-s*pi/2),l,13.653)
  wing(a.sub(0,-37.624,pi),min(l,1),w)
  wing(a.sub(s*w/2,-30.935,-s*pi/2),min(l,1),13.384)
  for(let [z1,k]of [[-13.642,1],[-24.247,-1]])a.box(0,3.846,z1-k*.011,w,7.688,.121,cream,M.STUCCO)
  a.box(-s*(w/2-.109),3.913,-6.818,.219,7.745,13.638,cream,M.STUCCO)
  a.box(-s*(w/2-.109),3.913,-30.916,.219,7.745,13.425,cream,M.STUCCO)
  third(a.sub(-s*1.51,-1.921),l,10.72,3)
  third(a.sub(-s*1.51,-32.434,pi),l,10.72,3)
  third(a.sub(s*3.49,-17.191,-s*pi/2),l,30.454,9)
  let p=a.sub(w*s*.29,-18.994,-s*pi/2)
  p.box(0,4.01,-.291,10.611,8.002,.64,cream,M.STUCCO)
  for(let i=-1;i<=1;i++)for(let y of [.673,4.588])pane(p,2.907*i,1.773,y,y+2.488,2,dark,23,l,.084,y+1.973,.065)
  p.box(0,7.932,.151,10.729,.167,.477,stone,M.STONE)
  for(let u of [-6.671,-30.954])clayHip(a.sub(0,u),u< -20?min(l,1):l,w+1.224,14.511,7.974,.916,0x894d35)
  clayHip(a.sub(-s*2.075,-17.25,pi/2),l,32.066,13.466,12.413,2.579,0x814738)
 }
 for(let z of [-2.866,-26.442])clayHip(f.sub(0,z),l,42.261,8.688,12.441,1.867,0x814838)
 clayHip(f.sub(0,-4.574),l,16.992,11.855,12.463,3.348,0x844735)
 clayHip(f.sub(0,-21.503),l,16.942,12.699,12.464,3.182,0x794532)
 let n=f.sub(0,-29.839,pi)
 n.box(0,6.203,-.344,40.409,12.369,.61,cream,M.STUCCO)
 for(let y of [.452,4.898,8.886])for(let j=-6;j<=6;j++){
  if(y<2&&abs(j)<2)continue
  pane(n,j*2.947,1.715,y,y+(y<2?2.748:2.157),2,dark,23,l,.086,y+1.685,.066)
 }
 door(n,0,.096,2.257,3.494,wood,l,'245',true,23,true)
 balcony(n,l,9.728,4.46,1.416,aged,1.067)
 for(let x of [-5.167,5.167]){
  let u=n.sub(x,2.721)
  u.pole(0,0,.152,.983,.666,stone,M.STONE,.989,10)
  bush(u,0,1.038,0,.956,1.588,0x43623a,rng(245+x),l,0xc6544e)
 }
}
export function mozartBarriers(g,r){
 let f=new Frame(null,42.396,-158.482)
 g.poly(r[4])
 for(let s of [-1,1]){
  for(let x of [4.249,-4.249])g.rect(f,s*13.991+x,.917,3.352,1.277)
  g.post(f,s*3.347,.761,.437)
  g.post(f,s*5.167,-32.56,.934)
 }
 // A straight rear return closes the shallow recess in the survey outline.
 g.rect(f,0,-27.866,40.421,3.91)
 g.rect(f,27.145,-3.144,13.746,13.641)
 g.rect(f,27.145,-27.332,13.746,13.641)
 g.rect(f,26.245,-15.412,10.354,12.932)
 return true
}

