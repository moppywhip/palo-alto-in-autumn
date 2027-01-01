// The field survey is in the same frame as Ash Street. Use a common
// origin across the four pieces of turf so a line never jumps at a seam.
// Mayfield.metal projects the white and gold inlays in these coordinates.
import {ash} from './calAshPlan.js'
import {M,pi} from './palette.js'
import {bounds} from './mesh.js'
import {ring,square} from './willowApproachCraft.js'

export const turf=.154,walk=.163,tilt=.0024
export const pitches=[
 {u:-296.26,v:246.23,r:50.236,s:31.944},
 {u:-301.045,v:333.763,r:45.66,s:27.37}
]
// The narrow link runs down the west side of the building. It opens
// out into the warm-up area, then rejoins the smaller south field.
const strips=[
 [-350.08,-243.068,212.861,280.995],
 [-350.08,-296.605,280.995,300.61],
 [-350.08,-252.353,300.61,303.187],
 [-350.08,-246.962,303.187,364.926]
]
export const fieldFootprint=bounds(strips.flatMap(([x,X,z,Z])=>ring(ash(null),square((x+X)/2,(z+Z)/2,X-x,Z-z))))
export function fieldLevel(x,z){
 for(const [u,U,v,V] of strips)if(x>=u&&x<=U&&z>=v&&z<=V)return turf
 return null
}
const margin=0x5f8748
function field(b,r){
 const f=ash(b),{u,v}=pitches[0],[x,X,z,Z]=r
 f.flat((x+X)/2,turf,(z+Z)/2,X-x,Z-z,margin,M.MAYFIELD,[x-u,Z-v,X-u,z-v])
}
export function addTurf(insert){
 const f=ash(null)
 // Align vertices across all adjoining strips, including where a
 // shorter boundary ends against a longer one at the warm-up area.
 const cuts=[-350.08,-323.308,-296.605,-272.013,-252.353,-246.962,-243.068]
 for(const [x,X,z,Z]of strips){
  const rows=Math.ceil((Z-z)/29),d=(Z-z)/rows
  for(let j=0;j<rows;j++)for(let i=1;i<cuts.length;i++){
   const u=cuts[i-1],U=cuts[i],v=z+j*d
   if(u<x||U>X)continue
   const q=f.sub((u+U)/2,v+d/2)
   insert(q.x,q.z,field,[u,U,v,v+d],Math.hypot(U-u,d)*.5)
  }
 }
}
// Paper view uses the playable outlines and the same entrances. Keep the
// four extra sets of small-sided lines off the reduced map for legibility.
export function fieldMap(ctx,poly){
 const f=ash(null)
 ctx.save()
 ctx.fillStyle='#90b797'
 for(const [x,X,z,Z]of strips){
  ctx.beginPath()
  poly(ring(f,square((x+X)/2,(z+Z)/2,X-x,Z-z)))
  ctx.fill()
 }
 ctx.strokeStyle='#dce6c6'
 ctx.lineWidth=.966
 for(const {u,v,r,s}of pitches){
  const q=f.sub(u,v,tilt)
  ctx.beginPath()
  poly(ring(q,square(0,0,r*2,s*2)))
  for(const end of [-1,1])poly(ring(q,square(end*(r-8.21),0,16.42,40.14)))
  const a=q.sub(0,-s),b=q.sub(0,s)
  ctx.moveTo(a.x,a.z);ctx.lineTo(b.x,b.z)
  ctx.moveTo(q.x+9.144,q.z);ctx.arc(q.x,q.z,9.144,0,pi*2)
  ctx.stroke()
 }
 ctx.restore()
}
