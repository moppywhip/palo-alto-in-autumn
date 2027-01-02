// @ts-check
// The rendered nosing and the walking surface share the same tread line.
/** @import {Placement} from '../types/geometry.js' */
/** @import {HomePlan} from '../types/homes.js' */
/** @import {Obstacles} from './obstacles.js' */
import {index} from './obstacles.js'

export const overhang=.087
/** @param {number} base @param {number} n @param {number} [lower] */
export function stairRise(base,n,lower=.136){return (base-lower)/n}

/** @typedef {(x:number,z:number)=>number|null} Floor */
/**
 * Only a few homes have a measured change of grade between wall and walk.
 * Register those surfaces in the same spatial cells as the stoop itself.
 * @param {Obstacles} nav @param {Placement} f
 * @param {[number,number,number,number]} bounds @param {Floor} grade
 */
export function registerYard(nav,f,[left,back,right,front],grade){
 if(!('stoops' in nav)||!(nav.stoops instanceof Map))return
 const [x,,z]=f.p((left+right)/2,0,(front+back)/2)
 const r=Math.hypot(right-left,front-back)*.5
 /** @type {Floor} */
 function sample(x,z){
  const dx=x-f.x,dz=z-f.z
  const a=dx*f.u+dz*f.v,b=dz*f.u-dx*f.v
  if(a<left||a>right||b<back||b>front)return null
  return grade(a,b)
 }
 index(nav.stoops,x-r,z-r,x+r,z+r,sample)
}
/**
 * f is the front of the landing. The steps lead away from the wall
 * and the paved landing runs back to the doorway. Side walls prevent
 * a walker stepping straight from the lawn to the top of the flight.
 * @param {Map<number,Floor[]>} cells @param {Obstacles} nav
 * @param {Placement} f @param {HomePlan} o
 */
export function registerStoop(cells,nav,f,o){
 const {step:[x,w,n,t],base,landing=0}=o
 const q=f.sub(x,overhang),rise=stairRise(base,n,o.stepBase)
 const depth=landing+overhang,front=t*n+.024
 const path=q.sub(0,(front-depth)*.5)
 const r=Math.hypot(front+depth,w)*.5
 for(const sign of [-1,1]){
  const [X,,Z]=q.p(sign*w*.5,0,-depth)
  const [u,,v]=q.p(sign*w*.5,0,front-.063)
  nav.wall(X,Z,u,v,.025)
 }
 /** @type {Floor} */
 function grade(x,z){
  const dx=x-q.x,dz=z-q.z
  if(Math.abs(dx*q.u+dz*q.v)>w*.5)return null
  const d=dz*q.u-dx*q.v
  if(d>front||d< -depth)return null
  const i=Math.max(0,Math.floor((d-.024)/t))
  return base+.007-Math.min(n-1,i)*rise
 }
 index(cells,path.x-r,path.z-r,path.x+r,path.z+r,grade)
}
