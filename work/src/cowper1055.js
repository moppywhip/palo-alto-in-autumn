// 1055 Cowper and its separate single door on Lincoln. Reuse the same
// curved copings on both street elevations and the detached garage.
import {M,pi,sin,cos,tint} from './palette.js'
import {cottage,wood,dividedLight as light} from './porchFrame.js'
import {downspout,sconce} from './woodwork.js'
import {sash} from './carpentry.js'
import {clipped} from './lincolnDetails.js'
import {bush,pots,tuft} from './garden.js'
import {ivy} from './emersonWest.js'
import {sign} from './atlas.js'

const sand=0xdac2a3,cap=0xede4d1,chalk=0xeee9d9,brass=0x916636
const shade=0x775536,clay=0xa75940,slab=0xcbbdac,pale=0xb2ac83,laurel=0x364d24
const common={color:sand,trim:chalk,side:M.STUCCO,shingles:0x797266,finish:M.SLATE,
 noVents:true,skirt:0xcfb797,panes:2,glass:0x748789}
export const missionCorner={
 50974:{...common,base:.811,ceiling:3.122,inset:[-3.046,3.034,.857],step:[-.026,2.382,4,.281],
  deck:0xb47855,sill:0xb89b7c,walk:slab,stepMaterial:M.BRICK,treads:clay,
  sideLights:{3:false,5:false},streetDrive:false,court:[-8.943,15.32,6.352,-31.08],detail:courtyard}
}

// A half circle steps down to a second, reverse curve. Extrude each
// segment so the top is visible when looking back from a side street.
function scroll(q,l,w,y,rise,base){
 let points=[]
 const n=l===2?22:l?14:8
 for(let i=0;i<=n;i++){
  const a=pi*i/(2*n)
  points.push([.365*sin(a),.557+.443*cos(a)])
 }
 points.push([.379,.489],[.45,.489],[.453,.421])
 for(let j=1;j<=n;j++){
  const t=j/n
  points.push([.453+.465*t,.421-.319*t*t*(3-2*t)-.103*sin(2*pi*t)*t])
 }
 points.push([.921,.244],[1,.244])
 const a=points.slice(1).reverse().map(([u,h])=>[-u,h]).concat(points)
 const p=(u,h,z)=>q.p(u*w/2,y+rise*h,z)
 const c=tint(sand,.916)
 for(let j=1;j<a.length;j++){
  const [x,v]=a[j-1],[X,V]=a[j]
  const U=x*w/2,W=X*w/2
  const A=p(x,v,.108),B=p(X,V,.108),C=p(x,v,-.172),D=p(X,V,-.172)
  q.b.quad(q.p(U,base,.108),q.p(W,base,.108),B,A,sand,M.STUCCO,null,[U,base,W,B[1]])
  q.b.quad(q.p(W,base,-.172),q.p(U,base,-.172),C,D,c,M.STUCCO)
  q.b.quad(p(x,v,.141),p(X,V,.141),p(X,V,-.214),p(x,v,-.214),cap,M.STONE)
  if(l){
   const e=rise*.036+.057
   q.b.quad(q.p(U,A[1]-q.y-e,.141),q.p(W,B[1]-q.y-e,.141),p(X,V,.141),p(x,v,.141),cap,M.STONE)
   q.b.quad(q.p(U,A[1]-q.y-e-.029,.133),q.p(W,B[1]-q.y-e-.029,.133),
    q.p(W,B[1]-q.y-e,.133),q.p(U,A[1]-q.y-e,.133),0xa7957c,M.STUCCO)
  }
 }
 for(let s of [-1,1]){
  const x=w/2*s
  q.box(x-s*.035,(base+y+rise*.244)/2,-.03,.084,y+rise*.244-base,.276,sand,M.STUCCO)
  q.box(x-s*w*.019,y+rise*.244,.018,w*.077,.091,.413,cap,M.STONE)
 }
}

// Shallow segmental heads, with a single fixed central pane and
// tall narrow side lights. The sash divides the curved transom too.
function picture(f,x,l){
 const q=f.sub(x,.216,0,2.621)
 const w=3.981,n=l?23:10
 q.disk(0,.044,.043,w*.496,.558,0x788781,M.WINDOW,2*n)
 q.ring(0,.044,.095,w*.496,.558,.068,chalk,M.PLANK,n)
 sash(q,0,-.687,.032,w,1.371,1,chalk,l,0,0x7d8c8a,false)
 q.box(0,-1.448,.099,w+.258,.145,.254,chalk,M.PLANK)
 if(!l)return
 for(let s of [-1,1]){
  wood(q,s*.969,-.427,.127,.163,1.982,.126,chalk)
  wood(q,s*1.986,-.64,.143,.082,1.479,.184,chalk)
 }
 wood(q,0,.011,.143,w+.143,.081,.173,chalk)
 if(l===2){
  for(let u of [-1.462,-.422,0,.428,1.47])wood(q,u,-.672,.089,.032,1.336,.048,chalk)
  wood(q,0,-.686,.101,w,.029,.052,chalk)
 }
}

function courtyard({f,rear},o,l,nav,r){
 const side=f.sub(8.889,-3.973,-pi/2)
 const far=f.sub(10.103,-14.287,-pi/2)
 clipped(f,l,nav,[[12.203,-1.532,12.276,-20.86,1.37,1.343]],laurel)
 if(nav){
  for(let s of [-1,1])nav.rect(f,s*2.919,1.918,1.433,2.584)
  for(let s of [-1,1])nav.rect(f,s*1.411,.509,.367,1.158)
  return
 }
 for(let x of [-5.991,5.978]){
  scroll(f.sub(x,.11),l,5.863,3.523,2.175,.192)
  picture(f,x,l)
 }
 // Two long windows and a centre pair on the Lincoln return.
 scroll(side.sub(.337,.104),l,6.84,3.798,2.208,.208)
 scroll(far.sub(3.027,.109),l,6.551,4.18,2.136,.218)
 light(side,.325,2.141,1.677,1.839,2,1,chalk,l,.231)
 for(let [x,w]of [[-4.72,1.433],[-2.573,.945],[.054,1.228],[3.968,1.559]]){
  light(far,x,2.012,w,1.651,w>1.32?2:1,1,chalk,l,.237)
 }
 // Paired French doors with solid lower rails and low push plates.
 rear.box(0,1.845,.054,1.819,2.16,.111,shade,M.PLANK)
 for(let s of [-1,1]){
  const x=.423*s
  wood(rear,x,1.862,.116,.823,2.041,.068,chalk)
  sash(rear,x,2.078,.159,.628,1.339,1,chalk,l,0,0x727e79,false)
  wood(rear,x,2.489,.245,.716,.036,.042,chalk)
  wood(rear,x,2.1,.224,.037,1.305,.042,chalk)
  wood(rear,x,1.118,.169,.601,.308,.042,tint(chalk,.887))
  wood(rear,s*.949,1.894,.119,.143,2.173,.136,cap)
  f.box(s*1.411,.361,.537,.377,.681,1.346,sand,M.STUCCO)
  f.beam([s*1.411,1.075,-.461],[s*1.411,.639,1.302],.458,.131,cap,M.STONE)
 }
 wood(rear,0,2.912,.127,2.068,.115,.158,cap)
 f.box(0,3.102,-.313,6.652,.112,1.231,chalk,M.PLANK)
 if(!l)return
 for(let i=-4;i<=4;i++){
  wood(f,i*.72,3.109,.339,.113,.156,.916,chalk)
  wood(f,i*.72,3.072,.762,.137,.102,.107,0xded7c4)
 }
 for(let s of [-1,1]){
  rear.box(s*.082,1.771,.279,.043,.286,.038,brass,M.METAL)
  f.flat(s*1.24,.148,5.434,.405,8.988,0xbb8066,M.BRICKWALK)
  f.flat(s*4.379,.142,3.905,6.485,.83,slab,M.CONCRETE)
  downspout(f,s*8.714,.019,3.768,cap,l)
  pots(f.sub(1.426*s,.13,0,1.022),0,0,r,l,.553,0xc14845)
  ivy(f,3.577*s,.393,2.882,l,r)
  // Two untrimmed shrubs. Leave the red flowers just peeking out of
  // the higher lobes where the crown meets the white pergola.
  for(let i=0;i<6;i++){
   const t=i*2.399
   const x=s*(2.977+.484*cos(t)),z=1.494+.697*sin(t)
   bush(f,x,.116,z,.796+.085*cos(2*t),1.716+.557*cos(t+.9),i%2?laurel:0x49632f,r,l,i%3?0:0xbd3646)
  }
  bush(f,s*3.167,.711,1.374,.83,1.896,laurel,r,l,0xbf3b47)
  for(let i=0;i<11;i++){
   const x=(3.746+i*.491)*s
   bush(f,x,.128,r.b(.729,1.822),r.b(.441,.733),r.b(.509,1.08),i%4?pale:laurel,r,l)
   if(l===2)tuft(f,x,.144,2.289,.549,.439,0x7d932b,r)
  }
 }
 sign(rear,.382,1.307,.236,.403,.117,'1055',brass,'Serif',593,1)
 sconce(rear,-1.163,2.224,.026,l)
 // A planted margin, a short gate and a strip of pergola at the rear.
 const end=f.sub(-.37,-20.752,pi)
 for(let i=-5;i<=5;i++)wood(end,i*1.114,3.354,.913,.128,.159,2.195,cap)
 wood(end,0,3.271,1.818,11.601,.128,.165,cap)
 for(let x of [-5.477,0,5.477])wood(end,x,1.672,1.81,.117,3.21,.119,cap)
}

export function missionGarage(b,row,l,nav){
 if(nav)return
 const {f}=cottage(b,row,{...common,base:.204,ceiling:2.687,
  sideLights:{1:false,2:false,3:[0,1.838,1.961,.834,2,2,chalk]}},l)
 scroll(f.sub(0,.189),l,5.427,2.843,1.889,.148)
 f.box(0,1.539,.316,2.89,2.982,.117,shade,M.PLANK)
 wood(f,0,1.506,.369,2.731,2.689,.08,chalk)
 for(let s of [-1,1])wood(f,s*1.397,1.516,.416,.134,2.918,.099,cap)
 wood(f,0,2.932,.401,2.941,.179,.169,cap)
 f.flat(0,.143,1.124,3.507,2.277,slab,M.CONCRETE)
 if(!l)return
 for(let i=-2;i<=2;i++)wood(f,i*.646,1.495,.423,.048,2.636,.043,0xe5dfcb)
 for(let j=0;j<4;j++)wood(f,0,.823+j*.646,.436,2.69,.054,.057,cap)
 for(let s of [-1,1])downspout(f,s*2.567,.31,2.851,cap,l)
}
