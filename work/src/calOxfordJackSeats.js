// Placement from sheet A1.0. The survey has an obstructed corner
// at the high counter and a short two-top next to the drinks station.
// Keep the aisle from the front door to the low table out of both.
import {M,pi} from './palette.js'
import {diningSeat} from './benches.js'
import {looking,seated} from './pose.js'
import {ash} from './calAshPlan.js'
import {jackFloor,jackFront,jackRoom} from './calOxfordJackPlan.js'
const red=0xae3c36,walnut=0x724633,maple=0xd6b382,iron=0x393536
const paper=0xefe7d8,silver=0xa19c94,sage=0x868c7b

function drink(r,l,z,x=0){
 const q=r.sub(x,z)
 const n=l===2?10:6
 q.pole(0,0,0,.153,.036,paper,M.MATTE,.045,n,false)
 q.pole(0,0,.046,.068,.041,red,M.MATTE,.045,n,false)
 q.pole(0,0,.149,.016,.048,0xf8f6e8,M.MATTE,.046,n,'end')
 if(l===2)q.pipe([0,.146,0],[.023,.249,.031],.004,red,M.MATTE,.004,5,false)
}
export function snack(q,l){
 q.box(0,.012,0,.377,.023,.263,0x8d2e25,M.MATTE,31)
 q.flat(0,.025,0,.337,.217,paper,M.MATTE)
 const n=l===2?11:7
 q.pole(.046,-.027,.029,.022,.069,0xe6aa60,M.MATTE,.077,n)
 q.pole(.046,-.027,.05,.024,.081,0x5a3021,M.MATTE,.082,n,false)
 q.box(.046,.078,-.027,.129,.011,.125,0xf6ba49,M.MATTE,31)
 q.pole(.046,-.027,.083,.016,.084,0x92a531,M.MATTE,.073,n,false)
 q.pole(.046,-.027,.097,.038,.081,0xe7a44b,M.MATTE,.054,n,'end')
 const a=q.sub(-.094,.011,.234)
 a.box(0,.071,0,.083,.096,.051,red,M.MATTE,31)
 for(let i=-2;i<3;i++){
  a.box(i*.015,.123,i%2*.009,.012,.074+(i+3)%3*.019,.013,0xf7be5b,M.MATTE,31)
 }
 drink(q,l,-.087,.161)
}
function table(r,l,W,D=.668){
 r.box(0,.728,0,W,.048,D,walnut,M.PLANK,47)
 r.box(0,.753,0,W+.003,.012,D+.003,maple,M.MAPLE,31)
 for(let x of W>1?[W*.289,-W*.289]:[0]){
  r.box(x,.026,0,.371,.052,.331,iron,M.METAL,31)
  r.box(x,.383,0,.092,.658,.09,iron,M.METAL,15)
 }
}
function chair(q,l,high=false){
 const H=high?.708:.469,c=high?walnut:red
 q.box(0,H-.032,0,.422,.064,.399,c,M.MATTE,63)
 if(high){
  q.pole(0,0,0,.059,.214,iron,M.METAL,.196,9,'end')
  q.pole(0,0,.051,H-.086,.044,iron,M.METAL,.044,8,false)
  q.box(0,.227,.076,.262,.036,.251,silver,M.METAL)
 }else for(let s of [-1,1]){
  for(let t of [-1,1])q.box(.161*s,(H-.059)*.5,.137*t,.038,H-.054,.043,iron,M.METAL,15)
  if(l===2)q.box(.165*s,.249,0,.021,.028,.283,iron,M.METAL)
 }
 const h=high?.245:.401
 q.beam([0,H-.009,-.184],[0,H+h,-.256],.061,.413,c,M.MATTE)
 if(l===2){
  q.box(0,H+h-.051,-.237,.254,.031,.062,0x672621,M.MATTE,3)
  q.box(0,H-.074,0,.348,.051,.349,iron,M.METAL,47)
 }
}
const guest=[4.903,-2.973],guest2=[2.434,-.701]
export function jackGuests(at){
 const q=jackFront(ash(null)).sub(0,0,0,jackFloor)
 at(q,-1.318,-3.585,pi/2,looking,98,.974,0x9b3234)
 at(q,guest[0],guest[1]+.037,pi/2,seated,33,.968,0x597985,{bench:true,foot:0,raise:.004})
 at(q,guest2[0],guest2[1]+.036,pi/2,seated,28,.956,0x854c3d,{bench:true,foot:.214,raise:.243})
}
export function dining(r,l,g){
 const q=r.sub(0,0,0,jackFloor)
 const sit=(x,z,a,side=0,high=false)=>{
  const p=q.sub(x,z,a)
  if(g){
   g.rect(p,0,-.029,.409,.464,.027)
   if(side)diningSeat(g,p,jackRoom.name,side)
  }else chair(p,l,high)
 }
 function desk(x,z,w,d=.668){
  if(g)g.rect(q,x,z,w,d,.025)
  else table(q.sub(x,z),l,w,d)
 }
 if(g){
  g.rect(q,3.608,-.354,3.246,.459,.019)
  g.rect(q,4.246,-4.516,2.053,.719,.026)
 }else{
  const a=q.sub(3.608,-.348)
  a.box(0,1.024,0,3.252,.046,.461,maple,M.MAPLE)
  for(let x of [-1.483,-.491,.492,1.475])
   a.box(x,.547,.063,.051,.949,.269,walnut,M.PLANK,15)
  // The bench on the kitchen partition has one seat per light.
  q.box(4.25,.201,-4.52,2.033,.402,.634,walnut,M.PLANK,15)
  q.box(4.25,.722,-4.771,2.038,.599,.179,red,M.MATTE)
  for(let x of [3.598,4.25,4.902])q.box(x,.439,-4.476,.646,.099,.501,sage,M.MATTE)
  q.box(4.25,1.051,-4.761,2.063,.071,.221,maple,M.MAPLE)
  if(l){
   drink(q.sub(2.398,0,0,1.051),l,-.343)
   snack(q.sub(4.789,-2.431,-.299,.76),l)
   const n=q.sub(3.489,-4.028,-.167,.76)
   n.box(0,.091,0,.131,.181,.139,silver,M.METAL,31)
   n.box(0,.13,.072,.108,.071,.018,iron,M.MATTE)
   n.box(0,.131,.086,.079,.041,.022,paper,M.MATTE)
   n.box(.109,.021,-.004,.084,.046,.052,red,M.MATTE,31)
  }
 }
 for(let x of [2.434,3.104,3.76,4.423,5.079])sit(x,-.701,0,0,true)
 for(let [x,w] of [[4.581,1.279],[2.615,1.339]]){
  desk(x,-2.391,w)
  for(let side of [-1,1]){
   const a=side<0?0:pi
   sit(x-.322,-2.391+side*.582,a,x<3?-side:0)
   sit(x+.322,-2.391+side*.582,a)
  }
 }
 // Slightly shift the third two-top to clear the corner pilaster.
 desk(4.261,-3.964,1.914,.47)
 desk(-2.482,-.467,.671,.651)
 sit(-1.921,-.467,pi/2,1)
 sit(-3.037,-.467,-pi/2,-1)
 for(let x of [-2.468,3.756]){
  if(g)g.rect(q,x,-1.698,.219,.257,.023)
  else{
   const p=q.sub(x,-1.698)
   p.box(0,1.418,0,.218,2.832,.244,paintColor,M.STUCCO,15)
   p.box(0,.078,0,.244,.15,.274,walnut,M.PLANK,31)
  }
 }
}
const paintColor=0xdccbb3
