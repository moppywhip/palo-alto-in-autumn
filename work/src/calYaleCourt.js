// Enclosed garden and garage on the far side of the glass bridge.
// A fence separates the residents’ quad from the visitor parking lot.
import {M,pi,rng} from './palette.js'
import {sign} from './atlas.js'
import {span} from './willowApproachCraft.js'
import {entry,glazing,room} from './display.js'
import {aluminum,ink,shutter,pane,units,service} from './calAshMasonry.js'
import {solids} from './calAshPlan.js'
import {bench,panels,planter} from './calYaleDesk.js'
import {bed,hedge} from './calYaleLots.js'
import {level,podium,top,low,cream,white,grey,dark,clay,umber,espresso,cedar,concrete,glassTint,homeFront} from './calYalePlace.js'

const rust=0x86432b,soil=0x866940,wall=0xbc9773,gold=0xe6b33d
const gable=-283.946,returnWall=-274.613,north=48.959,south=86.717,garage=-229.49
const courtyard=-259.672,rear=-236.471
export function courtPave(p){
 p.slab(-261.181,-236.288,78.387,110.027,0xbeb4a1,M.CONCRETE,.157)
 p.slab(-236.403,-229.501,77.317,107.761,0xd3ccbe,M.CONCRETE,.156)
 p.slab(-257.748,-240.337,85.317,99.047,0x829249,M.GRASS,.168)
 bed(p,-258.555,-240.338,79.062,81.935)
 bed(p,-258.367,-257.758,85.332,101.592)
 bed(p,-257.977,-239.438,99.099,100.119)
 bed(p,-239.53,-230.113,97.517,100.351)
 bed(p,-269.582,-260.774,79.141,85.651)
}
function solar(q,l){
 const n=6,w=2.896,d=3.069
 for(let i=0;i<5;i++)for(let j=0;j<4;j++){
  const u=(i-2)*(w+.335),v=(j-1.5)*(d+.137)
  q.box(u,.261,v,w,.102,d,0x58585b,M.METAL,63)
  q.flat(u,.326,v,w-.05,d-.066,0x314255,M.GLASS)
  if(l===2){
   for(let k=1;k<n;k++)q.flat(u+w*(k/n-.5),.331,v,.017,d,0x777c85,M.METAL)
   q.flat(u,.33,v,w,.018,0x777c85,M.METAL)
  }
 }
}
function garageWing(f,l){
 const a=(returnWall+gable)/2,w=returnWall-gable,v=(north+south)/2,d=south-north
 // The parking portal is recessed behind a strip of landscaped islands.
 const q=f.sub(gable,v,pi/2)
 q.box(0,2.288,-1.167,d,4.594,2.129,concrete,M.CONCRETE,15)
 for(let i=0;i<3;i++){
  const p=q.sub(-.088+(i-1)*2.249,0)
  shutter(p,l,0,1.971,-.086,2.185,3.523,0x615d57)
  p.box(-1.108,2.031,.067,.111,3.871,.127,dark,M.METAL,15)
 }
 q.box(0,3.899,.041,7.081,.251,.208,ink,M.METAL,63)
 if(l){
  service(q,l,4.886,.029,0x514f4c)
  service(q,l,-9.182,.021,0x716553,1.218)
  sign(q,0,3.892,.156,3.728,.139,'RESIDENT PARKING',white,'Sans',670,3)
  for(let i=0;i<4;i++){
   const u=-16.352+3.419*i
   pane(q,l,u,2.187,.031,2.587,1.541,dark,glassTint,2,3)
  }
  for(let i=0;i<3;i++)pane(q,l,8.81+3.818*i,2.646,.031,2.614,1.129,dark,0x626971,1,3)
 }
 homeFront(q,l,d,10,top,{walls:wall,rails:[1,4,7],seed:172})
 const W=f.sub(a,south),N=f.sub(a,north,pi)
 for(let face of [W,N]){
  homeFront(face,l,w,3,top,{rails:[1],seed:274})
  face.box(0,2.173,-.073,w+.018,4.372,.159,concrete,M.CONCRETE,15)
 }
 if(l){
  service(W,l,2.161,.062,0x645243)
  pane(W,l,-1.59,2.181,.072,3.408,2.631,dark,glassTint,1,3)
 }
 f.flat(a,top-.062,v,w,d,0xc7c0b0,M.ROOF)
 const mainWidth=garage-returnWall,front=(returnWall+garage)/2
 f.box(front,2.092,65.21,mainWidth+.009,4.263,26.819,0x998776,M.CONCRETE,31)
 f.box(front,4.091,65.208,mainWidth+.076,.242,26.902,cream,M.STUCCO,15)
 f.flat(front,top-.079,66.479,mainWidth,20.175,0xc9c6b6,M.ROOF)
 homeFront(f.sub(front,56.428,pi),l,mainWidth,12,top,{rails:[2,6,10],seed:517})
 f.box(front,10.131,75.848,mainWidth,9.402,1.13,wall,M.STUCCO,15)
 for(let i=0;i<9;i++)for(let j=0;j<3;j++){
  const x=returnWall+2.814+i*4.884,y=podium+j*level
  const p=f.sub(x,76.392)
  pane(p,l,0,y+1.513,.037,2.488,2.228,grey,0x65767a,2,2,true)
 }
 // Upper external access galleries overlook the parking court, with a
 // translucent railing and one section of inset yellow wall.
 for(let j=0;j<3;j++){
  const y=podium+j*level
  f.box(front,y-.048,77.775,mainWidth,.211,3.019,cream,M.CONCRETE,63)
  f.box(front,y+1.208,79.224,mainWidth,.083,.093,aluminum,M.METAL,63)
  for(let i=0;i<14;i++){
   const W=mainWidth/14,x=returnWall+(i+.5)*W
   f.box(x-W*.5,y+.578,79.234,.066,1.121,.088,grey,M.METAL,15)
   f.front(x,y+.603,79.22,W-.03,1.036,0x77787a,M.FENCE)
   if(l)f.box(x,y+.122,79.187,W+.022,.092,.103,grey,M.METAL,15)
  }
 }
 for(let Z of [north+3.611,82.664]){
  const r=f.sub(returnWall,Z,-pi/2)
  r.front(0,7.42,0,8.087,14.835,wall,M.STUCCO)
  for(let y of [5.18,8.22,11.26])pane(r,l,0,y+.861,.077,2.723,1.819,grey,glassTint,1,3)
 }
 solar(f.sub(-253.382,66.214,0,14.777),l)
 units(f,l,14.771,[[-277.973,60.971,3.393,1.66,.465],[-279.317,70.104,3.404,1.761,.461],
  [-267.712,60.673,1.732,3.311,.461],[-268.463,72.112,1.836,3.405,.404],[-241.489,61.175,1.928,3.28,.636]])
}
function vista(f,l){
 const q=span(f,-236.49,83.421,-236.409,96.594)
 homeFront(q,l,q.len,5,top,{walls:espresso,rails:[3],seed:115})
 q.box(3.032,2.128,-.141,7.211,4.293,.319,rust,M.PLANK,15)
 q.box(-5.999,2.101,-.126,1.299,4.302,.303,rust,M.PLANK,15)
 q.box(-3.033,3.661,-.074,4.669,1.384,.231,concrete,M.CONCRETE,15)
 if(l){
  const v=q.sub(-2.982,-.036)
  entry(v,0,0,2.404,3.361,aluminum,l,'',true,2.676,.176)
  for(let s of [-1,1])glazing(v,s*1.815,1.164,.183,3.414,1,grey,l,0,2.66,.051,.531)
  room(v,4.718,3.316,4.654,0xd9cab3,0xac9477,cream,.16,.114)
  panels(v,l,0,-1.231,1.95,2,3.184)
  planter(v.sub(-1.838,-2.123),l,0x874d38)
  bench(v.sub(.478,-3.967),l,0x67494a)
  service(q,l,4.786,.055,steel,1.306,2.696)
 }else q.front(-3.013,1.684,.013,4.792,3.164,glassTint,M.WINDOW)
 sign(q,1.512,3.421,.067,1.674,.284,'VISTA',white,'Sans',625,18)
 sign(q,1.512,3.113,.067,1.503,.203,'CENTER',white,'Sans',625,15)
 if(l)for(let y of [3.818,4.005])q.box(-3.083,y,.156,5.693,.091,.379,aluminum,M.METAL,63)
}
const steel=0x524d4a
function picnic(q,l){
 q.box(0,.829,0,2.847,.114,.911,0xa7713e,M.PLANK,63)
 for(let s of [-1,1]){
  q.box(0,.517,s*.733,2.817,.088,.302,0x9e6e3e,M.PLANK,63)
  q.box(s*1.088,.493,0,.092,.087,1.682,dark,M.METAL,63)
  q.box(s*1.088,.463,0,.106,.632,.572,steel,M.METAL,15)
  if(l)q.flat(0,.889,s*.165,2.827,.019,dark,M.MATTE)
 }
}
function garden(f,l){
 const R=rng(2017)
 for(let j=0;j<3;j++)picnic(f.sub(-253.159+5.277*j,102.781),l)
 for(let [x,z,X,Z,w,h]of [[-257.783,80.161,-241.391,80.144,1.387,.593],
  [-257.945,85.832,-257.919,99.409,.481,.504],[-256.776,99.627,-240.128,99.613,.736,.389],
  [-238.671,98.844,-231.283,98.621,1.201,.763],[-269.053,82.808,-261.593,82.941,2.703,1.251]])hedge(f,null,l,x,z,X,Z,w,h)
 for(let j=0;j<6;j++){
  const x=-256.106+j*2.81
  f.box(x,.487,82.108,2.311,.644,1.292,0x8c5c3d,M.PLANK,31)
  f.flat(x,.823,82.108,2.215,1.185,soil,M.SOIL)
  if(l)hedge(f,null,l,x-.832,82.082,x+.832,82.081,.583,R.b(.32,.839),.812,0xd2a241)
 }
 // Powder-coated sliding screens run along the shared car park.
 const q=f.sub(courtyard,94.187,pi/2)
 for(let i=0;i<=13;i++)q.box((i-6.5)*1.672,1.218,0,.098,2.121,.078,rust,M.METAL,31)
 for(let i=0;i<13;i++){
  const u=(i-6)*1.672
  if(l===2)for(let j=0;j<11;j++)q.box(u+(j-5)*.141,1.24,-.014,.041,1.96,.046,rust,M.METAL,15)
  else q.front(u,1.21,0,1.609,1.911,0x855234,M.FENCE)
 }
 for(let y of [.246,2.209])q.box(0,y,0,21.831,.067,.117,rust,M.METAL,63)
 q.box(-9.933,1.046,.116,1.583,.069,.097,dark,M.METAL,31)
 sign(q,-9.901,1.511,.078,.848,.106,'EXIT ONLY',white,'Sans',612,3)
 for(let i=0;i<5;i++)f.pole(-261.596,87.853+i*1.999,.147,.476,.152,0x996741,M.METAL,.152,l?9:6,'end')
}
export function court(f,l,g){
 if(g){
  solids(g,f,[[gable,returnWall,north,south],[returnWall,garage,51.815,78.603],
   [courtyard,rear,78.613,110.853],[rear,garage,82.355,110.913]])
  hedge(f,g,l,-269.053,82.808,-261.593,82.941,2.703,1.251)
  for(let i=0;i<5;i++)g.post(f,-261.596,87.853+i*1.999,.163)
  return
 }
 garageWing(f,l)
 vista(f,l)
 garden(f,l)
}
