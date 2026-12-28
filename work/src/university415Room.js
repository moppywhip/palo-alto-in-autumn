// Built from the merchant's gallery and the architect's three views.
// Local depth increases from the entrance toward the oak panelled end.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {sign} from './atlas.js'
import {iron,silver} from './millwork.js'
import {glass} from './display.js'
import {rooflight,ridgeY,skylights} from './plymire.js'
import {strapLeaves} from './straps.js'
import {at415,optician,mirrors,shelves,globes,bar,fitting,opticianSeats} from './university415Plan.js'
import {framePair} from './university415Frames.js'

const felt=0xbabab6,ash=0xe1b07a,white=0xfaf9f6,coal=0x242123
const dark=0x66492f,cabinet=0xe4e0dc,oat=0xc79766,umber=0x886045
const wood=M.MAPLE,metal=M.METAL,tile=M.LIMESTONE,mirror=M.CHROME,vinyl=M.VINYL
const height=optician.ceiling-optician.y,width=2.397,D=optician.depth
const gold=0xb59246
const side=(f,s,d)=>f.sub(s*width,-d,s*pi/2)
const back=f=>f.sub(0,-D)

function shelter(f,l){
 // The light well opens into the barrel roof in the arch survey.
 const h=height,d=11.47,[X,W]=skylights[0],x=X-optician.x
 function ceiling(x,w,d,D){
  f.box(x,h+.041,-(d+D)/2,w,.082,D-d,white,M.STUCCO,32)
 }
 ceiling(0,2*width,.128,d-.912)
 ceiling(0,2*width,d+.912,D+.068)
 for(let s of [-1,1]){
  const U=x+s*(W*.5+.315)
  ceiling((U+width*s)*.5,width-U*s,d-.912,d+.912)
  const wall=side(f,s,D*.5)
  wall.front(0,h/2,0,D,h,white,M.STUCCO)
  wall.box(0,.086,.019,D-.026,.172,.05,0xb2916f,wood)
 }
 rooflight(f,x,h,d,W,ridgeY(d)-optician.y+.132,l)
 // White inner plaster returns on the paired clerestories, deep enough
 // to conceal the unpainted back of the projecting sign.
 const street=f.sub(0,-.246,pi)
 const c=white,lo=4.377,hi=5.963,y=(lo+hi)*.5
 street.front(0,3.758,0,width*2,1.238,c,M.STUCCO)
 street.front(0,(hi+h)*.5,0,width*2,h-hi,c,M.STUCCO)
 street.front(0,y,0,.706,hi-lo,c,M.STUCCO)
 for(let s of [-1,1]){
  const x=width-1.233
  street.front((width-x/2)*s,y,0,x,hi-lo,c,M.STUCCO)
  const p=street.sub(.793*s,0)
  for(let j of [-1,1]){
   p.box(j*.429,y,-.033,.027,hi-lo,.072,c,M.STUCCO,13)
   p.box(0,j===1?hi:lo,-.014,.913,.044,.166,c,tile)
  }
 }
 const q=back(f)
 q.front(0,h*.5,0,width*2,h,white,M.STUCCO)
 f.flat(0,-.002,-D/2,width*2,D,0x996d4c,M.PLANK)
 if(!l)return
 const r=rng(41577),n=22,dx=width*2/n
 for(let i=0;i<n;i++){
  const u=-width+(i+.5)*dx
  let a=0,b=r.b(.532,2.041)
  for(let j=0;j<14&&a<D;j++){
   b=Math.min(b,D)
   const c=tint(0xcda37a,r.b(.883,1.081))
   f.flat(u,.001,-(a+b)/2,dx-.002,b-a-.003,c,wood,[r()*.339,r()*.622,.493,.932+.167*(b-a)])
   a=b;b+=r.b(1.383,3.222)
  }
 }
 // The long fascia above the lit cabinetry falls to a lower plaster
 // return over a concealed, almost flush door at the rear left.
 q.box(0,1.686,.069,width*2,3.417,.128,0x63472e,wood)
 q.box(0,3.374,.141,width*2,.029,.021,0xfff4de,M.GLOW)
 for(let i=0;i<11;i++){
  const y=.155+i*.303
  let x=-width
  while(x<width-.006){
   let v=Math.min(width,x+r.b(1.222,2.573))
   q.front((x+v)*.5,y,.137,v-x-.002,.302,tint(ash,r.b(.898,1.034)),wood)
   x=v
  }
 }
 const door=q.sub(-1.173,.144)
 for(let s of [-1,1])door.box(.489*s,1.136,.007,.013,2.269,.012,umber,wood,1)
 door.box(0,2.269,.01,.996,.014,.017,umber,wood,1)
 door.pole(.388,.035,.947,.105,.008,0xd2a666,metal,.01,5)
 const pot=f.sub(1.527,-13.262)
 pot.pole(0,0,.007,.369,.189,0xc58152,M.GLAZE,.242,15)
 pot.pole(0,0,.338,.046,.25,0xe39858,M.GLAZE,.252,16)
 pot.pole(0,0,.385,.017,.234,dark,M.SOIL,.228,15)
 if(l===2)for(let j=0;j<5;j++){
  let a=j*TAU/5
  strapLeaves(pot,.085*cos(a),.379,.084*sin(a),.276,.593,j%2?0x3a6133:0x224227,r)
 }
}
function pill(q,l,h,r){
 // One solid reflected silhouette, avoiding a seam across the semicircles.
 const half=h*.5-r,G=0xa6aab0
 q.box(0,0,0,r*2,half*2,.036,0x36332e,metal,14)
 q.front(0,0,.02,2*r,2*half,G,mirror)
 if(!l)return
 for(let s of [-1,1]){
  const n=l===2?19:8
  const p=(i,z)=>q.p(r*cos(i*pi/n),s*(half+r*sin(i*pi/n)),z)
  for(let i=0;i<n;i++){
   const j=s>0?i:n-i-1
   q.b.tri(q.p(0,s*half,.02),p(j,.02),p(j+1,.02),G,mirror,[-q.v,0,q.u])
   q.b.quad(p(i,.02),p(i+1,.02),p(i+1,-.019),p(i,-.019),iron,metal)
  }
 }
}
function pier(q,l){
 q.box(0,1.736,.047,.776,3.499,.159,white,M.STUCCO,31)
 q.box(0,.173,.123,.799,.047,.059,cabinet,M.STUCCO,17)
 const p=q.sub(0,.171,0,1.519)
 pill(p,l,1.914,.255)
 if(!l)return
 // Black perforated grille above the mirror.
 q.disk(0,2.953,.127,.148,.148,cabinet,metal,16)
 q.disk(0,2.953,.131,.132,.132,coal,metal,16)
 if(l===2)for(let j=-2;j<=2;j++)
  q.box(j*.046,2.953,.136,.008,2*Math.sqrt(.117**2-(j*.046)**2),.004,0x56514d,metal,1)
}
function display(q,l,s,w,bay,row,j){
 const r=rng(bay*179-89*s+row*434+j*62)
 const shades=s===1&&(row===2||r()<.26)||r()<.142
 const count=w>.801?3:2
 const kind=r.pick([0,1,2,3,3,4,5,6])
 for(let i=0;i<count;i++){
  const x=(i-(count-1)*.5)*.232
  const a=q.sub(x,.156,r.b(-.086,.079))
  const h=r.pick([.014,.031,.047,.067])
  a.box(0,h/2,0,.192,h,.158,r()<.571?white:0xc29979,M.MAPLE,31)
  framePair(a.sub(0,.043,0,h+.001),l,Math.floor(81*r())+125*i,shades,r()<.434?kind:-1)
 }
 if(l===2&&(count===2||r()>.516)){
  const u=q.sub(w/2-.062,.147,-.038)
  u.beam([0,.002,.046],[0,.104,-.018],.016,.073,0xb0b5b0,metal)
  u.b.quad(u.p(-.031,.018,.047),u.p(.031,.018,.047),u.p(.031,.098,-.002),u.p(-.031,.098,-.002),0x394754,M.MATTE)
  for(let i=0;i<3;i++){
   const v=.023+i*.013,z=.046-.008*i
   u.b.quad(u.p(-.018,v,z),u.p(.016,v,z),u.p(.016,v+.004,z-.004),u.p(-.018,v+.004,z-.004),white,M.FABRIC)
  }
 }
}
function airplant(q,l){
 const pot=0x834328
 q.pole(0,0,.002,.077,.048,pot,M.GLAZE,.075,9)
 q.pole(0,0,.061,.027,.079,0xb0673b,M.STONE,.08,9)
 q.pole(0,0,.086,.006,.071,0x423524,M.SOIL,.071,9)
 if(l===2)strapLeaves(q,0,.086,0,.207,.196,0x799160,rng(735))
}
function vitsoe(f,l,s,bay){
 const [d,D,...list]=shelves[bay],brands=list[s<0?0:1]
 const w=D-d,dw=w/brands.length,q=side(f,s,(D+d)/2)
 q.box(0,1.431,.046,w,2.841,.089,felt,M.FABRIC)
 q.box(0,2.859,.061,w,.021,.079,0xfff8eb,M.GLOW)
 q.box(0,.669,.242,w,.468,.34,0x514c48,metal)
 q.box(0,.919,.249,w+.021,.033,.371,white,tile)
 q.box(0,2.238,.19,w,.084,.304,0xece8e5,metal)
 q.box(0,2.187,.233,w-.032,.026,.187,0xfff9f0,M.GLOW,47)
 if(!l)return
 for(let [j,title]of brands.entries()){
  const p=q.sub(-w/2+(j+.5)*dw,0)
  p.box(0,2.252,.337,dw-.008,.178,.066,0x38312b,metal)
  sign(p,0,2.258,.373,dw*.857,.075,title,white,'Sans',500,6)
  for(let row=0;row<3;row++){
   const y=.515+row*.153
   p.box(0,y,.418,dw-.009,.148,.025,cabinet,M.MATTE,29)
   p.box(0,y+.057,.433,.101,.034,.007,coal,M.MATTE,1)
   const h=1.202+.324*row
   p.box(0,h,.208,dw-.004,.024,.237,white,metal,49)
   const next=p.sub(0,0,0,h+.012)
   display(next,l,s,dw,bay,row,j)
   if(l===2)for(let k of [-1,1]){
    const x=k*(dw/2-.051)
    p.box(x,h-.028,.178,.009,.018,.141,silver,metal)
    p.beam([x,h-.075,.092],[x,h-.029,.236],.011,.009,0x999490,metal)
   }
  }
 }
 for(let j=0;j<=brands.length;j++){
  const x=-w/2+j*dw
  q.box(x,1.524,.105,.019,1.418,.028,0x928d86,metal)
  if(l===2)for(let i=0;i<21;i++)q.front(x,.987+.057*i,.121,.006,.016,0x323333)
 }
 if(!bay&&s<0)airplant(q.sub(-w/2+.277,.292,0,.936),l)
}
function casework(f,l,s){
 const start=10.538,end=D-.067
 const p=side(f,s,(start+end)*.5)
 const width=end-start
 p.box(0,1.632,.183,width,3.247,.346,0xa57249,wood)
 p.box(0,3.251,.159,width+.014,.043,.342,ash,wood,17)
 p.box(0,.102,.341,width,.169,.057,0x5e402f,wood,1)
 if(!l)return
 const R=rng(1128+49*s),w=.845,label=s<0?'CARTIER':'LINDBERG'
 for(let i=0;i<3;i++){
  const q=p.sub((i-1)*w,0)
  for(let [j,y]of [.219,.402,.584,.766,1.182].entries()){
   q.box(0,y,.347,w-.009,j===0?.177:.175,.053,tint(oat,R.b(.938,1.127)),wood,29)
   q.pipe([0,y+.029,.379],[0,y+.029,.399],.012,gold,mirror,.019,7)
  }
  for(let h of [.983,1.393]){
   q.front(0,h,.357,w-.009,.226,0xfff9ed,M.GLOW)
   q.box(0,h-.114,.407,w-.014,.013,.117,0xfff9e2,M.GLOW)
   for(let j=-1;j<=1;j++){
    const a=q.sub(j*.246,.402,0,h-.111)
    const v=j===0?.038:0
    if(v)a.box(0,.019,0,.176,.038,.091,white,M.MATTE)
    framePair(a.sub(0,.042,j*.06,v),l,Math.floor(R()*271),R()>.53)
   }
  }
 }
 p.box(0,2.379,.339,width-.006,1.716,.054,tint(ash,.916),wood,31)
 for(let k of [-1,0,1])p.box(0,2.365+k*.478,.369,width-.023,.005,.008,0x9f7049,wood,1)
 for(let v of [-1,1])p.box((1.2+.306)*v,.816,.35,.462,1.391,.053,tint(ash,.919),wood,31)
 sign(p,0,1.766,.371,1.171,.117,label,dark,'Sans',500,7)
}
function cabinetry(f,l){
 for(let s of [-1,1]){
  for(let d of mirrors)pier(side(f,s,d),l)
  for(let j=0;j<shelves.length;j++)vitsoe(f,l,s,j)
  casework(f,l,s)
 }
}

function glassInset(q,l,s){
 const w=.548,d=1.429,h=.157
 const p=q.sub(s*(bar.width-w)/2,0,0,bar.top-h)
 p.flat(0,.003,0,w,d,felt,M.FABRIC)
 if(!l)return
 // Rimless, translucent top. Side glass spans the cut-out in the bar.
 p.flat(0,h,0,w,d,0x6a0000,78,[0,0,1,1])
 p.box(0,h-.004,0,w-.003,.008,d-.003,0x82aaa2,M.GLASS,1|2|4|8)
 glass(p.sub(w*s/2,0,-s*pi/2),0,d,.023,h-.006,0,.367)
 p.box(w*s*.5,.009,0,.027,.029,d,0x725135,wood,63)
 p.box(-w*s*.5,h/2,0,.021,h,d,white,vinyl,13)
 for(let j=-2;j<=2;j++){
  const u=p.sub(0,.253*j,-s*pi/2,.008)
  u.box(0,.009,0,.224,.018,.451,0xd6c9ab,M.FABRIC,31)
  for(let z of [-.096,.11]){
   const r=rng(513+s+17*j+81*z)
   framePair(u.sub(0,z,.017*sin(j*.061+z),.021),l,Math.floor(r()*637),r()<.45)
  }
 }
}
function vanity(q,l){
 q.pole(0,0,0,.012,.087,silver,mirror,.087,12)
 q.pole(0,0,.012,.347,.009,silver,mirror,.01,7)
 q.box(0,.207,0,.023,.312,.018,silver,mirror)
 for(let s of [-1,1]){
  q.pipe([0,.263,0],[.149*s,.264,0],.006,silver,metal,.006,5)
  q.pole(s*.144,0,.293,.026,.008,coal,metal,.008,5)
 }
 const p=q.sub(0,0,0,.317),P=(x,y,z=0)=>p.p(x,.913*y+.408*z,z*.913-.408*y)
 for(let s of [-1,1]){
  const x=.127*s
  q.b.quad(P(-x,-.163,.007*s),P(x,-.163,.007*s),P(x,.163,.007*s),P(-x,.163,.007*s),0xa9a9a5,mirror)
  p.beam([x,-.153,.067],[x,.153,-.067],.009,.009,silver,metal)
  p.box(0,.151*s,-.066*s,.261,.012,.015,iron,mirror)
 }
}
function bench(f,l){
 const p=bar,a=p.width,w=.548
 const cuts=[[4.477,1],[7.697,-1]]
 const fill=(u,v,x,w,y,d,c,m)=>f.box(x,y,-(u+v)/2,w,d,v-u,c,m)
 fill(p.start+.037,p.end-.02,0,a-.044,p.top-.211,.096,0x977453,wood)
 let last=p.start
 for(let [d,s]of cuts){
  fill(last,d-.715,0,a,p.top-.085,.17,white,tile)
  last=d+.715
  fill(d-.714,last,-w*s*.5,a-w,p.top-.084,.166,white,tile)
  // A continuous grain returns below each glazed rectangle.
  f.box(.47*s,p.top-.181,-d,.034,.134,1.428,oat,wood)
  glassInset(f.sub(0,-d),l,s)
 }
 fill(last,p.end,0,a,p.top-.084,.168,white,tile)
 for(let d of [3.693,5.362,7.928,9.157]){
  f.box(0,.401,-d,.421,.811,.779,oat,wood,15)
  for(let s of [-1,1])f.box(.137*s,.409,-d,.111,.822,.812,0xdeb280,wood,31)
 }
 if(!l)return
 vanity(f.sub(0,-5.926,pi/2+.354,p.top),l)
 // Binding trays and unfolded frames at the fitting stations.
 for(let [i,s]of [[0,-1],[1,1],[2,1]]){
  const q=f.sub(s*.277,-[4.618,5.425,7.493][i],-s*pi/2,p.top)
  q.box(0,.012,0,.229,.026,.188,coal,vinyl)
  q.flat(0,.026,0,.205,.144,0xe5d1a4,M.FABRIC)
  framePair(q.sub(.019,.007,i*.137,.027),l,108+i,i===2,i*2)
 }
 const desk=fitting(f)
 desk.box(0,.729,0,1.017,.051,.714,0xd8ab77,wood)
 desk.box(.469,.369,0,.058,.739,.679,0xdeaf7d,wood,15)
 desk.box(0,.768,0,.324,.022,.265,0x4a3022,vinyl)
 desk.flat(0,.781,0,.282,.216,cabinet,M.FABRIC)
 framePair(desk.sub(.026,.004,.074,.782),l,457,false,5,gold)
 const reg=f.sub(0,-9.015,0,p.top)
 reg.box(0,.156,0,.957,.354,.203,0x9f7855,wood)
 reg.box(0,.32,-.471,.971,.041,.697,silver,metal)
 reg.box(0,.178,-.46,.646,.279,.354,0x464747,metal)
 reg.box(.001,.307,-.277,.792,.102,.041,0x41413e,M.MATTE)
 reg.box(.001,.342,-.456,.804,.017,.421,0x79918c,M.GLASS)
 if(l===2)for(let x of [-.244,.015,.266]){
  const q=reg.sub(x,-.391,0,.351)
  q.box(0,.011,0,.211,.019,.336,white,vinyl,31)
  framePair(q.sub(.011,.041,.023,.024),l,213+x*13,true)
 }
}
function stool(p,l){
 p.pole(0,0,.704,.043,.179,0x2b2625,metal,.192,15)
 p.pole(0,0,.743,.026,.188,0x342d29,vinyl,.167,14)
 const shade=0x201f1d
 for(let s of [-1,1]){
  for(let k of [-1,1])p.beam([s*.152,.007,k*.143],[s*.103,.723,k*.097],.023,.022,shade,metal)
  if(l===2){
   p.box(.133*s,.285,0,.017,.023,.277,shade,metal)
   p.box(0,.287,.129*s,.275,.022,.019,shade,metal)
   p.box(.138*s,.205,0,.013,.014,.277,shade,metal)
   p.box(0,.207,.133*s,.277,.013,.019,shade,metal)
  }
 }
}
function lounge(p,l){
 for(let s of [-1,1]){
  for(let k of [-1,1])p.pole(.191*s,k*.204,0,.456,.015,iron,metal,.017,6)
  p.pole(.191*s,-.195,.405,.329,.011,iron,metal,.017,6)
 }
 p.box(0,.421,0,.496,.071,.467,umber,vinyl,31)
 p.box(0,.459,0,.478,.038,.458,0xae7952,vinyl,31)
 p.box(0,.706,-.224,.479,.186,.068,0xb88a65,vinyl)
 p.ball(0,.787,-.224,.241,0xbf9063,vinyl,.086,.035,9)
}
function track(f,l){
 // Three lines of opal glass suspended in front of the deep rooflight.
 const opal=0xfff7e7
 for(let [i,d]of globes.entries())for(let s of [-1,0,1]){
  const x=.953*s,y=3.412+.13*(s===0)+.032*cos(i)
  f.pole(x,-d,y+.156,height-y-.156,.005,silver,metal,.006,5)
  f.ball(x,y,-d,.169,opal,M.GLOW,.169,.169,l===2?14:8)
  if(l===2)f.pole(x,-d,y+.153,.048,.039,cabinet,metal,.036,7)
 }
 const d=bar.start+.091,D=bar.end-.61
 f.box(0,2.533,-(d+D)/2,.176,.175,D-d,coal,metal)
 for(let a of [d+.109,D-.054,(d+D)/2]){
  f.pole(0,-a,2.621,height-2.621,.008,0x414141,metal,.008,5)
 }
 f.box(0,2.446,-(d+D)/2,.138,.013,D-d-.061,0xfff9ee,M.GLOW,32)
 for(let s of [-1,1]){
  f.box(s*2.211,3.151,-5.309,.106,.072,9.335,0xfff6ee,M.GLOW,17)
 }
}
export function opticalRoom(b,l){
 const f=at415(b)
 shelter(f,l)
 cabinetry(f,l)
 bench(f,l)
 track(f,l)
 if(l)opticianSeats(b,(q,k,high)=>high?stool(q,l):lounge(q,l))
}
