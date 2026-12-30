// Arhaus, 820B. The two exposed elevations have different grids. At
// one end the upper level bridges the whole outdoor walk to the piers.
import {M,pi,ceil,tint} from '../palette.js'
import {glazing} from '../display.js'
import {galleries} from '../stanfordMall/storeys.js'
import {point,along,range} from '../stanfordMall/axis.js'
import {slab,letters,openPair,soffitLamp} from '../stanfordMall/shopfront.js'
import {drifts} from '../stanfordMall/flowers.js'
import {install,block} from './structures.js'
import {shell,pane,sides,lamps} from './promenade.js'
import {arhaus as u,loggia,designLevels,designOutline,designRoom,arDoor,arSide,returnStair} from './sandPlan.js'
import {roomSets} from './arhausHome.js'
import {switchback} from './switchback.js'

const iron=0x312f30,shale=0x515056,stone=0xd2c7b1,wood=0x87492f,bronze=0x844f37,ivory=0xf2ece0
const metal=0x494547,seal=0x1f2021,limestone=0xdacbb2,pine=0x99583a,wash=0xd8d5cc
const base=designLevels[1]-designLevels[0],low=11.735,high=12.802,P=pi/2
const SE=[
 [loggia,-3.32,0],[-3.32,-2.514,1],[-2.514,.277,0],[.277,1.419,2],
 [1.419,5.41,0],[5.41,6.357,1],[6.357,10.365,0],[10.365,11.974,1],
 [11.974,17.859,3],[17.859,18.343,2],[18.343,20.982,0],[20.982,21.913,1],[21.913,24.608,0]
]
const SW=[
 [0,1.042,2],[1.042,4.876,0],[4.876,6.19,1],[6.19,11.335,3],
 [11.335,12.778,2],[12.778,16.859,0],[16.859,18.121,4],[18.121,20.766,0],
 [20.766,22.119,1],[22.119,24.828,5]
]
const NE=[[0,.869,2],[.869,3.679,0],[3.679,4.499,1],[4.499,6.27,5]]
const entries=[arDoor,arDoor+2.114],lateral=[arSide,arSide+1.998]

function cladding(q,w,y,h,c,l){
 const nx=Math.max(1,Math.round(w/1.194))
 if(!l)return q.box(0,y+h*.5,-.118,w,h,.201,c,M.METAL)
 const n=h>1.819?2:1
 for(let i=0;i<nx;i++)for(let j=0;j<n;j++)
  q.box(((i+.5)/nx-.5)*w,y+(j+.5)*h/n,-.087,w/nx-.009,h/n-.007,.176,tint(c,1-.031*((j+i*3)%4)),M.METAL,17)
}
function pier(f,w,kind,l){
 const c=kind===4?wood:limestone
 pane(f,-w/2,w/2,low,c,-.083,0,.763,kind===4?M.MAPLE:M.LIMESTONE)
 if(kind===2||!l)return
 const n=kind===1?67:49
 for(let i=0;i<n;i++){
  const t=i%6,h=low/n
  f.box(0,h*(i+.5),-.045,w-.019,h-.016,.065+.03*(t===1||t===3),tint(c,.842+t*.041),kind===4?M.MAPLE:M.TRAVERTINE,1)
 }
}
function arch(f,w,kind,l){
 const top=kind===3||kind===5?high:low
 const b=w-.352,g=kind===3||kind===5
 for(let s of sides)f.box(s*(w/2-.095),top/2,0,.19,top,.741,shale,M.METAL)
 f.box(0,top-.115,0,w-.149,.23,.741,shale,M.METAL)
 f.box(0,4.857,.311,w-.188,.498,.204,shale,M.METAL)
 f.box(0,4.923,-.126,w-.201,.344,.694,wood,M.STRIP_OAK)
 if(l)for(let i=0;i<(b>4?3:2);i++)soffitLamp(f,b*((i+.5)/(b>4?3:2)-.5),4.754,-.152,l,metal,.056)
 cladding(f,b,5.079,1.64,bronze,l)
 glazing(f,0,b,6.694,9.602,b>3?2:1,seal,l,-.155,0,.057,.345)
 cladding(f,b,9.602,2.028,g?bronze:0x5a595b,l)
 f.box(0,11.641,-.107,b,.099,.497,iron,M.METAL)
 if(l){
  for(let y of [5.091,6.675,9.611])f.box(0,y,.011,b,.045,.11,iron,M.METAL)
  for(let i=1,n=ceil(b/1.679);i<n;i++)for(let y of [5.893,10.606])
   f.box((i/n-.5)*b,y,.011,.022,y<8?1.63:2.018,.036,iron,M.METAL)
 }
 if(kind===3){
  const t=Math.min(3.832,b*.819)
  letters(f,0,11.086,.05,t,.493,'ARHAUS',ivory,'Serif',539,8,true,.078)
 }
}
function doorLine(f,l,w,doors=[]){
 const h=4.64
 let start=0
 const panel=(a,b)=>{
  if(b-a<.06)return
  glazing(f,(a+b)/2,b-a,.049,h,Math.max(1,Math.round((b-a)/1.46)),iron,l,-.214,3.59,.062,.317)
  if(l)f.box((a+b)/2,.09,-.197,b-a,.154,.132,iron,M.METAL)
 }
 for(let x of doors){
  panel(start,x-.959)
  openPair(f,x,-.214,1.907,h,iron,l,{split:2.734,silver:0xceac79,brassKick:true})
  start=x+.959
 }
 panel(start,w)
 for(let x of [0,w])f.box(x,h*.5,-.172,.118,h,.217,seal,M.METAL)
 f.box(w*.5,4.65,-.217,w,.132,.461,iron,M.METAL)
}
function facade(f,[bays,side],l){
 for(let [a,b,k]of bays){
  const w=b-a,x=(a+b)*.5
  if([1,2,4].includes(k))pier(f.sub(x,0),w,k,l)
  else{
   arch(f.sub(x,0),w,k,l)
   if(side===1||side===0&&x<0)continue
   if(side===0&&k===3)doorLine(f.sub(a,0),l,w,entries.map(t=>t-a))
   else doorLine(f.sub(a,0),l,w)
  }
 }
}
function planter(q,l,w,d){
 q.box(0,.193,0,w,.387,d,shale,M.METAL)
 if(l){
  q.box(0,.39,0,w-.078,.019,d-.08,0x463c30,M.SOIL)
  drifts(q,0,.403,0,w-.188,d-.127,l,5,781,.228)
 }
}
function arcade(plan){
 const {q}=u
 const west=q.sub(loggia,-24.828,P)
 install(plan,q,facade,[SE,0],27.01)
 install(plan,west,facade,[SW,1],25.934)
 install(plan,q.sub(.3,-24.828,pi),facade,[NE,2],8.147)
 install(plan,q.sub(0,-24.828,P),(f,_,l)=>doorLine(f,l,24.828,lateral),null,25.74)
 for(let [a,b,k]of SW){
  if(k===1||k===2||k===4)block(plan,west.sub((a+b)/2,-.453),b-a,.917)
  else for(let s of [a+.086,b-.086])block(plan,west.sub(s,0),.181,.741)
 }
 for(let [a,b,k]of SE)if(b<0){
  if(k===1)block(plan,q.sub((a+b)/2,-.447),b-a,.837)
  else for(let s of [a+.086,b-.086])block(plan,q.sub(s,0),.181,.741)
 }
 block(plan,q.sub(loggia*.5,-24.874),-loggia,.556)
 for(let [x,z,a,w,d]of [[-5.967,-1.602,P,2.66,.582],[-4.678,.101,0,2.737,.709]]){
  const p=q.sub(x,z,a)
  block(plan,p,w,d)
  install(plan,p,(f,_,l)=>planter(f,l,w,d),null,w*.6+.341)
 }
 install(plan,q.sub(-2.98,-12.416),(f,_,l)=>{
  f.box(.038,4.864,0,5.838,.288,24.833,wood,M.STRIP_OAK)
  f.flat(0,-.007,0,5.963,24.815,0xd1c9b6,M.TRAVERTINE)
  for(let x of [-1.511,1.514])for(let j=-6;j<=6;j++)soffitLamp(f,x,4.722,1.819*j,l,metal,.081)
  if(l)for(let i=0;i<12;i++)f.box((i-5.5)*.461,4.709,0,.039,.039,24.761,pine,M.MAPLE)
 },null,13.431)
}

function elevations(plan){
 const {q,p}=u
 // The brick service side sits behind the display windows. Its steps
 // correspond to the stairs, lift boxes and stockroom shown on A100.
 for(let [i,a]of p.entries()){
  if(!i||i===p.length-1)continue
  const b=p[i+1],wall=along(q,a,b)
  const w=wall.len
  install(plan,wall,(f,_,l)=>{
   pane(f,-w*.5-.107,w*.5+.107,low,stone,-.025,0,.261,M.STUCCO)
   if(!l||w<2.27)return
   f.box(0,.131,-.294,w,.262,.099,metal,M.MAPLE)
   f.box(0,low,-.13,w+.049,.131,.393,metal,M.METAL)
   if(i===1||i===5)for(let s of sides){
    f.box(s*w*.221,7.974,-.022,w*.373,4.913,.216,shale,M.METAL)
    f.box(s*w*.221,8.019,.108,w*.34,4.547,.074,stone,M.STUCCO)
   }
  },null,w*.5+.442)
 }
 // The service notch under the top storey has one short extra return.
 install(plan,q,(f,_,l)=>{
  const a=along(f,designOutline[5],designOutline[6])
  pane(a,-a.len/2-.076,a.len/2+.114,low,stone,.036,-.015,.178,M.STUCCO)
  // The stockroom continues behind the sales floor downstairs. Above
  // it the north wall returns over its roof, short of the lift shaft.
  f.box(11.32,8.797,-24.627,22.257,5.687,.346,stone,M.STUCCO)
  if(l)f.box(11.32,6.215,-24.417,22.26,.232,.092,wood,M.MAPLE)
  slab(f,designOutline,11.138,.329,0x988d7d,M.STUCCO,stone,wash)
  slab(f,range(7.342,-31.095,22.349,-24.83),5.329,.297,stone,M.STUCCO,stone,wash)
 },null,39.88)
}
function floors(plan){
 const decks=galleries(plan,u.r,designLevels,[returnStair],designRoom)
 const [street,up]=decks,hole=switchback(decks,returnStair,base)
 up.nav.push(g=>{
  const q=u.q
  for(let [i,a]of designOutline.entries())g.wall(...point(q,...a),...point(q,...designOutline[(i+1)%designOutline.length]),.339)
 })
 install(street,u.q,(f,_,l)=>{
  const b=f.b,edges=[designRoom.outline,hole]
  b.poly(edges,designLevels[1],0xbeaa89,M.STRIP_OAK,1,4.172)
  const i=b.ii,k=b.vi
  b.poly(edges,f.y+5.316,wash,M.STUCCO)
  for(let j=i;j<b.ii;j+=3){
   const v=b.i[j];b.i[j]=b.i[j+2];b.i[j+2]=v
  }
  for(let j=k;j<b.vi;j++)b.n[j*4+1]=-126
  f.box(.039,4.986,-12.417,.423,.772,24.317,iron,M.METAL)
  f.box(12.303,4.974,-.263,24.619,.701,.358,wood,M.MAPLE)
  f.box(-2.821,5.026,-24.828,6.307,.619,.463,wood,M.MAPLE)
  f.box(-2.989,5.039,-.262,5.986,.568,.311,metal,M.METAL)
 },null,36.337)
 return decks
}
export function arhaus(plan){
 plan.envelope(designOutline.map(([x,z])=>[x-120.057,z-64.616]),'#918078')
 shell(plan,u,{height:0,paving:M.TERRAZZO,finish:0xada395,front:u.path.length,door:-.212,
  more:{0:[entries[1],1.881,-.212],[u.p.length-1]:lateral.map(x=>[x,1.889,-.212])}})
 arcade(plan)
 elevations(plan)
 const decks=floors(plan)
 for(let [k,deck]of decks.entries()){
  const q=u.q.sub(0,0,0,k*base),r=k?designRoom:u.r,level={name:r.name+' '+(k+1),q,r}
  const lines=[]
  for(let x of [-4.216,-1.163,1.754,4.919,8.171,11.318,14.171,17.527,20.665,23.189]){
   if(x<0&&!k)continue
   const z=x>22?-10.997:-23.633
   if(x>=11&&x<=18)lines.push([x,z,x,-17.997,4],[x,-11.574,x,-1.534,6])
   else lines.push([x,z,x,-1.344,x>22?5:10])
  }
  lamps(deck,level,lines,k?5.042:5.316,.09,iron)
  roomSets(deck,level,k)
 }
}
