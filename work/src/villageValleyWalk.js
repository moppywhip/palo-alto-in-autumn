// The short tiled eaves at the turn have two copper fascia signs.
// Powder-grey bolted timber, frameless glass, continuous sheet kicks.
import {M,pi,sin,cos,tint,rng} from './palette.js'
import {glass} from './display.js'
import {swing} from './doors.js'
import {sign} from './atlas.js'
import {fieldstone} from './villageLots.js'
import {bush,tuft,greens} from './garden.js'
import {flowers} from './lotus.js'
import {valleySide} from './villagePlan.js'
import {lulus,karas,howie,valleyTurn,counter50} from './villageValleyPlan.js'
import {karaMark,luluMark,howieMark,howieCard,splash,mosaic} from './villageValleyArt.js'
const timber=0x796d5f,grey=0x887e71,steel=0xafaead,silver=0xd2d1cd,iron=0x292729,
 white=0xfffaf0,yellow=0xebaa3e,green=0x246240,rust=0xac3f24,bark=0x534436
const half=s=>(s.hi-s.lo)/2
export const cakeSide=f=>f.sub(half(karas),0,valleySide.a-valleyTurn.a).sub(counter50/2,0)

function post(q,l,x,y=2.427,w=.206){
 q.box(x,y/2,.018,w,y,.234,timber,M.PLANK)
 if(!l)return
 q.box(x,y-.206,.139,w-.015,.377,.017,grey,M.METAL)
 q.box(x,y-.02,.14,w+.252,.129,.021,grey,M.METAL)
 if(l===2)for(let s of [-1,1]){
  for(let j=0;j<3;j++)q.disk(x+.051*s,y-.128-.104*j,.155,.016,.016,0x64594e,M.METAL,8)
  q.disk(x+.164*s,y-.025,.157,.017,.017,0x5f574f,M.METAL,8)
 }
}
function head(f,w,l){
 f.box(0,2.524,-.039,w-.014,.497,.305,timber,M.PLANK,47)
 f.box(0,2.294,.06,w-.018,.076,.164,grey,M.PLANK)
 f.box(0,2.316,-.146,w-.016,.141,.091,grey,M.PLANK)
 if(l===2)for(let j=0;j<3;j++)f.box((j-1)*w/3,2.251,.051,w/3-.016,.031,.13,bark,M.METAL)
}
function pane(f,a,b,n,l,frosted=false){
 const t=b-a
 for(let j=0;j<n;j++){
  const x=a+(j+.5)*t/n,w=t/n-.005,z=-.039
  f.box(x,.134,z,w,.254,.08,steel,M.METAL,31)
  f.box(x,2.175,z,w,.142,.078,steel,M.METAL)
  if(frosted)f.box(x,1.18,z-.029,w,1.871,.024,tint(0xa3b8ae,.94+.06*cos(x*2)),M.MATTE)
  glass(f,x,w,.261,2.106,z,frosted?.784:.289)
  if(!l)continue
  f.box(x,.26,z,w,.012,.085,silver,M.METAL)
  if(j)f.box(a+j*t/n,1.155,z,.012,1.826,.021,0x716e66,M.METAL)
 }
}
function pulls(f,x,l,double=true){
 if(!l)return
 for(let k of double?[-1,1]:[1]){
  const u=x+.066*k
  f.pole(u,.089,.773,.518,.015,iron,M.METAL,.015,7)
  for(let h of [.789,1.277])f.pipe([u,h,-.044],[u,h,.096],.014,iron,M.METAL)
 }
}
function opening(f,s,l,door=s){
 const {offset:x,recess:d,opening:w,hinge}=door,h=2.212
 const q=f.sub(x,-d)
 q.flat(0,.017,.008,w+.049,.257,0xb3a99c,M.STONE)
 q.flat(0,.02,-.522,w-.044,.803,s===karas?0x9d312c:0x50443e,M.FABRIC)
 swing(q,l,null,w,h,steel,silver,hinge,(u,l)=>{
  u.front(0,.153,.06,w-.067,.213,steel,M.METAL)
  if(!l)return
  if(s===howie){
   for(let [j,label]of ['Howie’s','ARTISAN','PIZZA'].entries())sign(u,0,1.68-j*.074,.066,.44,j?.057:.087,label,white,'Fraunces',650,-2)
  }
 })
}
function blade(f,x,z,w,h,face,light,stem,across=pi/2){
 const q=f.sub(x,z,across),y=2.12+h*.5
 q.box(0,y,0,w,h,.059,light,M.METAL)
 for(let k of [-1,1]){
  q.pole(k*w*.343,0,y+h/2-.013,stem,.009,iron,M.METAL,.009,5)
  q.sub(0,0,k>0?0:pi).front(0,y,.035,w-.011,h-.017,0xffffff,M.SIGN,face)
 }
}
function windowNotice(f,x,y,h,blue=false){
 f.front(x,y,.012,h*.781,h,blue?0x177f9a:white,M.MATTE)
 f.front(x,y+h*.239,.015,h*.612,h*.321,blue?white:0x8baeb5,M.MATTE)
 if(blue)f.disk(x,y+h*.239,.018,h*.098,h*.098,0x2774a1,M.MATTE,8)
 for(let i=0;i<4;i++)f.front(x,y-i*h*.093,.018,h*(i===2?.372:.613),h*.034,blue?white:iron,M.MATTE)
}
function order(f,l,d){
 const a=half(lulus)
 head(f,a*2,l)
 for(let x of [-a+.115,-2.684,1.181,a-.106])post(f,l,x)
 // The unlettered return to the left is opaque in the storefront view.
 pane(f,-a+.218,-2.791,2,l,true)
 pulls(f,(-a+.218-2.791)*.5,l)
 pane(f,-2.58,-1.368,1,l)
 pane(f,-.192,1.073,1,l)
 pane(f,1.286,2.554,1,l)
 pane(f,3.73,a-.207,1,l,true)
 pulls(f,4.759,l,false)
 opening(f,lulus,l)
 opening(f,lulus,l,lulus.extraDoors[0])
 f.box(-1.677,2.478,d+.193,3.643,.402,.087,green,M.METAL)
 f.front(-1.677,2.478,d+.241,3.6,.391,0xffffff,M.SIGN,luluMark(true))
 for(let j of [0,1]){
  f.box(.641+j*.235,2.48,d+.203,.228,.374,.067,bark,M.METAL)
  sign(f,.641+j*.235,2.481,d+.242,.189,.271,j?'9':'4',0xfce4a3,'Serif',580)
 }
 if(!l)return
 blade(f,1.183,.984,.666,.211,luluMark(),bark,.507)
 f.front(1.91,1.305,-.012,.944,.36,white,M.SIGN,luluMark())
 sign(f,1.91,1.052,-.01,.537,.079,'A Taqueria',white,'Sans',440,1)
 for(let i of [0,1]){
  let x=i?1.794:-1.973,y=i?1.938:1.427,col=i?green:yellow
  f.box(x,y,.004,.74,.237,.026,col,M.PLANK)
  sign(f,x,y,.022,.659,.171,i?'PICKUP':'ORDER',i?white:0x523e2a,'Narrow',600,8)
 }
 windowNotice(f,.252,1.731,.244)
 windowNotice(f,.771,1.654,.281)
 windowNotice(f,2.163,1.764,.25)
 f.front(.471,.941,.009,.592,.082,white,M.MATTE)
 sign(f,.473,.943,.012,.504,.056,'STORE HOURS',green,'Narrow',640,5)
 for(let i=0;i<5;i++)for(let x of [.338,.598])f.front(x,.837-i*.061,.011,.208+.021*cos(x*34+i),.013,white,M.MATTE)
 // Slim freestanding dispenser against the order/pickup partition.
 f.box(.916,.02,.14,.271,.031,.286,silver,M.METAL)
 f.box(.916,.592,.13,.129,1.168,.134,white,M.METAL)
 f.box(.916,1.13,.169,.182,.417,.112,0xe7e2da,M.METAL)
 f.front(.916,1.16,.228,.12,.262,iron,M.MATTE)
 f.box(.916,.954,.232,.11,.047,.086,steel,M.METAL)
}
function copper(f,x,l){
 const w=3.18,y=2.49,z=1.142
 f.box(x,y,z,w,.393,.08,0x9c5b43,M.METAL)
 f.front(x,y,z+.046,w-.012,.371,0xffffff,M.SIGN,karaMark())
 if(!l)return
 f.box(x,2.333,.451,1.351,.088,.174,grey,M.METAL)
 f.box(x,2.284,.497,1.226,.028,.079,0xffdb92,M.GLOW)
 for(let k of [-1,1]){
  const q=f.sub(x+k*1.663,z)
  q.pipe([0,2.571,-.068],[k*.095,2.581,.197],.017,steel,M.METAL)
  q.pipe([k*.095,2.581,.197],[-k*.006,2.494,.28],.015,steel,M.METAL)
  q.pipe([0,2.497,.289],[-k*.071,2.477,.184],.039,steel,M.METAL,.053,9)
 }
}
function packaging(f,l){
 // Mint film across the service panes. A pyramid of pink pastry
 // boxes leans against the woodwork by the entrance.
 const left=-half(karas)+.219
 pane(f,left,.079,3,l)
 f.box((left+.079)/2,1.16,-.245,.079-left,1.895,.033,0x93a89f,M.MATTE)
 if(!l)return
 const r=rng(352501)
 for(let j=0;j<6;j++){
  const x=-.136-j*.262,n=[7,7,8,10,9,8][j]
  for(let i=0;i<n;i++){
   const y=.263+.149*i,c=tint(0xf39fb0,r.b(.91,1.083)),z=r.b(-.172,-.156)
   f.box(x,y+.067,z,.257,.134,.13,c,M.MATTE)
   f.box(x,y+.131,z+.002,.261,.029,.134,tint(c,1.054),M.MATTE)
  }
 }
 f.box(-1.622,1.187,-.093,.017,1.859,.029,0x7a7166,M.METAL)
 f.box(-3.248,1.187,-.095,.017,1.859,.032,0x7a7166,M.METAL)
}
function bakery(f,l){
 const h=half(karas)
 head(f,h*2,l)
 post(f,l,-h+.109);post(f,l,.181);post(f,l,h-.113)
 packaging(f,l)
 pane(f,.286,1.514,1,l)
 pane(f,2.702,h-.219,1,l)
 f.box(.625,1.167,-.211,.738,1.882,.092,0xd3a066,M.MAPLE)
 f.box(.625,.306,-.154,.739,.17,.044,steel,M.METAL)
 opening(f,karas,l)
 copper(f,2.311,l)
 if(l){
  f.front(.879,1.488,-.018,.381,.373,0xffffff,M.SIGN,karaMark('glass'))
  sign(f,.879,1.289,-.013,.656,.103,'Kara’s Cupcakes',white,'Script',400)
  windowNotice(f,h-.613,1.62,.278,true)
  windowNotice(f,h-.617,1.321,.221)
  blade(f,-.411,.906,.481,.481,karaMark('blade'),0x6e5443,.355)
 }
 const side=cakeSide(f),u=counter50*.5
 head(side,counter50,l)
 for(let x of [u-.136,.491])post(side,l,x)
 pane(side,-u+.116,.385,2,l)
 pane(side,.597,u-.234,3,l)
 copper(side,-1.666,l)
 if(!l)return
 side.front(-2.702,1.576,-.008,.766,.746,0xffffff,M.SIGN,karaMark('glass'))
 side.front(-.854,1.508,-.009,.756,.756,0xffffff,M.SIGN,karaMark('round'))
 for(let k of [-1,1]){
  side.pole(1.591+k*.067,.081,.609,1.296,.012,silver,M.CHROME,.012,6)
  for(let y of [.633,1.88])side.pipe([1.591+k*.067,y,-.029],[1.591+k*.067,y,.079],.012,silver,M.CHROME)
 }
}
function pizza(f,l){
 const h=half(howie)
 head(f,h*2,l)
 for(let x of [-h+.117,-1.009,h-.103])post(f,l,x,2.598,.225)
 pane(f,-h+.221,-1.126,2,l)
 pane(f,.38,h-.219,3,l)
 opening(f,howie,l)
 // The open timbers include a ledger projecting 203 mm from the
 // front. The metal address numerals and joint straps sit on its face.
 sign(f,1.035,2.477,.217,.394,.251,'60',white,'Serif',700,3)
 if(l)for(let x of [-2.821,.164,2.94]){
  f.box(x,2.501,.212,1.103,.197,.017,grey,M.METAL)
  if(l===2)for(let s of [-1,1])for(let t of [-1,1])for(let j of [0,1]){
   f.disk(x+s*(.451-j*.092),2.503+t*.046,.224,.019,.019,0x685f52,M.METAL,8)
  }
 }
 blade(f,-1.344,1.14,1.457,.237,howieMark(),0x992926,.585)
 f.front(-2.834,1.331,-.022,1.354,1.328,0xffffff,M.SIGN,splash())
 if(!l)return
 for(let j of [0,1]){
  const x=.991+j*.807
  f.front(x,1.436,.006,.512,.705,0xffffff,M.SIGN,howieCard(j))
  for(let k of [-1,1])f.pipe([x+k*.205,1.786,-.019],[x+k*.205,2.121,-.018],.003,steel,M.METAL,.003,4)
 }
 const ada=f.sub(.607,.013)
 ada.front(0,.49,0,.148,.161,0x1658a2,M.MATTE)
 sign(ada,0,.49,.004,.123,.123,'♿',white,'Sans',550)
}

function pressedChair(q,l,c){
 q.box(0,.434,0,.376,.036,.382,c,M.METAL)
 q.box(0,.421,0,.368,.019,.409,tint(c,.7),M.METAL)
 q.box(0,.454,.015,.104,.002,.033,0x42271b,M.MATTE)
 for(let s of [-1,1]){
  for(let t of [-1,1]){
   const a=[s*.207,.012,t*.211],b=[s*.161,.426,t*.166]
   q.beam(a,b,.047,.021,c,M.METAL)
   if(l){
    q.beam(a,b,.018,.052,tint(c,.878),M.METAL)
    q.box(a[0],.012,a[2],.045,.021,.045,iron,M.MATTE)
   }
  }
  q.pipe([s*.181,.441,-.129],[s*.217,.783,-.179],.013,c,M.METAL,.013,6)
 }
 const shape=[[-.217,.783,-.179],[-.091,.833,-.239],[.091,.833,-.239],[.217,.783,-.179]]
 for(let i=1;i<shape.length;i++)q.pipe(shape[i-1],shape[i],.016,c,M.METAL,.016,7)
 q.beam([0,.424,-.194],[0,.833,-.239],.174,.026,c,M.METAL)
 if(l===2)for(let s of [-1,1])q.beam([s*.079,.434,-.183],[s*.098,.825,-.219],.017,.019,tint(c,1.244),M.METAL)
}
function redTable(q,l){
 q.pole(0,0,.033,.638,.034,iron,M.METAL,.03,8)
 for(let j=0;j<3;j++){
  const foot=q.sub(0,0,j*pi*2/3)
  foot.pipe([0,.184,0],[0,.022,.254],.015,iron,M.METAL,.016,5)
  foot.pipe([0,.457,0],[0,.727,.236],.018,iron,M.METAL,.015,5)
 }
 q.pole(0,0,.722,.043,.36,iron,M.METAL,.375,21)
 if(!l){q.pole(0,0,.766,.007,.364,0xaa473a,M.STONE,.365,14);return}
 const [u,v,U,V]=mosaic(),step=2*pi/24
 const t=a=>[(U+u)/2+(U-u)*.478*cos(a),(V+v)/2+(V-v)*.478*sin(a)]
 const p=a=>q.p(.366*cos(a),.768,-.366*sin(a))
 for(let i=0;i<24;i++){
  const a=i*step
  q.b.tri(q.p(0,.768,0),p(a),p(a+step),white,M.SIGN,[0,1,0],[(U+u)/2,(V+v)/2,...t(a),...t(a+step)])
 }
}
function palms(f,l,g){
 const mid=half(lulus)
 for(const [i,x,z,w] of [[0,8.35,4.19,2.819],[1,14.416,4.325,2.117]]){
  const q=f.sub(x-mid,z)
  if(g){g.rect(q,0,0,w+.069,1.102,.055);continue}
  const r=rng(3411+i)
  fieldstone(q,0,0,w,1.018,.444,l,-.069)
  q.flat(0,.471,0,w-.222,.867,0x6a4733,M.SOIL)
  if(!l)continue
  for(let j=-3;j<=3;j++){
   const t=j*(w-.447)/6,u=r.b(-.333,.329)
   bush(q,t,.469,u,.291,r.b(.339,.517),r.pick(greens),r,l,j%3?0xffcc6a:0xf07051)
   if(l===2){
    tuft(q,t,.472,-.28,.382,.321,r.pick(greens),r)
    flowers(q,t,.839,u,.164,l,r,true)
    flowers(q,t,.656,.281,.127,l,r,j%3===2)
   }
  }
 }
}
// A stack of reddish pressed-metal chairs, two flower-pattern tables
// and a third, smaller group by the frosted pane beside the bakery.
export const bistro49=[[6.147,3.016,35,21],[9.593,2.937,0,0],[15.079,.643,0,0]]
export function tables49(f,l,g,dine){
 if(!dine)palms(f,l,g)
 const mid=half(lulus)
 for(let [i,[u,z,a,b]]of bistro49.entries()){
  const q=f.sub(u-mid,z,(i-1)*.078)
  if(g){g.rect(q,0,0,1.592,.762,.049);continue}
  if(!dine){
   redTable(q,l)
   if(l&&i===0){
    q.box(-.039,.78,.029,.32,.015,.244,white,M.MATTE)
    q.pipe([-.168,.826,.024],[.07,.826,.072],.053,steel,M.METAL,.053,9)
    q.pole(.197,-.032,.771,.163,.048,0xc45824,M.GLAZE,.055,8)
    q.pole(.197,-.032,.934,.011,.059,white,M.MATTE,.059,9)
    q.pipe([.197,.948,-.032],[.166,1.059,-.045],.006,iron,M.MATTE,.006,5)
   }
   if(l&&i===2){
    q.box(0,.846,0,.187,.148,.106,iron,M.METAL)
    q.front(0,.85,.056,.168,.124,white,M.MATTE)
    q.box(0,.934,0,.144,.035,.013,white,M.MATTE)
   }
  }
  for(let k of [-1,1]){
   const seat=q.sub(k*(.562+.024*sin(i+k)),.059*cos(i*6+k*2),k*pi/2+.167*sin(i*2.176+k)),person=k<0?a:b
   if(dine){if(person)dine(seat,person);continue}
   pressedChair(seat,l,tint(i===2?rust:0xc33920,1+k*.075))
  }
 }
}
export function valleyFront(f,v,l){
 if(v.scene==='taco')order(f,l,v.d)
 else if(v.scene==='cake')bakery(f,l)
 else pizza(f,l)
}
