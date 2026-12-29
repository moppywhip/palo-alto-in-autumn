import {pi,TAU,cos,sin,rng,M} from './palette.js'
import {lathe,atTable,dish,cutlery,dough,gloss,herb} from './tableware.js'
import {goblet,rocks} from './stemware.js'
import {linenTable} from './evviaTable.js'
import {cushion} from './upholstery.js'
import {linenTables,tableChairs,stools} from './osteriaPlan.js'
import {brass,mahogany} from './osteriaPaper.js'
const seat=0x722e29,wood=0x391f15,nut=0x563325,cream=0xfff2dd
const chrome=0xb5ada2,foot=0x28211c
function bent(q,l){
 const n=l===2?17:9
 q.pole(0,0,.411,.038,.226,wood,M.PLANK,.226,n)
 q.pole(0,0,.449,.031,.222,seat,M.GLAZE,.203,n)
 for(let s of [-1,1]){
  q.pipe([s*.166,.011,.159],[s*.141,.431,.13],.014,wood,M.PLANK,.022,6)
  q.pipe([s*.177,.009,-.214],[s*.159,.425,-.119],.014,wood,M.PLANK,.021,6)
  q.pipe([s*.159,.425,-.119],[s*.213,.824,-.262],.021,wood,M.PLANK,.019,8)
 }
 q.ring(0,.828,-.262,.214,.177,.034,wood,M.PLANK,n)
 if(!l)return
 for(let s of [-1,1])q.pipe([s*.062,.455,-.195],[s*.109,.829,-.245],.014,nut,M.PLANK,.016,6)
 q.ring(0,.829,-.245,.109,.137,.026,nut,M.PLANK,n)
 const p=j=>[.207*cos(TAU*j/n),.216,-.009+.221*sin(TAU*j/n)]
 for(let j=0;j<n;j++)q.pipe(p(j),p(j+1),.012,wood,M.PLANK,.012,5)
}
function stool(q,l){
 const n=l===2?26:12
 q.pole(0,0,.627,.044,.225,wood,M.PLANK,.229,n)
 for(let s of [-1,1])for(let k of [-1,1])
  q.pipe([s*.186,.011,k*.183],[s*.133,.658,k*.131],.016,foot,M.METAL,.019,7)
 const at=(j,y,r)=>q.p(r*cos(TAU*j/n),y,r*sin(TAU*j/n))
 for(let i=0;i<n;i++){
  const c=i%2?0xdbbfb2:0x503338
  q.b.quad(at(i,.668,.218),at(i+1,.668,.218),at(i+1,.741,.216),at(i,.741,.216),c,M.FABRIC)
  q.b.quad(at(i,.741,.216),at(i+1,.741,.216),at(i+1,.759,.19),at(i,.759,.19),c,M.FABRIC)
  if(l)q.b.tube(at(i,.28,.229),at(i+1,.28,.229),.011,.011,brass,M.METAL,5)
 }
 for(let j=0;j<18;j++){
  const x=(j-8.5)*.021
  q.box(x,.75,0,.0211,.023,2*Math.sqrt(.0362-x*x),j%2?0xe0c7b9:0x503338,M.FABRIC)
 }
}
function pesto(q,l,k){
 const r=rng(3147+k)
 // Potato gnocchi glazed with pesto, parmesan flecks and basil.
 q.pole(0,0,.012,.004,.102,0x839233,M.GLAZE,.1,15)
 for(let j=0;j<27;j++){
  const a=j*2.39,R=.084*Math.sqrt(j/27),x=R*cos(a),z=R*sin(a),h=.031+.015*(1-R/.084)
  let p=q.sub(x,z,4.286*j,h)
  p.ball(0,0,0,.021,r.pick([0x9daf56,0x909b37,0x71842a,0xbed055]),gloss,.013,.013,7)
  if(l===2)for(let t=-1;t<=1;t++){
   p.ball(.007*t,.01,0,.0022,0xc0bf74,M.GLAZE,.003,.007,5)
  }
 }
 for(let j=0;j<13;j++)q.box(r.b(-.065,.066),.054,r.b(-.049,.049),.007,.002,.003,cream,M.MATTE)
}
function tomato(q,l,k){
 const r=rng(6571+k)
 q.pole(0,0,.014,.005,.104,0x993422,M.GLAZE,.1,19)
 // A nest of wide ribbons. Offset the two edges so the noodles twist
 // between the tomato and the basil at the top.
 for(let j=0;j<15;j++){
  const a=j*2.74,h=.021+.0029*j,u=q.sub(.029*cos(a),.031*sin(a),a)
  const n=l===2?16:8,R=r.b(.037,.062)
  const p=(i,d)=>{
   const t=i*TAU/n,dx=R+.004*sin(t*3)+d*.007*sin(3*t+j)
   return u.p(dx*cos(t),h+.011*sin(3*t+.475*j)+d*.008*cos(3*t+j),dx*sin(t))
  }
  for(let i=0;i<n;i++)u.b.quad(p(i,-1),p(i+1,-1),p(i+1,1),p(i,1),j%3?0xd67e3a:0xf7bd66,dough)
 }
 for(let j=0;j<27;j++){
  let d=.073*r(),a=TAU*r()
  q.ball(d*cos(a),.067-.15*d,d*sin(a),.011,j%3?0x973413:0xb14d27,gloss,.007,.009,4)
 }
 for(let j=0;j<3;j++){
  let p=q.sub(0,0,j*2.169)
  p.ball(.016,.076,0,.021,0x497724,herb,.004,.011,6)
 }
}
function folded(q,l,h=.008){
 q.box(0,h,0,.108,.011,.208,0xe0d4be,M.FABRIC)
 q.box(0,h+.009,.01,.104,.009,.182,cream,M.FABRIC)
 if(l===2){
  for(let j of [0,1])q.box(0,h+.014,.072+j*.009,.105,.002,.003,0xaa7b51,M.FABRIC)
  q.pipe([-.053,h+.007,-.098],[-.053,h+.007,.091],.006,cream,M.FABRIC,.006,6)
 }
}
function service(q,l,k,occupied,high=false){
 if(!l)return
 const wine=occupied&&k%4!==1,food=l===2&&occupied&&k%5!==2
 atTable(q,v=>dish(v,food?138:123,false,1))
 if(food){
  if(k%2)tomato(q,l,k)
  else pesto(q,l,k)
  folded(q.sub(-.174,.019,.036),l)
 }else folded(q.sub(0,0,.019,.013),l)
 for(let s of [-1,1]){
  const lift=s<0&&food?.024:.002
  const p=q.sub(s*.171,.012,0,lift)
  if(l===2)atTable(p,t=>cutlery(t,s===1,false,1))
  else p.box(0,.005,0,.009,.005,.178,chrome,M.CHROME)
 }
 goblet(q.sub(.146,-.133),l,wine?k%3?0x632622:0xf1ce78:0)
 if(!high)rocks(q.sub(.235,-.124),l,.113,.029,.038,k%5?0:0x998b75)
}
function roses(q,l,i){
 lathe(q,[[.033,0],[.043,.011],[.041,.045],[.019,.082],[.023,.117]],0x9f8e65,M.GLAZE,10)
 for(let j=0;j<5;j++){
  let x=.042*cos(j*2.413),z=.039*sin(j*2.413),h=.162+.023*sin(j*1.894)
  q.pipe([0,.079,0],[x,h,z],.002,0x445428,M.MATTE,.003,5)
  q.ball(x,h,z,.021,0x7e2324,M.FABRIC,.017,.021,7)
  if(l===2)for(let k=0;k<9;k++){
   const a=k*2.19,d=k<4?.008:.021
   q.ball(x+cos(a)*d,h+.01+.003*k,z+sin(a)*d,.009,k%3?0x99342f:0xd06048,M.FABRIC,.009,.006,5)
  }
 }
}
function light(q){
 q.pole(0,0,0,.012,.051,brass,M.METAL,.042,10)
 q.pole(0,0,.012,.082,.036,0xffde9e,M.GLAZE,.036,12)
 q.ball(0,.097,0,.009,0xffe4a6,M.GLOW,.02,.009,7)
}
export function diningRoom(f,l){
 for(let [i,[x,d,a,n,guests,alcove]]of linenTables.entries()){
  const p=f.sub(x,-d,a)
  if(l)linenTable(p,.853,n===2?.861:1.357,.773,l,rng(231+i))
  else p.box(0,.594,0,.85,.361,n===2?.861:1.357,cream,M.FABRIC)
  for(let [j,q]of tableChairs(p,n).entries()){
   if(!alcove)bent(q,l)
   else{
    cushion(q,l,0,.397,0,.825,.144,.608,seat)
    cushion(q,l,0,.792,-.298,.817,.858,.16,seat,-1,-.04)
    q.box(0,.203,0,.831,.377,.661,mahogany,M.PLANK)
    for(let s of [-1,1])q.box(.349*s,.779,-.202,.034,.866,.055,brass,M.METAL)
   }
   service(q.sub(0,.53,pi,.779),l,4*i+j,!!guests[j])
  }
  if(l){
   roses(p.sub(0,n===2?.299:.081,0,.775),l,i)
   light(p.sub(0,n===2?-.292:-.118,0,.776))
  }
 }
 // The high counter at the Ramona window has an ivory stone top
 // and small dark place mats, visible in the remodel photograph.
 const v=f.sub(6.195,-11.429,pi/2)
 v.box(0,.985,0,3.492,.062,.746,0xffefdc,M.TRAVERTINE)
 for(let x of [-1.512,0,1.511]){
  v.box(x,.472,0,.067,.946,.649,brass,M.METAL)
  v.box(x,.02,0,.316,.04,.654,mahogany,M.PLANK)
 }
 for(let [j,[x,d,a]]of stools.entries()){
  stool(f.sub(x,-d,a),l)
  if(l&&j===0)service(f.sub(x,-d-.518,0,1.019),l,56+j,true,true)
 }
 for(let j=0;j<3;j++){
  const q=v.sub((j-1)*1.062,0,0,1.02)
  q.flat(0,0,0,.623,.441,0x9e7866,M.FABRIC)
  service(q,l,j+29,false,true)
  if(l)folded(q.sub(-.247,.01,0,.005),l)
 }
 if(l)roses(v.sub(.56,-.195,0,1.023),l,6)
}
