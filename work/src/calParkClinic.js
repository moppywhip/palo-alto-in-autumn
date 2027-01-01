// @ts-check
// Shingled clinic above the end of the public lot. The door in the low
// gable opens onto the driveway. The paired doors sit on a higher porch.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi} from './palette.js'
import {site,outline} from './calAshPlan.js'
import {span,panes} from './willowApproachCraft.js'
import {sign} from './atlas.js'
import {roof} from './calParkClinicRoof.js'
import {clinicFrame,drive,lower,upper,landscape,gardenWalls,approach} from './calParkClinicSteps.js'

const cream=0xeeeade,shake=0xb5b3a7,body=0xb8b4a7,wood=0x958878,wall=0xeee9dd
const dark=0x454443,blue=0x164566,iron=0x403e3b
const plan=[0,0,5.617,0,5.617,-1.649,10.254,-1.649,10.254,-1.803,13.388,-1.803,
 13.388,-14.17,12.912,-14.17,12.912,-22.27,8.928,-22.27,8.928,-20.151,
 7.294,-20.151,7.294,-14.132,5.589,-14.132,5.589,-18.011,0,-18.011]

/** @param {Frame} q @param {Detail} l */
function shell(q,l){
 // Long blank face to Lot 1, with an upstand above the end of the tiles.
 const p=q.sub(0,0,pi/2)
 p.front(-9.0055,1.613,0,18.011,3.196,wall,M.STUCCO)
 p.box(-9.011,2.935,-.089,18.039,.563,.161,wall,M.STUCCO,14)
 p.box(-9.001,3.231,-.072,18.068,.069,.243,0xafa99a,M.METAL)
 p.front(-9.003,.362,.011,17.997,.238,0xd6d2c7,M.STUCCO)
 if(l){
  p.box(-.53,2.622,.036,.946,.046,.046,0x888681,M.METAL)
  p.pipe([-.168,2.628,.052],[-.168,3.168,.051],.015,0x756f65,M.METAL)
  for(const z of [-.339,-6.117,-11.721,-17.731]){
   p.box(z,3.122,.047,.155,.128,.085,0xcbc7b6,M.METAL)
   p.box(z,3.064,.081,.139,.031,.083,0xa39d8f,M.METAL)
  }
 }
 // Gable and setback. Use a continuous shake surface behind the small
 // window above the lower door. The ceiling line follows the roof rake.
 const peak=3.995
 q.front(2.8085,1.334,0,5.617,2.628,shake,M.SHAKE)
 q.b.tri(q.p(0,2.648,0),q.p(peak,2.648,0),q.p(peak,4.388,0),shake,M.SHAKE)
 q.b.quad(q.p(peak,2.648,0),q.p(5.617,2.648,0),q.p(5.617,3.681,0),q.p(peak,4.388,0),shake,M.SHAKE)
 q.front(2.81,.269,.009,5.616,.339,0x8a8477,M.CONCRETE)
 // Wall returns and the little rear wing under the oak.
 const heights=[0,3.65,3.587,3.54,3.497,3.633,3.113,3.33,3.35,3.53,3.688,3.644,3.113,5.086]
 for(let i=2;i<plan.length;i+=2){
  const p=span(q,plan[i-2],plan[i-1],plan[i],plan[i+1])
  if(i===2)continue
  if(i===30)continue
  const h=heights[i/2-1]
  p.front(0,h*.5,0,p.len,h,body,M.SHAKE)
  if(l&&p.len>.48)p.front(0,.258,.009,p.len-.023,.236,wood,M.PLANK)
 }
 const back=q.sub(5.589,-18.011,pi)
 back.b.quad(back.p(0,.01,0),back.p(5.589,.01,0),back.p(5.589,2.615,0),back.p(0,5.09,0),0xd0caba,M.STUCCO)
 // Close the high side over the tiny rear extension.
 q.b.quad(q.p(5.589,2.899,-9.742),q.p(5.589,2.899,-14.129),
  q.p(5.589,5.08,-14.129),q.p(5.589,5.08,-9.742),body,M.SHAKE)
 const side=q.sub(13.388,-1.803,-pi/2)
 for(const u of [2.087,4.874,9.731])panes(side,u,2.011,1.303,1.213,2,l,cream,.6)
 if(l){
  for(const x of [5.584,.043])q.box(x,1.536,.043,.071,2.347,.072,0xa6a091,M.PLANK,15)
  for(const u of [6.18,10.987])q.box(u,1.986,-1.632,.111,2.972,.101,cream,M.PLANK,15)
 }
}

/** @param {Frame} q @param {Detail} l */
function lowDoor(q,l){
 const x=4.023
 panes(q,1.269,1.939,1.18,1.281,1,l,cream,.216)
 panes(q,x,lower+1.136,1.147,2.282,1,l,cream,0,.106,.108)
 q.box(x,lower+.153,.104,.973,.258,.043,cream,M.PLANK,31)
 q.box(x,lower+.02,.097,1.183,.034,.214,0x979383,M.METAL)
 q.box(x,lower+2.269,.095,1.187,.071,.084,0x928e81,M.PLANK)
 // Three unequal corner heights on the little clerestory over the door.
 const left=x-.537,right=x+.518,base=lower+2.415,high=4.027
 q.b.quad(q.p(left,base,.027),q.p(right,base,.027),
  q.p(right,high,.027),q.p(left,high-.374,.027),0x50635c,M.WINDOW)
 q.box(x,base,.083,1.181,.081,.11,cream,M.PLANK)
 for(let a of [left,right]){
  const h=high-(a===left?.374:0)-base
  q.box(a,base+h/2,.084,.082,h-.027,.109,cream,M.PLANK,13)
 }
 q.beam([left-.04,high-.384,.093],[right+.04,high+.012,.093],.071,.111,cream,M.PLANK)
 q.box(2.648,1.926,.069,1.094,.604,.066,0xebe8de,M.MATTE)
 if(!l)return
 q.disk(x+.411,lower+1.067,.136,.044,.044,0x8d8778,M.METAL,12)
 q.ball(x+.416,lower+1.069,.164,.036,0xa19681,M.METAL)
 q.box(x+.411,lower+1.059,.18,.044,.19,.04,iron,M.METAL)
 q.front(x,lower+1.344,.059,.315,.224,0xf0e9d9)
 q.front(x,lower+1.4,.066,.281,.033,blue)
 sign(q,x,lower+1.331,.069,.226,.056,'WELCOME',dark,'Sans',620)
 q.front(x,lower+1.277,.067,.172,.011,blue)
 sign(q,2.648,2.046,.114,.617,.139,'VEIN',dark,'Sans',680,4)
 sign(q,2.648,1.909,.114,.981,.128,'TREATMENT',dark,'Sans',650)
 sign(q,2.648,1.799,.114,.56,.073,'CLINIC',dark,'Sans',630,5)
 for(let a of [2.152,3.14])q.disk(a,1.92,.107,.012,.012,0x918876,M.METAL,6)
 q.front(5.19,2.476,.082,.404,.166,0x554f49,M.METAL)
 sign(q,5.19,2.476,.094,.374,.121,'2248',cream,'Sans',520)
}
/** @param {Frame} q @param {Detail} l */
function mainDoor(q,l){
 const d=q.sub(8.484,-1.649)
 panes(d,0,upper+1.146,1.924,2.311,2,l,cream,0,.114,.123)
 d.box(0,upper+.116,.105,1.84,.173,.06,cream,M.PLANK)
 d.box(0,upper+2.292,.091,2.035,.132,.123,cream,M.PLANK)
 for(const s of [-1,1]){
  panes(d,1.396*s,upper+1.283,.807,1.949,1,l,cream,.085)
  d.box(s*.127,upper+.997,.145,.047,.194,.037,iron,M.METAL)
  d.ball(s*.126,upper+1,.207,.041,iron,M.METAL,.044,.043,8)
  if(l)for(const y of [.245,1.101,1.966])d.box(s*.885,upper+y,.141,.036,.148,.037,0xc1b6a3,M.METAL)
 }
 const t=q.sub(11.593,-1.803)
 panes(t,0,upper+1.219,1.557,1.731,2,l,cream,.635)
 t.box(.056,upper+.349,.117,1.683,.092,.179,cream,M.PLANK)
}
/** @param {Frame} f @param {Detail} l */
function build(f,l){
 const p=clinicFrame(f)
 shell(p,l)
 roof(p,l)
 lowDoor(p,l)
 mainDoor(p,l)
 landscape(p,l)
}
/** @param {Placement} f @param {Obstacles} g */
function walls(f,g){
 const p=clinicFrame(f)
 outline(g,p,plan)
 gardenWalls(p,g)
}
export const parkClinic={...site(44774,build,walls,drive),grade:approach}
