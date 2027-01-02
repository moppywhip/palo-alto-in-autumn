// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Random} from './palette.js' */
/** @import {HomePlan, HomeTree, PorchDetail} from '../types/homes.js' */
// West side of Bryant below Churchill. The measured roof splits into two
// heights just left of the gate. A shallow arcade unites both at street level.
import {M,pi,tint} from './palette.js'
import {sash} from './carpentry.js'
import {vault} from './mission.js'
import {sconce} from './woodwork.js'
import {doorLight} from './porchFrame.js'
import {gardenTree,bush,tuft} from './garden.js'
import {agave,strapLeaves} from './straps.js'
import {cart} from './eastHomeParts.js'
import {registerYard} from './stoops.js'

const plaster=0xf0e9db,trim=0xe7dbc8,clay=0x99583f,umber=0x503626,bronze=0x382b21
const gate=.018,sill=.242,pavers=0xbb9576
const binX=1.913,binZ=9.79
const drive=6.981,width=5.616,gateLeft=-1.174,gateRight=8.773,turn=2.591
// Measure to the join with the curb ramp. The final part is under
// the uninterrupted strip of concrete sidewalk.
const ramp=7.396
/** @param {number} z */
const taper=z=>Math.max(0,(z-turn)/(ramp-turn))
/** @param {number} z */
const gardenLine=z=>gateLeft+(drive-width*.5-gateLeft)*taper(z)

// The inventory has three Canary Island dates. One canopy merged into
// its neighbour in the original survey. The three low clusters of lidar
// returns are in the verge just to the east of the inventory positions.
/** @param {{t?:HomeTree[]}} data */
export function bryantPalms(data){
 if(!data.t)return
 const palm=data.t.find(t=>t[0]===164.5&&t[1]===1446.5&&t[2]===7)
 if(!palm)return
 palm[0]=164.419
 palm[1]=1445.798
 if(!data.t.some(p=>p[2]===7&&p[0]>163&&p[0]<165&&p[1]>1449&&p[1]<1452))
  data.t.push([164.211,1449.984,7,16.55,3.837,.785,1,0,
    [7,-5,1,2,-3,0,7],'Phoenix canariensis'])
}

/** @satisfies {Record<number,HomePlan>} */
export const palmArcade={
 50946:{side:M.STUCCO,skirt:plaster,color:plaster,trim,sill:plaster,noVents:true,base:sill,
  ceiling:2.874,shingles:clay,finish:M.TILE,flatColor:0x79685a,
  // The vestigial driveway in the old parcel fit took half the curb cut
  // of the neighbour. Match the two garage bays under the lower hip.
  streetDrive:[drive,0,width],driveMaterial:M.AGGREGATE,
  driveHead:[gateLeft,gateRight,turn,pavers],sideLights:{11:false},
  openDeck:true,inset:[-1.245,1.281,2.096],deck:0x795137,panes:1,glass:0x6b7776,
  step:[gate,2.436,1,.488],walkable:true,stepMaterial:M.STONE,treads:pavers,
  curved:true,walk:pavers,detail:arcade}
}

/** @param {Frame} f @param {Detail} l */
function arches(f,l){
 // The narrow arches on the left are blind. Two broad ones on the
 // right have flush painted doors behind their shallow reveals. Only
 // the central passage recedes back through the front wall.
 const bays=[[-8.391,-4.554],[-4.306,-1.551],[-1.223,1.259],[1.537,4.349],[4.564,7.34],[7.572,8.617]]
 const top=2.674,z=.241
 let edge=-8.705
 for(const [i,[a,b]] of bays.entries()){
  const x=(a+b)/2,w=b-a,h=i===5?1.927:1.491
  const rise=i===5?.533:i===2?1.043:1.007
  f.box((edge+a)/2,1.394,.117,a-edge,2.56,.248,plaster,M.STUCCO)
  vault(f,x,h,z,w,top-h,.222,plaster,l===2?24:l?13:8,rise)
  edge=b
  if(i<2){
   sash(f,x,1.736,.024,.438,.944,1,trim,l,1,0x535b59,false)
   if(l){
    f.box(x,1.189,.063,.573,.064,.158,trim,M.STONE)
    for(const s of [-1,1])f.box(x+s*.164,1.736,.163,.025,.929,.026,bronze,M.IRON)
   }
  }
  if(i===3||i===4){
   // Vertical boards and recessed joints run up to the curved reveal.
   f.front(x,1.402,.029,w+.047,2.516,0xe7dfce,M.PLANK)
   f.box(x,.172,.044,w,.061,.057,umber,M.PLANK)
   if(l===2){
    for(let j=1;j<19;j++){
     const u=j/19-.5,H=h+rise*Math.sqrt(1-4*u*u)-.22
     f.box(x+u*w,.215+H/2,.037,.009,H,.012,0xb8ac94,M.PLANK)
    }
    f.front(x,1.974,.049,.192,.027,bronze,M.METAL)
   }
  }
  if(i===5){
   f.front(x,1.303,.032,w+.019,2.363,umber,M.PLANK)
   if(l){
    for(let j=1;j<9;j++)f.box(a+j*w/9,1.316,.044,.013,2.248,.016,bronze,M.PLANK)
    for(let y of [.427,1.679])f.box(x,y,.068,w-.018,.106,.054,bronze,M.IRON)
    f.box(a+.182,1.063,.118,.041,.291,.09,0x927045,M.METAL)
   }
  }
 }
 f.box(8.663,1.394,.117,.092,2.56,.248,plaster,M.STUCCO)
 f.box(0,2.763,.125,17.419,.181,.265,plaster,M.STUCCO)
 f.box(0,2.843,.293,17.51,.128,.144,trim,M.STUCCO)
 if(!l)return
 for(let i=0;i<15;i++)f.box(-8.546+i*1.222,2.724,.319,.12,.108,.17,umber,M.PLANK)
}

/** @param {Frame} f @param {Detail} l */
function roofEdge(f,l){
 // Flat cap below the square upper storey, turning up just at the
 // change in roof height. Preserve the surveyed hip and lower pitch.
 f.box(-3.951,2.929,.265,9.667,.153,.909,trim,M.STUCCO)
 f.box(-3.951,3.031,.258,9.744,.072,.988,bronze,M.METAL)
 // The parapet steps up toward the ridge over the arcade. Two dark
 // runs frame the small return of white stucco above the open arch.
 const q=f.sub(0,.537)
 q.b.quad(q.p(.782,3.009,0),q.p(2.278,3.009,0),q.p(2.278,3.626,0),q.p(1.171,3.626,0),plaster,M.STUCCO)
 q.beam([.713,3.054,.021],[1.157,3.674,.021],.113,.206,bronze,M.METAL)
 q.box(1.734,3.687,.021,1.214,.11,.201,bronze,M.METAL)
 q.box(2.242,3.341,-.34,.092,.618,.748,plaster,M.STUCCO)
 q.box(1.712,3.66,-.366,1.137,.057,.728,trim,M.STUCCO)
 for(const x of [-6.533,-2.517])sash(f,x,4.497,.039,1.084,1.252,2,plaster,l,0,0x728188,false)
 if(!l)return
 for(const x of [-6.533,-2.517])f.box(x,3.798,.076,1.273,.054,.196,trim,M.STONE)
 for(const x of [-8.584,-1.226])
  f.box(x,4.266,.079,.072,2.483,.083,tint(trim,.868),M.METAL)
 if(l===2){
  // Cross sections at the drip edge with the barrel ends facing Bryant.
  for(let i=0;i<46;i++){
   const x=1.006+.17*i
   f.pipe([x,2.949,.378],[x,3.048,-.282],.071,clay,M.TILE,.061,7)
   f.disk(x,2.949,.385,.045,.044,0x633321,M.TILE,7)
  }
  for(let j=0;j<47;j++){
   const x=-8.944+j*.17
   f.pipe([x,5.594,.374],[x,5.737,-.047],.064,clay,M.TILE,.067,7)
  }
 }
}

/** @param {Frame} f @param {Detail} l @param {Random} r */
function forecourt(f,l,r){
 // A low plaster extension carries a second arched garden gate
 // outside the two-storey block on the south property line.
 const wing=f.sub(-9.666,-.284)
 for(const s of [-1,1])wing.box(.751*s,1.347,.009,.397,2.497,.208,plaster,M.STUCCO)
 vault(wing,0,1.821,.112,1.107,.775,.208,plaster,l===2?17:9,.566)
 wing.box(0,1.281,-.151,1.206,2.31,.074,umber,M.PLANK)
 wing.box(0,2.615,0,1.927,.089,.285,trim,M.STUCCO)
 if(l){
  for(let j=-4;j<=4;j++)wing.box(.113*j,1.212,-.101,.012,2.153,.019,bronze,M.IRON)
  for(let j=0;j<12;j++)wing.pipe([-.917+.165*j,2.688,.157],[-.917+.165*j,2.709,-.161],.061,clay,M.TILE,.071,7)
 }
 // Border the paving on the garden side as the drive swings clear of the nearest palm.
 if(l){
  f.flat(gateLeft,.143,turn*.5,.143,turn,clay,M.BRICKWALK)
  f.beam([gateLeft,.128,turn],[gardenLine(5.799),.128,5.799],.035,.145,clay,M.BRICKWALK)
 }
 f.flat((-9.478+gateLeft)/2,.128,2.964,gateLeft+9.478,5.661,0x795d44,M.SOIL)
 f.b.tri(f.p(gateLeft,.128,5.794),f.p(gardenLine(5.794),.128,5.794),f.p(gateLeft,.128,turn),0x795d44,M.SOIL)
 if(l)cart(f.sub(binX,binZ,.103,-.138),l,0x252c31,.932)
 gardenTree(f,9.268,3.287,4.799,2.341,0x647041,725.484,l,0xe8d4c6)
 gardenTree(f,-9.464,3.899,3.692,1.721,0x4f6833,79.91,l)
 for(const [x,z,w,h] of [[-7.537,1.271,1.268,1.229],[-4.559,.989,.962,.73],
  [-5.912,2.934,.814,1.221],[-7.581,4.144,1.128,.769],[-2.426,1.025,.977,.519],
  [-.655,4.991,.795,.429],[.281,5.316,.588,.394],[-9.925,2.281,.882,1.361],[9.36,1.124,.691,1.173],[9.685,4.367,.558,.849]])
  bush(f,x,.141,z,w,h,0x476235,r,l)
 if(!l)return
 for(let i=0;i<14;i++){
  const x=r.b(-8.617,-2.425),z=r.b(1.182,5.241)
  tuft(f,x,.149,z,r.b(.28,.59),r.b(.22,.48),0x849555,r)
 }
 agave(f,l,-5.729,.154,4.781,.722,0x788879,r)
 for(const [x,z] of [[-1.682,1.473],[-4.03,4.12],[-2.376,3.727],[-7.09,2.91]]){
  strapLeaves(f,x,.147,z,.796,.713,0x6e8050,r)
 }
}

/** @type {PorchDetail} */
function arcade(frame,o,l,nav,r){
 const {f}=frame
 if(nav){
  nav.rect(f,-9.666,-.284,1.914,.223,.032)
  registerYard(nav,f,[gateLeft,.6,drive+width/2,5.81],(x,z)=>
   x>=gardenLine(z)&&x<=gateRight+(drive+width/2-gateRight)*taper(z)?.133:null)
  nav.post(f,binX,binZ,.391)
  nav.post(f,9.268,3.287,.148)
  nav.post(f,-9.464,3.899,.119)
  nav.rect(f,-7.591,2.596,1.092,3.984,.079)
  return
 }
 if(!('rear' in frame))return
 const {f:q,rear}=frame
 arches(q,l)
 roofEdge(q,l)
 doorLight(rear,0,sill,0x583a26,umber,l,0)
 if(l){
  sconce(rear,.858,1.988,.029,l)
  const gate=q.sub(-1.166,-.192,-pi*.41)
  gate.box(.516,1.267,.027,1.032,2.054,.092,umber,M.PLANK)
  for(const y of [.409,1.109,2.101])gate.box(.516,y,.086,.976,.072,.031,bronze,M.IRON)
  for(const x of [.05,.972])gate.box(x,1.246,.077,.079,1.992,.056,bronze,M.PLANK)
  for(let j=0;j<8;j++)gate.box(.115+j*.113,1.646,.091,.021,.938,.029,bronze,M.IRON)
 }
 forecourt(q,l,r)
}
