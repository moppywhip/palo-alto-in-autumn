// @ts-check
/** @import {Detail} from '../types/geometry.js' */
/** @import {HomePlan,FacadeDetail,MeasuredRoof} from '../types/homes.js' */
/** @import {Frame} from './mesh.js' */
/** @import {Random} from './palette.js' */
// East side of Bryant. The survey's single front plane bridged a long
// shed dormer and the pitched eave immediately beneath its windows.
import {M,pi} from './palette.js'
import {frontPitch} from './frontPitch.js'
import {sash} from './carpentry.js'
import {course,downspout,sconce} from './woodwork.js'
import {chimney} from './eastHomeParts.js'
import {doorLight,gardenWalk} from './porchFrame.js'
import {registerGardenWalk} from './stoops.js'
import {clipped} from './lincolnDetails.js'
import {bush,tuft} from './garden.js'
import {strapLeaves} from './straps.js'

const paint=0xe7deb8,white=0xfcf6e5,cream=0xf1e8cd,brick=0x984f39
const shingles=0x776c62,glass=0x83928d,copper=0x655039,path=0xd5b290
const height=.621,landing=.484,pathWidth=1.307
/** @type {import('../types/geometry.js').PlanPoint[]} */
const walkway=[[0,1.502],[0,3.257],[.74,8.389],[.461,13.456]]
/** @satisfies {Record<number,HomePlan>} */
export const bryantDormer={
 50950:{color:paint,side:M.CLAP,trim:white,shingles,base:height,ceiling:3.158,
  foundation:0xa4947e,sill:cream,panes:3,glass,
  fit:row=>/** @type {MeasuredRoof} */ (frontPitch(row,3,0,[[3.204,5.67],[3.92,3.779],[4.554,3.143]])),
  step:[0,1.786,3,.315],treads:brick,stepMaterial:M.BRICKWALK,nosingMaterial:M.BRICKWALK,
  walkable:true,landing,curved:true,walk:path,driveMaterial:M.CONCRETE,
  detail:front}
}

/** @param {Frame} f @param {Detail} l */
function dormer(f,l){
 // Keep the steeper shoulders and the rake on both gable ends. The
 // three attic windows project as a unit, slightly in from either end.
 const half=4.882,q=f.sub(0,-.254)
 q.front(0,4.594,0,half*2,1.819,paint,M.CLAP)
 course(q,0,0,half*2,3.718,5.47,paint,l,.132)
 for(const side of [-1,1]){
  const x=side*half
  const a=q.p(x,3.686,0),b=q.p(x,5.536,0),c=q.p(x,5.711,-.838)
  q.b.tri(a,side>0?c:b,side>0?b:c,paint,M.CLAP)
  q.box(x-side*.068,4.584,.026,.136,1.738,.089,white,M.PLANK)
  q.beam([x,5.433,.187],[x,5.723,-.826],.113,.115,cream,M.PLANK)
 }
 q.beam([0,5.48,.226],[0,5.742,-.83],.081,10.089,shingles,M.ROOF)
 q.box(0,5.414,.175,10.121,.127,.109,white,M.PLANK)
 for(const x of [-3.554,0,3.554]){
  sash(q,x,4.562,.043,.912,1.366,1,white,l,-3,glass)
  if(l)q.box(x,4.558,.132,.927,.062,.067,cream,M.PLANK)
 }
 // The original drip lines follow the upper ridge and rear slope.
 // Only the shallow projection over the first storey needs a new gutter.
 f.box(0,3.061,.34,12.061,.112,.143,white,M.PLANK)
 f.box(0,3.145,.416,12.068,.071,.095,cream,M.METAL)
 if(!l)return
 for(const side of [-1,1]){
  downspout(f,5.495*side,.056,3.112,cream,l,.284)
  const end=f.sub(side*5.67,-4.212,-side*pi/2)
  end.box(0,6.582,.038,.519,.412,.081,white,M.PLANK)
  if(l===2)for(let k=-2;k<=2;k++)end.front(0,6.582+k*.054,.082,.391,.023,copper,M.PLANK)
 }
}

/** @param {Frame} f @param {Detail} l */
function entry(f,l){
 for(const x of [-4.382,-2.719,2.719,4.382]){
  sash(f,x,1.879,.023,.887,1.429,1,white,l,-3,glass)
  if(l)f.box(x,1.855,.125,.892,.058,.072,cream,M.PLANK)
 }
 f.box(0,(height+.117)/2,.294,1.801,height-.105,.564,brick,M.BRICKWALK)
 doorLight(f,0,height,white,white,l,0)
 for(const x of [-.311,0,.311])f.front(x,height+1.859,.187,.218,.306,0x404743,M.WINDOW)
 if(!l)return
 sconce(f,1.079,2.235,.061,l)
 for(const s of [-1,1]){
  const x=s*.631
  f.box(x,1.71,.124,.12,2.187,.112,white,M.PLANK)
  f.box(x,2.713,.146,.162,.119,.129,cream,M.PLANK)
 }
 f.box(0,2.843,.169,1.486,.124,.248,white,M.PLANK)
 f.box(0,2.938,.206,1.669,.068,.313,cream,M.PLANK)
 if(l!==2)return
 for(let i=0;i<2;i++)for(const s of [-1,1]){
  const x=s*.218,y=height+.441+.741*i
  f.front(x,y,.186,.354,.627,0xe2ddcd,M.PLANK)
  f.front(x,y,.195,.318,.588,white,M.PLANK)
 }
 // Thin mortar joints follow the run of each tread.
 for(let i=0;i<3;i++){
  const h=height+.011-i*(height-.136)/3,z=landing+.2445+.315*i
  for(let j=-4;j<=4;j++)f.flat(j*.197,h,z,.014,.303,0xdfbba5,M.STONE)
 }
}

/** @param {Frame} f @param {Detail} l @param {Random} r */
function lawn(f,l,r){
 // A narrow tan path through the grass passes between two banks of
 // red flowers. A separate cross path turns to the shared side drive.
 gardenWalk(f,l||1,walkway,pathWidth,path,false,M.AGGREGATE)
 if(l){
  f.flat(3.12,.136,2.909,5.742,.963,path,M.AGGREGATE)
  f.flat(-3.482,.136,2.909,6.313,.963,path,M.AGGREGATE)
  for(let j=0;j<9;j++){
   const z=1.35+j*1.376
   f.flat(7.18,.142,z,2.526,.014,0x947f65,M.CONCRETE)
  }
 }
 for(const s of [-1,1]){
  for(const x of [2.823,3.872,4.996])
   bush(f,s*x,.139,r.b(.572,1.314),r.b(.616,.91),r.b(.349,.629),0x495b32,r,l)
  const bed=f.sub(s*2.924+.42,11.52,s*.138)
  bed.flat(0,.128,0,3.628,1.83,0x624631,M.SOIL)
  for(let j=0;j<6;j++){
   const x=-1.329+.526*j,z=r.b(-.417,.241)
   const h=r.b(.711,1.28)
   bush(bed,x,.142,z,.764,h,0x475931,r,l,j%3?0xad392c:0xc85642)
   if(l){
    bush(bed,x-.051,.175,z+.512,.452,h*.694,0x455b34,r,l)
    if(l===2&&j%2===0)strapLeaves(bed,x,.137,1.005,.791,.723,0x33532a,r)
   }
  }
  if(!l)continue
  for(let j=0;j<14;j++){
   const x=s*(1.584+j*.349)+.423
   tuft(f,x,.118,12.945+r.b(-.193,.149),.722,.586,0x445c2e,r)
  }
 }
}

/** @type {FacadeDetail} */
function front(frame,o,l,nav,r){
 const {f}=frame
 clipped(f,l,nav,[[-2.204,1.217,-1.073,1.217,1.596,1.234],
  [1.073,1.217,2.204,1.217,1.581,1.249],[-6.875,-.28,-6.875,9.84,2.571,1.12]],0x536537)
 if(nav){
  nav.rect(f,-2.584,11.494,3.17,1.52,.137)
  nav.rect(f,3.393,11.566,3.062,1.491,.144)
  registerGardenWalk(nav,f,walkway,pathWidth)
  return
 }
 if(!('w' in frame))return
 dormer(frame.f,l)
 entry(frame.f,l)
 chimney(frame.f.sub(-5.108,-3.969),l,.652,.718,5.934,7.885,0x95614c,0xb9a89a)
 lawn(frame.f,l,r)
}
