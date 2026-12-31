// Patio across the delivery lane. The low block wall follows
// Cambridge at an angle while the lane stays parallel to the kitchen.
import {M,pi} from './palette.js'
import {diningSeat} from './benches.js'
import {span,square,facet,skirt} from './willowApproachCraft.js'
import {bollard} from './calAshPlan.js'
import {jackFloor,jackRoom} from './calOxfordJackPlan.js'

const rail=0x544637,cream=0xdcd1b7,iron=0x393738,pearl=0xe8ddcc
const red=0x962f32,seat=0x9f4437
const outline=[-8.404,-1.369,-12.614,-1.369,-15.151,-10.359,-8.404,-10.359]
const canopy=[-5.574,-1.403,-12.766,-1.403,-15.267,-10.437,-5.574,-10.437]
export function patioSlab(p,q){
 p.put(q,outline,jackFloor+.019,0xc4b5a0,M.CONCRETE)
 p.put(q,square(-9.365,.198,2.055,3.211),jackFloor+.008,0xc8bbaa,M.CONCRETE)
}
function edge(q,g,l,x,z,X,Z,n){
 const a=span(q,x,z,X,Z),w=a.len
 if(g)return g.rect(a,0,0,w,.255,.045)
 a.box(0,.512,0,w,.843,.263,cream,M.BRICK,31)
 a.box(0,.937,0,w+.038,.074,.272,0xcfbca1,M.CONCRETE)
 a.box(0,1.684,0,w+.046,.068,.088,rail,M.METAL)
 for(let j=0;j<=n;j++){
  const u=(j/n-.5)*(w-.107)
  a.box(u,1.343,0,.071,.776,.071,rail,M.METAL,15)
 }
 if(l){
  a.box(0,1.012,0,w-.104,.049,.072,rail,M.METAL,51)
  a.front(0,1.352,.014,w-.122,.639,0x655441,M.FENCE)
 }
}
function table(q,g,l,x,z,a,sides){
 const p=q.sub(x,z,a,jackFloor+.019)
 if(g)g.rect(p,0,0,.913,.919,.022)
 else{
  p.box(0,.741,0,.948,.067,.954,pearl,M.AGGREGATE)
  p.box(0,.698,0,.966,.039,.971,iron,M.METAL)
  p.pole(0,0,0,.696,.089,iron,M.METAL,.089,8,false)
  p.pole(0,0,0,.058,.294,iron,M.METAL,.235,8,'end')
 }
 for(let k of sides){
  const d=p.sub(0,0,k*pi*.5)
  const b=d.sub(0,-.664)
  if(g){
   g.rect(b,0,0,.699,.292,.028)
   // End seats face one of the two gaps in the screen wall.
   if((x===-9.317&&k===2)||(x===-12.838&&k===1)){
     diningSeat(g,b,jackRoom.name,-1,.467)
     const s=g.seatRows.at(-1)
     s.packOffset=.674
     s.approach=k===2?1.054:.857
    }
  }else{
   b.box(0,.427,0,.707,.079,.301,seat,M.MATTE)
   b.box(0,.391,.027,.613,.061,.221,iron,M.METAL,47)
   b.box(0,.249,.011,.077,.247,.096,iron,M.METAL,15)
   b.box(0,.131,.294,.074,.082,.687,iron,M.METAL)
   if(l===2)for(let i of [-1,1])b.box(.311*i,.465,0,.027,.014,.282,0xb67752,M.METAL)
  }
 }
}
function cover(q,l){
 // Offset the soffit from the main roof. A single plane spans
 // the queue lane and six fixed tables.
 facet(q,canopy,()=>3.419,red,M.ROOF,.492,0xd8d0bd)
 skirt(q,canopy,()=>3.419,.492,red,M.METAL)
 for(let z of [-2.012,-6.021,-10.024]){
  for(let x of [-8.304,-12.543+.28*(z+1.363)]){
   q.box(x,1.926,z,.139,2.034,.141,rail,M.METAL,15)
   q.box(x,2.871,z,.228,.13,.231,iron,M.METAL,47)
  }
  if(l)q.box(-7.183,2.93,z,.273,.092,.747,0xffeac4,M.GLOW)
 }
 if(l)for(let x of [-9.514,-11.439]){
  q.box(x,2.89,-5.904,.098,.193,8.631,rail,M.METAL,47)
  for(let z of [-3.013,-8.294])q.box(x,2.786,z,.234,.061,.638,0xffedce,M.GLOW,47)
 }
}
export function patio(q,l,g){
 if(!g)cover(q,l)
 for(let a of [[-8.304,-10.353,-8.304,-.983,6],[-12.495,-1.47,-10.473,-1.47,2],
   [-12.543,-1.363,-15.034,-10.264,6],[-15.154,-10.244,-10.791,-10.244,3]]){
  edge(q,g,l,...a)
 }
 for(let [x,z,a,S]of [
  [-9.317,-3.332,0,[2,0,3]],[-9.47,-6.839,0,[2,0,3]],[-9.544,-8.984,0,[2,1]],
  [-12.132,-4.174,-.276,[1,0,3]],[-12.838,-7.119,-.276,[1,0,3]],[-13.281,-9.262,0,[1,3]]
 ])table(q,g,l,x,z,a,S)
 for(let [x,z]of [[-8.454,-.594],[-8.611,-10.563]]){
  if(g)bollard(g,q,x,z,.091)
  else q.pole(x,z,.129,1.119,.086,0xd7a63b,M.METAL,.086,8,'end')
 }
}
