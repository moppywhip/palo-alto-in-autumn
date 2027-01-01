// The long left pockets and the through dividers seen from the VTA
// shelter. Curve the lane lines with the same stations as the drivers.
import {ash} from './calAshPlan.js'
import {millBars,millSections} from './pageMillPlan.js'
import {bicycle,leftArrow} from './calCaminoPaint.js'
import {span} from './willowApproachCraft.js'
import {M,pi} from './palette.js'

const white=0xe6e1d4,gold=0xd6a849
function mark(b,[x,z,X,Z,w,c]){
 const q=span(ash(b),x,z,X,Z)
 q.flat(0,.017,0,q.len,w,c,M.WHITELINE)
}
function turns(b,[x,z,a,cycle],l){
 if(!l)return
 const q=ash(b).sub(x,z,a)
 if(cycle)q.flat(0,.021,0,1.037,3.443,white,M.SIGN,bicycle())
 else q.flat(0,.021,0,1.84,5.498,white,M.SIGN,leftArrow())
}
export function pageMillPaint(insert){
 const f=ash(null)
 const line=(u,v,U,V,w=.133,c=white)=>{
  const q=span(f,u,v,U,V)
  insert(q.x,q.z,mark,[u,v,U,V,w,c],q.len/2+.15)
 }
 function run(list,w,c){
  for(let i=2;i<list.length;i+=2)line(...list.slice(i-2,i+2),w,c)
 }
 const turn=(x,z,d,angle,cycle=false)=>{
  const q=f.sub(x,z)
  insert(q.x,q.z,turns,[x,z,d*pi/2+angle,cycle],3.1)
 }
 const [a,b]=millBars
 function middle(x,k){
  let i=1
  while(i<millSections.length-1&&x>millSections[i][0])i++
  const r=millSections[i-1],s=millSections[i],t=(x-r[0])/(s[0]-r[0])
  return ((r[k]+r[k+1])*(1-t)+(s[k]+s[k+1])*t)/2
 }
 for(const k of [1,3]){
  for(const [lo,hi,step,len]of [[-635,a-1.86,11.61,3.079],[b+6.223,8.614,10.712,3.153]]){
   for(let x=lo;x+len<hi;x+=step)line(x,middle(x,k),x+len,middle(x+len,k))
  }
 }
 // Wheel-width bike lane, broken opposite the stop and the drive.
 run([-455,390.29,-405,390.46,-359,390.65,-350.3,390.69])
 run([-342.51,390.72,-304,390.93,-285.44,391.018])
 for(const [u,v]of [[-349.3,390.698],[-345.51,390.711],[-282.82,391.066],[-278.984,391.145],[-275.09,391.224],[-271.289,391.302]]){
  line(u,v,u+1.146,v+(u<-300?.004:.024))
 }
 for(const x of [-401.6,-323.13])turn(x,x< -350?389.56:389.847,-1,.005,true)
 run([-429.453,398.907,-401,398.993,-378.76,399.069])
 turn(-385.739,400.638,-1,.004)
 // Two left arrows on each side of the signal. The first pocket on
 // the east approach ends short of the second pocket's taper.
 run([-324.97,405.68,-282.424,406.328,-246.441,406.828,a-.28,407.134])
 run([-345.12,409.095,-298.235,409.624,-254.102,410.037,a-.27,410.411])
 for(const x of [-321.22,-282.644,-236.102]){
  const z=406.301+(x+282.644)*.014
  turn(x,z-1.391,1,.014)
  turn(x,z+1.579,1,.014)
 }
 line(a,404.84,a,419.317,.303)
 line(b,392.69,b,408.17,.303)
 run([b+.214,400.985,-150,401.236,-141,401.637,-123,404.038,-113.12,404.421,-68.23,404.553])
 line(b+.212,404.38,-150,404.479)
 for(const x of [-165.77,-156.738]){
  turn(x,402.76,-1,.006)
  turn(x,406.414,-1,.003)
 }
 turn(-83.614,406.484,-1,.004)
 // Yellow median lines sit inside the road, clear of the raised nose.
 run([-348,399.369,-341,399.426,-305,401.025,-280,401.82,-260,402.408,
      -241,402.836,-223.313,403.218],.117,gold)
 run([-297.36,403.78,-259.632,404.319,-223.747,404.823],.112,gold)
 run([b+.339,408.128,-142,408.179,-99,408.321,-66,408.294],.112,gold)
 run([b+.054,409.676,-141,409.679,-97,409.721,-50.184,409.851,-12,409.854],.112,gold)
}
