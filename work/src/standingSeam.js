// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Point,Detail} from '../types/geometry.js' */
import {M,pi,tint} from './palette.js'

// The first break in each sheet turns out a little above the gutter.
// Keep it and the hip caps in the silhouette at all three distances.
// Across is parallel to an eave. The seams run up the slope and are
// clipped individually against the diagonal hips, including the return.
/** @param {Frame} f @param {Detail} l @param {number} width
 * @param {number} run @param {number} inset @param {number} rise
 * @param {number} metal @param {number} pitch @param {boolean} folds */
function plane(f,l,width,run,inset,rise,metal,pitch,folds){
 const half=width/2,knee=Math.min(.412/run,.29)
 const split=knee*.41,shade=tint(metal,.817)
 /** @param {number} t */
 const y=t=>rise*(t<=knee?t*.41:split+(1-split)*(t-knee)/(1-knee))
 /** @param {number} side @param {number} t */
 const edge=(side,t)=>f.p(side*(half-inset*t),y(t),-t*run)
 for(const [a,b] of [[0,knee],[knee,1]]){
  const A=edge(-1,a),B=edge(1,a),C=edge(1,b)
  if(b===1&&half===inset)f.b.tri(A,B,C,metal,M.METAL)
  else f.b.quad(A,B,C,edge(-1,b),metal,M.METAL)
  // One upstand per corner, shared by both planes.
  f.beam([a*inset-half,y(a)+.023,-a*run],[b*inset-half,y(b)+.023,-b*run],.051,.077,shade,M.METAL)
 }
 if(l!==2||!folds)return
 const n=Math.round(width/pitch)
 for(let i=1;i<n;i++){
  const x=width*i/n-half,stop=Math.min(1,(half-Math.abs(x)-.036)/inset)
  if(stop<.032)continue
  // Two faces leave a narrow highlight and a shaded return. The open
  // underside sits below the roof and needn't be sent to the renderer.
  for(const side of [-1,1]){
   /** @param {number} t @param {boolean} cap @returns {Point} */
   const p=(t,cap)=>f.p(x+(cap?0:side*.014),y(t)+(cap?.036:-.002),-t*run)
   for(const [a,b] of [[0,Math.min(stop,knee)],[knee,stop]]){
    if(b-a<.0001)continue
    const right=side>0
    f.b.quad(p(a,right),p(a,!right),p(b,!right),p(b,right),right?metal:shade,M.METAL)
   }
  }
 }
}

/** @typedef {[left:number,back:number,right:number,front:number,eave:number,ridge:number]} Hip */
/** @param {Frame} f @param {Detail} l @param {Hip} spec
 * @param {number} metal @param {number} soffit @param {number} [pitch]
 * @param {boolean} [folds] */
export function standingHip(f,l,[left,back,right,front,eave,ridge],metal,soffit,pitch=.448,folds=true){
 const x=(left+right)/2,z=(back+front)/2,w=right-left,d=front-back,r=Math.min(w,d)/2
 // The roof has an underside and a dark folded edge, visible from the sidewalk.
 f.box(x,eave-.099,z,w-.037,.163,d-.037,soffit,M.STUCCO,47)
 f.box(x,eave-.034,z,w,.068,d,tint(metal,.76),M.METAL,47)
 for(const s of [-1,1]){
  plane(f.sub(x,z+s*d/2,s>0?0:pi,eave),l,w,r,r,ridge-eave,metal,pitch,folds)
  plane(f.sub(x+s*w/2,z,-s*pi/2,eave),l,d,r,r,ridge-eave,metal,pitch,folds)
 }
 if(Math.abs(w-d)>.02)
  f.box(x,ridge+.012,z,Math.max(.117,w-d),.063,Math.max(.117,d-w),tint(metal,.89),M.METAL)
}
