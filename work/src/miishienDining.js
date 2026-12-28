// 575 Miishien. The columns and crossing arches divide the tall room
// into paired bays, and form a narrow vaulted aisle down its length.
import {M,pi,TAU,abs,sqrt,min,cos,sin,rng,tint} from './palette.js'
import {pic,sign,textFit} from './atlas.js'
import {paper,iron,silver} from './millwork.js'
import {tablet,room,counter} from './display.js'
import {posts,miishien,noodles,host,topping} from './miishienPlan.js'
import {roomArt,artGlass,ceilingPanel} from './miishienArt.js'
import {tables} from './miishienFood.js'

const plaster=0xebac48,wall=0xe8ab3d,maize=0xf7bf5b,night=0x293868,indigo=0x254182
const shadow=0x302937,oak=0x934f21,maple=0xad7036,walnut=0x563222,brass=0xc89448
const stone=M.STONE,wood=M.PLANK,metal=M.METAL,stucco=M.STUCCO,gilt=0xf4bd58
const H=5.18,D=miishien.depth,W=miishien.half,S=miishien.service
const u=.019,postW=.45,postD=.457,spring=2.478
function arch(q,w,depth,apex,l,tone){
 const half=w/2,t=depth/2,n=l===2?24:l?16:8
 const radius=(half*half+(apex-spring)**2)/w
 function p(i){
  const a=pi*min(i,n-i)/n
  const x=(1-cos(a))*half,y=spring+sqrt(x*(2*radius-x))
  return [i*2<=n?x-half:half-x,y]
 }
 for(let i=0;i<n;i++){
  const [x,y]=p(i),[X,Y]=p(i+1)
  const A=q.p(x,y,t),B=q.p(X,Y,t),C=q.p(x,y,-t),D=q.p(X,Y,-t)
  q.b.quad(A,B,q.p(X,H,t),q.p(x,H,t),tone,stucco)
  q.b.quad(D,C,q.p(x,H,-t),q.p(X,H,-t),tone,stucco)
  q.b.quad(B,A,C,D,tint(tone,.834),stucco)
 }
}
function spot(q){
 q.disk(0,2.043,.026,.073,.074,iron,metal)
 for(let s of [-1,1]){
  const p=q.sub(0,0,s*.882)
  p.pipe([0,2.062,.07],[0,2.006,.259],.026,iron,metal)
  p.pipe([0,2.082,.203],[0,1.949,.361],.047,0x232321,metal,.052,9)
  p.pipe([0,1.948,.363],[0,1.945,.368],.046,0xffda86,M.GLOW,.044,8)
 }
}
function mosaic(){
 return pic('575 ultramarine mosaic',232,415,(g,w,h)=>{
  const r=rng(57513),c=['#192734','#304768','#354659','#27356c','#425268','#1d355b','#416e87','#596682','#71828a','#46688b']
  g.fillStyle='#141d2e';g.fillRect(0,0,w,h)
  for(let j=0;j<13;j++){
   let y=r.b(-55,1)
   while(y<h){
    let a=r.b(27,58)
    g.fillStyle=r.pick(c);g.fillRect(j*18+1,y+1,16,a-2)
    if(r()<.68){
     g.fillStyle=r.pick(['#93a1a4','#849caa','#8398a0'])
     g.fillRect(j*18+2,y+2,2,a-12)
    }
    y+=a
   }
  }
 })
}
function column(q,l,i){
 q.box(0,H/2,0,postW,H,postD,wall,stucco)
 q.box(0,.563,0,.502,1.126,.514,0x1b2536,stone)
 q.box(0,.054,0,.521,.094,.528,shadow,metal)
 q.box(0,1.116,0,.527,.057,.534,0x1f2230,metal)
 if(!l)return
 for(let j=0;j<4;j++){
  const r=q.sub(0,0,j*pi/2)
  sign(r,0,.589,j%2?.254:.261,j%2?.51:.498,.989,mosaic())
  if(j===0||j===2&&i>0)spot(r.sub(0,.233,0,.221))
 }
}
function pendant(q,l,depth){
 const c=0xb87538
 q.pole(0,0,-depth,.983*depth,.008,brass,metal,.008,5)
 q.pole(0,0,-depth-.02,.07,.038,0x70482f,metal,.037,8)
 q.pole(0,0,-depth-.29,.264,.113,c,metal,.111,11,false)
 q.pole(0,0,-depth-.331,.037,.108,0xffc363,M.GLOW,.11,11)
 if(l===2){
  q.pole(0,0,-depth-.042,.016,.114,brass,metal,.112,11)
  for(let i=0;i<4;i++)q.pole(0,0,-depth-.278+.023*i,.008,.117,0xf6b664,metal,.117,11,false)
  for(let a of [.14,2.26,4.38])q.pole(.112*cos(a),.112*sin(a),-depth-.241,.166,.008,gilt,M.MATTE,.007,5)
 }
}
function lamps(q,l){
 const n=l===2?2:1
 for(let i=0;i<n;i++){
  let r=q.sub((i-.5)*.481,0,0,H-.163)
  r.pole(0,0,-.048,.054,.263,night,metal,.268,12)
  for(let j=0;j<3;j++){
   let p=r.sub(.151*cos(TAU*j/3),.151*sin(TAU*j/3))
   pendant(p,l,1.031-.339*j+.143*i)
  }
 }
}
function beams(f,l){
 for(let [i,d]of posts.entries()){
  const q=f.sub(u,-d)
  column(q,l,i)
  let a=i?posts[i-1]+postD*.5:.062
  const w=d-postD/2-a
  arch(f.sub(u,-a-w*.5,pi/2),w+.004,.451,4.648,l,plaster)
  arch(f.sub((W+u+.225)/2,-d),W-u-.225+.004,.462,4.685,l,plaster)
  // The other half of the room stays open above a tall wall installation.
  q.box(-1.963,4.974,.019,4.138,.428,.421,night,stucco)
  if(l){
   lamps(f.sub(1.998,-d+1.341),l)
   if(i!==1)lamps(f.sub(-2.598,-d+1.429),l)
  }
 }
 // Ceiling bulkheads, recessed art and supply grilles on the rear return.
 f.box(0,4.963,-13.468,W*2,.439,3.104,night,stucco)
 f.box(0,4.641,-13.478,W*2-.093,.203,3.078,tint(night,.896),stucco)
 for(let s of [-1,1])f.box(s*3.777,4.968,-6.043,.536,.449,11.984,night,stucco)
 if(!l)return
 for(let j=-2;j<=2;j++){
  const p=f.sub(j*1.364,-11.905)
  p.box(0,4.932,0,1.04,.225,.071,shadow,metal)
  if(l===2)for(let k=-6;k<=6;k++)p.box(k*.071,4.936,.042,.021,.205,.042,night,metal)
 }
 for(let d of posts){
  const q=f.sub(1.94,-d+1.337)
  const uv=ceilingPanel()
  q.b.quad(q.p(-.688,H-.011,-.907),q.p(.688,H-.011,-.907),q.p(.688,H-.011,.907),q.p(-.688,H-.011,.907),
   paper,M.SIGN,[0,-1,0],uv)
  for(let s of [-1,1])q.box(s*.7,H-.02,0,.034,.05,1.878,brass,metal)
 }
}
const loquat=[0xe49a35,0xd6ae52,0xf6c851,0xdd9531,0xf1b543,0xe9b659,0xd98f31,0xdc9c43]
function jar(q,l,r){
 const k=r.b(.972,1.043),b=tint(r.pick(loquat),r.b(.871,1.136))
 q.pole(0,0,.018,.278*k,.087,b,M.MATTE,.094,9)
 q.pole(0,0,.284*k,.065*k,.094,0xf2c970,M.MATTE,.064,9)
 q.pole(0,0,.349*k,.041,.068,0x734329,metal,.068,9)
 if(l<2)return
 q.pole(0,0,.024,.019,.089,0xffcd4b,metal,.092,8)
 q.pole(.079,.041,.053,.23,.006,0xffda80,M.GLOW,.006,5)
 q.pole(-.041,.082,.09,.189,.007,0xffde84,M.MATTE,.006,5)
 for(let j=0;j<3;j++){
  const x=j===1?.024:-.021,p=q.sub(x,.091)
  p.disk(0,.085+.076*j,0,.043,.038,r.pick([0xffdd6d,0xffcb37,0xffc148]),stone,7)
  p.disk(0,.085+.076*j,.002,.035,.033,tint(b,1.094),M.MATTE,7)
 }
}
function preserves(f,l){
 const h=4.536,y=1.254,w=5.965,rows=5,cols=5,r=rng(57516)
 const q=f.sub(.716,-D+.182)
 q.box(0,(y+h)/2,-.081,w,h-y,.119,0xffda85,M.GLOW)
 for(let i=0;i<=cols;i++){
  q.box(w*(i/cols-.5),2.249,.118,.087,4.491,.344,maple,wood)
 }
 for(let j=0;j<=rows;j++){
  const Y=y+(h-y)*j/rows
  q.box(0,Y,.119,w,.066,.341,maple,wood)
  if(j>0)q.box(0,Y-.041,.218,w,.025,.067,0xffe6a1,M.GLOW)
  if(l&&j<rows)for(let k=0;k<cols;k++){
   for(let t=-2;t<=2;t++){
    if(r()<.048)continue
    const x=w*((k+.5)/cols-.5)+t*.205+r.b(-.008,.013)
    jar(q.sub(x,.121+r.b(-.013,.019),0,Y+.026),l,r)
   }
  }
 }
 q.box(0,.607,.146,w,1.215,.401,oak,wood)
 q.box(0,1.238,.192,w,.091,.492,0xdba855,stone)
 for(let i=0;i<cols;i++){
  const t=q.sub(w*((i+.5)/cols-.5),.358)
  t.box(0,.68,0,w/cols-.04,.912,.046,maple,wood)
  t.box(0,1.042,.045,.197,.035,.026,brass,metal)
 }
}
function service(f,l){
 const q=f.sub(0,-S-.271)
 counter(q,W*2-.11,1.121,.531,0x815438,0xfac682,wood,0)
 for(let j=1;j<9;j++)q.box(0,.092+.106*j,.28,W*2-.139,.079,.047,j%2?maple:oak,wood)
 q.box(0,1.029,.283,W*2-.171,.035,.034,0xf4a33b,M.GLOW)
 for(let x of [-3.489,-1.554,1.479,3.207]){
  const r=q.sub(x,.088)
  if(abs(x)<2)continue
  for(let j=0;j<(x<0?6:4);j++){
   r.pole(0,0,1.123+j*.047,.119,.083,paper,stone,.152,11)
   r.pole(0,0,1.239+j*.047,.013,.152,indigo,stone,.149,10)
  }
 }
 preserves(f,l)
 // Part-height screen and dark kitchen door on the west end of the pass.
 const t=q.sub(-3.11,-1.562)
 t.box(0,2.174,0,1.501,4.347,.187,walnut,wood)
 t.box(0,1.162,.108,1.169,2.328,.114,shadow,metal)
 t.box(.331,1.151,.18,.478,.047,.051,brass,metal)
 if(!l)return
 sign(t,0,2.596,.132,.928,.182,'过 桥 米 线',gilt,'Heiti TC',612,8)
 tablet(q,.273,.048,1.127,l)
 q.box(.702,1.254,.025,.379,.253,.317,0xe9ddc5,stone)
 for(let j=0;j<5;j++){
  let p=q.sub(-1.406+j*.266,.093)
  p.pole(0,0,1.127,.059,.067,0xffedd9,stone,.099)
  p.pole(0,0,1.186,.008,.093,[0x6d4524,0x892d16,0xc39737,0x688b36,0xd8c571][j],M.MATTE)
 }
}
function checkIn(f,l){
 const q=host(f),t=topping(f)
 counter(q,1.021,1.062,.572,walnut,0xb27344,wood,0)
 q.box(0,.57,.303,.872,.75,.036,night,wood)
 sign(q,0,.612,.327,.646,.211,'575',paper,'Sans',780,5)
 sign(q,0,.409,.327,.642,.092,'M I I S H I E N',paper,'Sans',710,3)
 counter(t,1.536,.917,.628,oak,0xf0cb8b,wood,0)
 t.box(0,1.032,-.26,1.537,.26,.138,maple,wood)
 if(!l)return
 tablet(q,-.16,.072,1.066,l)
 tablet(q.sub(.24,-.035,pi),0,.083,1.066,l,1)
 q.box(.276,1.201,.183,.214,.278,.032,0xeee4d2,stone)
 const qr=pic('575 waiting',147,201,(g,w,h)=>{
  g.fillStyle='#2f4584';g.fillRect(0,0,w,h)
  textFit(g,'WAITLIST',w/2,24,124,25,'Sans',780,'#f7eee0',4)
  g.fillStyle='#ffedcf';g.fillRect(16,52,115,115)
  const r=rng(57512)
  g.fillStyle='#2e3056'
  for(let i=0;i<17;i++)for(let j=0;j<17;j++)if(r()>.56)g.fillRect(24+6*i,58+6*j,6,6)
  textFit(g,'575',w/2,182,63,21,'Sans',620,'#fde6ac',2)
 })
 sign(q,.278,1.202,.202,.197,.267,qr)
 const seasoning=[0xb73d17,0x753622,0xd6a457,0x78943a,0x4e7638,0x913414]
 for(let i=0;i<6;i++){
  const p=t.sub((i%3-1)*.282,i<3?.171:-.067)
  p.box(0,.939,0,.263,.051,.211,0xd9d5cd,metal)
  p.flat(0,.967,0,.244,.197,seasoning[i],M.MATTE)
  p.pipe([0,.967,0],[.146,1.047,.033],.014,silver,metal,.011,6)
  if(l===2)for(let j=0;j<3;j++)p.flat(.067*sin(j*1.541),.969,.061*cos(j*2.481),.029,.016,tint(seasoning[i],1.34))
 }
 for(let p of [-.589,.611]){
  for(let j=0;j<6;j++)t.pole(p,.022,.924+.024*j,.038,.061,paper,stone,.077,10)
 }
}
export function miishienDining(b,l){
 const f=noodles(b)
 room(f,2*W,H,D,wall,0x825a41,night,0)
 const r=f.sub(0,-.018,pi)
 r.box(0,5.032,0,2*W,.358,.085,plaster,stucco)
 // Face the interior returns of the three facade piers. The projecting
 // window starts forward of this wall and has a separate horizontal sill.
 for(let [x,w]of [[4.031,.056],[.1375,.355],[-3.989,.126]])r.box(-x,2.477,.014,w,4.965,.161,plaster,stucco)
 beams(f,l)
 service(f,l)
 checkIn(f,l)
 if(!l)return
 for(let j=1;j<=17;j++){
  f.flat(0,.002,-.86*j,W*2-.02,.008,0x64432e,stone)
 }
 for(let j=-4;j<=4;j++)f.flat(j*.907,.003,-D/2,.009,D,0x51351d,stone)
 f.flat(-2.029,.005,-.601,1.926,1.024,0x393032,M.FABRIC)
 roomArt(f,l)
 artGlass(f,l)
 tables(b,l)
}
