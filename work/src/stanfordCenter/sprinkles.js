// 393. The circular two-colour labels repeat on the sales glazing,
// flavour strips, gift tags and the actual cakes in the case.
import {M,pi,cos,sin} from '../palette.js'
import {pic,sign} from '../atlas.js'
import {glazing,glass,tablet} from '../display.js'
import {cakes as u} from './mPlan.js'
import {pane,shell,lamps,shopDoor,visit,sides,furnishing} from './promenade.js'
import {cover} from './via.js'
import {install} from './structures.js'
const q=u.q,P=pi/2,H=3.315,white=0xfdf7f1,wood=0xe0b785,wheat=0xdebd8b,iron=0x645243
const pink=0xe5a4a7,lemon=0xe69b37,jade=0x217e91,key=0x79ba43,choc=0x612f22,velvet=0x882d31
const tones=[0xd3292f,0x7eaabb,pink,key,0xfed01f,lemon,jade,0x7c321e]
function sprinkleWall(){
 return pic('SSC 393 confetti',476,339,(g,W,H)=>{
  g.fillStyle='#fdf7ef';g.fillRect(0,0,W,H)
  const s=['#a0c1cf','#e7a785','#ee99b0','#c3b645','#dcc795','#813c3c','#93d1c6','#80aee1','#e58659','#94b959']
  for(let j=-1;j<49;j++)for(let i=-1;i<69;i++){
   const x=i*7+(j%2)*3.5
   const p=Math.abs((x+57)%278-139)
   g.fillStyle=s[(Math.floor((j*7-p+295)/19))%s.length]
   g.beginPath();g.arc(x,j*7,3.159,0,pi*2);g.fill()
  }
 })
}
function label(f,x,y,z,r){
 f.disk(x,y,z,r,r,choc,M.GLAZE,42)
 for(let i=0;i<38;i++){
  const a=i*2*pi/38
  f.disk(x+r*.967*cos(a),y+r*.967*sin(a),z+.003,r*.064,r*.071,choc,M.GLAZE,7)
 }
 sign(f,x,y,z+.012,r*1.782,r*.452,'Sprinkles',white,'Snell Roundhand',690,2,true,true)
}
function duo(f,x,y,z,r,k){
 f.disk(x,y,z,r,r,tones[k%8],M.GLAZE,14)
 f.disk(x,y,z+.007,r*.557,r*.557,tones[(k+5)%8],M.GLAZE,13)
}
function outside(f,_,l){
 const {entry,width,w}=u
 pane(f,0,w,9.038,0xd1c3a9,-.009,6.122,.262,M.STUCCO)
 pane(f,0,w,6.245,choc,-.008,2.938,.361,M.EGGSHELL)
 for(let [a,b,c]of [[0,1.76,0xe4b08d],[1.76,4.707,jade],[4.707,7.782,key],[7.782,w,pink]]){
  pane(f,a,b,6.287,c,.041,3.459,.075,M.EGGSHELL)
  pane(f,a,b,3.916,c===pink?0xf3d0bd:c===key?0xb4d067:c===jade?0x95c6c5:wheat,.048,3.482,.027,M.MATTE)
 }
 for(let [a,b]of [[0,.689],[7.965,8.987],[w-.704,w]])pane(f,a,b,3.132,choc,.026)
 label(f,7.782,4.695,.102,.939)
 shopDoor(f,u,l,3.077,iron,-.144,iron,2.565)
 sign(f,entry,2.713,.022,.619,.123,'393',white,'Sans',621,3)
 glazing(f,4.342,7.246,.132,2.978,3,iron,l,-.115,0,.053,.292)
 f.box(4.342,.066,0,7.265,.131,.378,choc,M.MAPLE)
 for(let j=0;j<12;j++)duo(f,7.631-j*.598,2.613,.065,.137,j)
 for(let j=0;j<9;j++)f.disk(7.279-j*.735,.916,.058,.091,.088,0xb9a580,M.GLAZE)
}
function cup(f,l,k){
 const icing=[0xffe8ce,0xefb5bc,0x714434,0xebdbc6,0xfcf6d4][k]
 f.pole(0,0,0,.063,.038,k===0?velvet:k===4?wood:choc,M.FABRIC,.052,9)
 f.pole(0,0,.063,.031,.057,icing,M.MATTE,.05,11)
 if(l!==2)return
 f.pole(0,0,.093,.011,.048,icing,M.MATTE,.021,11)
 f.pole(0,0,.104,.006,.021,[0xc52223,0x97444a,0x422021,white,pink][k],M.GLAZE,.021,8)
 if(k===0)f.pole(0,0,.111,.004,.01,0xe8d6ad,M.GLAZE,.01,7)
 if(k===1)for(let i=0;i<9;i++)f.ball(.026*cos(i*.698),.105,.026*sin(i*.698),.004,tones[i%8],M.MATTE,.003,.004,3)
}
function box(f,l,w,d){
 f.box(0,.497,0,w,.964,d-.071,0xdbbf98,M.MAPLE)
 f.box(0,.078,.007,w,.156,d,0x8f8174,M.METAL)
 f.box(0,.97,0,w+.049,.104,d+.032,white,M.TERRAZZO)
 const a=f.sub(-.03,.02)
 const L=4.129
 for(let s of sides){
  glass(a.sub(s*L*.5,.112,-s*P),0,.551,1.03,1.748,0,.18)
  a.box(s*L*.5,1.389,.374,.024,.732,.028,steel,M.CHROME)
 }
 glass(a,0,L,1.023,1.755,.388,.169)
 a.box(0,1.76,.116,L,.027,.546,0xdaded7,M.GLASS)
 for(let j=0;j<3;j++){
  const y=1.042+j*.222
  a.box(0,y,.101,L,.021,.53,steel,M.CHROME)
  if(l)for(let i=0;i<5;i++){
   const t=a.sub((i-2)*.801,0,0,y+.012)
   for(let n=0;n<(l===2?2:1);n++)for(let k=0;k<5;k++)cup(t.sub((k-2)*.144,.252-.158*n),n===0?l:1,(i+j)%5)
   t.box(0,.012,.364,.321,.069,.013,white,M.MATTE)
   sign(t,0,.016,.376,.294,.027,['red velvet','sprinkle','dark chocolate','black & white','vanilla'][(i+j)%5],choc,'Sans',597,1)
  }
 }
 label(a,0,1.509,.405,.233)
 tablet(f,-w*.5+.419,.089,1.023,l)
}
const steel=0xbcc1c0
function display(f,l,w,d){
 f.box(0,H/2,0,w,H,.287,white,M.EGGSHELL)
 f.box(0,3.237,.229,w,.058,.22,0xffe2ad,M.GLOW)
 for(let j=0;j<2;j++){
  const u=f.sub(j?1.265:-1.265,0)
  u.box(0,2.292,.152,2.47,1.216,.083,iron,M.METAL)
  u.box(0,2.291,.206,2.404,1.153,.052,0xf8e2d1,M.GLOW)
  sign(u,0,2.672,.237,1.467,.122,j?'BAKERY':'CUPCAKES',choc,'Georgia',611,4)
  if(l)for(let i=0;i<10;i++)duo(u,(i%5-2)*.461,2.384-Math.floor(i/5)*.309,.241,.099,i+(j?3:0))
 }
}
function gift(p,l,w,d){
 p.box(0,H/2,-.141,w,H,.212,wood,M.MAPLE)
 p.box(0,.497,0,w,.957,d,wood,M.MAPLE)
 for(let y of [.952,1.541,2.117,2.701]){
  p.box(0,y,.149,w,.068,d*.653,wheat,M.MAPLE)
  if(y>1)p.box(0,y-.049,.101,w-.234,.034,.084,0xffd28a,M.GLOW)
 }
 for(let i=0;i<7;i++){
  let x=(i-3)*w*.131
  for(let j=0;j<2;j++){
   const t=p.sub(x,.173,0,1.585+j*.576)
   t.box(0,.163,0,.439,.32,.181,tones[(i+j)%8],M.MATTE)
   duo(t,0,.168,.101,.064,i+j)
  }
  if(l)for(let j=-1;j<=1;j++){
   const x0=x+.163*j
   p.pole(x0,.166,.983,.313,.068,tones[i],M.GLAZE,.061,9)
   p.pole(x0,.166,1.289,.036,.066,choc,M.GLAZE,.066,10)
  }
 }
}
function wire(p,l){
 p.pole(0,0,.656,.031,.219,iron,M.MAPLE,.23,12)
 for(let s of sides)for(let a of sides){
  p.beam([s*.177,.648,a*.181],[s*.226,.002,a*.228],.019,.019,iron,M.METAL)
  p.box(s*.188,.269,0,.021,.021,.387,iron,M.METAL)
 }
 p.box(0,.249,.189,.42,.024,.022,iron,M.METAL)
 for(let j=-4;j<=4;j++)p.beam([j*.054,.682,-.192],[j*.06,.978,-.231],.014,.024,iron,M.METAL)
 for(let k=0;k<4;k++)p.box(0,.728+k*.08,-.2-.012*k,.491,.016,.017,iron,M.METAL)
}
export function cupcakes(plan){
 shell(plan,u,{height:H,paving:M.TERRAZZO,finish:0xac9776,wallColor:0xd9c1a7,ceiling:white})
 cover(plan,u,H,9.066,0xc9b69e)
 install(plan,q,outside,null,12.204)
 const put=(...a)=>furnishing(plan,u,...a)
 put(5.657,-5.825,0,7.352,.856,box)
 put(6.251,-8.139,0,5.787,.489,display)
 put(2.712,-8.187,0,1.325,.467,(f,l,w)=>f.box(0,H/2,0,w,H,.357,white,M.EGGSHELL))
 put(10.234,-8.169,0,2.168,.427,(f,l,w)=>f.box(0,H/2,0,w,H,.392,white,M.EGGSHELL))
 put(.381,-6.307,-P,3.297,.463,(p,l,w)=>{
  p.box(0,H/2,0,w,H,.322,white,M.EGGSHELL)
  p.front(0,H/2,.17,w,H,0xffffff,M.SIGN,sprinkleWall())
 })
 put(.674,-2.367,-P,4.397,.785,gift)
 put(4.347,-.518,pi,6.529,.412,(f,l,w)=>{
  f.box(0,.967,0,w,.064,.395,wood,M.MAPLE)
  for(let x of [-2.808,0,2.808])f.box(x,.468,0,.094,.926,.147,iron,M.METAL)
 })
 for(let x of [2.176,3.725,5.271,6.808])put(x,-1.177,0,.526,.524,wire)
 plan.seat(q.sub(3.725,-1.177),26,{bench:true,raise:.208,foot:.2})
 put(1.337,-8.134,0,1.417,.44,(f,l,w)=>{
  f.box(0,H/2,0,w,H,.286,white,M.EGGSHELL)
  f.box(0,1.117,.149,1.155,2.259,.047,wood,M.MAPLE)
  sign(f,0,1.661,.18,.837,.098,'BAKERY',choc,'Sans',551,2)
  f.box(.453,1.014,.239,.131,.131,.106,steel,M.METAL)
 })
 lamps(plan,u,[[1.629,-2.861,1.643,-7.023,3],[3.938,-1.174,3.98,-7.054,4],[6.879,-.827,6.864,-6.975,4],[9.897,-1.219,9.924,-7.043,4]],H-.018)
 visit(plan,u,[[3.343,-6.726,P,44,iron],[6.562,-6.756,P,45,iron],[5.179,-4.867,-1.433,27],[5.944,-4.481,-1.918,30],[1.817,-3.406,-2.747,22]])
}
