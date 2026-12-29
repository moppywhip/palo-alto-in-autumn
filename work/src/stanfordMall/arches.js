import {M,pi,rng,TAU,sin,cos,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {tablet} from '../display.js'
import {fitOut,casement,entryPair,roomShell} from './lease.js'
import {H0,mcd} from './ladyPlan.js'
import {milk,black,chrome,brass,glow,rail,wall,boards,letters} from './shopfront.js'
import {leafPot} from './salon.js'
import {spots} from './fittings.js'
import {menu,takeout,kiosk,espresso} from './counter.js'
import {tables,beech,outdoor,bench} from './table.js'
import {desk,casework,rounded,runway,globe} from './retail.js'
import {rowLamps,portal,litShop} from './boutique.js'
const P=pi/2,corn=0xfeca19,red=0xba2921,oak=0xbc8251,iron=0x383837,coal=0x292929,linseed=0xdca963,white=0xf4f0e9
function emblem(q,x,y,z,k=1,l=2){
 const t=q.sub(x,z,0,y)
 for(let s of [-1,1]){
  let last
  const n=l?19:9
  for(let j=0;j<=n;j++){
   let a=pi*j/n
   let p=[s*(.197+.191*cos(a))*k,(.568*sin(a)+.033*j/n)*k,0]
   if(last)t.beam(last,p,.069*k,.071*k,corn,M.METAL)
   last=p
  }
 }
}
function snack(p,l,dining,full,R){
 if(l!==2||!full)return
 const q=p.sub(0,0,.057,.773)
 q.box(0,.014,0,.434,.022,.288,0x906843,M.MATTE)
 q.box(0,.029,0,.418,.011,.266,white,M.MATTE)
 const t=q.sub(-.086,0)
 t.pole(0,0,.033,.036,.071,linseed,M.PLA,.076,8)
 t.pole(0,0,.064,.03,.077,0x704029,M.PLA,.079,9)
 t.box(0,.093,0,.156,.013,.141,corn,M.PLA)
 t.pole(0,0,.101,.038,.078,0xc9873d,M.PLA,.058,9)
 t.ball(0,.137,0,.058,linseed,M.PLA,.016,.057,7)
 takeout(q.sub(.158,-.073,.011,.034),l,milk,red,1.079)
 q.box(.098,.102,.062,.103,.116,.058,red,M.MATTE)
 for(let j=0;j<7;j++)q.box(.052+j*.015,.158,.057+.008*(j%2),.012,R.b(.039,.099),.013,j%3?corn:linseed,M.PLA)
}
const patio=[
 [1.396,1.598,-P,.701,[20,35],0,outdoor,true,snack],[3.572,1.584,-P,.712,[31],0,outdoor,true,snack],
 [5.881,1.615,-P,.712,[0,33],0,outdoor,true,snack],[8.176,1.588,-P,.708,[28,32],0,outdoor,true,snack],
 [13.637,1.569,-P,.711,[25],0,outdoor,true,snack],[16.556,1.556,-P,.701,[23,26],0,outdoor,true,snack]]
const inside=[
 [13.797,-1.751,0,1.352,[28,0,22,23],0,beech,false,snack],[16.202,-1.704,0,1.372,[24,27,20,26],0,beech,false,snack],
 [13.809,-4.968,0,1.29,[0,29,23],0,beech,false,snack],[16.259,-4.924,0,1.293,[32,0,30,27],0,beech,false,snack]]
const stations=[
 [.799,-.664,.741,.764,0,'planter'],[.649,-2.747,2.725,.761,-P,'recycle'],
 [1.556,-4.97,2.729,.857,-P,'soda'],[4.428,-3.847,5.192,.919,0,'service'],
 [7.464,-3.838,.822,.909,0,'takeaway'],[3.867,-6.436,3.898,.863,0,'heat'],
 [7.476,-6.44,2.933,.923,0,'drinks'],[9.28,-4.465,1.234,.671,-P,'espresso'],
 [9.693,-6.015,.341,2.599,0,'side'],[8.769,-1.587,.688,.512,0,'kiosk'],[12.071,-1.586,.681,.503,0,'kiosk'],
 [11.461,-6.831,2.441,.808,0,'recycle'],[18.183,-3.694,5.917,.683,P,'screen']]
function restaurant(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,iron,M.METAL,coal,3.126,.381,3,.436,2.52,-.172,true,1.538)
 for(let [x,X]of [[.029,3.661],[16.042,w-.017]]){
  boards(q,x,X,0,3.253,.24,l,oak,.217,M.PLANK,.104)
  boards(q,x,X,4.527,1.484,.161,l,oak,.096,M.PLANK,.11)
 }
 q.box(w*.5,3.838,.126,w-.243,1.266,.312,coal,M.METAL)
 for(let s of [-1,1])q.box(w*.5,3.829+s*.587,.297,w-.262,.043,.053,iron,M.METAL)
 letters(q,w*.5+.557,3.864,.302,5.634,.698,'McDonald’s',milk,'Sans',767,1,true)
 emblem(q,6.041,3.491,.333,1.312,l)
 for(let x of [1.876,17.459]){
  q.box(x,2.054,.261,1.314,1.316,.141,red,M.METAL)
  emblem(q,x,1.712,.347,1.157,l)
 }
 litShop(q,l,u,3.529,0xe9ddcb,M.STUCCO,coal,5,15,coal)
 if(!l)return
 tables(q,l,null,inside)
 tables(q.sub(0,0,0,-.016),l,null,patio)
 spots(q,l,stations,(p,w,d,k)=>{
  if(k==='kiosk')return kiosk(p,l,w,'ORDER',red,white)
  if(k==='planter')return leafPot(p,l,1.317,0x5e5045)
  if(k==='screen'){
   boards(p,-w*.5,w*.5,0,3.51,.121,l,oak,-.124,M.PLANK,.138)
   for(let j of [-1,0,1]){
    p.box(j*1.133,1.722,0,1.072,1.844,.116,[red,white,corn][j+1],M.MATTE)
    emblem(p,j*1.133,1.341,.143,.991,l)
   }return
  }
  if(k==='side'){
   p.box(0,1.766,0,w,3.532,d,0xe4d8c3,M.TILE)
   return
  }
  if(k==='service'){
   casework(p,w,.963,d,iron,M.METAL,linseed)
   boards(p,-w*.5,w*.5,.047,.814,.117,l,oak,d*.5+.04,M.PLANK,.069)
   for(let x of [-1.709,-.094])tablet(p,x,.064,.963,l)
   for(let j=0;j<4;j++)takeout(p.sub(1.592+j*.177,.182,.1,.966),l,white,red,1.04)
   return
  }
  if(k==='recycle'){
   casework(p,w,1.148,d,iron,M.METAL)
   for(let x of [-.484,0,.484])p.box(x,1.143,.029,.317,.041,.278,black,M.MATTE)
   return
  }
  casework(p,w,.943,d,chrome,M.METAL)
  if(k==='soda'||k==='drinks'){
   p.box(0,1.642,-.168,w-.104,1.267,.472,coal,M.METAL)
   p.box(0,1.898,.117,w-.117,.539,.174,red,M.METAL)
   for(let j=0;j<7;j++){
    let x=w*(j-3)/7.716
    p.pole(x,.145,1.521,.171,.054,chrome,M.CHROME)
    p.box(x,1.824,.211,.189,.128,.043,j%2?white:corn,M.MATTE)
   }
  }else if(k==='heat'){
   p.box(0,1.857,0,w,1.883,d,iron,M.METAL)
   for(let i=0;i<5;i++)for(let j=0;j<3;j++){
    const x=w*(i-2)/5,y=1.197+j*.47
    p.box(x,y,.474,w/5-.034,.435,.111,chrome,M.METAL)
    p.box(x,y,.526,w/5-.173,.213,.049,(i+j)%4===0?corn:coal,M.METAL)
   }
  }else if(k==='espresso')espresso(p.sub(0,0,0,.956),l)
  else for(let j=0;j<3;j++)p.box(0,1.107+j*.326,0,w,.05,d,iron,M.METAL)
 })
 const t=q.sub(4.915,-4.651,0,2.584)
 menu(t,l,6.928,1.047,coal,white,['BURGERS','CHICKEN','FRIES','DRINKS','McCAFÉ'])
 for(let x of [1.696,8.025])q.pole(x,-4.653,3.051,.449,.014,black,M.METAL)
 for(let x of [13.741,16.137])for(let z of [-1.719,-4.951])globe(q,x,2.51,z,.182,coal,3.539,l)
}
export function arches(plan){
 fitOut(plan,mcd,restaurant,stations,[[2.774,-4.889,.065,22,coal],[5.719,-4.927,.219,29,coal],[2.927,-2.914,3.075,23],[4.428,-2.869,-3.071,24],[5.093,-1.864,2.693,39],[7.305,-2.775,-3.113,32],[11.472,-5.417,2.971,35]],rowLamps(mcd,[2.51,6.344,10.662,15.416],-1.981,5.262),M.CUT_STONE,0xc3b6a2)
 tables(mcd.q,null,plan,inside)
 tables(mcd.q.sub(0,0,0,-.016),null,plan,patio)
}
