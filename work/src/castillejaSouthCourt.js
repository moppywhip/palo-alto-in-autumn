// @ts-check
// The two gables and the short valley between them are in the survey.
// The projecting west window, shutters, garden wall and doorway are not.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Random} from './palette.js' */
/** @import {HomePlan,FacadeDetail} from '../types/homes.js' */
import {M,pi} from './palette.js'
import {sash} from './carpentry.js'
import {hipped,sconce} from './woodwork.js'
import {archedMoulding} from './mission.js'
import {doorLight} from './porchFrame.js'
import {registerYard} from './stoops.js'
import {bush,tuft} from './garden.js'
import {strapLeaves} from './straps.js'
import {paint,specs} from './motors.js'
import {boundaries} from './castillejaSouthYards.js'

const white=0xece7d8,trim=0xf8f4e8,roof=0x8c644d,shutter=0x514c47
const iron=0x433d36,plank=0x755844,stone=0xbdb5a5,door=6.603
/** @param {Frame|Frame<null>} f */
const driveway=f=>f.sub(10.963,2.302,-pi/2)

/** @satisfies {Record<number,HomePlan>} */
export const whiteCourt={
 49878:{
  base:.268,ceiling:2.738,color:white,trim,skirt:white,side:M.STUCCO,shingles:roof,
  finish:M.TILE,step:[door,1.283,1,.686],walkable:true,curved:true,walk:stone,treads:stone,nosingMaterial:M.CONCRETE,
  streetDrive:[10.512,17.579,2.927],driveHead:[9.027,11.972,12.468,stone],
  sideLights:{3:false,4:false},parking(f){
   const q=driveway(f)
   return [[q.x,q.z,q.a,1,paint[5],.133]]
  },detail:front
 }
}

/** @param {Frame} f @param {Detail} l */
function gate(f,l){
 const radius=.647,spring=1.741
 f.box(door,1.077,-.01,1.287,1.722,.068,plank,M.VERTICAL_SIDING)
 for(const s of [-1,1]){
  f.box(door+.944*s,.93,0,.607,1.644,.327,white,M.STUCCO)
  f.box(door+1.701*s,.841,0,.939,1.454,.322,white,M.STUCCO)
  f.box(door+1.698*s,1.574,0,.973,.086,.367,trim,M.STUCCO)
  f.box(door+.996*s,1.731,0,.564,.092,.366,trim,M.STUCCO)
  f.box(door+.608*s,1.008,.049,.068,1.578,.055,iron,M.IRON)
 }
 archedMoulding(f,door,spring,.19,radius,.217,.38,white,l)
 f.sub(door,0,pi).ring(0,spring,.19,radius,radius,.217,white,M.STUCCO,l===2?29:15)
 // The vertical leaves meet the circular reveal. They continue well
 // above the upper strap, following the same radius as the plaster.
 const n=l===2?15:9
 for(let i=0;i<n;i++){
  const dx=radius*((2*i+1)/n-1),y=spring+Math.sqrt(radius**2-dx**2)
  f.box(door+dx,(y+1.682)/2,-.01,2*radius/n+.002,y-1.682,.071,plank,M.PLANK)
 }
 if(!l)return
 for(const y of [.467,1.592]){
  f.box(door,y,.042,1.241,.054,.037,iron,M.IRON)
  if(l===2)for(let j=-3;j<=3;j++)f.ball(door+.163*j,y,.065,.015,0x86765e,M.METAL)
 }
 f.box(door-.466,1.054,.044,.082,.214,.05,iron,M.IRON)
 f.box(door-.466,1.031,.104,.029,.155,.087,0x887350,M.METAL)
}

/** @param {Frame} f @param {number} x @param {number} z @param {Detail} l */
function divided(f,x,z,l){
 sash(f,x,1.767,z,1.971,1.348,3,trim,l,3,0x77857e)
 for(const s of [-1,1]){
  const u=x+s*1.237
  f.box(u,1.766,z+.043,.347,1.507,.076,shutter,M.PLANK)
  if(l===2)for(let i=0;i<16;i++)
   f.box(u,1.117+.086*i,z+.09,.269,.042,.034,0x685e55,M.PLANK)
 }
}

/** @param {Frame} f @param {Random} r @param {Detail} l */
function beds(f,r,l){
 f.flat(.421,.119,.797,9.685,1.575,0x79533a,M.SOIL)
 if(!l)return
 for(let i=0;i<18;i++){
  const x=-4.018+i*.546,z=r.b(.893,1.414)
  const h=r.b(.39,.739),c=r.pick([0x697234,0x83864a,0x82733f])
  if(l===2)strapLeaves(f,x,.126,z,.717,h,c,r)
  else tuft(f,x,.126,z,.708,h,c,r)
 }
 for(let i=0;i<5;i++){
  bush(f,4.638+i*.233,.129,.563,.346,r.b(.579,.933),0x667541,r,l)
  bush(f,7.719+i*.244,.129,.695,.421,r.b(.813,1.279),0x526037,r,l)
 }
}

/** @type {FacadeDetail} */
function front(frame,o,l,nav,r){
 boundaries(1555,frame.f.b,l,nav,r)
 if(nav){
  const f=frame.f,q=driveway(f)
  nav.rect(q,0,0,specs[1][0]-.106,specs[1][1]-.038,.077)
  nav.rect(f,-2.227,.316,2.947,.648,.052)
  nav.rect(f,door,0,4.288,.323,.026)
  registerYard(nav,f,[5.988,.793,7.196,2.704],()=>.144)
  registerYard(nav,f,[7.196,1.389,9.247,2.704],()=>.144)
  return
 }
 if(!('w'in frame))return
 const {f}=frame
 f.box(-2.227,1.382,.284,2.934,2.536,.654,white,M.STUCCO)
 hipped(f.sub(-2.227,.324),3.282,1.617,2.764,3.314,roof,trim,l,.178,M.TILE)
 divided(f,-2.227,.641,l)
 divided(f,1.656,.036,l)
 for(const x of [-2.228,1.657]){
  f.front(x,4.18,.009,.142,.44,shutter,M.PLANK)
  if(l)for(let j=0;j<6;j++)f.box(x,4.001+j*.072,.043,.153,.039,.053,white,M.PLANK)
 }
 f.box(-2.348,4.682,-3.763,.698,1.94,.763,white,M.STUCCO)
 f.box(-2.348,5.594,-3.763,.784,.141,.844,trim,M.STUCCO)
 sconce(f,3.492,1.964,.022,l)
 gate(f,l)
 const rear=f.sub(6.716,-5.043,-.0011)
 doorLight(rear,-.247,o.base,0x655143,trim,l,4)
 f.flat(door,.14,-2.53,1.297,5.087,stone,M.STONE)
 f.flat(6.592,.144,1.748,1.208,1.912,stone,M.CONCRETE)
 f.flat(8.222,.144,2.0465,2.052,1.315,stone,M.CONCRETE)
 if(l)for(const z of [.993,1.479,2.031])f.flat(door,.147,z,1.195,.014,0x978d7b,M.CONCRETE)
 beds(f,r,l)
}
