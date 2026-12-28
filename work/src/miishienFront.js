// Segmental, indigo frames over two unequal recesses. One projects to
// the face of the building, the other sits above the folding shopfront.
import {M,TAU,tint,rng} from './palette.js'
import {pic,sign} from './atlas.js'
import {iron,silver,paper} from './millwork.js'
import {swingPair} from './doors.js'
import {glazing} from './display.js'
import {miishien,noodles,foyerPots} from './miishienPlan.js'

const blue=0x25488f,navy=0x202c5f,denim=0x354d91,ochre=0xeeb456
const wood=0xc79865,metal=M.METAL,stucco=M.STUCCO
const face='#25448a',bone='#fff6df'
// A geometric brush emblem. Narrow interlocked pinions and nested
// stripes are the same bespoke drawing on the fascia and the back wall.

export function tiger(){
 return pic('rice-tiger',380,414,(c,w,h)=>{
  c.translate(w/2,h*.574);c.scale(1.929,1.929)
  const path=(p,color=face)=>{
   c.fillStyle=color;c.beginPath();c.moveTo(...p[0])
   for(let a of p.slice(1))c.lineTo(...a)
   c.closePath();c.fill()
  }
  for(let k of [1,-1]){
   c.save();c.scale(k,1)
   path([[9,-50],[12,-98],[30,-106],[79,-108],[93,-118],[83,-92],[62,-77],[60,-67],[34,-56]],bone)
   path([[14,-49],[16,-94],[32,-102],[83,-106],[74,-93],[54,-86],[52,-75],[32,-63]])
   path([[24,-55],[24,-91],[62,-99],[34,-86],[33,-73]],bone)
   path([[-1,-65],[29,-56],[69,-74],[57,-31],[67,5],[80,26],[60,24],[52,57],[23,70],[0,88]])
   path([[-1,-61],[30,-49],[62,-65],[48,-28],[58,4],[69,19],[53,18],[44,50],[22,63],[-1,78]],bone)
   path([[-1,-46],[28,-35],[6,-34],[9,-24],[32,-22],[6,-15],[0,6]])
   path([[55,-57],[49,-30],[33,-40]])
   path([[15,-3],[45,-18],[33,1],[23,5],[16,2]])
   path([[53,-6],[29,12],[53,3],[61,14],[42,16],[27,28],[36,47],[24,43],[22,32],[9,29],[6,21],[19,18]])
   path([[25,-1],[29,-8],[35,-10],[32,-4]],bone)
   path([[0,16],[0,7],[13,9],[2,21],[2,32],[21,48],[-1,66]])
   path([[4,40],[10,51],[12,43]],bone)
   c.restore()
  }
 })
}

function signboard(f,l){
 const q=f.sub(15.271,.041)
 if(!l){
  sign(q,-1.847,5.347,.042,3.17,.437,'575 MIISHIEN',paper,'Sans',730,3,true)
  sign(q,2.142,5.298,.067,3.122,.446,'正宗云南过桥米线',blue,'Heiti TC',630,2)
  return
 }
 const stroke=(x,y,w,h,s,number=false)=>{
  const cn=x>0
  for(let [u,v,z,c]of [[.042,-.064,.077,0x403126],[.013,-.021,.096,cn?paper:navy],[0,0,.106,cn?blue:0xfaf5eb]]){
   const edge=cn&&c===paper
   sign(q,x+u,y+v,z,edge?w+.079:w,edge?h+.066:h,s,c,cn?'Heiti TC':'Sans',edge?870:cn?680:number?670:780,number?-4:2,false,true)
  }
 }
 stroke(-3.169,5.309,.973,.62,'575',true)
 stroke(-1.623,5.421,1.978,.376,'MIISHIEN')
 stroke(-1.624,5.13,1.96,.194,'N O O D L E S')
 stroke(2.155,5.338,3.297,.501,'正宗云南过桥米线')
 q.disk(-.001,5.619,.131,.369,.339,navy,metal,23)
 sign(q,0,5.733,.158,1.023,1.122,tiger())
 for(let u of [-.228,.228])q.box(u,5.731,.072,.038,.503,.201,navy,metal)
}
function planter(f,l,x,y,z,k,seed,tall){
 const q=f.sub(x,z,0,y),R=rng(seed),r=k*.141,h=k*.229,c=R.pick([0xf5e4c5,0xd6d1ba,0x778472])
 q.pole(0,0,0,h*.771,r*.699,c,M.STONE,r,9)
 q.pole(0,0,h*.76,h*.24,r,c,M.STONE,r*1.038,9)
 q.pole(0,0,h,.011,r*.931,0x4c311e,M.SOIL,r*.922,9)
 for(let i=0;i<(l>1?16:8);i++){
  const p=q.sub(0,0,TAU*i*.618034,h)
  const t=tall?R.b(.288,.674):R.b(.062,.283),d=k*R.b(.089,.215)
  const c=R.pick([0x88933d,0x4b612b,0x678240,0x315c27])
  const x0=d*.289,w=k*R.b(.017,.042)
  const a=p.p(x0,0,0),b=p.p(d*.747,t*k*.773,w),u=p.p(d*(tall?.771:1.227),t*k,0),v=p.p(d*.768,t*k*.663,-w)
  p.b.tri(a,b,u,c,M.MATTE)
  p.b.tri(a,u,v,tint(c,1.172),M.MATTE)
 }
}
function lamp(f,l){
 f.disk(0,2.437,.096,.081,.079,navy,metal)
 f.pipe([0,2.437,.099],[0,2.491,.217],.017,0x3b4253,metal)
 f.pipe([0,2.491,.217],[0,2.46,.349],.016,iron,metal)
 f.pole(0,.342,2.337,.132,.071,navy,metal,.024)
 f.pole(0,.342,2.289,.066,.145,0x354464,metal,.066,13)
 f.pole(0,.342,2.285,.014,.143,0xffd993,M.GLOW,.126,12)
 if(l===2)f.ball(0,2.263,.343,.041,0xffdc8b,M.GLOW,.052,.04)
}
function canvas(q,w,l){
 const h=3.029,d=2.122,drop=.269
 q.box(0,h,.105,w,.136,.191,navy,metal)
 const P=(x,p,dy=0)=>q.p(x,h-p*drop+dy,p*d)
 const shade=0x234481
 for(let i=0;i<5;i++){
  const x0=(i/5-.5)*w,x1=((i+1)/5-.5)*w,c=tint(shade,i%2?.983:1.024)
  q.b.quad(P(x0,1),P(x1,1),P(x1,0),P(x0,0),c,M.FABRIC)
  q.b.quad(P(x0,0,-.013),P(x1,0,-.013),P(x1,1,-.013),P(x0,1,-.013),tint(c,.71),M.FABRIC)
  if(l===2)q.beam([x0,h+.004,0],[x0,h-drop+.004,d],.009,.012,0x2f5193,M.FABRIC)
 }
 q.front(0,h-drop-.084,d,w,.168,0x213f76,M.FABRIC)
 if(!l)return
 q.box(0,h-drop-.048,d-.061,w-.025,.074,.057,navy,metal)
 q.box(0,h-drop-.165,d-.012,w-.01,.013,.021,denim,M.FABRIC)
 for(let s of [-1,1]){
  const t=q.sub(s*(w/2-.046),0)
  t.box(0,2.869,.256,.056,.079,.466,blue,metal)
  t.beam([0,h-.096,.411],[-s*.349,2.793,1.188],.048,.049,navy,metal)
  t.beam([-s*.349,2.783,1.188],[0,h-drop-.053,d-.062],.051,.051,navy,metal)
  t.box(-s*.349,2.786,1.188,.079,.076,.079,silver,metal)
 }
}
function knee(q,l,w){
 q.box(0,.441,.013,w,.557,.17,wood,M.PLANK)
 if(l){
  for(let s of [-1,1])q.box(0,.441,s*.109,w-.037,.522,.026,tint(wood,s>0?1.124:.787),M.PLANK)
  for(let i=0;i<3;i++){
   q.box(0,.294+.145*i,.126,w-.047,.012,.014,0xa37446,M.PLANK)
   q.box(0,.296+.145*i,-.126,w-.044,.007,.014,0x855d32,M.PLANK)
  }
 }
 q.box(0,.712,0,w+.019,.053,.311,blue,metal)
}
function transom(q,w,l){
 for(let [x,h] of [[-w/6,4.917],[w/6,4.917]]){
  q.box(x,(3.073+h)/2,0,.108,h-3.073,.163,blue,metal)
  if(l===2)q.box(x+.012,(3.084+h)/2,.093,.079,h-3.099,.023,denim,metal)
 }
 q.box(0,3.121,0,w,.126,.207,blue,metal)
 q.box(0,3.066,0,w,.049,.259,navy,metal)
}
function doorBay(q,w,l){
 const s=noodles(q.b),v=miishien.opening
 swingPair(s.sub(miishien.door,0),l,null,v,2.273,blue,silver)
 glazing(q,0,w,2.461,3.116,4,blue,l,0,0,.066,.452)
 for(let i of [-1,1]){
  const p=q.sub(i*(w+v)/4,0)
  knee(p,l,(w-v)/2-.025)
  glazing(p,0,(w-v)/2-.04,.734,2.429,1,blue,l,-.012,0,.056,.351)
 }
 if(!l)return
 sign(q,.021,2.737,.031,.529,.209,'326',paper,'Sans',718,4)
 const a=q.sub(-1.535,-.064)
 a.disk(0,2.013,0,.331,.177,0x191e22,M.METAL,21)
 a.ring(0,2.013,.011,.288,.137,.009,0x5798e2,M.GLOW,21,0,TAU)
 sign(a,0,2.012,.021,.414,.127,'OPEN',0xff532d,'Sans',770,3,true)
 const inside=a.sub(0,-.013,Math.PI)
 sign(inside,0,2.006,0,.373,.133,'575',0xf1dbbd,'Sans',739,5)
 if(l===2)for(let s of [-1,1])a.pipe([s*.167,2.151,0],[s*.182,2.42,.049],.004,iron,metal)
}
function foldingBay(q,w,l){
 for(let j=0;j<4;j++)knee(q.sub(w*(j/4-.375),0),l,w/4-.017)
 glazing(q,0,w,.73,3.117,4,blue,l,.009,0,.073,.444)
 for(let i=0;i<4;i++){
  const t=q.sub((i-1.5)*w/4,-.003)
  if(l===2){
   for(let r of [1.053,1.994,2.671])t.pole(-w/8+.058,.084,r,.116,.014,iron,metal)
   t.box(0,.413,.017,w/4-.061,.168,.013,wood,M.PLANK)
  }
 }
 if(!l)return
 q.pole(-1.494,.13,1.076,.537,.018,silver,M.CHROME)
 for(let y of [1.114,1.57])q.pipe([-1.494,y,.014],[-1.494,y,.132],.017,silver,M.CHROME)
 if(l===2)for(let x of [1.64,1.359,-1.63,-1.28])planter(q,l,x,.736,.119,.534,x*297)
}
export function miishienFront(f,l,segmental){
 const d=.971
 for(let [x,w]of [[11.16,.18],[15.4125,.355],[19.35,.26]]){
  f.box(x,2.824,-d/2,w,5.648,d,ochre,stucco)
  if(l){
   f.box(x,1.473,.005,w+.014,2.648,.094,0xdca556,stucco)
   f.box(x,2.772,.063,w+.021,.044,.033,0xcb9441,stucco)
   lamp(f.sub(x,0),l)
  }
 }
 for(let [x,w]of [[13.2425,3.985],[17.405,3.63]]){
  const p=segmental(f,x,w,4.557,.405,5.631,x<15?.139:d,ochre,blue,l,d)
  transom(p,w,l)
  const q=f.sub(x,-d)
  if(x<15)doorBay(q,w,l)
  else foldingBay(q,w,l)
  canvas(q,w-.041,l)
  if(l===2&&x>15)for(let i=-2;i<=2;i++){
   const u=i*.603,h=4.911-.12*u*u
   f.pole(x+u,-.514,h,.102,.06,0xffe2a6,M.GLOW,.056,8)
  }
 }
 signboard(f,l)
 if(!l)return
 const floor=noodles(f.b)
 for(let [a,x,z,k]of foyerPots)planter(floor,l,a+x,0,z,k,x,k>1||a<0)
 f.box(15.41,1.476,.089,.201,.298,.059,iron,metal)
 f.box(15.41,1.475,.127,.163,.189,.026,0x697074,M.GLASS)
 sign(f,19.357,1.998,.072,.216,.102,'326',navy,'Sans',635,2)
}
