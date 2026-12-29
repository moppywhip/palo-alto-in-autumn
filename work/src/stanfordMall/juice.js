import {M,pi,sin,cos,TAU,tint,rng} from '../palette.js'
import {sign} from '../atlas.js'
import {tablet} from '../display.js'
import {fitOut,casement,entryPair,roomShell} from './lease.js'
import {joe,pressed,H0} from './ladyPlan.js'
import {espresso,mixer,prep,takeout,menu,cold,toast,drinkDish} from './counter.js'
import {portal,blade,litShop,rowLamps,boxSign} from './boutique.js'
import {glow,milk,black,chrome,brass,letters,boards,rail,wall} from './shopfront.js'
import {casework,runway,globe,desk,rounded} from './retail.js'
import {ring,leafPot} from './salon.js'
import {bottle} from './merch.js'
import {spots} from './fittings.js'
import {tables,beech,bistro,chair,bench} from './table.js'
const P=pi*.5,pink=0xf4b2bd,leaf=0x59623d,ink=0x28272a,coal=0x191b1f,stone=0xdacbb0,blue=0x25333b,rose=0xd48587,wood=0x975934,pearl=0xe8ddce
function roundel(q,x,y,z,l,k){
 q.disk(x,y,z,.554*k,.554*k,pink,M.MATTE,24)
 if(!l)return
 const t=q.sub(x,z+.01,0,y)
 ring(t,0,0,0,.487*k,ink,M.METAL,.013,29)
 sign(t,0,.25*k,.014,.551*k,.161*k,'J O E',ink,'Sans',859,1)
 sign(t,0,-.252*k,.014,.698*k,.084*k,'& THE JUICE',ink,'Sans',829,2)
 t.disk(-.049*k,.069*k,.018,.093*k,.114*k,ink,M.MATTE,11)
 t.disk(-.042*k,-.096*k,.018,.171*k,.064*k,ink,M.MATTE,11)
 t.box(.177*k,-.024*k,.012,.119*k,.152*k,.025,ink,M.MATTE)
 t.beam([.057*k,.036*k,.031],[.192*k,.128*k,.033],.016*k,.033*k,ink,M.METAL)
}
function frontage(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,ink,M.METAL,coal,3.63,.152,2,.112,2.589,-.057,false,0)
 letters(q,w*.5,4.213,.081,5.565,.549,'JOE & THE JUICE',pink,'Sans',828,3)
 roundel(q,1.279,4.248,.111,l,.978)
 const e=q.sub(0,-d,P)
 rail(e,0,d,.079,.176,.158,ink,0)
 let split=4.313
 wall(e,0,split,0,H0,ink,M.METAL,.284,.018)
 wall(e,split,d,3.619,H0-3.619,ink,M.METAL,.277,.018)
 wall(e,d-.193,d,0,3.636,ink,M.METAL,.267,.042)
 casement(e,l,split,d-.195,.129,3.63,6,coal,-.061,.167,2.568)
 for(let x of [4.37,7.732,11.074,14.543])e.box(x,1.923,.013,.113,3.846,.171,ink,M.METAL)
 letters(e,9.37,4.207,.061,5.573,.546,'JOE & THE JUICE',pink,'Sans',828,3)
 roundel(e,13.658,4.219,.063,l,.946)
 if(l)for(let x of [1.579,2.727]){
  e.box(x,1.632,.063,1.072,1.677,.064,0x3f3836,M.METAL)
  e.box(x,1.639,.091,.943,1.559,.054,x<2?pink:pearl,M.MATTE)
  roundel(e,x,1.749,.124,l,.597)
  sign(e,x,1.247,.156,.746,.119,x<2?'JUICE':'SHAKES',ink,'Narrow',778,4)
 }
}
const seats=[
 [1.463,-2.689,P,.785,[24,27],0,bistro,true,drinkDish],[1.463,-4.453,P,.769,[0,25],0,bistro,true,drinkDish],
 [1.463,-6.229,P,.753,[31],0,bistro,true,drinkDish],[1.468,-8.063,P,.751,[29,20],0,bistro,true,drinkDish],
 [7.859,-2.261,.04,1.295,[28,22,0,31],0,bistro,false,drinkDish],[7.928,-5.443,-.06,1.294,[24,0,35,39],0,bistro,false,drinkDish]
]
const fixtures=[
 [1.133,-.721,.724,.732,0,'pot'],[8.717,-8.129,.722,.726,0,'pot'],
 [5.321,-9.647,7.693,.814,0,'counter'],[1.451,-10.97,.819,3.333,0,'return'],
 [5.073,-13.945,5.718,.749,0,'prep'],[8.56,-13.851,1.342,.691,0,'cold'],
 [4.226,-12.176,3.946,.716,0,'island'],[.477,-12.131,1.771,.442,-P,'cubby'],
 [3.623,-.729,.594,.689,0,'pot']
]
function bar(q,l,u){
 const {w,d}=u
 frontage(q,l,u)
 roomShell(q,u,4.381,0xb6957e,M.BRICK,14)
 q.box(.152,2.143,-12.72,.054,4.283,3.617,0xb27e64,M.BRICK)
 q.box(w*.5,4.36,-d*.5,w-.203,.039,d-.131,blue,M.PLA)
 if(!l)return
 tables(q,l,null,seats)
 spots(q,l,fixtures,(p,w,d,k)=>{
  if(k==='pot')return leafPot(p,l,1.363,0x60463d)
  if(k==='cold')return cold(p,l,w,2.259)
  if(k==='cubby'){
   casework(p,w,1.181,d,wood,M.MAPLE)
   return
  }
  if(k==='return')return casework(p,w,.954,d,ink,M.MAPLE,pearl)
  if(k==='counter'){
   prep(p,l,w,ink,M.METAL,pearl)
   boards(p,-w*.5,w*.5,.075,.762,.073,l,0x373432,.435,M.PLANK,.063)
   roundel(p,.338,.461,.464,l,.613)
   tablet(p,-1.366,.058,.956,l)
   for(let j=0;j<4;j++)takeout(p.sub(j*.167+1.591,.098,0,.958),l,pink,ink,1.071+j*.033)
   espresso(p.sub(-2.856,.059,.029,.956),l,1.119,ink)
  }
  if(k==='island'){
   prep(p,l,w,ink,M.METAL,chrome)
   for(let j=0;j<6;j++)mixer(p.sub(.521*(j-2.5),.077,0,.956),l,j)
  }
  if(k==='prep'){
   prep(p,l,w,ink,M.METAL,chrome)
   for(let j=0;j<3;j++){
    const v=1.296+j*.332
    p.box(0,v,0,w,.039,.469,wood,M.PLANK)
    for(let i=0;i<15;i++){
     const x=(i-7)*.366
     p.box(x,v+.113,.041,.287,.189,.327,[0xb88456,0xb87b46,0x7a843b][j],M.MATTE)
     if(l===2)for(let a of [-.071,.081])p.ball(x+a,v+.203,.057,.066,[0xf1ad41,0x862f28,0x8a9b4c][j],M.PLA,.071,.075,5)
    }
   }
  }
 })
 for(let z of [-2.575,-4.397,-6.224,-8.093,-9.622])globe(q,1.487,2.646,z,.165,ink,4.324,l)
 for(let x of [3.166,6.113,8.392])runway(q,l,x,-.641,x,-13.667,4.086,6,ink)
 menu(q.sub(5.441,-14.382,0,2.966),l,6.842,1.098,ink,pink,['JUICES','SHAKES','COFFEE','FLATBREADS','BOWLS'])
 let t=q.sub(w-.162,-4.836,P,2.381)
 t.box(0,0,0,5.868,2.631,.064,0x49332a,M.PLANK)
 for(let j=0;j<7;j++){
  let x=(j-3)*.742
  t.box(x,.141*cos(j*.971),.088,.695,1.672,.038,tint(rose,.717+.235*sin(j)),M.MATTE)
  t.disk(x,.196*cos(j),.112,.243,.238,j%2?pink:pearl,M.MATTE,12)
 }
}
const shelves=[[1.309,-.873,.642,.617,0,'palm'],[6.874,-.886,.635,.599,0,'palm'],
 [.581,-4.199,4.749,.794,-P,'cold'],[3.614,-8.501,5.661,.689,0,'cold'],[7.72,-8.449,1.459,.746,0,'prep'],
 [4.665,-5.779,5.955,.843,0,'counter'],[7.512,-6.479,.796,2.207,0,'return'],[8.221,-2.924,3.504,.634,P,'display']]
function press(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,pearl,M.STUCCO,black,3.119,.307,2,.121,0,-.089,false,1.232)
 q.box(w*.5,3.758,.064,w-.16,1.194,.119,0xe8e5db,M.MATTE,1)
 letters(q,w*.5,3.822,.157,3.647,.473,'PRESSED',black,'Narrow',867,8,false)
 blade(q,l,w-.647,3.511,.429,milk,'PRESSED',black)
 litShop(q,l,u,3.808,0xf0eadf,M.TILE,ink,3)
 if(!l)return
 spots(q,l,shelves,(p,w,d,k)=>{
  if(k==='palm')return leafPot(p,l,1.181,milk)
  if(k==='cold')return cold(p,l,w,2.416,0xd0ccbf,7)
  if(k==='display'){
   casework(p,w,.605,d,stone,M.MAPLE)
   for(let j=0;j<3;j++){
    const y=.629+j*.393
    p.box(0,y,0,w,.041,d-.024,pearl,M.MAPLE)
    for(let i=0;i<11;i++){
     const t=p.sub((i-5)*.306,.082,0,y+.023)
     if(i%3===0)bottle(t,ink,l,1.021)
     else t.box(0,.121,0,.179,.251,.194,i%2?milk:0x958573,M.FABRIC)
    }
   }
   return
  }
  if(k==='counter'){
   prep(p,l,w,0xd0b187,M.MAPLE,milk)
   tablet(p,.594,.086,.956,l)
   for(let i=0;i<6;i++)takeout(p.sub(1.291+i*.213,.023,0,.958),l,milk,black,.98,false)
   for(let i=0;i<3;i++)mixer(p.sub(-2.287+i*.359,-.123,0,.961),l,i+1,chrome)
  }
  if(k==='return'||k==='prep')return casework(p,w,.954,d,stone,M.MAPLE)
 })
 for(let x of [2.658,4.183,5.6,7.01])globe(q,x,2.651,-5.832,.154,ink,3.806,l)
 menu(q.sub(4.332,-9.113,0,2.989),l,6.953,.963,milk,black,['GREENS','CITRUS','SHOTS','FREEZE','BOWLS'])
}
export function juice(plan){
 fitOut(plan,joe,bar,fixtures,[[4.164,-8.648,pi+.16,36],[5.292,-7.839,-2.994,25],[4.048,-10.685,.185,26,black],[6.597,-10.65,-.632,23,ink],[8.292,-11.552,-.113,27,ink]],rowLamps(joe,[2.168,6.896]),M.STRIP_OAK,0x8a633e)
 tables(joe.q,null,plan,seats)
 fitOut(plan,pressed,press,shelves,[[5.133,-6.883,.173,21,black],[5.134,-4.749,-3.03,32],[1.883,-2.731,1.546,26],[4.462,-3.926,2.652,34]],rowLamps(pressed,[2.564,6.046]),M.TERRAZZO,0xbeb2a1)
}
