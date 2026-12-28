// 440 University. The full-width shopfront sits below the recessed
// gallery. Turned balusters run between three square loggia posts.
import {M,pi,abs,tint} from './palette.js'
import {sign} from './atlas.js'
import {glazing,glass} from './display.js'
import {swing} from './doors.js'
import {pane,reveal,silver} from './millwork.js'
import {wall} from './eastMasonry.js'
import {somiType,seasonal} from './varsityDessertArt.js'
import {somiAt,somiW,somiInside,somiDoorH,somiDoorW,somiX,somiInset,entrySomi,sign440} from './university436Plan.js'

const cream=0xf0e2c2,wood=M.PLANK,metal=M.METAL,walnut=0x563221
const nameColor=0xffbb24,brown=0x36251d,white=0xf9f4ed,tile=0x944834,sides=[-1,1]
const half=somiW/2,mid=.033,portW=4.334

function sandwich(f,l){
 const q=sign440(f),c=white
 const uv=seasonal(false)
 q.box(0,.932,0,.601,.079,.078,white,metal)
 for(let s of sides){
  const p=q.sub(0,0,s>0?0:pi)
  const point=(x,y,v=0)=>p.p(x,y,.286-.271*y+v)
  const a=point(-.308,.171),b=point(.308,.171),d=point(-.308,.915),e=point(.308,.915)
  p.b.quad(a,b,e,d,c,M.GLAZE)
  p.b.quad(point(-.279,.196,.009),point(.279,.196,.009),point(.279,.901,.009),point(-.279,.901,.009),0xfff8e6,M.SIGN,null,uv)
  for(let t of sides){
   p.beam([t*.299,.013,.283],[t*.299,.961,.027],.042,.045,c,metal)
   p.box(t*.217,.154,.249,.16,.078,.037,c,metal)
   if(l===2)p.box(t*.216,.123,.251,.125,.015,.039,0xd2c7ad,metal)
  }
  p.box(0,.175,.253,.588,.026,.036,c,metal)
  p.box(0,.951,.051,.595,.042,.041,c,metal)
  if(l){
   p.box(0,.974,.052,.168,.036,.022,tile)
   p.box(0,1.041,.039,.164,.034,.042,c,metal)
   for(let t of sides)p.box(t*.083,1.011,.039,.024,.064,.042,c,metal)
  }
 }
 for(let s of sides)q.box(s*.293,.421,0,.013,.028,.314,silver,metal)
}

function shopDoor(f,l){
 const lintel=2.581,left=mid-portW/2,right=mid+portW/2
 wall(f,-half,left,-.1,lintel,cream)
 wall(f,right,half,-.1,lintel,cream)
 wall(f,-half,half,lintel,3.431,cream)
 const p=reveal(f,mid,portW,-.016,lintel,somiInset,0xe7d7b9)
 f.box(mid,lintel+.037,.025,portW+.083,.058,.124,0xe8d5ae,M.STUCCO)
 f.box(mid,lintel+.082,.048,portW+.134,.035,.164,0xfcf5d9,M.STUCCO)
 const x1=left+.106,x2=somiX-somiDoorW/2-.087,span=x2-x1
 const q=f.sub(0,-somiInset)
 q.box(mid,2.453,.018,portW,.246,.179,brown,wood)
 q.box(mid,2.372,.039,portW+.032,.042,.211,0x503729,wood)
 q.box(mid,2.323,.027,portW+.018,.064,.182,0x261b17,wood)
 q.box(x1-.054,1.196,.003,.173,2.382,.189,brown,wood)
 q.box(x2+.027,1.195,.003,.095,2.378,.193,0x39271f,wood)
 q.box(right-.029,1.193,.007,.074,2.378,.199,brown,wood)
 glazing(q,(x1+x2)/2,span,.296,2.241,3,brown,l,.009,0,.129,.329)
 for(let j=0;j<3;j++){
  const x=x1+(j+.5)/3*span
  q.box(x,.135,.013,span/3+.008,.311,.106,brown,wood)
  q.box(x,.162,.051,span/3-.101,.181,.049,0x472f22,wood)
 }
 swing(entrySomi(f),l,null,somiDoorW,somiDoorH,brown,silver,1)
 const poster=x1+span*.5
 q.box(poster,1.729,-.041,.551,.704,.021,white)
 sign(q,poster,1.729,-.027,.548,.702,seasonal(true))
 sign(q.sub(poster,-.055,pi),0,1.729,0,.516,.671,seasonal(true))
 const s=q.sub(x2-span/6,.017)
 if(l){
  for(let j=0;j<3;j++)sign(q,x1-.048,1.991-j*.11,.102,.081,.098,'440'[j],silver,'Sans',510,0)
  s.box(.078,1.496,0,.216,.231,.029,0x282728)
  const a=s.sub(.064,.029,0,1.502)
  a.ring(-.011,-.036,0,.044,.044,.008,white,metal,21,1.911,6.46)
  a.disk(-.031,.061,0,.016,.016,white,metal,10)
  for(let [x,h,u,y]of [[-.029,.042,-.012,-.019],[-.018,.016,.027,.016],[-.014,-.019,.046,-.019],[.046,-.019,.068,-.065],[.068,-.065,.081,-.059]])a.pipe([x,h,0],[u,y,0],.0053,white,metal,.0053,5)
  sign(s,.058,1.879,.033,.347,.097,'SOMISOMI',0xf7f3eb,'Sans',790)
  sign(s,.058,1.758,.033,.268,.05,'HOURS',0xf7f3eb,'Sans',650,8)
  for(let i=0;i<3;i++)s.front(.058,1.719-i*.028,.031,.238-i*.029,.008,0xf4f0e8)
 }
 p.flat(0,.012,somiInset/2,portW,.223,0xbeb099,M.STONE)
 // The transition from the shallow opening to the wider tiled room.
 for(let s of sides){
  const a=s>0?right:left
  q.box((s*somiInside+a)*.5,1.568,-.003,abs(s*somiInside-a)+.074,3.233,.19,cream,M.STUCCO)
 }
 q.box(0,2.958,-.133,somiInside*2+.008,.808,.141,white,M.STUCCO)
}
function namePlate(f,l){
 const uv=somiType(),x=mid,y=2.986,w=2.766,h=.441
 for(let j=l?0:4;j<=4;j++){
  const c=j===4?nameColor:tint(0xf1a019,.689+j*.052)
  sign(f,x-.004*(4-j),y-.006*(4-j),.048+j*.017,w,h,uv,c,'Sans',700,0,j===4)
 }
 if(l)for(let i=-2;i<=2;i++)f.box(mid+i*.474,2.962,.018,.044,.109,.033,0x9d6021,metal)
}
function spindles(f,l){
 const pale=0x835437
 for(let s of sides){
  for(let i=0;i<9;i++){
   const x=s*(.216+i*.213)
   if(!l){f.pole(x,.049,3.463,.842,.025,walnut,wood,.026,6);continue}
   const n=l===2?8:6
   f.pole(x,.047,3.426,.919,.024,walnut,wood,.021,n)
   f.pole(x,.047,3.455,.128,.041,walnut,wood,.041,n)
   f.pole(x,.047,3.591,.233,.042,pale,wood,.021,n)
   f.pole(x,.047,3.873,.338,.046,walnut,wood,.024,n)
   for(let y of [3.585,3.837,3.889,4.241]){
    f.pole(x,.047,y-.023,.046,.047,walnut,wood,.044,n)
    if(l===2)f.ball(x,y+.024,.047,.043,pale,wood,.043,.043,n)
   }
   f.pole(x,.047,4.273,.095,.034,walnut,wood,.034,n)
  }
 }
}
function gallery(f,l){
 const wallTop=6.17,lEdge=mid-2.03,rEdge=mid+2.03,b=3.431,t=5.759
 wall(f,-half,lEdge,b,wallTop,cream)
 wall(f,rEdge,half,b,wallTop,cream)
 wall(f,lEdge,rEdge,t,wallTop,cream)
 const q=f.sub(mid,0)
 reveal(f,mid,4.06,b+.013,t,1.793,0xe6cfab)
 const back=q.sub(0,-1.803)
 back.front(0,(b+t)/2,0,4.096,t-b,0xf0d6ae,M.STUCCO)
 for(let s of sides){
  pane(back,s*.927,1.267,b+.089,t-.077,2,brown,M.WINDOW,l,.047,4.99,.067,0xbfaa88)
  glass(q,s*.979,1.879,3.497,4.535,-.127,.261)
 }
 for(let x of [-1.947,.015,1.935]){
  q.box(x,4.579,.015,.184,2.361,.235,tint(walnut,.754),wood)
  q.box(x,5.587,.027,.308,.115,.28,walnut,wood)
  q.box(x,5.524,.023,.247,.059,.276,walnut,wood)
 }
 q.box(0,5.713,.049,4.136,.189,.231,brown,wood)
 q.box(0,3.437,.063,4.276,.122,.252,brown,wood)
 q.box(0,3.479,.109,4.37,.041,.257,walnut,wood)
 for(let y of [4.367,4.424])q.box(0,y,.042,3.961,.058,.123,brown,wood)
 for(let i=-3;i<=3;i++){
  const u=i*.631
  q.box(u,3.301,.051,.132,.222,.226,walnut,wood)
  q.box(u,3.365,.069,.174,.122,.268,brown,wood)
 }
 spindles(q,l)
 if(l){
  for(let i=-4;i<=4;i++){
   const u=i*.429
   q.box(u,5.681,-.896,.083,.113,1.76,0xb18a64,wood)
  }
  for(let x of [-1,1]){
   q.box(x,5.65,-.771,.128,.091,.167,white,metal)
   q.pole(x,-.771,5.571,.039,.078,0xffe0ae,M.GLOW,.081,9)
  }
 }
}
export function somiStreet(b,l,eaves){
 const f=somiAt(b)
 shopDoor(f,l)
 namePlate(f,l)
 gallery(f,l)
 eaves(f,l,0,somiW,6.131,0xa45b39)
 sandwich(f,l)
}
