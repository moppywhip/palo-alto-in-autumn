// Both projecting gables share the same south roof pitch as the
// higher part of the house. A third pitch, falling eastward to the rear,
// covers the corner of the parcel away from the park.
import {M,pi} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {boards,lowFront,lowBack,highFront,highBack,northEave,southEave,offset,
 peak,leanRear,leanFront,rearJoin,red,trim,shingles,soffit,shell} from './calWellesleyGablesPlan.js'

const south=(_,z)=>peak-.633*z
const north=(_,z)=>peak+.674*z
const little=(_,z)=>south(0,offset)+.662*(z-offset)
// The corresponding rear ridge is 18 cm closer to the north return.
const rearOffset=1.994
const rearLittle=(_,z)=>south(0,rearOffset)+.669*(z-rearOffset)
const porch=x=>3.204+.611*x
const lean=x=>6.46-.194*x
const lip=-.996,rearLip=-1.151,porchLeft=-4.788,leanEdge=-5.619
const trimShadow=0x82674f,gutter=0xc5bcae
const rectangle=(q,h,x,z,X,Z)=>{
 facet(q,[x,z,x,Z,X,Z,X,z],h,shingles,M.ROOF,.107,soffit)
}
function rake(f,l,x,z,Z,h,c=trim){
 const pt=(v,dy)=>[x,h(x,v)+dy,v]
 f.beam(pt(z,-.081),pt(Z,-.081),.198,z>=0?.132:.124,c,M.PLANK)
 if(l){
  const edge=(v,k)=>[x+(x<1?-.019:.019),h(x,v)+k,v]
  f.beam(edge(z,.018),edge(Z,.018),.044,z>=0?.157:.148,0x81765f,M.METAL)
 }
}
function ridge(f,l,x,X,z,h){
 f.pipe([x,h(x,z)+.006,z],[X,h(X,z)+.006,z],.056,shingles,M.ROOF,.056,l?7:5)
}
function drip(f,l,x,X,z,h){
 const edge=(t,dy)=>[t,h(t,z)+dy,z]
 f.beam(edge(x,-.108),edge(X,-.108),.164,.081,trim,M.PLANK)
 if(l){
  const side=(t,v)=>[t,h(t,z)-.024,z+Math.sign(z)*v]
  f.beam(side(x+.028,.071),side(X-.028,.071),.091,.093,gutter,M.METAL)
 }
}
function gables(f,l){
 rectangle(f,north,highFront,northEave,highBack,0)
 facet(f,[lowFront,offset,lowFront,southEave,lowBack,southEave,
  lowBack,rearOffset,highBack,rearOffset,highBack,0,highFront,0,highFront,offset],
 south,shingles,M.ROOF,.107,soffit)
 rectangle(f,little,lowFront,lip,highFront,offset)
 rectangle(f,rearLittle,highBack,rearLip,lowBack,rearOffset)
 for(let x of [highFront,highBack]){
  rake(f,l,x,northEave,0,north)
  rake(f,l,x,0,x===highFront?offset:rearOffset,south)
 }
 for(let x of [lowFront,lowBack]){
  const v=x<0?offset:rearOffset
  rake(f,l,x,x<0?lip:rearLip,v,x<0?little:rearLittle)
  rake(f,l,x,v,southEave,south)
 }
 ridge(f,l,highFront,highBack,0,south)
 ridge(f,l,lowFront,highFront,offset,little)
 ridge(f,l,highBack,lowBack,rearOffset,rearLittle)
 drip(f,l,highFront,highBack,northEave,north)
 drip(f,l,lowFront,highFront,lip,little)
 drip(f,l,highBack,lowBack,rearLip,rearLittle)
 drip(f,l,lowFront,lowBack,southEave,south)
}
const gableFront=-.339,gableRear=16.783,
 upperFront=1.232,upperRear=7.608,side=4.678,
 step=-.608,other=-4.669,backStep=-.886,shedSide=-5.185
export const envelope=[gableFront,step,gableFront,side,gableRear,side,
 gableRear,shedSide,upperRear,shedSide,upperRear,other,upperFront,other,upperFront,step]
function sleepers(f,l){
 // Exposed barge outriggers, one at each bend in the front gable.
 for(let [a,b,z,Z,H]of [
  [lowFront,gableFront,lip,offset,little],
  [lowFront,gableFront,offset,southEave,south],
  [highFront,upperFront,northEave,0,north],
  [highFront,upperFront,0,offset,south]]){
  const n=a===lowFront?2:Math.max(1,Math.round((Z-z)/1.667))
  for(let i=0;i<=n;i++){
   if(!i&&z===offset)continue
   const t=(i+.099)/(n+.198),v=z+(Z-z)*t
   const y=H(0,v)-.177
   f.box((a+b)*.5,y,v,b-a+.203,.122,.128,soffit,M.PLANK,15)
   if(l)f.box(a-.053,y+.009,v,.127,.154,.142,trim,M.PLANK,61)
  }
 }
 if(!l)return
 // Narrow rafter tails under the long park elevation.
 for(let i=0;i<27;i++){
  const x=-.488+.659*i
  f.beam([x,south(0,4.62)-.168,4.62],
   [x,south(0,5.123)-.164,5.123],.112,.075,soffit,M.PLANK)
 }
}
function shed(f,l,x,z,X,Z,h){
 rectangle(f,h,x,z,X,Z)
 f.beam([x,h(x)-.086,z],[x,h(x)-.086,Z],.177,.127,trim,M.PLANK)
 f.beam([X,h(X)-.089,z],[X,h(X)-.089,Z],.173,.123,trim,M.PLANK)
 for(let v of [z,Z]){
  f.beam([x,h(x)-.077,v],[X,h(X)-.077,v],.203,.112,trim,M.PLANK)
  if(l)f.beam([x,h(x)+.007,v],[X,h(X)+.007,v],.046,.139,0x5a4e44,M.METAL)
 }
}
// The high gable breaks behind the lower one. End faces follow the same
// line as each roof plane. The short south strip lies under one slope
// for the full 18 metres, including both changes in height.
function siding(f){
 const point=(x,z,y)=>f.p(x,y,z)
 const sideFace=(x,z,X,Z,h,b=.072)=>{
  boards(f,point(x,z,b),point(X,Z,b),point(X,Z,h(X,Z)-.067),point(x,z,h(x,z)-.067))
 }
 const end=(x,z,Z,H,b)=>sideFace(x,z,x,Z,H,b)
 end(gableFront,step,offset,little)
 end(gableFront,offset,side,south)
 sideFace(gableFront,side,gableRear,side,south)
 end(gableRear,side,rearOffset,south)
 end(gableRear,rearOffset,backStep,rearLittle)
 sideFace(upperFront,step,gableFront,step,little)
 sideFace(gableRear,backStep,upperRear,backStep,rearLittle)
 end(gableRear,backStep,shedSide,lean)
 sideFace(gableRear,shedSide,upperRear,shedSide,lean)
 end(upperRear,shedSide,other,lean)
 sideFace(upperRear,other,upperFront,other,north)
 end(upperFront,other,0,north)
 end(upperRear,0,other,north)
 end(upperFront,0,offset,south,4.668)
 end(upperRear,rearOffset,0,south,4.472)
 const skirting=(x,z,X,Z)=>{
  f.b.quad(point(x,z,.054),point(X,Z,.054),point(X,Z,.431),point(x,z,.431),0xb3a990,M.STUCCO)
 }
 skirting(gableFront-.019,step,gableFront-.019,side)
 skirting(gableFront,side+.01,gableRear,side+.01)
 skirting(gableRear,backStep-.016,upperRear,backStep-.016)
 skirting(upperRear,other-.009,upperFront,other-.009)
 skirting(upperFront-.009,other,upperFront-.009,step)
}
function returns(f,l){
 for(let [x,z,h]of [[gableFront,side,5.678],[gableFront,step,5.923],
  [upperFront,other,5.581],[upperRear,other,5.487],[gableRear,side,5.628],
  [gableRear,backStep,5.267],[gableRear,shedSide,3.141]]){
   f.box(x,h*.5,z,.125,h,.127,trim,M.PLANK,15)
 }
 if(!l)return
 // Short ridge vents on either end and a galvanized rain leader which
 // reaches the path along the park side.
 for(let [x,a]of [[upperRear,-pi/2],[upperFront,pi/2]]){
  const q=f.sub(x,-.28,a)
  q.box(0,7.956,.026,.627,.834,.079,trim,M.PLANK,61)
  q.front(0,7.956,.073,.547,.703,0x321f1d,M.MATTE)
  for(let i=0;i<9;i++)
   q.box(0,7.648+i*.076,.092,.526,.051,.048,red,M.PLANK,61)
 }
 for(let x of [-.242,16.521]){
  const h=5.561,v=side+.088
  f.pole(x,v,.257,5.057,.042,trim,M.METAL,.041,7,false)
  f.pipe([x,5.314,v],[x,h,5.169],.042,trim,M.METAL,.043,7,false)
  f.pipe([x,.276,v],[x,.163,5.027],.043,trim,M.METAL,.041,7,false)
  if(l===2)for(let y of [1.423,3.667])
   f.box(x,y,v,.119,.053,.107,gutter,M.METAL)
 }
}
function dormer(f,l){
 // The last 2.8 m of the north slope breaks to a shallower pitch.
 // The transition runs diagonally back to the top of the main roof.
 const x=5.019,X=7.839,z=-4.95,Z=-.407
 const h=(_,v)=>peak+.541*v+.014
 rectangle(f,h,x,z,X,Z)
 for(let u of [x,X]){
  f.beam([u,h(u,z)-.061,z],[u,h(u,Z)-.055,Z],.132,.091,trim,M.PLANK)
  const side=(v,t)=>f.p(u+(u===x?.103:-.101),t,v)
  boards(f,side(z+.113,north(u,z+.113)-.044),
   side(z+.113,h(u,z+.113)-.069),side(Z,north(u,Z)-.046))
 }
 const mid=(x+X)/2
 f.box(mid,5.88,-4.737,X-x-.185,.732,.219,shell,M.CLAP,15)
 f.box(mid,6.107,z,X-x+.163,.168,.111,trim,M.PLANK,63)
 const r=f.sub(mid,-4.856,pi,5.831)
 r.box(0,0,.008,1.843,.391,.071,trim,M.PLANK,61)
 for(let s of [-1,1]){
  r.front(s*.448,0,.049,.849,.314,red,M.PLANK)
  r.front(s*.448,0,.056,.782,.258,0x464a48,M.WINDOW)
  if(l)r.box(s*.448,0,.058,.043,.274,.046,red,M.PLANK,13)
 }
}
export function nestedRoof(f,l){
 siding(f)
 gables(f,l)
 dormer(f,l)
 shed(f,l,leanFront,porchLeft,upperFront+.101,lip+.531,porch)
 shed(f,l,rearJoin,leanEdge,leanRear,rearLip+.75,lean)
 sleepers(f,l)
 returns(f,l)
}
