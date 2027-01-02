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
 * @param {number} metal @param {number} pitch @param {boolean} folds
 * @param {boolean} [kick] Whether to flare the toe of each seam. */
function plane(f,l,width,run,inset,rise,metal,pitch,folds,kick=true){
 const half=width/2,knee=Math.min(.412/run,.29)
 const split=knee*.41,shade=tint(metal,.817)
 /** @param {number} t */
 const y=t=>rise*(!kick?t:t<=knee?t*.41:split+(1-split)*(t-knee)/(1-knee))
 /** @param {number} side @param {number} t */
 const edge=(side,t)=>f.p(side*(half-inset*t),y(t),-t*run)
 for(const [a,end] of kick?[[0,knee],[knee,1]]:[[0,1]]){
  const A=edge(-1,a),B=edge(1,a),C=edge(1,end)
  if(end===1&&half===inset)f.b.tri(A,B,C,metal,M.METAL)
  else f.b.quad(A,B,C,edge(-1,end),metal,M.METAL)
  // One upstand per corner, shared by both planes.
  if(inset)f.beam([a*inset-half,y(a)+.023,-a*run],[end*inset-half,y(end)+.023,-end*run],.051,.077,shade,M.METAL)
 }
 if(l!==2||!folds)return
 const n=Math.round(width/pitch)
 for(let i=1;i<n;i++){
  const x=width*i/n-half,stop=inset?Math.min(1,(half-Math.abs(x)-.036)/inset):1
  if(stop<.032)continue
  // Two faces leave a narrow highlight and a shaded return. The open
  // underside sits below the roof and needn't be sent to the renderer.
  for(const side of [-1,1]){
   /** @param {number} t @param {boolean} cap @returns {Point} */
   const p=(t,cap)=>f.p(x+(cap?0:side*.014),y(t)+(cap?.036:-.002),-t*run)
   for(const [a,b] of kick?[[0,Math.min(stop,knee)],[knee,stop]]:[[0,stop]]){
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
 * @param {boolean} [folds] @param {boolean} [kick] */
export function standingHip(f,l,[left,back,right,front,eave,ridge],metal,soffit,pitch=.448,folds=true,kick=true){
 const x=(left+right)/2,z=(back+front)/2,w=right-left,d=front-back,r=Math.min(w,d)/2
 // The roof has an underside and a dark folded edge, visible from the sidewalk.
 f.box(x,eave-.099,z,w-.037,.163,d-.037,soffit,M.STUCCO,47)
 f.box(x,eave-.034,z,w,.068,d,tint(metal,.76),M.METAL,47)
 for(const s of [-1,1]){
  plane(f.sub(x,z+s*d/2,s>0?0:pi,eave),l,w,r,r,ridge-eave,metal,pitch,folds,kick)
  plane(f.sub(x+s*w/2,z,-s*pi/2,eave),l,d,r,r,ridge-eave,metal,pitch,folds,kick)
 }
 if(Math.abs(w-d)>.02)
  f.box(x,ridge+.012,z,Math.max(.117,w-d),.063,Math.max(.117,d-w),tint(metal,.89),M.METAL)
}

/** A pair of straight pitches. The front is at z=0 and the rear is at
 * negative depth. The lined underside is visible on porch and patio roofs.
 * @param {Frame} f @param {Detail} l @param {number} width
 * @param {number} depth @param {number} eave @param {number} ridge
 * @param {number} metal @param {number} soffit @param {number} [pitch] */
export function standingGable(f,l,width,depth,eave,ridge,metal,soffit,pitch=.436){
 const r=width/2
 for(const s of [-1,1]){
  plane(f.sub(s*r,-depth/2,-s*pi/2,eave),l,depth,r,0,ridge-eave,metal,pitch,true,false)
  const g=s>0?f:f.sub(0,-depth,pi)
  g.b.quad(g.p(0,ridge-.117,-depth),g.p(r,eave-.117,-depth),g.p(r,eave-.117,0),
   g.p(0,ridge-.117,0),soffit,M.PLANK)
  f.box(s*r,eave-.065,-depth/2,.099,.152,depth,metal,M.METAL)
  for(const z of [0,-depth])
   f.beam([0,ridge-.063,z],[s*r,eave-.063,z],.16,.085,metal,M.METAL)
 }
 f.box(0,ridge+.016,-depth/2,.123,.068,depth+.046,tint(metal,.811),M.METAL)
}
