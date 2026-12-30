import {M,pi} from '../palette.js'
import {sign} from '../atlas.js'
import {tablet} from '../display.js'
import {book,half,end,door,place,solid} from './bookPlan.js'
import {blockS,matGraphic} from './cardinal.js'
import {cap,fourWay,island,sweater,cardinal,ivory,home,charcoal,grey} from './kit.js'
import {shelves,bookTable} from './jackets.js'

const ink=0x32292b,red=0x8d1821,oak=0xaf7544,cedar=0x733e25,black=0x222125
const sides=[-1,1]
function register(q,_,l){
 const w=8.493
 q.box(0,.443,0,w,.886,.824,oak,M.MAPLE)
 q.box(0,.046,0,w-.042,.092,.863,ink,M.MATTE)
 q.box(0,.917,0,w+.082,.102,.938,0x5e3e2b,M.MAPLE)
 for(let i=-4;i<=4;i++){
  const f=q.sub(.932*i,.411)
  f.box(0,.497,0,.914,.672,.036,0x8a5636,M.MAPLE)
  f.front(0,.487,.02,.791,.526,0x99582c,M.MAPLE)
 }
 for(let i=-1;i<=1;i++){
  const f=q.sub(i*2.782,0,0,.974)
  f.box(0,.041,-.087,.414,.083,.31,black,M.METAL)
  tablet(f,0,-.109,.082,l,0)
  tablet(f,.338,.261,.009,l,1)
  f.box(-.38,.078,-.206,.229,.148,.227,ink,M.MATTE)
  f.box(-.38,.178,-.193,.103,.053,.013,0xf1e8db,M.MATTE)
  f.pole(-.754,-.228,0,.608,.017,0xd8cdb7,M.METAL,.017,7)
  f.box(-.754,.622,-.228,.184,.241,.024,black,M.MATTE)
  sign(f,-.754,.623,-.214,.119,.161,String(i+2),ivory,'Serif',570)
  if(!l)continue
  for(let k=0;k<3;k++)cap(f.sub(.734,-k*.14+.128,.23*k-.351),[red,ivory,charcoal][k],l)
 }
 const v=q.sub(0,0)
 for(let s of sides)v.pole(1.366*s,0,2.463,.632,.009,ink,M.METAL,.009,5)
 v.box(0,2.446,0,3.016,.351,.056,ink,M.MATTE)
 sign(v,0,2.446,.031,2.656,.223,'CHECKOUT',ivory,'Serif',680,2.5)
}
function feature(f,k,l){
 const W=3.792
 f.box(0,.176,0,W,.352,1.124,cedar,M.MAPLE)
 f.box(0,.366,0,W+.046,.059,1.177,oak,M.MAPLE)
 for(let x of [-1.877,0,1.877])f.box(x,.894,0,.039,1.574,.059,ink,M.METAL)
 f.box(0,1.638,0,W,.057,.059,ink,M.METAL)
 for(let i=0;i<6;i++){
  const x=(i-2.5)*.609
  const c=[cardinal,ivory,grey,cardinal,ink,ivory][i]
  const p=f.sub(x,0)
  p.box(0,1.556,0,.021,.139,.018,ink,M.METAL)
  sweater(p.sub(0,.031,0,.866),c,k+i,l)
  if(l)for(let j of [-1,0,1])cap(p.sub(0,j*.287,0,.402),home[(i-j+2)%home.length],l)
 }
 for(let s of sides){
  const t=f.sub(s*1.167,0)
  t.box(0,1.866,0,.325,.373,.02,ivory,M.MATTE)
  sign(t,0,1.867,.012,.236,.286,blockS())
 }
}
export function pegBoard(f,k,l){
 f.box(0,1.169,0,2.936,2.336,.175,cedar,M.MAPLE)
 for(let i=0;i<15;i++)f.front(0,.121+.147*i,.089,2.915,.139,0xa26c49,M.MAPLE)
 for(let s of sides)f.box(s*1.452,1.191,.093,.055,2.421,.078,oak,M.MAPLE)
 for(let i=0;i<4;i++){
  const t=f.sub((i-1.5)*.694,0)
  const c=home[(i+k)%home.length]
  if(l)t.box(0,2.183,.153,.015,.163,.174,ink,M.METAL)
  sweater(t.sub(0,.188,0,1.447),c,i+k,l)
  if(k%3===0){
   for(let j=0;j<3;j++){
    t.box(0,.349+j*.39,.214,.703,.039,.455,oak,M.MAPLE)
    for(let s of sides)cap(t.sub(.143*s,.268,0,.377+j*.39),home[(i+j+s+2)%7],l)
   }
  }else sweater(t.sub(0,.189,0,.536),home[(i+k+2)%7],k+i+1,l)
 }
}
function mats(f,_,l){
 const stone=0xe5d7bc
 for(let s of sides){
  const g=f.sub(s*door,0)
  g.flat(0,.01,-1.714,4.24,3.415,stone,M.TERRAZZO)
  for(let i=-2;i<=2;i++)g.flat(i*.761,.014,-1.72,.009,3.396,0xbda994,M.MATTE)
  g.flat(0,.025,-1.824,2.228,2.973,0xe4d9ce,M.POSTER,matGraphic())
  g.flat(0,.032,-1.847,1.847,2.34,0xffffff,M.SIGN,blockS())
  for(let t of sides){
   const v=g.sub(.961*t,-1.038)
   v.box(0,.785,0,.047,1.552,.351,0xb7aaa0,M.METAL)
   v.box(0,1.029,0,.061,.855,.371,0x6f6151,M.MATTE)
   if(l)v.front(0,1.404,.188,.038,.03,0x599c4f,M.GLOW)
   v.box(0,.052,0,.138,.104,.489,ink,M.MATTE)
  }
 }
}
function bottleRun(q,k,l){
 q.box(0,.961,0,1.662,1.922,.076,cedar,M.MAPLE)
 for(let t of sides){
  q.box(t*.831,.901,0,.069,1.802,.714,oak,M.MAPLE)
  const f=q.sub(0,0,t<0?pi:0)
  for(let j=0;j<5;j++){
   const y=.115+j*.358,c=home[(j+k)%7]
   f.box(0,y,.206,1.664,.04,.317,oak,M.MAPLE)
   for(let i=0;i<9;i++){
    const p=f.sub((i-4)*.177,.263,0,y+.02)
    if(j<2){
     p.pole(0,0,0,.124,.056,c,M.GLAZE,.065,9)
     p.pole(0,0,.121,.004,.058,0x534039,M.MATTE,.058,9)
     if(l)p.pipe([.076,.031,0],[.076,.104,0],.022,c,M.GLAZE,.021,6)
    }else{
     p.pole(0,0,0,.241,.051,c,M.METAL,.053,l?9:5)
     p.pole(0,0,.242,.051,.053,ink,M.MATTE,.048,8)
    }
    if(l===2)sign(p,0,.061,.066,.047,.062,blockS(c===ink))
   }
  }
 }
}
export function stock(plan,q){
 return (x,z,a,w,d,draw,value=null)=>{
  const f=q.sub(x,z,a)
  place(plan,f,Math.hypot(w,d)*.5+1,draw,value)
  solid(plan,f,w,d,.031)
 }
}
export function firstFloor(plan){
 const q=book(),put=stock(plan,q)
 place(plan,q,13,mats)
 for(let x of [-door,door])for(let s of sides)solid(plan,q.sub(x+.961*s,-1.038),.076,.437,.024)
 put(-15.31,-3.556,pi,8.493,.933,register)
 put(-15.911,-8.771,0,2.172,.968,island,6)
 put(-3.09,-2.954,0,2.172,.973,island,18)
 put(2.352,-3.42,0,2.172,.973,island,25)
 put(.037,-10.964,0,3.846,1.183,feature,4)
 for(let [i,x]of [-5.843,-3.533,-1.22,1.147,3.427,5.686].entries()){
  put(x,-6.437+(i%2)*.216,i%3*.071,1.319,1.312,fourWay,i+2)
  if(i===1||i===4||i===5||i===0)put(x,-9.284,i%2*.056,1.302,1.302,fourWay,i+17)
 }
 for(let [i,[x,z,a]]of [[-4.733,-16.814,.009],[-4.733,-19.748,.088],[-1.961,-21.432,0],[2.131,-21.825,-.063],[4.815,-17.512,0],[4.837,-20.438,0]].entries())
  put(x,z,a,1.332,1.282,fourWay,i+14)
 for(let i=0;i<4;i++)put(-11.813,-8.128-3.566*i,i%2?0:pi/2,2.172,.977,island,i+6)
 for(let i=0;i<5;i++){
  put(-16.088,-11.593-i*2.786,0,1.32,1.32,fourWay,11+i)
  put(-19.577,-7.845-i*3.737,pi/2,1.688,.729,bottleRun,4+i)
 }
 for(let i=0;i<8;i++)put(-half+.247,-1.789-3.218*i,-pi/2,2.952,.466,pegBoard,i+9)
 for(let i=0;i<5;i++)put(-18.719+i*3.124,-end+.302,0,2.954,.493,pegBoard,i+3)
 for(let i=0;i<4;i++)put(-4.238+i*3.156,-end+.345,0,2.956,.511,pegBoard,i+13)
 put(-10.562,-23.743,0,3.862,1.232,feature,3)
 put(1.447,-24.559,0,2.168,.981,island,4)
 for(let i=0;i<4;i++)put(9.21,-7.39-3.39*i,0,i%2?1.473:1.964,.973,bookTable,2+i)
 put(13.828,-3.48,0,1.972,.993,bookTable,8)
 put(14.384,-23.731,0,1.476,.981,bookTable,11)
 const caseOf=(x,z,a,n,rows,title,seed)=>put(x,z,a,1.117*n,.458,shelves,{n,rows,title,seed})
 for(let i=0;i<5;i++)caseOf(half-.312,-3.319-4.938*i,pi/2,4,6,['STANFORD','CALIFORNIA','SCIENCE','HISTORY','BIOGRAPHY'][i],63+i*21)
 for(let i=0;i<4;i++)caseOf(8.045+4.014*i,-end+.361,0,3,6,['NATURE','TRAVEL','ART','LITERATURE'][i],14+i*21)
 for(let [i,x]of [12.972,16.228,19.374].entries()){
  for(let [j,front]of [-8.51,-15.343].entries()){
   const underLift=i>0&&j===0
   const n=underLift?2:4,z=underLift?-10.413:front
   caseOf(x-.207,z,pi/2,n,4,['FICTION','POETRY','CHILDREN'][i],12+i*20+j*49)
   caseOf(x+.207,z,-pi/2,n,4,null,83+i*5+j*17)
  }
 }
 caseOf(16.28,-20.401,0,6,4,'NEW ARRIVALS',41)
 caseOf(16.28,-20.821,pi,6,4,null,91)
}
