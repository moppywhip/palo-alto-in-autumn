// @ts-check
/** @import {Vector, UV} from '../types/geometry.js' */
// Lights belong to an opening as a whole. Select a room at the centre
// of its sash, never by rounding a fragment's position on the wall.
// Keep the coordinate range below the moving hardware codes. Matching
// decoder in mac/Drapery.metal. The offset stores a room and two sizes
// (5 cm steps), leaving a full unit for the visible region of the pane.
/** @param {Vector} center @param {number} width @param {number} height @returns {[u:number,v:number]} */
export function sashOffset([x,y,z],width,height){
 const a=Math.floor(x*.236+.551),b=Math.floor(z*.236+.823),c=Math.floor((y+.519)*.307)
 let k=Math.imul(a,73856093)^Math.imul(b,19349663)^Math.imul(c,83492791)^0x72354f11
 k=Math.imul(k^(k>>>16),0x7feb352d)
 k=Math.imul(k^(k>>>15),0x846ca68b)
 k^=k>>>16
 /** @param {number} n @param {number} d */
 const code=(n,d)=>-2*(1+(n&7)*128+Math.max(1,Math.min(127,Math.round(Math.abs(d)*20+1e-8))))
 return [code(k,width),code(k>>>3,height)]
}
/** @param {Vector} center @param {number} w @param {number} h @param {UV|null} [uv] @returns {UV} */
export function paneCorners(center,w,h,uv){
 const [u,v]=sashOffset(center,w,h)
 if(uv&&uv[0]>=0&&uv[1]>=0&&uv[2]<=1&&uv[3]<=1&&uv[2]>=uv[0]&&uv[3]>=uv[1])
  return [u+uv[0],v+uv[1],u+uv[2],v+uv[3]]
 return [u,v,u+1,v+1]
}
