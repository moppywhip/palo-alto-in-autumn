// Hard-shell luggage wall and office-seating gallery on Sand Hill Walk.
// The rotating and lounge chairs are display objects in the showroom.
// A facing bench is retained as a usable seat for shoppers.
import {M,sin,cos,pi,TAU,rng,tint} from '../palette.js'
import {sign,pic} from '../atlas.js'
import {tumi,herman,T} from './courtPlan.js'
import {rail,wall,openPair,letters,milk,glow,black,chrome,brass,canopy} from './shopfront.js'
import {portal,litShop,awning,blade} from './boutique.js'
import {spots,mirror,boxRug} from './fittings.js'
import {desk,casework,rounded,globe,runway} from './retail.js'
import {leafPot,portrait,ring} from './salon.js'
import {handbag} from './merch.js'
import {library,showrooms,ticket} from './tailor.js'
import {bench} from './table.js'

const P=pi*.5,coal=0x242627,pumice=0x727571,wood=0xcba27f,ivory=0xede6d7,cinnamon=0xa7503e
const leather=0x562819,jade=0x365446,oak=0x976842,maple=0xe1b880,slate=0x435064,cream=0xe5d7b9,red=0xb42d32
const carry=[coal,oak,pumice,0x7c161e,0x3c4c55,0x66644f,0x815043,0x968769,0xbfb5a8]
function caseBag(q,l,c,h,long=false){
 const w=h*.675,d=h*.388
 rounded(q,.089,h,w,d,.064,c,M.METAL,5)
 q.box(0,.093+h*.5,0,w+.026,h-.061,.031,black,M.MATTE)
 for(let s of [-1,1]){
  const x=s*w*.369
  q.box(x,.065,0,.076,.114,d-.02,coal,M.METAL)
  for(let t of [-1,1])q.ball(x,.046,d*.339*t,.044,black,M.MATTE,.044,.046,6)
 }
 const y=h+.087,H=long?.347:.06
 for(let s of [-1,1])q.box(.098*s,y+H*.46,-d*.223,.018,H,.021,chrome,M.CHROME)
 q.box(0,H+y,-d*.223,.232,.039,.048,coal,M.MATTE)
 q.box(0,y-.149,d*.512,.099,.047,.021,red,M.METAL)
 if(l===2){
  sign(q,0,y-.148,d*.519+.012,.081,.024,'TUMI',milk,'Sans',688,2)
  for(let i=-3;i<=3;i++)q.box(w*.114*i,h*.426+.073,d*.511,.023,h*.701,.016,tint(c,.816),M.METAL)
  for(let x of [-w*.431,w*.431])q.box(x,.118+h*.449,0,.047,h*.864,d+.023,tint(c,.577),M.METAL)
 }
}
function rows(p,l,w,d,k){
 const tall=k==='luggage',bags=k==='tote'
 const R=rng(817*p.x+p.z)
 let h=tall||bags?.261:.353,n=Math.floor(w/(tall?.594:bags?.503:.552)),m=tall?2:bags?3:1
 casework(p,w,h,d,black,M.METAL,chrome)
 if(m>1)p.box(0,1.373,-d*.46,w,2.646,.149,coal,M.METAL)
 for(let j=0;j<m;j++){
  const y=h+(bags?.674:1.141)*j
  p.box(0,y,0,w,.048,d,chrome,M.METAL)
  p.box(0,y-.031,.183,w-.174,.023,.056,glow,M.GLOW)
  for(let i=0;i<n;i++){
   const q=p.sub((i+.5-n*.5)*(w-.141)/n,.046,R.b(-.287,.192),y+.025)
   if(bags)handbag(q,R.pick([coal,0x80604a,slate]),l,1.113)
   else caseBag(q,l,R.pick(carry),R.b(.503,.735),m===1||i%2===0&&j===1)
  }
 }
}
const touring=[
 [1.914,-1.242,2.512,1.101,.083,'show'],[6.378,-1.196,2.462,.947,-.068,'show'],
 [2.798,-5.267,2.683,.768,-P,'show'],[5.322,-5.124,2.672,.78,P,'show'],
 [2.642,-9.391,2.267,.669,-P,'luggage'],[5.187,-9.267,2.427,.721,P,'tote'],
 [4.317,-13.891,4.091,.777,0,'pay'],[4.489,-17.871,5.542,.681,0,'tote']]
for(let i=0;i<4;i++)for(let s of [-1,1])touring.push([s<0?.546:7.761,-3.641-i*3.681,3.566,.656,s*P,(i+(s>0?0:1))%3?'luggage':'tote'])
function suitcase(q,l,u){
 portal(q,l,u,T,coal,M.METAL,black,3.783,.229,2,.226,0,-.137,false,0)
 rail(q,.001,u.w-.003,3.832,.427,.131,chrome,.026)
 letters(q,4.043,4.592,.128,2.491,.586,'TUMI',milk,'Sans',864,7,true,.058)
 blade(q,l,7.847,3.399,.306,red,'T',milk)
 litShop(q,l,u,4.019,0x514c48,M.STUCCO,coal,3)
 if(!l)return
 spots(q,l,touring,(p,w,d,k)=>{
  if(k==='pay')return desk(p,l,w,d,black,M.METAL,ivory,'TUMI',milk)
  rows(p,l,w,d,k)
 })
 for(let x of [1.666,6.564]){
  const p=q.sub(x,-.473)
  p.box(0,2.813,0,1.967,1.211,.091,black,M.METAL)
  p.front(0,2.819,.048,1.871,1.079,0xffffff,M.POSTER,portrait(x<4?0:2))
  for(let s of [-1,1])p.pole(.792*s,0,3.414,.585,.013,chrome,M.METAL)
 }
}
const moods=[coal,0x6d7a80,0x365343,0xa0664c,0xcbc0ac,0x696969,0x8d929b]
export function taskChair(q,l,c,k=0){
 const base=k%2?chrome:coal
 for(let i=0;i<5;i++){
  let t=q.sub(0,0,i*TAU/5-.331)
  t.beam([0,.144,0],[0,.081,.315],.052,.046,base,M.METAL)
  t.ball(0,.048,.319,.043,black,M.MATTE,.046,.044,6)
  if(l===2)t.disk(0,.048,.362,.024,.024,base,M.METAL,7)
 }
 q.pole(0,0,.071,.326,.051,base,M.METAL,.033,8)
 q.pole(0,0,.283,.114,.035,chrome,M.CHROME,.029,7)
 q.box(0,.394,-.064,.253,.077,.291,base,M.METAL)
 rounded(q,.429,.069,.517,.486,.081,c,M.FABRIC,6)
 q.beam([0,.392,.028],[0,.445,-.311],.067,.068,base,M.METAL)
 q.beam([0,.445,-.312],[0,.96,-.393],.066,.051,base,M.METAL)
 const h=k%2?.991:1.118
 for(let s of [-1,1]){
  q.beam([s*.293,.688,.012],[s*.222,.463,-.152],.041,.057,base,M.METAL)
  q.box(s*.297,.707,-.017,.071,.049,.321,black,M.FABRIC)
  q.beam([s*.219,.51,-.216],[s*.244,h,-.361],.036,.039,base,M.METAL)
 }
 q.beam([0,.56,-.226],[0,h-.043,-.354],.453,.039,c,M.FABRIC)
 q.box(0,h-.021,-.35,.479,.071,.051,base,M.METAL)
 if(l===2)for(let j=0;j<9;j++)q.box(0,.55+j*(h-.614)*.124,-.208-j*.014,.422,.009,.01,tint(c,.571),M.MATTE)
}
function lounge(q,l,c){
 const head=q.sub(0,-.31)
 for(let j=0;j<5;j++)q.sub(0,0,j*TAU/5).beam([0,.202,0],[0,.055,.395],.062,.058,black,M.METAL)
 q.pole(0,0,.123,.271,.049,chrome,M.CHROME,.044,8)
 q.box(0,.368,0,.783,.103,.684,oak,M.MAPLE)
 q.ball(0,.447,0,.399,c,M.FABRIC,.126,.387,11)
 for(let j=0;j<2;j++){
  const y=.638+j*.328,z=-.103-j*.127
  head.beam([0,y-.172,z+.057],[0,y+.162,z-.062],.727,.05,oak,M.MAPLE)
  head.ball(0,y,z+.048,.367,c,M.FABRIC,.177,.109,10)
  if(l===2)for(let s of [-1,1])head.disk(.149*s,y,z+.159,.014,.014,tint(c,.711),M.FABRIC)
 }
 for(let s of [-1,1]){
  q.box(s*.38,.527,-.02,.054,.321,.383,oak,M.MAPLE)
  q.ball(s*.384,.671,.012,.097,c,M.FABRIC,.073,.242,8)
 }
 const p=q.sub(.032,1.014,0)
 for(let j=0;j<4;j++)p.sub(0,0,j*P+.785).beam([0,.136,0],[0,.036,.286],.049,.049,black,M.METAL)
 p.pole(0,0,.104,.203,.042,chrome,M.CHROME)
 p.box(0,.305,0,.553,.076,.398,oak,M.MAPLE)
 p.ball(0,.414,0,.314,c,M.FABRIC,.109,.226,9)
}
function workstation(p,l,w,d,s){
 const c=s%2?ivory:maple
 p.box(0,.746,0,w,.064,d,c,M.MAPLE)
 for(let t of [-1,1]){
  p.box(w*.382*t,.062,0,.092,.077,d*.914,coal,M.METAL)
  p.box(w*.382*t,.413,0,.082,.692,.096,coal,M.METAL)
  p.box(w*.382*t,.358,0,.093,.454,.107,chrome,M.METAL)
 }
 if(!l)return
 p.box(-.157,.806,-.166,.283,.021,.16,pumice,M.METAL)
 p.box(-.157,.953,-.154,.092,.269,.037,pumice,M.METAL)
 p.box(-.157,1.173,-.145,.793,.429,.047,black,M.METAL)
 p.box(-.157,1.173,-.118,.761,.391,.018,0x5c7589,M.GLOW)
 p.box(-.157,.793,.153,.347,.023,.137,ivory,M.METAL)
 p.ball(.106,.793,.164,.047,coal,M.METAL,.026,.077,7)
 let lamp=p.sub(w*.348,-.137)
 lamp.pole(0,0,.778,.037,.116,red,M.METAL,.109,8)
 lamp.pipe([0,.812,0],[0,1.196,-.07],.017,chrome,M.CHROME)
 lamp.pipe([0,1.194,-.069],[-.193,1.412,.079],.015,chrome,M.CHROME)
 lamp.pole(-.197,.077,1.311,.152,.146,red,M.METAL,.048,9)
 lamp.pole(-.197,.077,1.301,.012,.123,glow,M.GLOW,.113,9)
}
const chairs=[
 [2.282,-1.443,3.014,1.631,.018,'stage',0],[7.889,-1.448,3.023,1.641,-.029,'stage',2],
 [2.062,-6.242,1.841,1.971,-.634,'padded',0],[7.637,-6.194,1.827,1.953,.674,'padded',3],
 [4.829,-7.348,1.294,.742,0,'bench'],[4.821,-10.616,2.259,1.383,.023,'stage',3],
 [3.667,-15.948,4.371,.91,0,'desk'],[6.764,-16.028,.591,.693,0,'pot'],
 [4.618,-19.479,5.216,.684,0,'books'],[8.37,-16.354,2.156,.871,P,'work',1]]
for(let [i,z]of [-3.411,-9.585,-12.499].entries())for(let s of [-1,1]){
 chairs.push([s<0?.822:9.322,z,2.147,.815,s*P,'work',i],[s<0?1.792:8.329,z,.773,.718,-s*P,'swivel',i+(s<0?0:2)])
}
function miller(q,l,u){
 const {w}=u
 portal(q,l,u,T,0xe9e1cf,M.CUT_STONE,black,3.759,.338,2,.153,0,-.141,false,0)
 const x=2.232
 q.disk(x,4.593,.105,.428,.426,red,M.METAL,21)
 q.front(x,4.586,.121,.612,.599,milk,M.SIGN,pic('ssc:miller',172,169,(g,w,h)=>{
  g.fillStyle='#fff';g.beginPath();g.moveTo(.06*w,.015*h)
  g.bezierCurveTo(.181*w,.793*h,.45*w,.713*h,.468*w,.177*h)
  g.lineTo(.506*w,.177*h)
  g.bezierCurveTo(.611*w,.772*h,.869*w,.741*h,.931*w,.011*h)
  g.lineTo(.962*w,.806*h)
  g.bezierCurveTo(.787*w,.063*h,.566*w,.577*h,.516*w,.979*h)
  g.lineTo(.47*w,.979*h);g.bezierCurveTo(.336*w,.52*h,.18*w,.13*h,.042*w,.81*h);g.closePath();g.fill()
 }))
 letters(q,5.819,4.569,.116,5.71,.654,'Herman Miller',red,'Sans',646,0)
 litShop(q,l,u,4.293,ivory,M.STUCCO,coal,4,15,wood)
 if(!l)return
 spots(q,l,chairs,(p,w,d,k,j=0)=>{
  if(k==='desk')return desk(p,l,w,d,maple,M.MAPLE,ivory,'Herman Miller',red)
  if(k==='bench')return bench(p,w,l,oak,coal)
  if(k==='books')return library(p,l,w,d,2.368,oak,black)
  if(k==='pot')return leafPot(p,l,.989,ivory)
  if(k==='swivel')return taskChair(p,l,moods[j],j)
  if(k==='padded'){
   boxRug(p,2.13,2.367,0xc09a73,cream)
   return lounge(p.sub(0,-.312),l,moods[j])
  }
  if(k==='work')return workstation(p,l,w,d,j)
  casework(p,w,.227,d,maple,M.MAPLE,ivory)
  for(let s of [-1,1])taskChair(p.sub(s*.293*w,0,.28*s,.227),l,moods[j+(s<0?0:1)],j)
 })
 for(let x of [1.953,7.284])for(let z of [-5.416,-11.315]){
  let t=q.sub(x,z)
  globe(q,x,2.679,z,.319,chrome,4.282,l)
  for(let i=-3;i<=3;i++)t.pole(0,0,2.647+i*.071,.039,.381-.019*i*i,ivory,M.FABRIC,.375-.017*i*i,13,false)
 }
 for(let s of [-1,1]){
  let t=q.sub(s<0?.148:w-.148,-5.931,s*P)
  t.box(0,1.734,0,3.235,2.539,.043,black,M.METAL)
  t.front(0,1.731,.037,3.112,2.407,0xffffff,M.POSTER,portrait(s<0?1:2))
 }
}
export function ergonomics(plan){
 showrooms(plan,[
  [tumi,suitcase,touring,[[4.298,-15.036,.097,23,black],[4.71,-12.777,-3.062,21],[1.68,-7.117,1.499,31],[3.715,-4.058,-.28,24],[6.281,-10.997,-1.403,29]],M.TERRAZZO,0x968f83],
  [herman,miller,chairs,[[3.915,-16.924,.029,24,red],[4.16,-14.841,-2.861,29],[6.773,-9.492,.224,21],[2.971,-3.938,-.546,26],[6.761,-3.51,.401,30]],M.STRIP_OAK,0xc9ac8d]
 ])
 plan.bench(herman.q.sub(4.827,-7.356),1,.742,.465)
}
