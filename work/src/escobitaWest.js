// @ts-check
// A replacement on the west side of Escobita. The city roof and the
// older laser survey describe the demolished house. Register the new
// wall line before placing cars, drawing the map or opening the curb.
/** @import {Batch,Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {DriveSite} from '../types/approaches.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint} from './palette.js'
import {ring} from './willowApproachCraft.js'
import {walls as shell,hipZ} from './bryantNeighborsRoof.js'
import {sash} from './carpentry.js'
import {downspout,sconce} from './woodwork.js'
import {carriageDoor} from './carriageDoor.js'
import {escobitaStreet} from './escobitaYards.js'
import {westDrive,westWalk,westYard,garage} from './escobitaWalk.js'

const chalk=0xefeae0,stone=0xd9cebb,reveal=0xc9bda9,bronze=0x403e3a,iron=0x302f2e
const pane=0x7a8688,oak=0x81563b,linen=0xe8e2d6,slate=0x766f66
const wall={color:stone,material:M.STUCCO,skirt:.347,foundation:0xada38f}
const roof={trim:chalk,roof:slate,finish:M.ROOF,gutter:0xbfb7aa}
// Choose the midpoint of the two ground-floor returns as the origin.
// The entry is recessed between them. A separate, narrower rear wing
// stops short of the single bay facing the end of the driveway.
/** @template {Batch|null} B @param {B} b */
export const westFace=b=>escobitaStreet(b).sub(27.50,8.30,pi)
const footprint=[-5.39,0,-.964,0,-.964,-1.131,1.416,-1.131,1.416,0,5.39,0,
 5.39,-6.023,3.887,-6.023,3.887,-9.308,3.136,-9.308,3.136,-18.102,
 -4.764,-18.102,-4.764,-13.621,-5.39,-13.621]
const upper=[-3.192,-.816,4.231,-.816,4.231,-6.728,3.251,-6.728,
 3.251,-10.007,-3.192,-10.007]
const steps=.392,entry=.226
const eave=6.414,peak=7.891,left=-3.734,right=4.772
const {x:bayX,z:bayZ,w:bayW,d:bayD}=garage

/** Three deep lights each side of a narrow central opening. The frame
 * of the construction photo is behind a screen below sill height.
 * @param {Frame} f @param {Detail} l */
function front(f,l){
 for(const x of [-3.061,3.557]){
  sash(f,x,1.779,.016,2.361,2.108,3,iron,l,2,pane)
  if(l){
   f.box(x,.634,.081,2.579,.115,.21,linen,M.STONE)
   f.box(x,2.959,.064,2.592,.133,.176,chalk,M.STUCCO)
  }
  sash(f,x<0?-1.727:2.408,4.975,-.793,1.893,1.535,2,bronze,l,2,pane)
 }
 sash(f,-4.977,2.064,.012,.437,.689,1,bronze,l,1,pane)
 // A projecting entrance surround runs up to the single tall upper
 // opening. Keep the full depth of the vestibule visible from the walk.
 const q=f.sub(entry,0)
 for(const s of [-1,1]){
  q.box(s*1.345,1.847,.188,.331,3.012,.41,linen,M.STUCCO)
  q.box(s*1.306,.57,.209,.428,.482,.523,reveal,M.STONE)
  q.box(s*1.312,3.012,.206,.415,.173,.484,chalk,M.STONE)
  q.box(s*.734,1.588,-1.084,.433,2.426,.122,bronze,M.PLANK)
  q.front(s*.734,1.717,-1.009,.314,2.04,0x7a7060,M.GLASS)
  if(l){
   for(let j=0;j<3;j++)q.front(s*.734,1.22+.461*j,-.997,.315,.031,bronze,M.PLANK)
   sconce(q,1.349*s,2.155,.411,l)
  }
 }
 q.box(0,3.221,-.31,2.382,.295,1.662,linen,M.STUCCO)
 q.box(0,3.503,.547,3.127,.179,.207,chalk,M.STONE)
 q.box(0,1.566,-1.061,1.123,2.388,.186,oak,M.PLANK)
 q.front(0,2.121,-.952,.864,.922,0x6a655e,M.GLASS)
 q.front(0,1.073,-.951,.86,.929,tint(oak,.86),M.PLANK)
 if(l){
  q.box(0,2.113,-.919,.039,.932,.035,oak,M.PLANK)
  q.box(0,2.112,-.914,.867,.037,.037,oak,M.PLANK)
  q.box(.438,1.422,-.871,.046,.477,.078,iron,M.METAL)
  q.flat(0,steps+.015,-.582,.943,.538,0x7d6952,M.FABRIC)
  q.box(0,3.037,-.324,.261,.061,.261,0xe7dec6,M.GLOW)
 }
 sash(q,0,4.887,-.788,1.178,2.067,2,bronze,l,2,pane)
 if(!l)return
 // Shallow sill ledge with a fine guard below the tall upstairs light.
 q.box(0,3.821,-.597,1.446,.098,.479,chalk,M.STONE)
 for(const y of [3.991,4.548])q.box(0,y,-.412,1.341,.037,.035,iron,M.METAL)
 for(let i=-6;i<=6;i++)q.box(.107*i,4.239,-.412,.021,.637,.02,iron,M.METAL)
}

/** @param {Frame} f @param {Detail} l */
function roofs(f,l){
 // The hip over the lower rooms wraps back to the projecting rear eave.
 // The upper volume interrupts it before the front porch.
 hipZ(f,l,roof,-6.014,-14.217,5.939,.974,3.401,4.521,4.992,4.975)
 hipZ(f,l,roof,-5.302,-18.693,3.685,-7.142,3.369,4.534,4.218,4.441)
 hipZ(f,l,roof,left,-10.628,right,-.145,eave,peak,2.969,2.907)
 if(l){
  for(const x of [-5.31,5.29])downspout(f,x,.078,3.218,0xb2aa9e,l)
  for(const x of [-3.092,4.099])downspout(f.sub(0,0,0,3.517),x,-.732,2.744,0xbeb7ae,l)
  // Two staggered banks on the southern slope. Follow the actual roof
  // pitch along the glass and leave the hip clear at either end.
  const run=(right-left)/2
  /** @param {number} x @param {number} z @param {number} h */
  const panel=(x,z,h)=>f.p(x,eave+(peak-eave)*(x-left)/run+h,z)
  for(let k=0;k<2;k++){
   const x=-3.051+1.126*k
   for(let j=0;j<(k?4:5);j++){
    const a=-8.114+1.156*j+(k?.541:0)
    const deck=(/** @type {number} */ h,/** @type {number} */ w,/** @type {number} */ c)=>
     f.b.quad(panel(x+w,a+1.134-w,h),panel(x+1.099-w,a+1.134-w,h),
      panel(x+1.099-w,a+w,h),panel(x+w,a+w,h),c,M.METAL)
    deck(.048,0,0x747777)
    deck(.064,.045,0x354252)
   }
  }
 }
}

/** @param {Frame} f @param {Detail} l */
function returns(f,l){
 const south=f.sub(-5.39,0,pi/2)
 const north=f.sub(5.39,0,-pi/2)
 sash(south,-1.218,1.821,.012,.998,1.549,1,iron,l,2,pane)
 sash(south,-3.477,1.833,.012,1.579,1.55,2,iron,l,2,pane)
 for(const x of [1.84,4.214])sash(north,x,1.953,.015,1.139,1.423,2,iron,l,2,pane)
 const high=f.sub(-3.192,0,pi/2)
 sash(high,-2.693,5.012,.016,1.847,1.488,2,bronze,l,2,pane)
 sash(high,-7.914,5.176,.016,1.841,1.232,2,bronze,l,2,pane)
 const side=f.sub(4.231,0,-pi/2)
 sash(side,3.415,5.168,.016,2.659,1.097,3,bronze,l,2,pane)
 const end=f.sub(0,-10.007,pi)
 sash(end,-1.519,5.039,.018,1.75,1.498,2,iron,l,2,pane)
 sash(end,1.491,5.037,.018,1.75,1.498,2,iron,l,2,pane)
 const back=f.sub(0,-18.102,pi)
 sash(back,-.837,1.678,.017,3.411,2.217,3,bronze,l,1,pane)
 sash(back,2.995,1.807,.017,1.973,1.885,2,bronze,l,2,pane)
 if(!l)return
 for(const x of [-6.437,-10.355])sash(south,x,1.938,.009,1.408,1.231,2,iron,l,1,pane)
 sash(f.sub(3.136,0,-pi/2),15.219,1.871,.009,1.531,1.368,2,iron,l,2,pane)
 sash(f.sub(-4.764,0,pi/2),-15.818,1.948,.006,1.821,1.425,2,iron,l,2,pane)
}

/** @param {Frame} f @param {Detail} l */
function singleGarage(f,l){
 const q=f.sub(bayX,bayZ)
 q.box(0,1.403,-bayD/2,bayW,2.602,bayD,stone,M.STUCCO)
 hipZ(q,l,roof,-1.804,-6.771,1.804,.354,2.744,3.261,1.804,1.804)
 carriageDoor(q,l,2.729,0xb1aca1,4)
 if(l){
  downspout(q,-1.538,.075,2.605,0xa59c8b,l)
  sconce(q,1.516,2.127,.041,l)
  sash(q.sub(-bayW/2,-4.697,pi/2),0,1.743,.01,1.294,.788,2,bronze,l,1,pane)
 }
}

/** @typedef {{2:number,3:number,4:number[],5:number,6:number,7:number[],9:unknown,10:unknown,11:unknown[]}} Survey */
export const westEscobita={
 id:49902,radius:24,
 /** @param {unknown} _data @param {Survey} row */
 prepare(_data,row){
  // This continuous edge is the camera and driveway reference. The
  // recessed portal in the collision outline stays open to the door.
  row[2]=eave
  row[3]=peak-eave
  row[4]=ring(westFace(null),[...footprint.slice(0,2),...footprint.slice(10)])
  row[5]=0
  row[6]=westDrive[3][0]
  row[7]=[0,1,2,5,6,7,8,9]
  row[9]=row[10]=null
  row[11]=['',5,[8.91,-9.076,9.113,westDrive],null,[],[]]
 },
 /** @param {Batch} b @param {unknown} _row @param {Detail} l */
 draw(b,_row,l){
  const f=westFace(b)
  shell(f,footprint,3.45,wall)
  shell(f,upper,eave,{color:linen},3.386)
  roofs(f,l)
  front(f,l)
  returns(f,l)
  singleGarage(f,l)
  westWalk(f,l)
 },
 /** @param {Obstacles & {drives?:DriveSite[]}} nav */
 walls(nav){
  const f=westFace(null)
  nav.poly(ring(f,footprint),.056)
  nav.rect(f,bayX,bayZ-bayD/2,bayW,bayD,.046)
  for(const s of [-1,1])nav.rect(f,entry+s*1.306,.209,.428,.523,.029)
  nav.drives?.push({id:49902,keepClear:true,f,drive:westDrive,ds:westDrive[3][0],apronDepth:westDrive[3][2]})
  westYard(f,nav)
 }
}
