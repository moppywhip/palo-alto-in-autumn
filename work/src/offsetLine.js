// @ts-check
// Points are in horizontal (x,z) coordinates, measured in metres.
// Repeat the first point at the end to close a ring. A positive offset
// moves to the left of each directed segment, into a CCW footprint.
const {hypot,max}=Math
/** @typedef {readonly number[]} Point */

// Offsets share a miter at every joint, including joined curves.
/**
 * @param {readonly Point[]} p
 * @param {number | ((point: Point, index: number) => number)} offset
 * @returns {number[][]}
 */
export function inset(p,offset){
 /** @param {Point} a @param {Point} b */
 const unit=(a,b)=>{
  const x=b[0]-a[0],z=b[1]-a[1],l=hypot(x,z)||1
  return [-z/l,x/l]
 }
 const end=p.length-1,closed=p[0][0]===p[end][0]&&p[0][1]===p[end][1]
 return p.map((pt,i)=>{
  const a=i?unit(p[i-1],pt):closed?unit(p[end-1],pt):unit(pt,p[1])
  const c=i<end?unit(pt,p[i+1]):closed?unit(pt,p[1]):a
  const t=(typeof offset==='function'?offset(pt,i):offset)/max(.18,1+a[0]*c[0]+a[1]*c[1])
  return [pt[0]+t*(a[0]+c[0]),pt[1]+t*(a[1]+c[1])]
 })
}
