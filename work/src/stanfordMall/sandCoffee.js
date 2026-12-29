// Two neighboring drinks counters on Sand Hill Walk. The recessed
// front walk turns into the roofed route through building D.
import {M,pi,sin,cos,TAU,rng,tint} from '../palette.js'
import {glazing,tablet} from '../display.js'
import {pic,sign,textFit} from '../atlas.js'
import {rail,glow,milk,chrome,black,letters,boards,canopy,brass} from './shopfront.js'
import {gregory,rabbit,T} from './courtPlan.js'
import {fitOut} from './lease.js'
import {portal,litShop,blade,rowLamps,boxSign} from './boutique.js'
import {desk,globe,casework,rounded} from './retail.js'
import {baked,croissant} from './patisserie.js'
import {espresso,menu,prep,kiosk,takeout,mixing,mixer,cold} from './counter.js'
import {leafPot,ring,portrait} from './salon.js'
import {bottle} from './merch.js'
import {spots} from './fittings.js'
import {tables,bench,terrace,beech} from './table.js'
const P=pi*.5,white=0xf5eee3,core=0x56534b,walnut=0x9a6847,toast=0xb58250,dark=0x3f3124
const stone=0xe6dcc7,navy=0x304756,lime=0xc3cf4b,leaf=0x668161,peach=0xe39a7f
const stain=0x714637,orange=0xee6e32,cocoa=0x442e25,lemon=0xeac04c,petals=0xe5b3a9
const berry=0xb33a53,fog=0xb0cbce
function head(p,x,y,r,z,ink,ground,l){
 const f=p.sub(x,z,0,y)
 f.disk(0,0,.001,r*.773,r*.908,ink,M.METAL,17)
 f.box(0,-r*.127,.012,r*1.461,r*.991,.021,ink,M.METAL)
 for(let s of [-1,1]){
  f.disk(r*.416*s,.111*r,.023,.366*r,.373*r,ground,M.METAL,13)
  f.disk(r*.416*s,.111*r,.026,.269*r,.262*r,ink,M.METAL,13)
  f.disk(r*.416*s,.111*r,.032,.116*r,.119*r,ground,M.METAL,11)
  f.beam([0,-.371*r,.042],[s*r*.459,-.312*r,.042],.084*r,.071*r,ground,M.METAL)
 }
 f.box(0,r*.135,.027,.261*r,.112*r,.05,ground,M.METAL)
}
function coffeeDish(q,l,dining,full,R){
 if(l!==2||!full)return
 const p=q.sub(0,0,0,.777)
 p.pole(-.076,0,.004,.013,.132,milk,M.METAL,.149,11)
 croissant(p.sub(-.084,0,R.b(-.791,.714),.02),l,1.013)
 takeout(p.sub(.13,.084,.156),l,milk,black,1.067,false)
}
const mugs=[
 [1.754,-1.489,0,.789,[26,35]],[3.487,-1.475,0,.817,[30,20]],[9.741,-1.514,0,.828,[]],
 [12.34,-1.482,0,1.364,[28,24,35,0]],[14.438,-1.475,0,.792,[0,38]],
 [1.931,-4.773,P,1.441,[20,25,33,0]],[1.963,-7.746,P,1.398,[31,0,34,30]],
 [14.179,-4.538,0,1.301,[29,21,0,33]],[14.131,-7.524,0,1.292,[0,0,25,30]]
].map(row=>row.concat([0,beech,false,coffeeDish]))
const coffee=[
 [4.93,-6.777,1.687,.867,0,'bake'],[6.835,-6.774,2.084,.864,0,'till'],
 [9.524,-6.775,3.263,.854,0,'pour'],[11.667,-7.482,2.302,.783,P,'hand'],
 [11.863,-9.769,1.715,.65,0,'fridge'],[7.751,-9.734,6.075,.807,0,'prep'],
 [4.311,-8.258,2.082,.661,-P,'bar'],[4.411,-1.024,.614,.632,0,'pot'],
 [8.461,-1.076,.633,.613,0,'pot'],[15.123,-9.742,.917,.818,0,'pot'],
 [.753,-9.768,.733,.731,0,'pot'],[13.678,-9.553,1.439,.774,0,'stock']]
function grinder(p,l){
 p.box(0,.037,0,.208,.071,.268,black,M.METAL)
 p.box(0,.239,-.046,.17,.311,.124,navy,M.METAL)
 p.pole(0,-.021,.366,.073,.099,chrome,M.CHROME,.121,9)
 p.pole(0,-.021,.437,.187,.071,cocoa,M.METAL,.13,9)
 p.pole(0,-.021,.624,.038,.14,black,M.METAL,.139,9)
 p.pipe([0,.262,.031],[0,.169,.077],.016,stem,M.CHROME,.027,6)
}
const stem=0x96928b
function bar(p,l,w,d){
 casework(p,w,.98,d,walnut,M.MAPLE,stone)
 if(!l)return
 for(let i=.04;i<w;i+=.108)p.box(i-w*.5,.532,d*.491,.084,.741,.041,toast,M.MAPLE,31)
 espresso(p.sub(.069,0,pi,.982),l,1.176,chrome)
 for(let s of [-1,1])grinder(p.sub(.871*s,.023,pi,.981),l)
 if(l===2)for(let i=0;i<6;i++)takeout(p.sub(-1.393+.121*i,.274,0,.991),l,milk,black,1.12,false)
}
function brewer(q,l,u){
 const {w}=u
 portal(q,l,u,T,navy,M.METAL,navy,3.654,.312,4,.212,2.755,-.139,false,0)
 q.box(w*.5,4.783,.083,w-.022,2.059,.157,0x30495e,M.METAL)
 head(q,3.627,4.717,.835,.244,milk,navy,l)
 letters(q,8.842,4.934,.194,6.646,.763,'GREGORYS',white,'Sans',807,2)
 letters(q,8.83,4.223,.193,3.769,.368,'COFFEE',white,'Sans',621,9)
 canopy(q,.187,w-.197,1.223,3.611,navy,toast,l,{n:8,h:.137,slats:true})
 for(let x of [.847,4.447,12.647,15.436])q.pipe([x,3.661,1.164],[x,4.901,.164],.022,black,M.METAL)
 litShop(q,l,u,4.331,white,M.STUCCO,navy,5,15,walnut)
 if(!l)return
 tables(q,l,null,mugs,beech)
 spots(q,l,coffee,(p,w,d,k)=>{
  if(k==='bake')return baked(p,l,w,d)
  if(k==='till')return desk(p,l,w,d,walnut,M.MAPLE,stone,'GREGORYS',milk)
  if(k==='pour')return bar(p,l,w,d)
  if(k==='hand'){
   casework(p,w,.981,d,navy,M.MAPLE,white)
   sign(p,0,.609,d*.5+.011,w*.63,.153,'PICK UP',milk,'Sans',643,4)
   for(let i=0;i<4;i++)takeout(p.sub((i-1.5)*.251,.04,.016*i,.986),l,white,black)
   return
  }
  if(k==='prep'){
   prep(p,l,w,navy,M.METAL,white)
   for(let i=0;i<2;i++)mixer(p.sub(2.03+i*.357,.05,0,.962),l,i)
   for(let i=0;i<9;i++)bottle(p.sub(-2.757+i*.155,.131,0,.966),i%2?toast:stain,l,1.442,2,black)
   return
  }
  if(k==='fridge')return cold(p,l,w,2.175,black)
  if(k==='pot')return leafPot(p,l,1,peach)
  if(k==='stock'||k==='bar'){
   casework(p,w,.956,d,walnut,M.MAPLE,milk)
   for(let j=0;j<6;j++){
    const t=p.sub((j-2.5)*(w-.079)/6,0,0,.957)
    t.box(0,.189,0,.18,.372,.126,j%2?navy:stain,M.FABRIC)
    t.box(0,.164,.067,.137,.13,.011,ivory,M.MATTE)
    t.box(0,.327,0,.198,.032,.143,orange,M.METAL)
   }
  }
 })
 menu(q.sub(7.857,-10.248,0,2.613),l,6.235,1.071,navy,milk,['COFFEE','ESPRESSO','SPECIALS','TEA','FOOD'])
 for(let x of [2.728,12.976]){
  let g=q.sub(x,-10.221)
  g.box(0,2.32,0,2.238,2.939,.09,toast,M.MAPLE)
  g.front(0,2.314,.068,2.061,2.813,milk,M.POSTER,portrait(x<4?1:4))
 }
 for(let x of [4.871,6.432,8.051,9.669,11.106])globe(q,x,2.52,-6.821,.174,navy,4.328,l)
 for(let k=0;k<9;k++){
  let p=q.sub(.537+1.842*k,-3.053)
  p.box(0,4.102,0,.136,.219,5.923,toast,M.MAPLE)
 }
 for(let x of [1.803,3.631,9.737,12.37,14.447])globe(q,x,2.366,-1.448,.17,orange,4.318,l)
}
const ivory=0xe3d3be
export function gelato(q,l,c,k=1){
 q.pole(0,0,.001,.129*k,.025*k,0xc78a54,M.MATTE,.061*k,9)
 q.pole(0,0,.118*k,.026*k,.059*k,0xe9c381,M.MATTE,.065*k,10)
 for(let i=0;i<4;i++){
  const r=.066*k*(1-.152*i)
  q.ball(.008*k*sin(i*P),(.158+i*.031)*k,.009*k*cos(i*P),r,c,M.MATTE,.029*k,r,7)
 }
 q.pipe([-.013*k,.247*k,.002],[.024*k,.316*k,.015],.028*k,c,M.MATTE,.004*k,6)
}
const boba=[
 [.762,-1.023,.678,.719,0,'drink'],[3.953,-1.093,.948,.828,0,'sign'],
 [.682,-2.882,.796,.694,.174,'kiosk'],[4.327,-3.691,1.774,.497,P,'bench'],
 [1.071,-5.882,1.686,.731,0,'pay'],[2.864,-5.89,1.933,.742,0,'display'],
 [.811,-8.253,2.81,.744,-P,'mix'],[1.964,-9.803,2.627,.634,0,'soft'],
 [4.206,-8.522,2.727,.617,P,'cold'],[2.662,-10.818,4.383,.131,0,'back']]
export function soft(q,l,w,c=chrome){
 q.box(0,.789,0,w,1.577,.577,c,M.METAL)
 for(let i=0;i<3;i++){
  let x=(i-1)*w*.294
  q.box(x,1.466,.309,w*.255,.183,.086,black,M.METAL)
  q.box(x,1.466,.357,w*.212,.093,.042,0x73aba7,M.GLOW)
  q.pole(x,.344,1.176,.191,.067,black,M.METAL,.074,9)
  q.pole(x,.336,1.065,.121,.036,chrome,M.CHROME,.064,9)
  q.pipe([x,1.275,.367],[x,1.464,.476],.017,chrome,M.CHROME,.017,5)
  q.ball(x,1.455,.473,.043,black,M.MATTE,.048,.041,7)
  q.box(x,.923,.316,w*.263,.089,.278,black,M.METAL)
 }
}
function hare(q,l,k,c){
 q.disk(0,0,.021,.422*k,.366*k,c,M.METAL,23)
 for(let s of [-1,1]){
  q.disk(.157*s*k,.449*k,.019,.107*k,.321*k,c,M.METAL,17)
  q.disk(.157*s*k,.449*k,.031,.046*k,.211*k,petals,M.METAL,11)
  q.disk(.164*s*k,.026*k,.033,.026*k,.038*k,cocoa,M.METAL,7)
  q.disk(.171*s*k,-.092*k,.032,.072*k,.048*k,peach,M.METAL,9)
  q.pipe([0,-.093*k,.047],[.051*s*k,-.127*k,.047],.009*k,cocoa,M.METAL,.009*k,5)
 }
 q.disk(0,-.06*k,.048,.026*k,.021*k,cocoa,M.METAL,6)
}
function tapioca(q,l,s,c){
 q.pole(0,0,.009,.154*s,.041*s,c,M.GLASS,.053*s,9)
 q.pole(0,0,.154*s,.013*s,.057*s,milk,M.MATTE,.058*s,9)
 q.pipe([0,.167*s,0],[.038,.293*s,0],.009*s,0xdb9087,M.MATTE,.009*s,5)
 for(let j=0;j<8;j++){
  let a=j*TAU/8
  q.ball(cos(a)*.043*s,.025*s,sin(a)*.043*s,.011*s,cocoa,M.MATTE,.012*s,.012*s,5)
 }
}
function rabbits(q,l,u){
 const {w}=u
 portal(q,l,u,T,stone,M.STUCCO,walnut,3.331,.236,1,.217,2.782,-.118,false,0)
 q.box(w*.5,4.159,.096,w-.124,1.499,.181,0xeccda7,M.MAPLE)
 hare(q.sub(.748,.218,0,4.117),l,.866,milk)
 letters(q,2.972,4.294,.217,3.125,.371,'RABBIT RABBIT',stain,'Sans',753,2,false,.039)
 letters(q,2.977,3.897,.217,1.976,.264,'CREAM',stain,'Sans',709,5,false,.039)
 litShop(q,l,u,3.71,stone,M.STUCCO,toast,2,15,0xbe8962)
 if(!l)return
 spots(q,l,boba,(p,w,d,k)=>{
  if(k==='bench')return bench(p,w,l,toast,black)
  if(k==='pay')return desk(p,l,w,d,toast,M.MAPLE,white,'Rabbit Rabbit',cocoa)
  if(k==='display'){
   mixing(p,l,w,1.004,chrome,[0x685641,0xecbd4c,0x8c9b66,berry,0xddd1b9,0x966741])
   return
  }
  if(k==='mix'){
   prep(p,l,w,ivory,M.METAL,milk)
   for(let j=0;j<3;j++)mixer(p.sub((j-1)*.661,0,0,.963),l,j)
   return
  }
  if(k==='soft')return soft(p,l,w)
  if(k==='cold')return cold(p,l,w,1.911,walnut,5,[petals,peach,lime,toast,leaf])
  if(k==='kiosk')return kiosk(p,l,.599,'ORDER',cocoa,walnut)
  if(k==='back'){
   p.box(0,1.932,0,w,3.879,d,white,M.TILE)
   menu(p.sub(0,.244,0,2.412),l,3.837,1.098,ivory,cocoa,['BOBA','TEA','CREAM'])
   return
  }
  casework(p,w,.972,d,toast,M.MAPLE,stone)
  if(k==='sign'){
   hare(p.sub(0,0,0,1.916),l,1.039,milk)
   for(let i=0;i<3;i++)gelato(p.sub((i-1)*.233,.055,0,.98),l,[leaf,petals,white][i],1.333)
  }else for(let i=0;i<3;i++)tapioca(p.sub((i-1)*.177,.119,0,.98),l,1.286,[berry,leaf,peach][i])
 })
 for(let x of [1.204,2.351,3.493])globe(q,x,2.327,-5.842,.129,walnut,3.708,l)
}
export function sandCoffee(plan){
 fitOut(plan,gregory,brewer,coffee,
 [[6.497,-7.976,-.161,23,navy],[9.647,-7.845,.159,26,navy],[10.679,-8.818,.161,27,navy],[7.217,-5.709,3.149,21],[6.474,-4.821,-2.972,31],[7.613,-4.616,3.072,28],[12.859,-6.137,1.305,25],[4.487,-3.481,.914,39],[10.724,-4.771,-.577,35]],
 rowLamps(gregory,[1.792,5.867,10.088,14.01],-1.803,8.493,3.732,3.791,.91),M.STRIP_OAK,0xae8b69)
 tables(gregory.q,0,plan,mugs,beech)
 fitOut(plan,rabbit,rabbits,boba,[[1.93,-7.171,.108,25,peach],[2.984,-7.416,.566,27,toast],[1.648,-4.687,3.112,32],[2.82,-4.241,3.011,21],[2.496,-2.691,-2.593,38]],rowLamps(rabbit,[2.498],-2.173,9.301,3.364,3.426,.923),M.TERRAZZO,0xd4c3a9)
 plan.bench(rabbit.q.sub(4.319,-3.695,P),2,.773,.465)
 plan.seat(rabbit.q.sub(4.309,-3.277,P),20)
}
