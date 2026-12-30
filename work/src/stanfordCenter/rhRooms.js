// The galleries in both wings have a continuous central aisle. Narrow
// openings through the cross walls connect the smaller settings directly.
import {M,pi} from '../palette.js'
import {sign} from '../atlas.js'
import {gallery,levels,rise,half,gate,span,recess} from './rhPlan.js'
import {install,block} from './structures.js'
import {galleryFrame} from './homeDecor.js'
import {sides,lamps} from './promenade.js'
import {light} from './rhGlass.js'
import {settings} from './rhLiving.js'
const P=pi/2,height=rise-.312,cream=0xe4d9cb,rim=0xcdbcaa,taupe=0xad9c8b,wood=0x987957
const brass=0xae884f,shadow=0x655039,white=0xf6ead8
function panel(p,[w,open,t],l){
 const y=open?3.046:0
 p.box(0,(height+y)*.5,0,w,height-y,t,cream,M.STUCCO)
 for(let s of sides){
  const f=p.sub(0,t*.5*s,s>0?0:pi)
  if(!open){
   f.box(0,.113,.014,w,.222,.033,rim,M.MAPLE)
   f.box(0,.237,.012,w,.034,.029,rim,M.MAPLE)
  }else{
   f.box(0,y+.071,.021,w+.272,.137,.05,taupe,M.LIMESTONE)
   f.box(0,y-.048,-.003,w,.102,.059,wood,M.MAPLE)
   for(let a of sides){
    f.box(a*(w*.5+.071),y/2,.018,.142,y,.051,taupe,M.LIMESTONE)
    f.box(a*(w*.5-.06),y*.492,.008,.12,y*.984,.061,wood,M.MAPLE)
    if(l)f.box(a*(w*.5-.029),y*.489,.047,.023,y*.978,.024,brass,M.METAL)
   }
  }
  f.box(0,height-.154,.031,w,.312,.076,white,M.STUCCO)
  if(l)f.box(0,height-.312,.051,w,.046,.087,rim,M.MAPLE)
 }
 if(open)for(let s of sides)p.box(s*(w/2-.028),y/2,0,.056,y,t,wood,M.MAPLE)
}
function wing(plan,u,s,k){
 const q=u.q
 // x runs from the entry garden to El Camino. Use a common first
 // coordinate for each pair of partitions to keep the doors aligned.
 const partition=(horizontal,v,left,right,gaps=[],t=.232)=>{
  const put=(a,b,open=false)=>{
   if(b-a<.01)return
   const f=horizontal?q.sub((a+b)/2,s*v):q.sub(v,s*(a+b)/2,P)
   install(plan,f,panel,[b-a,open,t],(b-a)/2+.174)
   if(!open)block(plan,f,b-a,t+.052)
  }
  let a=left
  for(let [x,X]of gaps){
   put(a,x)
   put(x,X,true)
   a=X
  }
  put(a,right)
 }
 const into=[[13.23,14.952],[22.117,23.622],[33.79,35.472]]
 for(let z of [gate+.117,10.268])partition(true,z,recess+.122,span-.193,into)
 partition(true,16.685,recess+.122,span-.193,into.filter(([x])=>x!==22.117))
 if(!k)partition(false,6.646,gate,half-.235,[[7.118,8.98],[12.234,14.464],[17.924,19.637]],.354)
 for(let x of [12.748,15.359,33.314,35.964]){
  partition(false,x,6.093,10.163,[[7.331,8.819]])
  partition(false,x,16.794,half-.234,[[18.409,19.906]])
 }
 partition(false,21.973,6.1,half-.321,[[12.357,14.473]])
 const cuts=[[12.448,14.356]]
 partition(false,23.741,6.096,half-.316,cuts)
 partition(false,29.011,6.091,half-.33,cuts)
 partition(true,16.562,22.049,23.691)
 // Lifts, stock, receiving and exit stairs share a closed core.
 for(let z of [12.309,14.493])partition(true,z,23.83,28.914)
 for(let [a,b]of [[6.114,12.306],[14.511,half-.323]])block(plan,q.sub(26.397,s*(a+b)/2),5.245,b-a)
 lamps(plan,u,[[24.42,s*13.398,28.287,s*13.398,3]],height,.078)
 block(plan,q.sub(22.856,s*18.936),1.706,4.619)
 const lift=q.sub(23.627,s*8.271,P)
 install(plan,lift,(f,_,l)=>{
  f.box(0,1.377,.022,1.916,2.771,.057,shadow,M.METAL)
  for(let e of sides)f.box(e*.417,1.308,.052,.81,2.614,.061,brass,M.METAL)
  sign(f,0,2.907,.062,.837,.137,'ELEVATOR',shadow,'Avenir Next',537,6)
  f.box(1.096,1.102,.021,.128,.268,.054,brass,M.METAL)
  f.box(1.095,1.112,.052,.053,.062,.023,white,M.GLOW)
 },null,1.612)
 for(let [x,z,a,j,w]of [[23.616,11.011,P,3,1.532],[29.135,14.977,-P,5,.966],[19.725,5.831,s>0?pi:0,2,2.446],[31.324,5.831,s>0?pi:0,4,2.404]]){
  const f=q.sub(x,s*z,a)
  install(plan,f,(p,_,l)=>galleryFrame(p,0,1.981,.055,w,2.041,l,j+(s>0?2:0)+k,brass),null,w/2+.162)
 }
 for(let z of [8.097,13.413,18.979])lamps(plan,u,[
  [k?7.935:1.003,s*z,22.831,s*z,k?6:8],[30.236,s*z,39.442,s*z,4]
 ],height,.099)
}
export function rooms(decks){
 for(const k of [0,1]){
  const plan=decks[k],q=gallery.frame(null,levels[k]),u={...gallery,q}
  for(const s of sides){
   wing(plan,u,s,k)
   // A chandelier in each open well, suspended through the upper
   // rail rather than fixed to the underside of the staircase.
   light(plan,q.sub(25.889,s*2.782),4.172,.666,6,k?4.79:rise+3.258)
   lamps(plan,u,[[7.924,3.652*s,22.977,3.652*s,6],[29.793,s*3.646,39.592,3.646*s,4]],height,.107)
  }
  settings(plan,u,k)
 }
}
