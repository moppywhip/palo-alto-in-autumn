// Photograph sequence at 715. The view from the copper counter looks
// straight out of the green doors, past high tables on the left. The
// wall mirror and the olive banquette turn toward the green ceramic wall.
import {M,pi,sin,cos,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {glazing} from '../display.js'
import {bottle} from '../stanfordMall/merch.js'
import {leafPot} from '../stanfordMall/salon.js'
import {letters,glow,black} from '../stanfordMall/shopfront.js'
import {lamp} from '../stanfordMall/retail.js'
import {linen} from '../barWork.js'
import {hummus as u} from './gPlan.js'
import {halfRoof} from './melt.js'
import {pane,shell,lamps,shopDoor,visit,sides,paper} from './promenade.js'
import {cover} from './via.js'
import {install} from './structures.js'
import {meals,tableBlock,tray} from './dining.js'

const q=u.q,H=5.616,P=pi/2,white=0xffedd7,copper=0xb26f44,birch=0xdcae74
const wall=0xe5ddd1,stone=0xcbbca9,iron=0x303330,green=0x22443b,olive=0x898661
function mezzes(p,l,visitor,seed){
 const r=rng(seed)
 tray(p,l,paper,.148)
 if(visitor){
  const pesto=seed%2>.941
  p.pole(0,0,.029,.016,.112,pesto?0xb6ad65:0xe2bd71,M.MATTE,.123,13)
  p.pole(0,0,.042,.007,.063,0xe3a837,M.GLAZE,.064,11)
  for(let j=0;j<(l===2?14:6);j++){
   const a=j*2.4,t=r.b(.008,.053)
   p.ball(t*cos(a),.052,t*sin(a),.012,j%4?0xeece88:0x568044,M.MATTE,.011,.009,5)
  }
  for(let j=0;j<3;j++)p.sub(.117,.05,j*.969-1).ball(0,.047,.009,.037,0xd6984c,M.MATTE,.016,.084,7)
 }
 for(let i=0;i<2;i++)p.pole(-.204,.076,.004+i*.069,.067,.038,i?0xc4d8b6:0x73a795,M.GLAZE,.039,9)
 p.pipe([-.106,.039,visitor?-.137:.036],[.105,.039,visitor?-.137:-.026],.021,paper,M.FABRIC,.022,8)
}
export function oliveTree(f,l,h=1){
 const r=rng(f.z+f.x),clay=0xc6ad8e
 f.pole(0,0,0,.497,.208,clay,M.TRAVERTINE,.344,13)
 f.pole(0,0,.463,.084,.35,0xeee8d2,M.STONE,.372,13)
 f.pole(0,0,.539,.037,.322,0x423326,M.SOIL,.327,13)
 f.pipe([0,.49,0],[.038,1.275*h,.027],.039,0x665346,M.BARK,.027,7)
 for(let j=0;j<7;j++){
  const x=r.b(-.486,.458),y=r.b(1.689,2.328)*h,z=r.b(-.291,.291)
  f.pipe([.027,1.161*h,.026],[x,y,z],.017,0x69513e,M.BARK,.009,5)
  f.ball(x,y,z,.174,r.pick([0x5d6947,0x697348]),M.MATTE,.135,.151,6)
  for(let i=0;i<14;i++){
   const a=[x+r.b(-.221,.223),y+r.b(-.211,.145),z+r.b(-.213,.218)]
   const c=r.pick([0x777c54,0x65724c,0x445637,0x546947])
   if(i<(l===2?14:l?8:3))f.ball(...a,.103,c,M.SHRUB,.138,.122,6)
   if(l>1&&i%2)f.pipe([x,y,z],a,.008,0x6c563b,M.BARK,.004,4,false)
  }
 }
}
function outside(f,l){
 halfRoof(f,l,u.w,8.336,1.571)
 pane(f,0,u.w,8.379,wall,-.006,3.066,.198,M.STUCCO)
 for(let x of [.149,5.789,10.893,16.516]){
  f.box(x,4.097,-.081,.384,8.248,.536,paper,M.STUCCO)
  f.box(x,.526,.109,.543,1.052,.414,stone,M.TRAVERTINE)
 }
 f.box(u.w*.5,7.823,.01,u.w,.212,.427,0xdccdb7,M.LIMESTONE)
 for(let [x,w]of [[2.936,5.269],[8.291,4.721],[13.734,5.271]]){
  const h=f.sub(x,0)
  h.box(0,3.157,.711,w,.124,1.568,iron,M.METAL)
  for(let s of sides)h.pipe([s*(w*.5-.239),3.142,1.455],[s*(w*.5-.239),4.792,.044],.017,iron,M.METAL,.013,5)
  if(x===8.291){
   shopDoor(h,{width:u.width,entry:0},l,3.147,green,-.103,0xb08f59,2.423)
   for(let s of sides)glazing(h,s*1.731,1.328,.064,3.193,1,green,l,-.111,2.427,.126,.446)
   letters(h,0,4.648,.113,3.984,.495,'H U M M U S',iron,'Avenir Next',685,3,false,.057)
   sign(h,0,4.179,.166,3.285,.133,'MEDITERRANEAN KITCHEN',iron,'Avenir Next',665,3,false,true)
  }else{
   glazing(h,0,w,.038,3.111,4,iron,l,-.107,2.518,.078,.341)
   h.box(0,5.653,.028,w-.673,3.002,.071,birch,M.MAPLE)
   if(l)for(let i=0;i<18;i++){
    h.box(0,4.197+i*.166,.078,w-.684,.021,.085,0x967054,M.MAPLE)
    if(l===2)for(let j=-3;j<=3;j++)h.box(j*.517,4.239+i*.166,.079,.133,.052,.073,0x604c39,M.METAL)
   }
  }
 }
}
function garden(plan){
 for(let x of [5.809,10.845]){
  const p=q.sub(x,1.949)
  tableBlock(plan,u,p,.653,.654)
  install(plan,p,(t,_,l)=>oliveTree(t,l,1.174),null,1.068)
 }
 for(let x of [2.787,13.939]){
  const p=q.sub(x,2.883)
  tableBlock(plan,u,p,5.194,.584)
  install(plan,p,(f,_,l)=>{
   f.box(0,.491,0,5.176,.871,.449,iron,M.METAL)
   for(let i=0;i<10;i++)leafPot(f.sub((i-4.5)*.505,0,i*.343,.589),l,.716,stone)
   if(l)for(let i=0;i<16;i++)f.box((i-7.5)*.31,.457,.248,.047,.888,.061,0x9d7449,M.PLANK)
  },0,2.972)
 }
 for(let x of [1.478,3.747,12.497,14.606]){
  const p=q.sub(x,1.389)
  // Umbrella shafts pass through the table centres.
  install(plan,p,(f,_,l)=>{
   f.pole(0,0,0,2.279,.043,iron,M.METAL,.047,8)
   f.pole(0,0,2.192,.268,1.261,iron,M.FABRIC,.129,8)
   f.pole(0,0,2.092,.126,.318,0xd98853,M.METAL,.323,11)
  },null,1.432)
 }
 const f=q.sub(6.523,3.106,.167)
 tableBlock(plan,u,f,.684,.436)
 install(plan,f,(p,_,l)=>{
  p.box(0,.022,0,.63,.027,.341,black,M.METAL)
  p.box(0,.533,0,.054,1.041,.044,0xc6a447,M.METAL)
  p.box(0,1.211,0,.69,.632,.053,paper,M.MATTE)
  sign(p,0,1.417,.036,.512,.081,'HUMMUS',green,'Sans',721,3)
  sign(p,0,1.09,.036,.451,.076,'BREAKFAST',green,'Sans',588,1)
  if(l)for(let j=0;j<3;j++)p.disk((j-1)*.189,1.263,.046,.079,.077,[0xc78d4e,0xd7a665,0x9eaf5a][j],M.MATTE,10)
 },null,.712)
 meals(plan,u,[1.478,3.747,12.497,14.606].map((x,i)=>[x,1.389,P,1.286,i%2?[23,27,32]:[]]),{dish:mezzes,wood:birch,seatColor:olive})
}
function bar(plan){
 const a=q.sub(12.527,-7.412,P)
 tableBlock(plan,u,a,8.453,.962)
 install(plan,a,(p,_,l)=>{
  p.box(0,.496,0,8.331,1.007,.704,0xc9bda4,M.TRAVERTINE)
  p.box(0,1.031,0,8.502,.076,.966,copper,M.METAL)
  if(l)for(let j=0;j<65;j++)p.box((j-32)*.127,.526,.366,.026,.899,.033,0x958771,M.STONE)
  for(let j=0;j<9;j++){
   p.pole((j-4)*.918,.263,1.064,.111,.034,0x9fbfae,M.GLAZE,.044,10)
   p.box((j-4)*.918-.171,1.075,.232,.144,.027,.134,paper,M.FABRIC)
  }
 },0,4.884)
 for(let j=0;j<9;j++){
  const t=a.sub((j-4)*.924,.869,pi)
  tableBlock(plan,u,t,.489,.497,.015,true)
  if(j===0||j===1||j===5||j===6)plan.seat(t,[24,31,0,0,0,32,26][j],{foot:.257,raise:.25,bench:true})
  install(plan,t,(p,_,l)=>{
   for(let s of sides)for(let k of sides)p.beam([s*.215,0,k*.227],[s*.178,.658,k*.188],.026,.027,stone,M.METAL)
   p.box(0,.662,0,.449,.069,.421,0xbd8059,M.FABRIC)
   p.box(0,.264,.182,.409,.028,.033,stone,M.METAL)
   p.box(0,1.039,-.211,.416,.041,.056,stone,M.METAL)
   for(let i=0;i<9;i++)p.box((i-4)*.049,.859,-.205,.018,.337,.029,0xd3b080,M.METAL)
   if(l)for(let s of sides)p.box(s*.219,.936,.017,.031,.024,.397,stone,M.METAL)
  },null,.641)
 }
 const f=q.sub(15.452,-6.427,P)
 tableBlock(plan,u,f,6.778,.947)
 install(plan,f,(p,_,l)=>{
  p.box(0,1.69,-.362,6.788,3.391,.188,paper,M.STUCCO)
  p.box(0,.497,.035,6.688,.973,.753,teak,M.MAPLE)
  p.box(0,.992,.026,6.781,.061,.889,copper,M.METAL)
  for(let i=0;i<5;i++){
   const y=1.08+i*.458
   p.box(0,y,0,6.633,.046,.555,iron,M.METAL)
   if(i)for(let j=0;j<3;j++)p.box((j-1)*2.19,y-.026,.199,2.166,.026,.102,0xffdfac,M.GLOW)
   if(!l)continue
   const R=rng(i+242)
   for(let j=0;j<(l===2?26:12);j++){
    const k=l===2?26:12
    bottle(p.sub(((j+.5)/k-.5)*6.453,.133,0,y+.03),R.pick([jade,0xd9bd92,0x985035,0x807554]),l,R.b(1.137,1.831),2)
   }
  }
  for(let x of [-3.28,-1.614,0,1.614,3.28])p.box(x,2.042,.223,.038,2.211,.031,black,M.METAL)
 },0,3.771)
 plan.stand(q.sub(13.408,-8.211,pi),linen,iron,true)
}
const jade=0x3e6e5e,teak=0x97633c

function banquette(plan,x,z,a,w){
 const t=q.sub(x,z,a)
 tableBlock(plan,u,t,w,.807)
 install(plan,t,(p,_,l)=>{
  p.box(0,.281,0,w,.377,.731,teak,M.MAPLE)
  p.box(0,.418,.063,w,.094,.604,olive,M.FABRIC)
  p.box(0,.687,-.214,w,.647,.163,olive,M.FABRIC)
  p.box(0,1.001,-.295,w,.075,.217,birch,M.PLANK)
  if(l)for(let j=1,m=Math.round(w/.688);j<m;j++)p.box(w*(j/m-.5),.718,-.126,.011,.589,.014,0xa69a71,M.FABRIC)
 },0,w*.5+.609)
}
function gallery(plan){
 const a=q.sub(6.024,-7.176,-P)
 tableBlock(plan,u,a,6.713,.397)
 install(plan,a,(p,_,l)=>{
  p.box(0,H/2,0,6.699,H,.312,paper,M.STUCCO)
  p.box(0,1.419,.151,6.628,.694,.072,0xada489,M.MIRROR)
  for(let X of [-2.966,-1.473,0,1.473,2.966]){
   p.disk(X,2.68,.213,.191,.197,0xba8c4b,M.METAL)
   p.ball(X,2.68,.243,.136,0xffe4b2,M.GLOW,.144,.091,9)
  }
 },0,3.886)
 const k=q.sub(14.996,-12.945)
 tableBlock(plan,u,k,10.916,.576)
 install(plan,k,(p,_,l)=>{
  p.box(0,H/2,0,10.928,H,.513,paper,M.STUCCO)
  p.box(0,1.479,.193,10.769,2.946,.219,jade,M.GLAZE)
  if(l)for(let i=0;i<56;i++)p.box(.189*(i-27.5),1.443,.306,.009,2.841,.009,0x82a191,M.MATTE)
  if(l)for(let i=1;i<12;i++)p.box(0,i*.242,.308,10.651,.009,.009,0x82a191,M.MATTE)
  for(let x of [-2.289,.633,1.712]){
   p.ball(x,1.589,.407,.122,0xffe2a4,M.GLOW)
   p.pole(x,.396,1.637,2.411,.013,0x75504b,M.METAL)
  }
  p.box(-3.949,1.138,.342,1.128,2.304,.146,teak,M.MAPLE)
  p.box(-3.531,1.163,.445,.039,.257,.069,copper,M.METAL)
  sign(p,-3.948,1.584,.424,.736,.104,'KITCHEN',white,'Avenir Next',580,1)
 },0,6.041)
 for(let [x,z,d]of [[6.257,-3.333,.88],[7.968,-10.603,.717],[3.776,-1.616,.575],[11.738,-2.285,.562]]){
  const b=q.sub(x,z)
  tableBlock(plan,u,b,1.211,d)
  install(plan,b,(p,_,l)=>{
   p.box(0,.69,0,1.211,1.293,d,paper,M.STUCCO)
   for(let j=0;j<3;j++)leafPot(p.sub(.391*(j-1),0,j*.673,.763),l,1.357,white)
  },null,1.527)
 }
 banquette(plan,6.674,-7.223,-P,5.978)
 banquette(plan,2.252,-.747,pi,3.423)
 banquette(plan,15.661,-.729,pi,1.629)
 banquette(plan,17.632,-10.879,0,4.946)
 banquette(plan,4.998,-6.125,P,4.875)
}
function lights(plan){
 install(plan,q.sub(9.621,-5.99),(p,_,l)=>{
  if(!l)return
  for(let i=-6;i<5;i++)p.box(i*1.269,5.576,0,.025,.051,10.579,0xc5b8a3,M.METAL)
  for(let [x,z]of [[-1.554,-2.606],[.841,3.264],[3.769,-3.787],[-6.881,2.157]]){
   p.box(x,5.541,z,.844,.054,.839,paper,M.MATTE)
   for(let j=1;j<=4;j++){
    const w=j*.151
    p.box(x,5.448+j*.019,z,w,.026,w,0xbab5a8,M.METAL)
    p.box(x,5.442+j*.019,z,w-.049,.027,w-.049,paper,M.MATTE)
   }
  }
  for(let [x,z]of [[-1.146,-2.731],[-1.146,1.115],[4.862,-1.481],[4.857,3.274]]){
   p.pole(x,z,5.076,.483,.093,white,M.METAL,.094,10)
   p.pole(x,z,5.069,.032,.084,glow,M.GLOW,.085,8)
  }
 },null,10.194)
 lamps(plan,u,[[1.086,-2.419,15.971,-2.419,7],[4.167,-5.816,16.613,-5.816,6],[7.946,-9.839,19.043,-9.839,5]],5.584,.076,paper)
 for(let z of [-4.1,-7.89,-10.941])lamp(plan,q,7.568,z,3.771,.87)
}
export function hummusKitchen(plan){
 shell(plan,u,{height:H,ceiling:paper,paving:M.TERRAZZO,finish:0xf3e3c9,wallColor:paper,wallMat:M.STUCCO})
 cover(plan,u,H,9.076,wall)
 install(plan,q.sub(8.3,0),(p,_,l)=>outside(p.sub(-8.3,0),l),0,9.367)
 garden(plan)
 bar(plan)
 gallery(plan)
 lights(plan)
 meals(plan,u,[
  [7.491,-5.157,-P,1.225,[24,25,21],-1],[7.491,-7.182,-P,1.282,[],-1],[7.491,-9.129,-P,1.307,[34,32],-1],
  [1.589,-1.578,pi,1.246,[25,30],-1],[15.657,-1.575,pi,1.246,[32,24],-1],
  [4.132,-4.529,P,1.296,[26,28],-1],[4.133,-6.725,P,1.264,[25,31],-1],
  [16.693,-10.017,0,1.291,[24,27],-1],[18.952,-10.017,0,1.352,[32,31],-1],
  [2.148,-3.799,.296,1.217,[]],
  [17.909,-7.781,P,1.31,[34,29]],[18.12,-5.252,.874,1.221,[]]
 ],{dish:mezzes,wood:birch,seatColor:olive})
 visit(plan,u,[[5.013,-1.829,1.016,44,0x726045],[16.927,-6.042,1.681,44,0x353522]])
}
