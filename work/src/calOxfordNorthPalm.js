// Matched high hipped sections with a low connecting bay and a tall
// chimney stepped forward of the main wall, behind the Oxford palm.
import {M,pi} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {solids} from './calAshPlan.js'
import {downpipe} from './calAshMasonry.js'
import {postLight,stoop,stovepipe} from './calOxfordNorthJoinery.js'

const wood=0x755342,board=0x866551,rib=0x55463e,stone=0xa18468,bronze=0x524a42
const tile=0x52483f,trim=0x423831,pane=0x40515a
const home=f=>f.sub(-229.856,-331.02,-.0051)
const rear=f=>f.sub(-228.809,-349.327,-.0051)
function clipped(q,l,w,d,eave,peak,a,b){
 const h=peak-eave,x=w/2,z=d/2
 q.flat(0,peak,0,a*2,b*2,0x6a6259,M.ROOF)
 for(let s of [-1,1]){
  facet(q,[x*s,z,x*s,-z,a*s,-b,a*s,b],u=>peak-h*(s*u-a)/(x-a),tile,M.SHAKE,.123,bronze)
  facet(q,[-x,s*z,x,s*z,a,s*b,-a,s*b],(u,v)=>peak-h*(s*v-b)/(z-b),tile,M.SHAKE,.123,bronze)
  q.box(0,eave-.124,z*s,w+.074,.236,.108,trim,M.PLANK,47)
  q.box(x*s,eave-.126,.002,.108,.236,d-.081,trim,M.PLANK,47)
  if(l){
   q.box(0,eave-.028,z*s,w+.147,.084,.159,rib,M.PLANK,29)
   q.box(x*s,eave-.036,.002,.167,.097,d+.009,rib,M.PLANK,29)
   for(let t of [-1,1])q.beam([a*s,peak+.027,b*t],[x*s,eave+.024,z*t],.073,.108,rib,M.SHAKE)
  }
 }
}
function chimney(q,l,at){
 const a=q.sub(at,6.221)
 a.box(0,4.454,0,1.837,8.914,1.227,stone,M.BRICK,31)
 a.box(0,8.877,0,1.962,.142,1.354,0x856f5c,M.CONCRETE,61)
 a.box(0,9.046,0,1.448,.219,.756,rib,M.METAL,15)
 a.box(0,9.179,0,1.661,.089,.955,bronze,M.METAL)
 if(l)for(let v of [-.717,.697])a.box(v,3.833,.649,.094,7.562,.152,0x8c735c,M.BRICK,29)
}
function casement(q,l,x,y,w,h,ch,palette=bronze){
 const r=q.sub(x,.051,0,y),posts=w>2.4?3:w>1.5?2:1,d=w/posts
 r.box(0,0,0,w+.142,h+.145,.13,palette,M.PLANK,29)
 for(let i=0;i<posts;i++){
  const u=(i-(posts-1)*.5)*d,D=ch*.47+(i+1)*.078
  r.front(u,-h*D*.5,.069,d-.059,h*(1-D),pane,M.WINDOW)
  r.front(u,(1-D)*h*.5,.071,d-.059,h*D,0x9b9285,M.BLINDS)
  if(l){
   r.box(u,.271*h,.103,d-.039,.035,.056,trim,M.METAL,61)
   r.box(u-d*.5,0,.113,.065,h+.026,.109,trim,M.PLANK,13)
  }
 }
 if(!l)return
 r.box(w/2,0,.113,.068,h+.042,.111,trim,M.PLANK,13)
 r.box(0,h/2+.057,.115,w+.245,.13,.173,rib,M.PLANK,61)
 r.box(0,-h/2-.065,.103,w+.219,.141,.179,palette,M.PLANK,61)
}
function band(q,l,w,d){
 for(let s of [-1,1]){
  for(let side of [false,true]){
   const p=side?q.sub(w*s*.5,0,-s*pi/2):q.sub(0,d*s*.5,s>0?0:pi)
   const len=side?d:w
   p.box(0,.372,.027,len+.042,.527,.104,0x978370,M.STUCCO,29)
   p.box(0,3.654,.019,len+.078,.336,.106,board,M.VERTICAL_SIDING,29)
   p.box(0,3.819,.094,len+.094,.104,.192,trim,M.PLANK,61)
   p.box(0,6.86,.113,len+.347,.309,.358,rib,M.PLANK,47)
   if(l){
    p.box(0,3.478,.057,len+.119,.087,.139,rib,M.PLANK,61)
    p.box(len*.5,3.707,.011,.169,6.254,.149,rib,M.PLANK,13)
   }
   if(!side)continue
   for(let [x,i]of [[-4.125,.432],[-.585,.787],[3.479,.298]]){
    casement(p,l,x,5.282,2.078,1.937,i)
    if(x<0||s>0)casement(p,l,x,2.031,1.901,1.549,1-i)
   }
   downpipe(p,l,len*.445,6.803,.123,trim)
  }
 }
}
function volume(q,l,front){
 const w=11.551,d=11.649
 q.box(0,3.511,0,w,7.028,d,wood,M.VERTICAL_SIDING,15)
 band(q,l,w,d)
 clipped(q,l,12.536,12.568,6.973,8.187,1.939,1.982)
 // Thin shadow below the wide eave, closing the rake above the casing.
 q.box(0,6.903,0,12.397,.147,12.421,trim,M.PLANK,32)
 const a=q.sub(0,d/2)
 for(let x of front?[-3.85,-.661,4.25]:[-3.879,-.347,3.768]){
  const width=x< -2?2.591:2.155
  casement(a,l,x,5.327,width,2.057,x>0?.353:.119)
  if(!front||x>1||x< -2)casement(a,l,x,2.069,width,1.671,x<0?.26:.717)
 }
 const b=q.sub(0,-d/2,pi)
 for(let x of [-4.224,4.235])for(let y of [2.021,5.137])
  casement(b,l,x,y,1.917,1.634,.668)
 if(front){
  chimney(q,l,1.497)
  stovepipe(q,l,-1.115,-1.693,8.032,.637,0x8c796a,true)
 }else chimney(q.sub(0,0,pi),l,.955)
}
function entrance(q,l){
 const p=q.sub(-.714,5.824)
 p.box(0,1.864,.053,2.219,2.467,.132,rib,M.PLANK,29)
 p.front(-.288,1.811,.129,1.135,2.347,0x523624,M.PLANK)
 p.front(.646,1.812,.133,.674,2.345,0x55544f,M.WINDOW)
 p.box(0,3.116,.951,2.859,.197,2.043,trim,M.PLANK)
 for(let s of [-1,1])p.box(s*1.271,1.774,1.79,.152,2.632,.15,board,M.PLANK,15)
 if(l){
  postLight(p,l,-1.346,2.417)
  p.box(.141,1.777,.201,.068,.532,.141,0xaf9269,M.METAL,29)
  for(let i=0;i<6;i++)p.box(-.277,1.126+i*.271,.161,1.107,.037,.058,wood,M.PLANK,61)
  for(let s of [-1,1])p.beam([s*1.279,2.494,1.792],[s*1.279,3.095,1.138],.128,.13,board,M.PLANK)
 }
}
function middle(f,l){
 const p=f.sub(-229.837,-340.097,-.0051)
 p.box(0,2.106,0,6.683,4.185,7.464,0x80604b,M.VERTICAL_SIDING,15)
 p.box(0,4.219,0,7.224,.208,7.193,rib,M.PLANK)
 for(let s of [-1,1]){
  const a=p.sub(3.34*s,0,-s*pi/2)
  casement(a,l,-.678,2.106,1.713,2.362,.119)
  casement(a,l,1.119,2.106,1.576,2.362,.453)
 }
}
export function palmDuplex(f,l,g){
 const a=home(f),b=rear(f)
 stoop(a.sub(-.714,5.85),l,g,0,.638,3,2.691,1.922,[])
 if(g){
  for(let q of [a,b])solids(g,q,[[-5.785,5.785,-5.832,5.832]])
  solids(g,a,[[.56,2.469,5.748,6.884]])
  solids(g,b,[[-1.921,-.014,-6.877,-5.742]])
  solids(g,f,[[-233.384,-226.481,-344.217,-336.521]])
  return
 }
 volume(a,l,true)
 volume(b,l,false)
 entrance(a,l)
 middle(f,l)
}
