// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Material,PlanPoint} from '../types/geometry.js' */
import {M} from './palette.js'

// Miter the curved cap and base so adjoining segments have no exposed ends.
/** @param {Frame} f @param {PlanPoint[]} chain @param {number} y
 * @param {number} Y @param {number} r @param {number} color @param {Material} [surface] */
export function masonry(f,chain,y,Y,r,color,surface=M.STUCCO){
 const n=chain.length-1
 const ends=chain.map(([a,b],i)=>{
  const [u,v]=chain[Math.max(0,i-1)],[s,d]=chain[Math.min(i+1,n)]
  const A=i?Math.atan2(b-v,a-u):Math.atan2(d-b,s-a)
  const B=i<n?Math.atan2(d-b,s-a):A
  const half=Math.atan2(Math.sin(B-A),Math.cos(B-A))/2
  const w=r/Math.cos(half),dx=-Math.sin(A+half)*w,dz=Math.cos(A+half)*w
  return {lo:f.p(a+dx,y,b+dz),hi:f.p(a+dx,Y,b+dz),
   back:f.p(a-dx,y,b-dz),top:f.p(a-dx,Y,b-dz)}
 })
 const b=f.b
 for(let i=0;i<n;i++){
  const p=ends[i],q=ends[i+1]
  b.quad(p.lo,q.lo,q.hi,p.hi,color,surface,null,null,[.737,.737,.97,.97])
  b.quad(q.back,p.back,p.top,q.top,color,surface)
  if(y>.2)b.quad(p.hi,q.hi,q.top,p.top,color,M.STONE)
 }
 const p=ends[0],q=ends[n]
 b.quad(p.back,p.lo,p.hi,p.top,color,surface)
 b.quad(q.lo,q.back,q.top,q.hi,color,surface)
}
