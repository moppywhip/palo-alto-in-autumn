// Window seating, the ficus planters and two brass globes. Every table
// and chair base comes from the same transform as its guest and obstacle.
import {M,pi,TAU,sin,cos,tint,rng} from './palette.js'
import {silver} from './millwork.js'
import {vessel} from './ceramic.js'
import {magazine508,stamp508} from './juicePrint.js'
import {high,bulbs,juiceTables,plants} from './university508Plan.js'

const black=0x2c2928,ink=0x272624,caramel=0xac693a,linen=0xfff1d3
const pair=[-1,1]
export function pinkCup(p,l,variant=0){
 const c=[0xf0a7b3,0xe9b0bb,0xeeb24f,0x7ca551,0xed926b][variant%5],h=variant===1?.117:.165
 p.pole(0,0,.003,h,.046,c,variant<2?M.MATTE:M.GLAZE,.061,10)
 p.pole(0,0,h,.013,.064,variant===1?black:linen,M.METAL,.064,10)
 if(l===2){
  if(variant!==1)p.pipe([0,h,0],[.024,h+.117,-.009],.005,linen,M.GLAZE,.005,5)
  p.front(0,h*.548,.057,.061,.061,0xfffdff,M.SIGN,stamp508())
 }
}
function club(q,l,i){
 const c=[0x492c34,0x464445,0x3a3b40,0x594544,0x4d3736][i%5]
 if(!l){
  q.pole(0,0,.346,.118,.236,c,M.FABRIC,.233,8)
  q.box(0,.637,-.202,.42,.461,.063,c,M.FABRIC)
  return
 }
 vessel(q,0,.356,0,.503,.105,.466,c,M.FABRIC,[[.788,0,.641],[.997,.302],[1,.737],[.84,1]],l===2?15:8,.772)
 // Swept back, widest above the lumbar roll and turning over at the top.
 const step=l===2?12:6
 const edge=(i,j)=>{
  const a=i*pi*.42/step,k=sin(a),d=cos(a)
  const [r,t,u]=[[.216,.395,0],[.261,.847,-.013],[.222,.849,-.012],[.175,.454,0]][j]
  return q.p(k*r,t-(j===1||j===2?.251*Math.abs(k)**3:0),-d*r+u-.039)
 }
 for(let i=-step;i<step;i++)for(let j=0;j<3;j++){
  const f=1+.065*cos(i*pi*.3/step)
  q.b.quad(edge(i,j),edge(i,j+1),edge(i+1,j+1),edge(i+1,j),tint(c,j===1?1.116:f),M.FABRIC)
 }
 for(let s of pair){
  q.b.quad(edge(s*step,0),edge(s*step,1),edge(s*step,2),edge(s*step,3),c,M.FABRIC)
  for(let v of pair)q.pipe([s*.119,.391,.114*v],[.186*s,.012,.178*v],.016,ink,M.METAL,.01,l===2?6:4)
 }
}
function stool(q,l,k){
 const c=[0x825236,0x875c3f,0x785239][k%3]
 q.pole(0,0,.651,.052,.167,c,M.MAPLE,.175,l===2?14:7)
 if(!l)return
 if(l===2)q.pole(0,0,.692,.017,.172,tint(c,1.127),M.MAPLE,.158,15)
 for(let s of pair){
  for(let t of pair)q.pipe([s*.086,.665,t*.086],[s*.151,.008,t*.151],.014,ink,M.METAL,.011,5)
  q.pipe([.13*s,.213,-.135],[.13*s,.213,.135],.012,ink,M.METAL,.012,5)
  q.pipe([-.133,.213,.13*s],[.133,.213,.13*s],.012,ink,M.METAL,.012,5)
 }
}
function table(q,l,type,w,i,people){
 const h=type?1.017:.749,c=type===1?caramel:type===4?0x79593d:type===2?0x8c603c:0x4c4140
 if(type<=1){
  q.pole(0,0,h-.053,.053,w,c,M.MAPLE,w,l===2?26:11)
  if(type===0){
   q.pole(0,0,.012,h-.061,.042,black,M.METAL,.043,8)
   q.pole(0,0,.004,.032,.223,black,M.METAL,.205,14)
  }else for(let s of pair)for(let t of pair){
   q.box(s*.376,.488,t*.415,.042,.972,.043,black,M.METAL)
   if(l)q.pipe([.376*s,.224,-.415],[.376*s,.224,.416],.017,black,M.METAL)
  }
 }else{
  const d=type===2?.901:.669
  q.box(0,h-.035,0,w*2,.07,d,c,M.MAPLE)
  for(let s of pair){
   q.box(0,h-.132,s*(d/2-.038),w*2-.051,.129,.041,black,M.METAL)
   for(let t of pair)q.box(s*(w-.089),.451,t*(d/2-.048),.043,.904,.041,black,M.METAL)
  }
 }
 if(!l)return
 if(type===3){
  for(let s of pair)for(let t of pair)q.box(s*(w-.043),2.208,t*.286,.04,2.381,.044,black,M.METAL)
  for(let h of [2.241,2.871]){
   q.box(0,h,0,2*w+.014,.034,.621,black,M.METAL)
   q.box(.111,h-.231,-.203,.028,.49,.119,black,M.METAL)
   for(let i=0;i<3;i++){
    const v=q.sub(.023+i*.399,.056,0,h+.017),c=i===1?0xae753c:0x624332
    v.pole(0,0,0,.171,.09,c,M.MAPLE,.117,11)
    v.pole(0,0,.165,.022,.122,tint(c,1.246),M.MAPLE,.122,12)
    for(let j=0;j<6;j++){
     const a=j*2.4
     v.ball(.093*cos(a),.216+.04*sin(i+j),.072*sin(a),.079,0x63723b,M.FABRIC,.123,.055,6)
    }
   }
  }
 }
 if(type===1){
  const p=q.sub(.043,-.037,-.267,h)
  p.box(0,.013,0,.249,.023,.32,0xe3d9c1,M.MATTE)
  if(l===2)p.flat(0,.026,0,.249,.32,0xeae2d9,M.SIGN,magazine508())
 }
 if(type===0&&[1,2,5,7].includes(i))personalEffects(q,l,i,h)
 for(let [j,k]of people.entries()){
  if(!k)continue
  const a=TAU*j/people.length
  let u=type===0?(j?.133:-.163):type===1?.627*cos(a):type===2?(j%3-1)*.651:(j-1)*.773
  let v=type===0?(i===2||i===7?-.203:.097-.158*j):type===1?.637*sin(a):type===2?(j>2?-.251:.188):-.086
  pinkCup(q.sub(u,v,.316*(j%2?1:-1),h),l,k%5)
 }
}
function ficus(q,h,l,i){
 const R=rng(508193+i)
 vessel(q,0,.011,0,.46,.643,.46,0x302c29,M.METAL,
  [[.742,0,.68],[.849,.012],[.988,.948],[1,.995],[.942,1],[.901,.946,.67,0x3a2d1f]],l===2?15:9)
 if(!l){
  q.pole(0,0,.511,h*.63,.028,0x584028,M.PLANK,.012,6)
  q.ball(0,h*.733,0,.238,0x506336,M.FABRIC,.465,.263,8)
  return
 }
 for(let b=0;b<4;b++){
  const e=R.b(-.168,.168),k=R.b(-.173,.173),y=(1-.087*b)*h
  q.pipe([0,.614,0],[e,y,k],.018,0x594231,M.MAPLE,.008,6)
  const n=l===2?20:8
  for(let j=0;j<n;j++){
   const s=(j+1)/n,A=j*2.411+b*1.529,t=R.b(.237,.351),a=.69+(y-.69)*s
   const v=q.sub(e*s,k*s,A,a),c=R.pick([0x233919,0x314a2b,0x405729,0x657541,0x52652b])
   const d=R.b(-.107,.141)+s*.087
   const pt=[v.p(0,0,0),v.p(.61*t,.059+d*.703,0),v.p(t,d,0)]
   for(let side of pair){
    const z=side*R.b(.082,.136),m=v.p(t*.603,d*.594+.035,z)
    for(let p=0;p<2;p++){
     v.b.tri(pt[p],m,pt[p+1],c,M.GLAZE)
     v.b.tri(pt[p+1],m,pt[p],tint(c,1.104),M.GLAZE)
    }
   }
   if(l===2&&j%3===1)v.pipe([0,0,0],[.61*t,.061+d*.703,0],.002,0x939b63,M.FABRIC,.001,4)
  }
 }
}
export function lounge508(f,l){
 juiceTables(f.b,(p,...args)=>table(p,l,...args),(p,k,type,i)=>type?stool(p,l,i):club(p,l,i))
 for(let [i,[u,d,h]]of plants.entries())ficus(f.sub(u,-d),h,l,i)
 for(let [i,[u,d]]of high.entries()){
  let q=f.sub(u,-d)
  if(i<2){
   q.pole(0,0,2.594,.968,.009,black,M.METAL,.009,5)
   q.pole(0,0,2.621,.094,.043,black,M.METAL,.041,8)
   // Slightly flattened lower opening in the polished copper domes.
   const profile=[]
   for(let j=0;j<=13;j++){
    const a=-1.221+j*.211
    profile.push([cos(a),.498+sin(a)*.488])
   }
   vessel(q,0,2.007,0,.693,.691,.693,0xc47b50,M.CHROME,profile,l===2?29:14)
   q.pole(0,0,2.014,.037,.129,0xffd29a,M.GLOW,.126,12)
  }else for(let s of pair){
   const v=q.sub(0,s*.69)
   v.pole(0,0,2.397,1.085,.011,black,M.METAL)
   v.pole(0,0,2.139,.265,.241,black,M.METAL,.071,15)
   v.pole(0,0,2.133,.021,.187,0xffce8d,M.GLOW,.161,10)
  }
 }
 if(!l)return
 for(let [i,u]of bulbs.entries()){
  const q=f.sub(u,-.829)
  for(let j=0;j<(i%2?3:5);j++){
   let x=(j-1.25)*.395,y=2.259+.138*cos(j*3.8+i*.701)
   q.pole(x,0,y,3.334-y,.007,black,M.METAL,.007,4)
   q.pole(x,0,y,.082,.032,black,M.METAL,.027,7)
   q.ball(x,y-.059,0,.041,0xffd591,M.GLOW,.071,.041,8)
   if(l===2)q.pole(x,0,y-.021,.02,.03,silver,M.CHROME,.03,7)
  }
 }
}

function personalEffects(q,l,i,h){
 if(i===2||i===7){
  const p=q.sub(.05,.033,-pi/2+.067,h)
  p.box(0,.011,0,.306,.019,.224,0xaaa6a4,M.METAL)
  p.box(0,.117,-.105,.311,.217,.012,0x99989a,M.METAL)
  if(l===2){
   p.front(0,.117,-.097,.289,.185,i===7?0x6d8292:0x717f63,M.GLAZE)
   for(let k=0;k<4;k++)p.flat(0,.022,k*.028-.074,.262,.023,ink,M.METAL)
   p.flat(0,.023,.066,.126,.057,0x979594,M.METAL)
   p.sub(0,0,pi).disk(0,.116,.113,.017,.018,0xd9d2c1,M.MATTE,10)
  }
 }else{
  const p=q.sub(-.058,-.182,.139,h)
  p.box(0,.011,0,.085,.017,.153,black,M.MATTE)
  p.flat(0,.021,0,.076,.142,0x303031,M.GLAZE)
  p.pole(0,-.056,.021,.004,.009,0x15191d,M.CHROME,.009,8)
 }
}
