// Pottery Barn Kids is a two-entrance shop. A stroller-width route
// runs the full length from the blue display room on Garden Walk to the
// white one on Sand Hill Walk. Mattresses, safety slats, towels, wooden
// toys and the little carts are modeled separately, down to their handles.
import {M,pi,sin,cos,TAU,rng,tint} from '../palette.js'
import {sign,pic,textFit} from '../atlas.js'
import {kids,hastens,tempur,T} from './courtPlan.js'
import {rail,wall,black,brass,glow,milk,chrome,letters,boards} from './shopfront.js'
import {litShop,portal,rowLamps,blade} from './boutique.js'
import {fitOut,casement,entryPair,roomShell} from './lease.js'
import {panel} from './fabric.js'
import {goods,lantern,shelf} from './atelier.js'
import {runs,ticket,showrooms,library} from './tailor.js'
import {box,casework,globe,desk,rounded} from './retail.js'
import {boxRug,mirror} from './fittings.js'
import {sofa,crock} from './ddHome.js'
import {tablet} from '../display.js'
const P=pi/2,ash=0xd2b68c,oak=0xbe8a58,gray=0xaeb7b6,linen=0xefe8d7,snow=0xf3eede,white=0xfdf8eb
const duck=0xeac343,blue=0x477494,slate=0x384e63,rose=0xc78373,cedar=0x936848,leaf=0x849974
const pastel=[0xe7aea4,0x95b4cc,0xb6c6a0,0xceb395,0xd6ada3,0xc7c3b2]
const play={wood:0xcdb492,base:white,trim:0x59707c,brand:'pottery barn kids',ink:slate,finish:0xbe9672,tones:pastel}
const plaid={wood:0xbca17c,base:linen,trim:slate,brand:'HÄSTENS',ink:slate,finish:0xd2c7ac,tones:pastel}
const rest={wood:0x49515c,base:0xb0b8be,trim:chrome,brand:'TEMPUR-PEDIC',ink:milk,finish:0xe4dcc9,tones:pastel}
function bear(p,l,s,c=0xb57c4c){
 p.ball(0,.19*s,0,.149*s,c,M.FABRIC,.169*s,.133*s,7)
 p.ball(0,.416*s,0,.162*s,c,M.FABRIC,.152*s,.142*s,8)
 for(let k of [-1,1]){
  p.ball(.147*k*s,.522*s,0,.058*s,c,M.FABRIC,.064*s,.061*s,6)
  p.ball(.131*k*s,.098*s,.124*s,.075*s,c,M.FABRIC,.074*s,.12*s,6)
  p.ball(.129*k*s,.253*s,.097*s,.063*s,c,M.FABRIC,.094*s,.076*s,6)
  if(l===2)p.ball(.051*s*k,.429*s,.129*s,.009*s,black,M.MATTE,.009*s,.013*s,5)
 }
 p.ball(0,.37*s,.121*s,.082*s,0xd8b183,M.FABRIC,.065*s,.081*s,7)
 p.ball(0,.381*s,.201*s,.023*s,0x553f31,M.MATTE,.024*s,.018*s,5)
}
function bed(p,l,w,d,c,a=0,k=0){
 const infant=k===1,H=infant?.35:.411
 for(let s of [-1,1])for(let t of [-1,1]){
  let x=s*(w-.13)*.5,z=t*(d-.123)*.5
  p.box(x,H*.493,z,.081,H,.071,c,M.PLANK)
 }
 rounded(p,.243,H-.099,w,d,.083,c,M.FABRIC)
 let y=H+.114
 rounded(p,y,.211,w-.036,d-.039,.073,white,M.FABRIC)
 y+=.207
 const o=p.sub(0,-d*.492)
 o.box(0,.768,0,w,1.036,.104,c,M.MAPLE)
 if(infant){
  for(let s of [-1,1]){
   let t=p.sub(s*(w-.046)*.5,0,P)
   t.box(0,1.237,0,d,.064,.053,c,M.PLANK)
   for(let i=0;i<14;i++)t.pole(d*((i+.5)/14-.5),0,.424,.811,.016,c,M.MAPLE,.016,5)
  }
  for(let i=0;i<8;i++)p.pole(w*((i+.5)/8-.5),d*.457,.426,.737,.019,c,M.MAPLE,.01,5)
  p.box(0,1.119,d*.46,w,.053,.084,c,M.PLANK)
  bear(p.sub(.047,-.446,.141,y),l,.848)
 }else{
  for(let s of [-1,1]){
   const x=(w*.5-.122)*s
   o.box(x,1.072,0,.082,.617,.089,c,M.PLANK)
   o.ball(x,1.401,0,.059,c,M.MAPLE,.053,.059,6)
  }
 }
 let q=p.sub(0,d*.136)
 q.box(0,y+.048,0,w+.068,.111,d*.724,a,M.FABRIC)
 for(let s of [-1,1]){
  q.box((w+.019)*.5*s,y-.059,0,.079,.294,d*.723,a,M.FABRIC)
  p.ball(s*.243*w,y+.128,-d*.342,.23*w,0xe8ded2,M.FABRIC,.133,.251,l===2?10:6)
 }
 if(k===2){
  const n=8,u=(w+.062)/n
  for(let i=0;i<n;i++)for(let j=0;j<8;j++){
   let v=i%2+j%2
   p.flat((i+.5-n*.5)*u,y+.109,d*.09*(j+.5-4)+d*.138,u,d*.09,[0x2a456d,0x9db5cc,0xebebe4][v],M.FABRIC)
  }
  for(let i=0;i<n;i++)p.box((i+.5-n*.5)*u,y+.086,d*.496,u,.309,.022,i%2?0x99b1ce:0x3c5676,M.FABRIC)
 }else{
  p.box(0,y+.117,d*.301,w+.153,.058,.369,tint(a,.792),M.FABRIC)
  if(l===2)for(let i=0;i<12;i++)p.box(w*((i+.5)/12-.5),y+.107,d*.491,.013,.037,.024,white,M.FABRIC)
 }
}
function hideout(p,l,w,d){
 for(let s of [-1,1]){
  p.beam([s*.586,0,.591],[0,1.733,.591],.046,.056,oak,M.PLANK)
  p.beam([s*.586,0,-.591],[0,1.733,-.591],.046,.056,oak,M.PLANK)
  const a=p.p(0,1.712,-.583),b=p.p(.571*s,.034,-.576),c=p.p(.577*s,.034,.576),z=p.p(0,1.712,.585)
  p.b.quad(a,b,c,z,0xe6d8c0,M.FABRIC)
  p.b.quad(z,c,b,a,0xd0bfa4,M.FABRIC)
 }
 bear(p.sub(.018,.137,.311),l,1.026)
}
function cart(p,l,c){
 p.box(0,.223,0,.861,.188,.454,c,M.PLANK)
 for(let s of [-1,1])for(let a of [-1,1]){
  const q=p.sub(.279*s,.236*a,a<0?pi:0)
  q.disk(0,.109,0,.112,.114,black,M.METAL,10)
  q.disk(0,.109,.012,.074,.076,oak,M.PLANK,9)
 }
 p.pipe([.372,.219,.002],[.676,.663,0],.019,black,M.METAL)
 p.pipe([.676,.663,-.096],[.676,.663,.096],.024,black,M.METAL)
 for(let i=0;i<3;i++)p.box((i-1)*.193,.386,0,.169,.167,.168,[blue,rose,duck][i],M.MATTE)
}
function room(q,l,items,S){
 goods(q,l,items,S,(p,w,d,k,j)=>{
  const c=pastel[j%6]
  if(k==='crib')bed(p,l,w,d,j%2?white:ash,c,1)
  else if(k==='checks')bed(p,l,w,d,oak,slate,2)
  else if(k==='bed')bed(p,l,w,d,S===rest?0x616a6f:j%2?white:ash,S===rest?0xc9d0d2:c)
  else if(k==='source')library(p,l,w,d,2.69,S.wood,chrome)
  else if(k==='tent')hideout(p,l,w,d)
  else if(k==='cart')cart(p,l,j%2?blue:rose)
  else if(k==='sofa')sofa(p,l,w,c)
  else if(k==='chest'){
   casework(p,w,1.088,d,S.wood,M.MAPLE,linen)
   for(let y of [.27,.564,.849])for(let s of [-1,1]){
    p.box(w*.226*s,y,d*.51,w*.429,.236,.052,S.wood,M.MAPLE)
    p.disk(w*.226*s,y,d*.51+.042,.034,.033,chrome,M.CHROME,8)
   }
   if(S===play)bear(p.sub(.114,0,0,1.091),l,.914)
  }else return false
  return true
 })
}
const baby=[
 [2.562,-1.69,1.217,1.776,.253,'crib',1],[9.617,-1.391,1.425,1.453,-.159,'tent'],
 [3.919,-1.211,1.233,.641,.121,'cart'],[10.897,-1.069,.873,.769,0,'pot'],
 [2.663,-5.826,1.57,2.047,-P,'bed',1],[9.446,-5.82,1.621,2.094,P,'bed',2],
 [4.373,-6.492,1.151,.716,0,'chest'],[7.974,-6.553,1.074,.649,0,'chest'],
 [2.311,-10.187,2.537,.947,.123,'sofa'],[8.922,-10.455,2.131,.972,0,'sofa',3],
 [3.443,-14.234,1.263,1.739,-P,'crib',3],[8.954,-14.663,1.384,1.897,P,'crib',1],
 [2.489,-16.429,1.179,.71,-.067,'cart',1],[9.316,-16.874,1.168,.769,.092,'cart'],
 [2.36,-20.612,3.897,.816,0,'shop'],[9.227,-21.437,3.156,.691,0,'wall'],
 [2.249,-23.453,3.61,.739,0,'source'],[8.909,-24.378,2.231,.915,.019,'table'],
 [3.236,-27.776,1.639,2.162,-P,'bed',5],[8.859,-28.019,1.63,2.162,P,'bed',3],
 [3.311,-31.46,1.698,1.473,.103,'tent'],[9.197,-31.528,2.254,.764,0,'chest'],
 [3.154,-35.228,1.481,1.912,-P,'crib',2],[9.241,-35.02,1.463,1.971,P,'crib'],
 [2.332,-39.434,2.133,.946,.013,'sofa',1],[8.918,-39.334,3.988,.857,pi,'shop'],
 [1.972,-44.702,1.433,1.974,pi,'bed',2],[9.221,-44.844,1.256,1.812,pi,'crib',1]]
runs(kids,baby,-1,3.227,17.923,['source','stack','source','stack'])
runs(kids,baby,1,3.193,19.178,['stack','source','wall','bag'],2)
runs(kids,baby,-1,25.347,38.312,['wall','source','stack'])
runs(kids,baby,1,23.641,38.121,['source','bay','stack','source'],2)
const rear=5.137
function wordmark(q,l,u){
 const {w}=u
 portal(q,l,u,T,0xe7dfce,M.STUCCO,0x536072,3.957,.336,2,.364,2.797,-.129,true,0)
 rail(q,.021,w-.022,4.014,.526,.239,0xcac0ad,.062,M.LIMESTONE)
 letters(q,w*.489,4.837,.127,8.741,.724,'pottery barn kids',slate,'Serif',544,2,false,.047)
 for(let x of [2.192,w-2.237])q.box(x,2.022,.011,.128,4.048,.317,linen,M.PLANK)
}
function little(q,l,u){
 const {w,d}=u
 wordmark(q,l,u)
 wordmark(q.sub(w,-d,pi),l,{...u,entry:w-rear})
 litShop(q,l,u,4.958,linen,M.STUCCO,slate,3,11,ash)
 if(!l)return
 room(q,l,baby,play)
 for(let [z,label]of [[-5.844,'Beds & bedding'],[-13.772,'Nursery'],[-20.588,'Cash wrap'],[-28.511,'Kids'],[-35.212,'Nursery'],[-39.527,'Checkout']]){
  const x=z===-20.588?2.357:z===-39.527?9.148:6.072
  ticket(q,l,z,x,2.663,label,slate,chrome,4.933)
 }
 for(let z of [-5.668,-10.881,-14.637,-27.876,-35.146,-40.166])for(let x of [3.19,9.12]){
  let p=q.sub(x,z)
  boxRug(p,3.987,3.363,z>-11?0xaeafa8:0xc1af89,linen)
  lantern(p,l,0,0,2.992,4.956,.39,white)
 }
 for(let z of [-12.655,-24.104,-37.629]){
  let p=q.sub(w*.5,z)
  p.box(0,4.562,0,w-.211,.198,.184,white,M.PLANK)
  for(let i=-8;i<=8;i++){
   let f=p.sub(i*.691,0)
   let h=3.732+.721*(i/8)**2
   f.pipe([-.349,h+.068,0],[.345,h+.068,0],.009,ash,M.METAL)
   f.b.tri(f.p(-.311,h,0),f.p(.302,h,0),f.p(0,h-.387,0),pastel[(i+12)%6],M.FABRIC)
  }
 }
}
export function nursery(plan){
 const p=kids.q,w=kids.w,d=kids.d
 fitOut(plan,kids,little,baby,[[2.233,-21.704,.029,28,slate],[3.442,-19.531,3.018,23],[8.449,-38.232,-3.143,25,slate],[8.24,-40.545,-.174,20],[4.291,-4.726,1.948,26],[7.086,-7.581,-1.389,30],[4.734,-14.459,1.339,27],[9.123,-17.812,-.143,31],[5.223,-24.682,.368,35],[10.266,-29.678,-1.482,33],[4.886,-34.143,1.163,23],[1.665,-41.723,.095,38]],rowLamps(kids,[2.731,6.121,9.691],-2.321,45.23,5.674,4.745,.891),M.STRIP_OAK,0xc6a47b,{flags:3})
 const A=rear-kids.width*.5,B=rear+kids.width*.5
 box(plan,p,A*.5,-d,A,.168)
 box(plan,p,(B+w)*.5,-d,w-B,.168)
}
const sleep=[
 [1.721,-1.764,1.648,2.165,.174,'checks'],[5.671,-1.761,1.639,2.169,-.076,'checks'],
 [1.956,-6.189,1.731,2.171,-P,'checks'],[5.696,-6.374,1.747,2.132,P,'checks'],
 [1.958,-10.774,1.783,2.169,-P,'checks'],[5.598,-10.791,1.852,2.128,P,'checks'],
 [2.717,-14.397,3.527,.881,0,'shop'],[5.937,-14.179,1.267,.783,0,'chest'],
 [3.911,-17.491,5.141,.659,0,'stack']]
const sinking=[
 [2.193,-1.598,1.954,2.122,.112,'bed'],[9.392,-1.677,1.9,2.134,-.107,'bed'],
 [2.727,-5.792,1.909,2.162,-P,'bed'],[9.371,-5.907,1.854,2.167,P,'bed'],
 [2.666,-10.147,1.922,2.124,-P,'bed'],[9.355,-10.097,1.866,2.191,P,'bed'],
 [6.036,-9.978,1.784,2.059,0,'bed'],[2.169,-14.897,2.367,1.042,.01,'sofa',2],
 [8.619,-15.547,4.347,.906,0,'shop'],[8.597,-18.564,5.12,.741,0,'stack'],
 [2.474,-18.551,3.757,.61,0,'source']]
function swedish(q,l,u){
 portal(q,l,u,T,slate,M.MAPLE,0x375580,3.412,.183,1,.118,0,-.163,false,0)
 letters(q,u.w*.5,4.141,.136,3.727,.612,'HÄSTENS',milk,'Serif',638,4)
 litShop(q,l,u,4.13,ivory,M.STUCCO,slate,2,15,oak)
 if(!l)return
 room(q,l,sleep,plaid)
 for(let x of [1.541,5.643])for(let z of [-6.141,-10.836])globe(q,x,2.553,z,.173,brass,4.129,l)
}
const ivory=0xe4decc
function comfort(q,l,u){
 portal(q,l,u,T,0x38516c,M.METAL,slate,3.654,.221,3,.268,2.823,-.138,false,0)
 letters(q,u.w*.5,4.658,.112,6.137,.611,'TEMPUR-PEDIC',white,'Serif',639,2)
 litShop(q,l,u,4.168,0xe6e6df,M.STUCCO,chrome,3,15,gray)
 if(!l)return
 room(q,l,sinking,rest)
 for(let s of [-1,1])for(let j=0;j<3;j++){
  const x=s<0?.269:u.w-.266,f=q.sub(x,-2.243-j*4.083,s*P)
  f.box(0,2.013,0,3.668,1.53,.143,slate,M.METAL)
  sign(f,0,2.016,.083,3.187,.28,['TEMPUR','ADAPT','BREEZE'][j],milk,'Sans',622,3)
 }
}
export function mattress(plan){
 showrooms(plan,[
  [hastens,swedish,sleep,[[2.086,-15.631,.122,21,slate],[2.779,-13.318,2.95,25],[5.139,-8.405,3.137,30]],M.STRIP_OAK,0xb79672],
  [tempur,comfort,sinking,[[8.677,-16.617,.156,28,slate],[7.734,-14.488,3.012,23],[4.132,-10.968,.254,30],[2.663,-7.43,1.321,26]],M.CUT_STONE,0xc1bdb7]
 ])
}
