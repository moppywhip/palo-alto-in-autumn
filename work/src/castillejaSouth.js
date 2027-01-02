// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {HomePlan,FacadeDetail,PorchDetail} from '../types/homes.js' */
import {M,pi} from './palette.js'
import {unit} from './mesh.js'
import {sash} from './carpentry.js'
import {doorLight,squarePost} from './porchFrame.js'
import {downspout,hipped,sconce} from './woodwork.js'
import {registerYard} from './stoops.js'
import {boundaries} from './castillejaSouthYards.js'
import {whiteCourt} from './castillejaSouthCourt.js'

const chalk=0xf2ebdb,linen=0xe0d5bb,olive=0x495446,slab=0xbdb3a3,ash=0x817266
const walk=1.779,landing=8.406,porch=-5.547,porchEnd=2.135

/** @satisfies {Record<number,HomePlan>} */
export const castillejaSouth={
 49879:{
  color:0xe5ddc8,side:M.STUCCO,skirt:0xcfc1aa,trim:chalk,shingles:0x756b5e,
  base:.572,ceiling:2.818,step:[walk,1.577,3,.331],landing,treads:slab,walk:slab,nosingMaterial:M.CONCRETE,
  tree:[-309.75,1514.75,-310.132,1513.872],
  walkable:true,curved:true,openDeck:true,inset:[.938,2.62,.71],deck:slab,deckMaterial:M.CONCRETE,
  sideLights:{0:false,11:false},streetDrive:[5.271,14.443,2.945],
  driveHead:[3.739,6.77,12.828,slab],detail:north
 },
 67010:{
  // The front survey edge is the double garage. The entrance is in
  // the next plane, 80 cm forward and 5.55 m to the left.
  color:linen,trim:chalk,side:M.STUCCO,skirt:linen,shingles:ash,
  base:.296,ceiling:3.143,step:[porch,2.721,1,.38],landing:porchEnd,
  walkable:true,curved:true,walk:slab,treads:slab,nosingMaterial:M.CONCRETE,sideLights:{1:false,2:false,3:false},
  streetDrive:[1.746,0,5.098],driveHead:[-3.059,3.048,3.915,slab],
  fenceGaps:[2,4],detail:double
 },
 ...whiteCourt
}

/** @type {PorchDetail} */
function north(frame,o,l,nav,r){
 boundaries(1535,frame.f.b,l,nav,r)
 if(nav){
  nav.rect(frame.f,-5.741,2.919,2.431,.427,.049)
  return
 }
 if(!('rear' in frame))return
 const {f,rear}=frame,q=f.sub(-5.5475,2.7551,.0021)
 doorLight(rear,walk,o.base,0x624539,chalk,l,4)
 sconce(f,2.827,2.093,.038,l)
 sash(f,-.696,1.824,.033,1.935,1.316,3,chalk,l,3,0x718381)
 sash(q,-.19,1.839,.458,2.129,1.375,3,chalk,l,3,0x84938f)
 q.box(-.19,1.358,.192,2.397,2.439,.493,o.color,M.STUCCO)
 hipped(q.sub(-.19,.176),2.863,1.403,2.743,3.252,o.shingles,chalk,l,0)
 sash(q,-.189,3.992,.022,.77,.883,2,chalk,l,2,0x697472)
 const side=f.sub(3.176,-6.45,-1.5699)
 sash(side,-1.031,4.093,.026,1.048,1.419,2,chalk,l,3,0x7b847f)
 // Three steps start at the sidewalk. The raised walk continues
 // at their top elevation right back into the recessed entrance.
 f.box(walk,o.base*.5+.041,landing/2,1.577,o.base-.081,landing+.059,slab,M.CONCRETE)
 f.flat(walk,o.base+.007,landing/2,1.597,landing+.073,slab,M.CONCRETE)
 if(!l)return
 for(let i=1;i<6;i++)f.flat(walk,o.base+.01,landing*i/6,1.58,.012,0x86796b,M.STONE)
 for(const s of [-1,1]){
  q.beam([-.199,5.474,.347],[s<0?-2.549:2.603,s<0?3.681:2.855,.347],.115,.131,chalk,M.PLANK)
  downspout(f,s*3.063,.032,2.863,chalk,l)
 }
 for(let j=0;j<9;j++)f.flat(5.244,.136,-13.02+j*2.502,2.883,.017,0x988e80,M.CONCRETE)
 f.flat(5.251,.136,-2.511,.021,23.69,0x918879,M.CONCRETE)
}

// Two projections smaller than the planes retained in the rooftop
// survey, the eyebrow over the porch and the taller garage dormer.
/** @param {Frame} f @param {number} half @param {number} depth
 * @param {number} eave @param {number} peak @param {Detail} l */
function peakRoof(f,half,depth,eave,peak,l){
 const ridge=f.p(0,peak,.195),top=f.p(0,peak,-depth)
 f.b.tri(f.p(-half,eave,0),f.p(half,eave,0),f.p(0,peak,0),linen,M.STUCCO,[-f.v,0,f.u])
 f.box(0,eave-.061,-depth*.5,half*2,.126,depth+.048,chalk,M.PLANK)
 for(const s of [-1,1]){
  const x=s*half,h=s*(peak-eave)
  f.b.quad(f.p(x,eave,.195),f.p(x,eave,-depth),top,ridge,ash,M.ROOF,unit(h*f.u,half,h*f.v))
  f.beam([x,eave,.191],[0,peak,.191],.116,.149,chalk,M.PLANK)
  if(l)f.box(x,eave-.04,-depth/2+.082,.129,.155,depth+.229,chalk,M.PLANK)
 }
}

/** @param {Frame} f @param {Detail} l */
function garage(f,l){
 f.box(0,1.359,.042,5.552,2.521,.101,0xb4a78c,M.PLANK,29)
 f.front(0,1.308,.102,5.299,2.332,0xece5d5,M.PLANK)
 f.box(0,2.531,.136,5.571,.134,.181,chalk,M.PLANK)
 for(const s of [-1,1]){
  f.box(s*2.709,1.324,.153,.105,2.379,.165,chalk,M.PLANK)
  sconce(f,s*2.987,2.316,.059,l)
 }
 const dorm=f.sub(.077,-1.252,-.00794)
 // The two sloping cheeks terminate inside the measured 0.556 pitch.
 dorm.box(0,4.707,-1.961,3.187,1.911,3.954,linen,M.STUCCO)
 peakRoof(dorm,1.812,5.501,5.657,6.775,l)
 sash(dorm,0,4.987,.055,1.334,1.186,2,chalk,l,3,0x77817a)
 if(!l)return
 for(let i=1;i<5;i++)f.front(0,.143+.463*i,.108,5.309,.021,0x958875,M.PLANK)
 if(l===2)for(let i=0;i<8;i++)for(let j=0;j<5;j++){
  const x=(i-3.5)*.655,y=.372+j*.464
  f.box(x,y,.114,.583,.358,.023,0xd1c6b2,M.PLANK,61)
  f.front(x,y,.128,.529,.311,0xe7dfd0,M.PLANK)
 }
 downspout(f,3.21,.036,3.321,chalk,l)
}

/** @type {FacadeDetail} */
function double(frame,o,l,nav,r){
 boundaries(1545,frame.f.b,l,nav,r)
 if(nav){
  const f=frame.f
  for(const s of [-1,1])nav.post(f,porch+1.516*s,2.041,.148)
  nav.rect(f,0,.104,5.626,.214,.021)
  const bay=f.sub(-9.923,-.605,.0585)
  nav.rect(bay,.408,.224,2.355,.541,.066)
  nav.rect(bay,-1.346,.009,.738,.781,.038)
  registerYard(nav,f,[porch-1.327,2.586,-2.87,4.027],()=>.144)
  return
 }
 if(!('w'in frame))return
 const {f}=frame,door=f.sub(-5.606,.801,.0136),bay=f.sub(-9.923,-.605,.0585)
 garage(f,l)
 doorLight(door,.063,o.base,0xe0cfb3,chalk,l,3)
 for(const s of [-1,1]){
  squarePost(f,porch+s*1.516,2.041,.137,2.907,.176,chalk,l)
  sash(door,.063+.855*s,1.498,.037,.326,1.697,1,chalk,l,3,0x828b7c)
 }
 sconce(door,1.411,1.99,.033,l)
 peakRoof(f.sub(porch,2.364),1.943,1.706,2.943,3.891,l)
 f.box(porch,.202,1.493,3.372,.202,1.398,slab,M.CONCRETE)
 // Turn in from the wide driveway behind the hedge.
 f.flat(-4.864,.144,3.307,4.026,1.44,slab,M.CONCRETE)
 if(l)for(const x of [-5.105,-3.61])f.flat(x,.146,3.307,.014,1.422,0x908574,M.STONE)
 bay.box(.408,1.416,.224,2.355,2.599,.541,linen,M.STUCCO)
 hipped(bay.sub(.408,.234),2.887,1.477,2.777,3.295,ash,chalk,l,0)
 sash(bay,.407,1.599,.522,1.906,1.449,3,chalk,l,2,0x86958b)
 sash(bay,.407,4.759,.038,1.663,1.473,2,chalk,l,3,0x778583)
 // Tall white stack at the narrow end of the bay's gable.
 bay.box(-1.346,3.516,.009,.738,6.826,.781,0xe5dac3,M.STUCCO)
 bay.box(-1.346,6.874,.01,.843,.159,.894,chalk,M.STONE)
 bay.box(-1.346,7.046,.011,.56,.196,.582,0x685b4c,M.METAL)
 bay.box(-1.346,7.151,.011,.718,.063,.751,0x514a41,M.METAL)
 for(const s of [-1,1]){
  bay.box(.407+s*1.116,4.747,.078,.416,1.59,.097,olive,M.PLANK)
  if(l===2)for(let i=0;i<17;i++)
   bay.box(.407+s*1.116,4.049+i*.088,.135,.334,.033,.035,0x5a6652,M.PLANK)
 }
}
