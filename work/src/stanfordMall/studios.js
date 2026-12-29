import {M,pi,rng,sin,cos,TAU,tint} from '../palette.js'
import {sign} from '../atlas.js'
import {tablet} from '../display.js'
import {H0,yoga,hair} from './ladyPlan.js'
import {fitOut,roomShell,entryPair,casement} from './lease.js'
import {portal,blade,litShop,rowLamps} from './boutique.js'
import {leafPot,portrait,ring} from './salon.js'
import {milk,chrome,glow,black,brass,letters,boards,wall,rail} from './shopfront.js'
import {bottle,stack,form,folded} from './merch.js'
import {wardrobe,mirror,spots,fineRail,boxRug} from './fittings.js'
import {globe,casework,rounded,desk,box} from './retail.js'
import {bench,fixedBench} from './table.js'
const P=pi*.5,navy=0x293a56,turquoise=0x189c9d,mist=0xb3d6cf,leaf=0x81ad6d,sand=0xd3b685,coal=0x393334,cream=0xede6d6
const mats=[0x326076,0x2d354b,0xaa9583,0x368988,0x66766f,0x837493,0x717b83]
function bottles(q,l,w,n=5){
 const cols=Math.floor(w/.147),b=[0xebdac4,0x8d5d4b,0x958891,0x819279,0xe6c36e,0x5a4f5d]
 for(let i=0;i<n;i++){
  const y=.499+i*.367
  q.box(0,y,0,w,.041,.458,cream,M.MAPLE,31)
  for(let j=0;j<cols;j++){
   let x=(j+.5-cols*.5)*(w-.096)/cols,c=b[(i+(j>>2))%6]
   if(l===2)bottle(q.sub(x,.056,0,y+.026),c,l,.898+(j%2)*.26,i%2,coal)
   else q.box(x,y+.127,.106,.078,.2,.103,c,M.PLA,29)
  }
 }
 for(let s of [-1,1])q.box(s*w*.5,1.137,0,.047,2.266,.458,coal,M.MAPLE)
 q.box(0,.206,0,w,.416,.483,coal,M.MAPLE)
 q.box(0,2.199,0,w,.075,.446,white,M.MAPLE)
 q.box(0,2.142,.167,w-.074,.029,.064,glow,M.GLOW)
}
const white=0xf5eee4
export function styling(p,l,rinse=false){
 p.pole(0,0,.009,.051,.341,chrome,M.CHROME,.318,12)
 p.pole(0,0,.061,.419,.08,chrome,M.CHROME,.076,9)
 p.box(0,.534,0,.572,.154,.499,black,M.FABRIC)
 p.beam([0,.533,-.197],[0,.967,rinse?-.497:-.257],.487,.14,black,M.FABRIC)
 for(let s of [-1,1]){
  p.pipe([s*.271,.507,.091],[s*.32,.741,.101],.019,chrome,M.CHROME)
  p.box(s*.309,.766,-.065,.074,.069,.448,coal,M.FABRIC)
  if(l===2)p.pipe([s*.161,.406,.081],[s*.178,.143,.484],.014,chrome,M.CHROME)
 }
 if(!l)return
 p.box(0,.152,.477,.414,.031,.114,chrome,M.CHROME)
 if(!rinse)return
 p.pole(0,-.744,.006,.759,.188,coal,M.METAL,.263,10)
 p.pole(0,-.746,.751,.171,.201,white,M.LIMESTONE,.304,13)
 p.pole(0,-.742,.921,.014,.257,0xb3a698,M.PLA,.256,11)
 p.pipe([0,.824,-.956],[.017,1.074,-.941],.019,chrome,M.CHROME)
 p.pipe([.018,1.066,-.94],[.019,1.061,-.794],.018,chrome,M.CHROME)
}
const tools=[
 [1.934,-1.168,3.272,.649,0,'goods'],[11.269,-1.129,3.284,.691,0,'goods'],
 [2.572,-4.081,3.653,.818,0,'desk'],[.773,-2.768,.761,.723,0,'pot'],[5.463,-1.081,.739,.741,0,'pot'],
 [8.672,-2.427,2.179,.499,0,'bench'],[12.403,-2.418,1.724,.547,0,'bench'],
 [10.898,-2.312,.733,.717,0,'pot'],[12.775,-10.192,.82,.922,0,'pot']]
for(let x of [1.079,5.511,9.608])for(let [i,z]of [[0,-6.913],[1,-9.382]]){
 tools.push([x,z,1.846,.557,-P,'mirror'],[x+1.236,z,.927,.851,-P,'style'])
}
for(let x of [3.52,5.011,6.531,8.071])tools.push([x,-10.97,1.201,.801,0,'rinse'])
for(let x of [7.491,9.889,12.233])tools.push([x,-4.146,1.646,.497,0,'screen'])
function cut(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,cream,M.STUCCO,coal,3.076,.391,3,.303,2.51,-.113,true,1.116)
 q.box(w*.5,3.658,.094,w-.443,1.042,.169,0x423535,M.PLANK)
 letters(q,w*.5,3.711,.196,7.508,.547,'HAIR INTERNATIONAL',white,'Serif',516,4)
 for(let x of [1.507,11.983]){
  const t=q.sub(x+.097,-.513,0,1.934)
  t.box(0,0,0,1.041,1.551,.059,cream,M.MAPLE)
  t.front(0,0,.041,.978,1.496,0xffffff,M.POSTER,portrait(x<3?3:0))
 }
 blade(q,l,w-.759,3.469,.481,coal,'HAIR',cream)
 litShop(q,l,u,3.791,0xe9e1ce,M.STUCCO,coal,4,15,coal)
 if(!l)return
 spots(q,l,tools,(p,w,d,k)=>{
  if(k==='goods')return bottles(p,l,w)
  if(k==='pot')return leafPot(p,l,1.319,0x98594a)
  if(k==='bench')return bench(p,w,l,0x8b5541,coal)
  if(k==='style')return styling(p,l)
  if(k==='rinse')return styling(p,l,true)
  if(k==='desk')return desk(p,l,w,d,coal,M.MAPLE,milk,'HAIR',white)
  if(k==='screen'){
   p.box(0,1.389,0,w,2.686,.071,0xba9366,M.MAPLE)
   p.front(0,1.51,.046,1.367,2.057,0xffffff,M.POSTER,portrait(Math.floor(p.x)%3+5))
   return
  }
  if(k==='mirror'){
   mirror(p,l,w-.269,1.919,coal,.594)
   p.box(0,.823,.129,w,.097,.397,coal,M.MAPLE)
   p.box(w*.374,.434,.128,.381,.796,.389,0x8e775e,M.MAPLE)
   for(let j=0;j<3;j++)bottle(p.sub(.356+.137*j,.111,0,.871),[0xe3d6bf,0x9a784b,black][j],l,.816)
   for(let s of [-1,1])p.box((w-.13)*.5*s,1.729,.023,.071,1.483,.093,glow,M.GLOW)
  }
 })
 for(let x of [1.563,2.658,3.752])globe(q,x,2.637,-4.411,.146,black,3.789,l)
}
const matsAndDesk=[
 [1.986,-3.917,3.141,.796,0,'pay'],[1.774,-5.527,2.713,.572,0,'towels'],
 [7.198,-5.492,3.562,.632,0,'store'],[8.789,-2.766,2.831,.651,P,'apparel'],
 [7.102,-.863,2.299,.898,0,'window'],[2.019,-.831,1.936,.779,0,'window',1],
 [3.627,-1.077,.692,.701,0,'palm'],[6.31,-2.964,.709,.691,0,'palm'],
 [1.976,-5.939,3.736,.151,0,'divide'],[7.293,-5.941,3.998,.15,0,'divide'],
 [.726,-11.684,1.919,.749,-P,'bottles'],[8.586,-11.765,2.079,.778,P,'rolls'],
 [4.614,-13.811,5.911,.187,0,'mirror']]
function studio(q,l,u){
 const {w,d}=u
 portal(q,l,u,H0,white,M.STUCCO,navy,3.214,.351,2,.269,0,-.096,true,1.217)
 letters(q,w*.5+.631,3.832,.089,3.663,.556,'YOGASIX',navy,'Sans',736,5,false)
 ring(q,2.464,3.798,.134,.362,turquoise,M.CHROME,.051,24)
 sign(q,2.464,3.801,.179,.441,.277,'Y6',navy,'Sans',668,1)
 blade(q,l,.411,3.289,.404,navy,'Y6',white)
 litShop(q,l,u,3.808,0xece9df,M.STUCCO,navy,3,15,mist)
 q.flat(w*.5,.008,-9.916,w-.279,7.824,0xc7a06b,M.STRIP_OAK)
 if(!l)return
 spots(q,l,matsAndDesk,(p,w,d,k,index=0)=>{
  if(k==='pay')return desk(p,l,w,d,navy,M.MAPLE,milk,'YOGASIX',white)
  if(k==='palm')return leafPot(p,l,1.632,navy)
  if(k==='mirror')return mirror(p,l,w,2.602,chrome)
  if(k==='apparel')return fineRail(p,l,w,mats,2,chrome,true)
  if(k==='bottles')return bottles(p,l,w,4)
  if(k==='window'){
   casework(p,w,.42,d,mist,M.MAPLE,white)
   if(index)form(p.sub(0,0,.213,.425),l,navy,false,1)
   else for(let i=0;i<5;i++)p.pole((i-2)*.244,0,.419,.68,.094,mats[i],M.VINYL,.094,9)
   return
  }
  if(k==='divide'){
   p.box(0,1.925,-.061,w,3.811,.151,navy,M.MAPLE)
   boards(p,-w*.5,w*.5,0,3.822,.169,l,sand,.041,M.PLANK,.081)
   p.box(0,1.213,-.168,w-.042,.146,.051,turquoise,M.METAL)
   return
  }
  casework(p,w,.909,d,white,M.MAPLE)
  for(let a=0;a<3;a++){
   let y=.918+a*.433
   p.box(0,y,0,w,.043,d,sand,M.MAPLE)
   const R=rng(p.z+a)
   const N=Math.round(w/.381)
   for(let i=0;i<N;i++){
    let x=(i+.5-N*.5)*(w-.176)/N
    if(k==='towels')stack(p.sub(x,0,0,y+.03),white,l,R,4)
    else p.pipe([x,y+.124,-.211],[x,y+.139,.259],.103,R.pick(mats),M.VINYL,.103,9)
   }
  }
 })
 for(let i=0;i<5;i++)for(let j=0;j<2;j++){
  let x=1.223+i*1.649,z=-8.011-j*2.109
  q.flat(x,.017,z,.721,1.816,mats[(i+j*3)%7],M.VINYL)
  q.box(x+.584,.073,z-.426,.173,.112,.263,sand,M.MATTE)
  if(l===2){
   q.flat(x,.021,z-.691,.619,.014,white,M.MATTE)
   q.pipe([x-.284,.093,z+.736],[x+.272,.093,z+.733],.073,mist,M.FABRIC,.068,7)
  }
 }
 for(let z of [-7.135,-9.919,-12.551])q.box(w*.5,3.619,z,w-.456,.047,.056,0xe6d5ec,M.GLOW)
}
export function studios(plan){
 fitOut(plan,hair,cut,tools,[[2.47,-5.016,.227,23,coal],[2.691,-3.014,pi,28],[7.713,-6.023,1.671,30,black],[3.253,-7.741,1.574,24,black],[11.775,-8.572,1.419,28,black]],rowLamps(hair,[2.584,6.579,10.773]),M.TERRAZZO,0xbdaf98)
 for(let x of [8.671,12.401])plan.bench(hair.q.sub(x,-2.317),2,.777,.44)
 plan.seat(hair.q.sub(8.288,-2.313),20)
 fitOut(plan,yoga,studio,matsAndDesk,[[2.097,-4.756,.161,23,navy],[1.933,-2.964,2.644,25],[7.826,-2.567,-1.648,24]],rowLamps(yoga,[2.647,6.953]),M.CONCRETE,0xcabdb0)
}
