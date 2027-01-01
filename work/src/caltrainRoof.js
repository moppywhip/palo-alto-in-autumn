// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {sign} from './atlas.js'

const steel=0xb1b6b5,inside=0xeae7de
const light=0xfff6e6

/** @param {Frame} f @param {Detail} l @param {number} stairStart @param {number} upperEnd */
export function roof(f,l,stairStart,upperEnd){
 // The inner vault ends at the step down to each equipment well.
 const inner=[[0,4.665],[.42,4.665],[.835,4.63],[1.153,4.49],[1.286,4.361],[1.39,4.246]]
 for(const s of [-1,1]){
  const q=f.sub(0,0,s>0?0:pi),lo=-upperEnd,hi=upperEnd
  for(let j=1;j<inner.length;j++){
   const [z0,y0]=inner[j-1],[z1,y1]=inner[j]
   const A=q.p(lo,y0,z0),B=q.p(lo,y1,z1),C=q.p(hi,y1,z1),D=q.p(hi,y0,z0)
   q.b.quad(A,D,C,B,inside,M.HEADLINER,undefined,[lo,z0,hi,z1])
  }
  // Recessed linear fixtures end just before the stairwell. A short
  // green section marks the route to the doors at the left end.
  q.box(0,4.65,.334,2*upperEnd,.046,.121,steel,M.METAL)
  q.box(0,4.625,.334,2*stairStart-1.421,.022,.094,light,M.GLOW)
  q.box((stairStart-.4),4.625,.334,.621,.022,.094,light,M.GLOW)
  q.box(-(stairStart-.4),4.625,.334,.621,.022,.094,0x4eed74,M.GLOW)
  q.box(0,4.358,1.244,2*stairStart-.008,.047,.232,inside,M.CABIN)
  q.box(0,4.353,1.135,2*stairStart-.008,.064,.048,inside,M.CABIN)
  q.box(0,4.331,1.247,2*stairStart-.019,.013,.118,light,M.GLOW)
  rack(q,l)
 }
}

/** @param {Frame} q @param {Detail} l */
function rack(q,l){
 // Small undercut below the front lip. The racks stop short of the
 // end windows over the doors, opening the view around the landing.
 const half=4.415,w=2*half,lip=.691,wall=1.288
 q.box(0,4.283,lip,w,.079,.058,inside,M.CABIN)
 q.box(0,4.267,lip+.011,w-.016,.019,.072,0xb1b2ae,M.METAL)
 q.box(0,4.273,wall,w,.052,.066,inside,M.CABIN)
 if(l===2){
  const count=86
  for(let i=0;i<count;i++){
   const t=(i+.5)*w/count-half
   q.box(t,4.279,1,.048,.028,wall-lip,0xcaccbe,M.MATTE)
  }
 }else q.box(0,4.278,1,w-.042,.018,wall-lip,0x9ca29a,M.MATTE)
 for(const t of [-half,-1.472,1.472,half]){
  q.box(t,4.303,1,.042,.096,.65,inside,M.CABIN)
  q.box(t,4.46,lip+.006,.041,.287,.074,inside,M.CABIN)
  q.box(t,4.467,.869,.041,.184,.323,inside,M.CABIN)
  if(l===2){
   q.beam([t,4.335,.694],[t,4.441,.858],.041,.033,inside,M.CABIN)
   for(let i=0;i<6;i++)
    q.box(t,4.394+i*.021,1.006,.043,.009,.107,0x717577,M.MATTE)
   q.sub(t,lip-.035,pi).disk(0,4.29,0,.009,.009,steel,M.METAL,6)
  }
 }
 const inboard=q.sub(0,0,pi)
 for(const x of [-4.387,0,4.387]){
  inboard.front(x,4.187,-1.327,.412,.072,0xbd312d,M.MATTE)
  if(l===2)sign(inboard,x,4.187,-1.322,.366,.044,'EMERGENCY EXIT',0xfff7dd,'Narrow',676,4)
 }
}
