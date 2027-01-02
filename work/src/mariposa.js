// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Random} from './palette.js' */
/** @import {HomePlan,PorchDetail} from '../types/homes.js' */
// The low porch is inside the City outline. The dormer starts another
// 4.2 m behind the door. It must stay behind the small front gable.
import {M,pi,tint} from './palette.js'
import {doorLight,wood,squarePost} from './porchFrame.js'
import {sash} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {bush,tuft,gardenTree,pots} from './garden.js'
import {strapLeaves} from './straps.js'
import {registerYard} from './stoops.js'
import {paint,specs} from './motors.js'

const white=0xf1ecde,olive=0x898570,woodsmoke=0x494543,slab=0xbdb7a9,red=0x7c3027
const deck=.56,riser=.262,landing=.442,back=landing+.754,front=5.921,walk=1.563
/** @param {Frame|Frame<null>} f */
const car=f=>f.sub(-7.451,-1.153,pi/2)

/** @satisfies {Record<number,HomePlan>} */
export const mariposa={
 49862:{
  inset:[-3.422,3.422,1.342],base:deck,ceiling:2.947,side:M.CLAP,color:olive,trim:white,
  shingles:woodsmoke,glass:0x7a8581,sill:white,foundation:0x9d9486,deck:slab,
  step:[0,1.735,2,.338],landing,stepBase:riser,walkable:true,walk:slab,treads:slab,curved:true,
  driveMaterial:M.CONCRETE,sideLights:{2:false,10:false},noVents:true,
  parking(f){const q=car(f);return [[q.x,q.z,q.a,4,paint[9],.13]]},
  detail:cottage
 }
}

/** @param {Frame} f @param {Detail} l */
function gable(f,l){
 // A narrow painted truss and tails beyond the verge boards.
 wood(f,0,3.541,.352,5.133,.097,.133,white)
 wood(f,0,4.035,.349,.089,.46,.141,white)
 for(const s of [-1,1]){
  f.beam([0,4.281,.396],[s*5.019,2.918,.396],.092,.176,white,M.PLANK)
  if(l){
   for(let i=0;i<3;i++){
    const x=s*(2.268+1.088*i)
    wood(f,x,4.128-Math.abs(x)*.271,.18,.132,.143,.659,tint(white,.87))
   }
   downspout(f,4.503*s,.143,2.889,0xebe8de,l)
  }
 }
 // The long shallow dormer peeks out on either side of the gable.
 for(const x of [-2.831,.16,3.174])sash(f,x,4.926,-5.436,1.921,.879,3,white,l,2,0x8c938c)
 wood(f,.212,5.582,-5.437,9.201,.104,.252,white)
 // Tall, light-painted chimney at the left shoulder, with a dark flue.
 f.box(-4.453,3.106,-4.343,.719,6.033,.706,0xd9d5c4,M.STUCCO)
 f.box(-4.453,6.115,-4.343,.853,.091,.799,white,M.STONE)
 f.box(-4.454,6.263,-4.344,.39,.21,.382,0x4c4a45,M.METAL)
 f.box(-4.454,6.382,-4.344,.491,.04,.485,0x323635,M.METAL)
}

/** @param {Frame} f @param {Detail} l @param {Random} r */
function garden(f,l,r){
 f.box(0,(deck+.112)*.5,.286,1.815,deck-.103,.432,slab,M.CONCRETE)
 f.box(0,(.092+riser)*.5,(back+front)/2,walk,riser-.092,front-back,slab,M.CONCRETE)
 if(!l)return
 for(let i=1;i<4;i++)f.flat(0,riser+.004,back+(front-back)*i/4,walk,.012,0x867664,M.STONE)
 f.box(0,riser-.021,front-.057,walk+.081,.055,.191,0xc5bfb4,M.STONE)
 f.flat(0,.147,6.058,walk,.33,slab,M.CONCRETE)
 // The same band continues from the public sidewalk to the curb.
 f.flat(0,.135,8.512,1.526,1.773,0xb9b7ab,M.CONCRETE)
 f.flat(0,.141,8.984,1.529,.009,0x968e81,M.STONE)
 for(const s of [-1,1]){
  const width=s<0?5.18:7.488
  const center=s*(width*.5+.785)
  f.flat(center,.119,3.038,width,6.056,0x74563b,M.SOIL)
  for(let j=0;j<7;j++){
   const x=s*r.b(1.22,1.531),z=.743+j*.802
   bush(f,x,.128,z,r.b(.384,.594),r.b(.461,.807),j%3?0x44633f:0x587447,r,l)
  }
  for(let j=0;j<12;j++){
   const x=s*r.b(2.163,Math.min(5.86,width+.612)),z=r.b(.59,5.42)
   bush(f,x,.127,z,r.b(.474,.838),r.b(.391,1.093),j%2?0x4b6935:0x686238,r,l,j%7?0:0xe9b8a5)
  }
  for(let i=0;i<8;i++)tuft(f,s*(2.113+.319*i),.129,5.5+r.b(-.192,.237),.351,r.b(.574,1.223),0x997f43,r)
  if(l===2){
   for(let i=0;i<6;i++)strapLeaves(f,s*r.b(1.178,1.662),.134,1.006+i*.803,.4,.612,0x476139,r)
   pots(f,s*1.39,-.695,r,l,1,0xcd7956,deck+.015)
  }
 }
 gardenTree(f,6.183,3.744,3.633,1.884,0xad552e,49862,l,0,true)
 bush(f,1.54,.111,8.419,.596,.57,0x597346,r,l)
}

/** @type {PorchDetail} */
function cottage(frame,o,l,nav,r){
 if(nav){
  const f=frame.f,q=car(f)
  nav.rect(q,0,0,specs[4][0]-.091,specs[4][1]-.045,.064)
  registerYard(nav,f,[-walk/2,back,walk/2,front],()=>riser)
  registerYard(nav,f,[-walk/2,front,walk/2,6.223],()=>.147)
  registerYard(nav,f,[-.763,7.626,.763,9.398],()=>.135)
  for(const s of [-1,1])nav.rect(f,s*2.196,.035,2.565,.163,.071)
  nav.post(f,6.183,3.744,.093)
  return
 }
 if(!('rear' in frame))return
 const {f,rear}=frame
 gable(f,l)
 doorLight(rear,0,deck,red,white,l,0)
 for(const s of [-1,1]){
  sash(rear,2.027*s,1.786,.022,2.13,1.478,3,white,l,2,0x84978e)
  squarePost(f,3.32*s,.019,deck,2.84,.186,white,l)
  squarePost(f,1.261*s,.024,deck,2.84,.128,white,l)
  wood(f,s*2.467,deck+.074,.049,1.969,.087,.154,white)
  wood(f,s*2.467,deck+.689,.049,1.974,.084,.164,white)
  if(l)for(let j=0;j<14;j++)
   wood(f,s*(1.587+j*.131),deck+.38,.05,.039,.594,.041,white)
  if(l===2){
   sconce(rear,s*.708,2.293,.123,l)
   wood(f,3.325*s,2.691,.021,.262,.208,.273,white)
  }
 }
 garden(f,l,r)
}
