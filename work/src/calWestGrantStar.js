import {M,pi,sin,cos,tint} from './palette.js'
import {glass} from './display.js'
import {sign} from './atlas.js'
import {guard} from './calBirchJoinery.js'
import {starFront,starDoor,starOpen,starDepth,starSide,starHalf,starCeiling,pendants} from './calWestGrantStarPlan.js'
import {starCounter} from './calWestGrantStarCounter.js'
import {starFurniture} from './calWestGrantStarFurniture.js'
const pane=0x3a3936,steel=0xb6b7ae,ink=0x252321,yellow=0xf6b625,sun=0xffca32,ivory=0xf5f0df
const wall=0xe6ddcc,head=3.071,lip=2.434
function bank(g,q,l,joints,door=-1){
 const W=joints.length-1
 for(let i=0;i<W;i++){
  const x=joints[i],X=joints[i+1],u=(x+X)*.5,w=X-x,opens=i===door
  if(g){
   if(!opens)guard(g,q,x,0,X,0,.075)
   else for(let side of [-1,1]){
    const p=q.sub(u+side*w*.5,.033,-side*.52*pi)
    guard(g,p,0,0,-side*w*.494,0,.064)
   }
   continue
  }
  glass(q,u,w,opens?lip:.115,head,0,.212)
  q.box(u,lip,.01,w,.074,.127,pane,M.METAL,51)
  if(!opens){
   q.box(u,.044,0,w,.171,.176,pane,M.METAL,19)
   if(l===2)q.front(u,.178,.007,w-.079,.011,steel,M.MATTE)
   continue
  }
  q.box(u,.008,0,w,.014,.215,steel,M.METAL,19)
  if(l)sign(q,u,2.727,.019,.397,.134,'102',ivory,'Sans',716,5)
  for(let side of [-1,1]){
   // The inward-facing edge of each door has a continuous push bar.
   const width=w*.494,x=u+side*w*.5
   const p=q.sub(x,.033,side*-.52*pi)
   const mid=-side*width*.5,tip=-side*(width-.162)
   glass(p,mid,width,.103,lip-.067,0,.217)
   p.box(mid,.127,.013,width,.179,.059,pane,M.METAL)
   p.box(mid,lip-.093,.008,width,.067,.061,pane,M.METAL)
   p.box(-side*width,1.188,0,.057,2.294,.071,pane,M.METAL)
   p.pole(tip,.128,.792,.72,.022,steel,M.CHROME,.022,7)
   p.box(mid,1.006,-.109,.803,.061,.031,steel,M.METAL)
   if(l){
    for(let y of [.868,1.44])p.pipe([tip,y,.008],[tip,y,.132],.018,steel,M.CHROME,.018,6)
    for(let x of [-.132,-.782])p.box(side*x,1.023,-.042,.038,.151,.145,pane,M.METAL)
   }
  }
 }
 if(g)return
 let span=joints[W]-joints[0],center=(joints[W]+joints[0])*.5
 q.box(center,head,0,span,.073,.148,pane,M.METAL,51)
 q.box(center,3.384,-.021,span,.599,.184,0xe7e0cb,M.STUCCO,3)
 q.sub(0,0,pi).front(-center,3.39,.119,span,.596,yellow,M.MATTE)
 for(let x of joints){
  q.box(x,1.532,0,.064,3.12,.105,pane,M.METAL,15)
  if(l===2)q.front(x,1.556,.055,.017,3.067,0x605f5a,M.METAL)
 }
}
function pendant(q,l){
 const m=M.METAL
 q.pole(0,0,2.683,.989,.008,pane,m,.008,5)
 q.pole(0,0,2.592,.082,.045,steel,m,.044,6)
 q.pole(0,0,2.48,.156,.179,ivory,m,.068,l?13:8)
 q.pole(0,0,2.351,.136,.207,ivory,m,.176,l?14:8,false)
 q.pole(0,0,2.344,.018,.193,sun,M.GLOW,.201,l?14:8)
 q.ball(0,2.337,0,.078,0xffe2a2,M.GLOW,.039,.074,l?10:6)
}
function ceiling(q,l){
 q.box(0,starCeiling+.029,-starDepth*.5,starHalf*2,.058,starDepth,ivory,M.MATTE,32)
 q.box(0,3.306,-6.981,2*starHalf,.42,3.706,ivory,M.MATTE,47)
 q.box(0,3.238,-5.116,2*starHalf-.039,.282,.131,sun,M.MATTE)
 for(let [x,d]of pendants)pendant(q.sub(x,-d),l)
 if(!l)return
 const rail=0xbebbb2
 // White exposed spiral ductwork, hangers and spot tracks.
 for(let [d,r]of [[.624,.099],[2.003,.144],[4.662,.084]]){
  q.pipe([-6.575,3.394,-d],[6.587,3.394,-d],r,ivory,M.METAL,r,11)
  for(let x of [-5.28,-2.529,.036,2.718,5.136]){
   q.pipe([x-.028,3.394,-d],[x+.028,3.394,-d],r+.009,rail,M.METAL,r+.009,11,false)
   q.pole(x,-d,3.43,.23,.011,rail,M.METAL,.011,5,false)
  }
 }
 for(let x of [-5.986,-3.292,-.284,2.922,4.589]){
  q.box(x,3.564,-2.628,.054,.071,4.911,steel,M.METAL)
  for(let d of [1.571,3.429]){
   q.pole(x,-d,3.343,.209,.041,ivory,M.METAL,.035,7)
   q.pole(x,-d,3.27,.089,.077,ivory,M.METAL,.067,8)
   q.pole(x,-d,3.262,.013,.062,0xffeac1,M.GLOW,.062,8)
  }
  q.pole(x,-5.644,3.082,.036,.091,steel,M.METAL,.094,8)
  q.pole(x,-5.644,3.076,.015,.076,0xffebcc,M.GLOW,.076,8)
 }
}
export function starShop(b,l,g){
 const f=starFront(b),h=starHalf
 const width=starOpen*.5
 bank(g,f,l,[-h,-5.247,-3.808,-2.314,starDoor-width,starDoor+width,2.568,3.985,5.365,h],4)
 bank(g,f.sub(-h,0,pi/2),l,[-starSide-width,-starSide+width,-.103],0)
 bank(g,f.sub(h,0,-pi/2),l,[.102,1.484,2.979,4.264,5.615,6.882,8.392])
 starCounter(f,l,g)
 starFurniture(b,l,g)
 if(g){
  guard(g,f,-h,-starSide-width,-h,-starDepth,.124)
  guard(g,f,-h,-starDepth,h,-starDepth,.124)
  guard(g,f,h,-starDepth,h,-8.392,.124)
  return
 }
 f.flat(0,0,-starDepth/2,h*2,starDepth,0xac9b86,M.CONCRETE)
 f.box(0,1.843,-starDepth,2*h,3.79,.241,wall,M.TILE,3)
 for(let s of [-1,1]){
  const z=s<0?starSide+width:8.392
  f.box(s*h,1.837,-(starDepth+z)/2,.215,3.758,starDepth-z,wall,M.STUCCO,15)
  f.box(s*h,1.534,-.011,.136,3.164,.138,pane,M.METAL,15)
 }
 if(l){
  f.flat(starDoor,.002,-.403,1.988,.765,0x4d4338,M.FABRIC)
  f.flat(-6.331,.002,-starSide,.754,1.949,0x4c443a,M.FABRIC)
  const post=f.sub(starDoor-2.621,.084)
  post.front(0,1.406,0,.337,.297,ivory,M.MATTE)
  sign(post,0,1.453,.004,.263,.036,'Starbird',ink,'Sans',700)
  post.front(0,1.365,.005,.177,.062,yellow,M.MATTE)
 }
 ceiling(f,l)
}
