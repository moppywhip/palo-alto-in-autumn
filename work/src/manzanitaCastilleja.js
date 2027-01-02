// @ts-check
// The two porch approaches facing Castilleja, at opposite sides of
// the public walk. Each frame follows its own surveyed roof edge.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {HomePlan,PorchDetail} from '../types/homes.js' */
import {M} from './palette.js'
import {unit} from './mesh.js'
import {sash} from './carpentry.js'
import {doorLight,squarePost,gardenWalk} from './porchFrame.js'
import {downspout,sconce} from './woodwork.js'
import {vault,archedMoulding,castStone,ironwork} from './mission.js'
import {registerGardenWalk} from './stoops.js'
import {bush,tuft} from './garden.js'
import {northSide,southSide} from './manzanitaWalk.js'

const cream=0xf2e9d0,trim=0xfff6df,iron=0x3b3936,peach=0xefe3cf
const shutter=0x435e53,glass=0x748581,cedar=0x75533c,stone=0xcfc2ac
const arch=1.487,door=1.224
/** @type {import('../types/geometry.js').PlanPoint[]} */
const shortWalk=[[arch,1.065],[1.423,2.81],[1.125,5.324],[1.125,6.547]]
/** @type {import('../types/geometry.js').PlanPoint[]} */
const longWalk=[[door,1.869],[1.319,3.215],[2.125,5.665],[2.125,6.212]]

/** @satisfies {Record<number,HomePlan>} */
export const manzanitaCastilleja={
 49860:{
  base:.428,ceiling:3.183,side:M.CLAP,color:cream,trim,shingles:0x716a64,
  inset:[.721,2.253,.981],skirt:cream,openDeck:true,deck:stone,deckMaterial:M.CONCRETE,
  step:[arch,1.466,2,.366],landing:.268,treads:stone,nosingMaterial:M.CONCRETE,
  walk:stone,walkable:true,curved:true,sideLights:{7:false,8:false},
  streetDrive:[-6.987,10.89,3.133],driveHead:[-7.038,-3.916,10.493,stone],
  detail:cottage
 },
 66790:{
  base:.927,ceiling:3.333,side:M.STUCCO,color:peach,trim,skirt:peach,
  shingles:0x9c6951,finish:M.TILE,sideLights:{1:false,2:false},
  inset:[-1.469,3.421,1.914],openDeck:true,deck:stone,deckMaterial:M.STONE,
  step:[door,1.726,5,.321],landing:.195,treads:stone,stepMaterial:M.STONE,nosingMaterial:M.STONE,
  walkable:true,curved:true,walk:stone,streetDrive:[9.302,17.978,2.993],
  driveHead:[8.119,11.074,16.943,stone],detail:villa
 }
}

/** @param {Frame} f @param {Detail} l */
function trellis(f,l){
 // Set the shade structure forward of the lower south wall. The
 // cross-beams and rafters cast real slanted shadows on the clapboard.
 for(const x of [3.316,7.668]){
  squarePost(f,x,.465,.124,2.895,.168,trim,l)
  f.box(x,2.835,-.819,.094,.169,2.998,trim,M.PLANK)
  if(l)f.beam([x,2.303,.465],[x,2.745,-.071],.125,.11,trim,M.PLANK)
 }
 f.box(5.492,2.748,.487,5.216,.214,.139,trim,M.PLANK)
 f.box(5.492,2.827,-2.036,5.084,.157,.143,trim,M.PLANK)
 for(let i=0;i<13;i++){
  const x=3.024+i*.4113
  f.box(x,2.964,-.707,.094,.144,3.045,trim,M.PLANK)
  if(l===2)f.box(x,2.996,.824,.087,.059,.122,trim,M.PLANK)
 }
 if(l)for(let i=0;i<7;i++)f.box(5.492,3.053,.433-i*.382,5.128,.044,.066,trim,M.PLANK)
}

/** @param {Frame} f @param {Detail} l */
function dormer(f,l){
 // A shallow shed roof meets the southward rake of the upper storey.
 const q=f.sub(5.829,-3.198),W=2.241
 q.box(0,4.867,-1.406,W*2,2.086,2.816,cream,M.CLAP)
 q.b.quad(q.p(-W-.171,5.979,.211),q.p(W+.171,5.979,.211),
  q.p(W+.171,6.551,-3.106),q.p(-W-.171,6.551,-3.106),0x786d61,M.ROOF,
  unit(-.572*q.v,3.317,.572*q.u))
 q.box(0,5.939,.177,2*W+.342,.127,.128,trim,M.PLANK)
 for(const s of [-1,1]){
  const x=s*W
  q.b.tri(q.p(x,5.893,0),q.p(x,6.458,-2.77),q.p(x,5.893,-2.77),cream,M.CLAP,[s*q.u,0,s*q.v])
  q.beam([x,5.932,.163],[x,6.453,-2.927],.127,.119,trim,M.PLANK)
  q.box(x,4.841,.047,.109,2.143,.102,trim,M.PLANK)
 }
 sash(q,-.207,5.099,.04,1.634,1.181,2,trim,l,3,glass)
 if(l===2)for(let i=0;i<10;i++){
  const y=4.092+i*.18
  if(i<2)q.box(0,y,.023,2*W,.019,.029,0xdccfb3,M.CLAP)
  else for(const x of [-1.705,1.49])q.box(x,y,.023,x<0?1.016:1.446,.019,.029,0xdccfb3,M.CLAP)
 }
}

/** @type {PorchDetail} */
function cottage(frame,o,l,nav,r){
 northSide(frame.f.b,l,nav,r)
 if(nav){
  for(const x of [3.316,7.668])nav.post(frame.f,x,.465,.114)
  nav.rect(frame.f,8.428,-1.903,.793,.714,.039)
  registerGardenWalk(nav,frame.f,shortWalk,1.523)
  return
 }
 if(!('rear'in frame))return
 const {f,rear}=frame
 doorLight(rear,arch,o.base,0x843627,trim,l,3)
 vault(f,arch,2.116,.102,1.532,.919,.176,cream,l===2?21:11)
 archedMoulding(f,arch,2.116,.168,.764,.071,.106,trim,l)
 for(const s of [-1,1])f.box(arch+.779*s,1.257,.103,.09,1.736,.117,trim,M.PLANK)
 f.box(arch,.256,.142,1.457,.358,.287,stone,M.CONCRETE)
 gardenWalk(f,l||1,shortWalk,1.523,stone)
 sash(f,-1.22,1.703,.043,2.462,1.811,4,trim,l,3,glass)
 const wing=f.sub(6.012,-2.137,-.0002)
 sash(wing,-.523,1.687,.057,2.637,1.714,4,trim,l,3,glass)
 trellis(f,l)
 dormer(f,l)
 // The brick flue stands proud of the wing alongside the garden gate.
 wing.box(2.416,3.239,.234,.793,6.248,.729,0xb57352,M.BRICK)
 wing.box(2.416,6.379,.231,.923,.134,.847,0xc7845e,M.BRICK)
 for(const x of [2.212,2.622])wing.pole(x,.229,6.43,.23,.111,0x83513d,M.STONE,.117,7)
 if(!l)return
 downspout(f,-3.022,.043,3.425,trim,l)
 for(let i=0;i<8;i++)f.front(-.768,4.294+i*.073,.031,.468,.038,0x968779,M.PLANK)
 f.flat(-1.296,.116,2.877,3.691,5.36,0x936646,M.SOIL)
 f.flat(6.255,.118,3.278,7.295,5.703,0x896144,M.SOIL)
 for(const [x,z] of [[-2.52,.867],[-1.152,.823],[-1.983,2.234],[4.254,.986],[6.02,1.218],[7.1,3.799]])
  bush(f,x,.119,z,.695,r.b(.651,1.278),0x708037,r,l,0xe4b746)
 for(let i=0;i<11;i++){
  const x=2.752+i*.613
  bush(f,x,.126,5.302,.409,r.b(.305,.641),0x70833b,r,l,i%3?0xa688b7:0xdeb65d)
  if(l===2)tuft(f,x,.124,5.792,.572,r.b(.371,.804),0x989947,r)
 }
 // Low flowering beds continue back from the sidewalk to the pergola.
 for(const x of [3.211,4.372,5.339,6.433,7.73,8.733]){
  const z=r.b(2.384,3.425)
  bush(f,x,.12,z,.582,r.b(.487,.992),0x74843b,r,l,x<5?0xb68abd:0xdbc355)
  if(l===2)tuft(f,x+.117,.121,z+.579,.561,.689,0x959750,r)
 }
 for(const x of [-2.368,-1.553,-.635]){
  bush(f,x,.124,4.211,.445,r.b(.361,.672),0x657737,r,l,0xeba169)
  if(l===2)tuft(f,x+.142,.124,3.673,.559,.581,0x878f43,r)
 }
}

/** @param {Frame} f @param {Detail} l */
function villaWing(f,l){
 // The tall window in the return is round-headed. The shuttered
 // pair belongs to the upper gable, behind the lower tiled roof.
 const q=f.sub(5.004,-3.414,-.0392),spring=2.611,radius=.677
 q.disk(.017,spring,.055,radius,radius,glass,M.WINDOW,20)
 q.front(.017,1.877,.062,1.354,1.468,glass,M.WINDOW)
 archedMoulding(q,.017,spring,.146,radius,.088,.112,trim,l)
 for(const s of [-1,1])q.box(.017+.724*s,1.883,.121,.098,1.522,.114,trim,M.STONE)
 q.box(.017,1.133,.12,1.555,.107,.236,trim,M.STONE)
 const gable=f.sub(4.064,-4.17,-.004)
 sash(gable,0,5.758,.053,1.172,1.485,2,trim,l,3,glass)
 for(const s of [-1,1]){
  gable.box(s*.904,5.767,.104,.489,1.684,.081,shutter,M.PLANK)
  if(l===2)for(let i=0;i<17;i++)
   gable.box(s*.904,5.036+i*.09,.164,.381,.039,.057,0x567364,M.PLANK)
 }
 if(l){
  for(const [x,y,z] of [[-1.079,5.873,-4.176],[7.272,6.332,-4.143]]){
   f.beam([x,y-.103,z+.061],[3.995,7.535,-4.133],.167,.224,trim,M.PLANK)
   f.pipe([x,y-.032,z+.163],[3.995,7.607,-4.021],.089,0xa46548,M.TILE,.091,8)
  }
  f.beam([3.732,4.654,-3.041],[7.234,4.702,-3.18],.173,.248,trim,M.PLANK)
  f.pipe([3.732,4.745,-2.946],[7.234,4.789,-3.084],.085,0xa46548,M.TILE,.091,8)
 }
 if(l)for(let j=0;j<8;j++)q.box(.017,1.25+.226*j,.114,1.35,.039,.064,shutter,M.PLANK)
}

/** @type {PorchDetail} */
function villa(frame,o,l,nav,r){
 southSide(frame.f.b,l,nav,r)
 const gate=frame.f.sub(9.184,-3.433,.02339)
 if(nav){
  for(const x of [-1.316,.073,2.593,3.242])nav.post(frame.f,x,-.122,.163)
  nav.rect(gate,0,0,4.402,.062,.031)
  nav.rect(frame.f,-.626,.029,1.288,.039,.018)
  nav.rect(frame.f,2.928,.029,.839,.039,.018)
  nav.post(frame.f,3.197,.419,.105)
  for(const x of [6.366,7.178])nav.post(frame.f,x,-1.904,.189)
  for(const x of [.337,2.11])nav.rect(frame.f,x,1.046,.034,1.808,.015)
  registerGardenWalk(nav,frame.f,longWalk,1.594)
  return
 }
 if(!('rear'in frame))return
 const {f,rear}=frame
 doorLight(rear,door,o.base,0x693727,trim,l,3)
 for(const s of [-1,1])sconce(rear,door+s*1.052,2.552,.071,l)
 sash(f,-2.444,2.006,.047,1.269,1.68,2,trim,l,2,glass)
 sash(rear,-.648,2.108,.047,.844,1.579,1,trim,l,2,glass)
 for(const x of [-1.316,.073,2.593,3.242])castStone(f,x,-.122,o.base,3.134,.144,trim,l)
 villaWing(f,l)
 f.box(door,.504,.124,1.714,.853,.262,stone,M.STONE)
 ironwork(f.sub(-.626,.029,0,o.base),1.288,.878,l,iron)
 ironwork(f.sub(2.928,.029,0,o.base),.839,.878,l,iron)
 for(const x of [.337,2.11]){
  f.beam([x,1.856,.161],[x,1.068,1.917],.046,.043,iron,M.IRON)
  for(let i=0;i<5;i++)f.box(x,1.361-i*.158,.232+i*.321,.028,.906,.027,iron,M.IRON)
 }
 // Paired iron leaves return to the southern boundary planting.
 const q=f.sub(9.184,-3.433,.02339,.175)
 for(const s of [-1,1])ironwork(q.sub(s*1.106,0),2.193,1.512,l,iron)
 gardenWalk(f,l||1,longWalk,1.594,stone)
 if(!l)return
 downspout(f,-3.324,.023,3.466,trim,l)
 for(let i=0;i<7;i++)f.flat(9.554,.135,-15.058+i*2.811,2.899,.019,0x938778,M.STONE)
 // A broad low lawn against the footway, topiary at the right pier.
 for(const [x,z] of [[-2.758,.865],[-1.651,1.166],[-.651,1.119],[3.146,.838],[3.882,1.887],[4.621,1.661],[5.409,1.223],[6.261,.927]])
  bush(f,x,.115,z,.556,r.b(.632,.941),0x546b37,r,l)
 f.pole(3.197,.419,.112,2.264,.079,cedar,M.PLANK,.047,6)
 for(let j=0;j<3;j++)bush(f,3.197,.884+j*.564,.419,.596-.113*j,.744,0x385835,r,l)
 // Keep the tall evergreens beside the ironwork clear of the drive.
 for(let j=0;j<2;j++){
  const x=6.366+j*.812
  f.pole(x,-1.904,.107,5.049,.086,cedar,M.PLANK,.039,6)
  for(let k=0;k<3;k++)bush(f,x,.477+1.123*k,-1.934,.749-k*.116,3.263-.217*j,0x405734,r,l)
 }
}
