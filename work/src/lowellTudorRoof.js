// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
// The two ridges behind the entry are parallel, with a step back
// between the peaks. Heights follow the 2022 surface grid and the
// corresponding 2020 classified points, in metres above Lowell.
import {M,pi,cos,sin} from './palette.js'
import {facet} from './willowApproachCraft.js'
import {slate,cream,render,trim,axis,spring, archR} from './lowellTudorPlan.js'

const soffit=0xd8cbb4,wood=0x574735,metal=0x796c5d
/**
 * A rectangular shingled facet with independently hidden flashing where
 * an eave butts up against another wall.
 * @param {Frame} f @param {Detail} l
 * @param {number} a @param {number} b
 * @param {number} u @param {number} w @param {number} U @param {number} W
 */
function pitch(f,l,a,b,u,w,U,W,near=true,far=true,eave=false){
 /** @param {number} _ @param {number} z */
 const H=(_,z)=>U+(z-u)*(W-U)/(w-u)
 facet(f,[a,u,a,w,b,w,b,u],H,slate,M.ROOF,.096,soffit)
 for(const x of [a,b]){
  if(x===a?!near:!far)continue
  const lip=U<W?.007:0
  f.beam([x,U-.088,u],[x,W-.088,w],.169,(eave?.09:.104)+lip,cream,M.PLANK)
  if(l)f.beam([x,U-.013,u],[x,W-.013,w],.044,(eave?.143:.128)+lip,trim,M.METAL)
 }
 if(eave){
  const edge=W<U?w:u,y=Math.min(U,W),d=W<U?1:-1
  f.box((a+b)/2,y-.084,edge,b-a,.169,.06,cream,M.PLANK,51)
  if(l)f.box((a+b)/2,y-.045,edge+.074*d,b-a+.032,.099,.112,metal,M.METAL)
 }
}
/** @param {Frame} f @param {Detail} l @param {number} x @param {number} X @param {number} z @param {number} h */
function edge(f,l,x,X,z,h){
 f.pipe([x-.027,h+.011,z],[X+.021,h+.011,z],.056,wood,M.ROOF,.054,l?8:5)
}
/**
 * @param {Frame} f @param {number} left @param {number} right @param {number} x
 * @param {number} z @param {number} t @param {number} y @param {number} U @param {number} p
 */
function end(f,left,right,x,z,t,y,U,p,c=render){
 /** @param {number} h @param {number} v */
 const pt=(h,v)=>f.p(v,h,z)
 f.b.quad(pt(y,left),pt(y,right),pt(U,right),pt(t,left),c,M.STUCCO)
 f.b.tri(pt(t,left),pt(U,right),pt(p,x),c,M.STUCCO)
}
/** @param {Frame} f @param {Detail} l */
function twin(f,l){
 // The stepped gables have separate ridges and a narrow valley.
 // Local x runs from the street toward the courtyard in this frame.
 const q=f.sub(0,0,-pi*.5)
 pitch(q,l,-1.187,6.247,8.898,12.982,2.714,7.851,true,false)
 pitch(q,l,-1.187,6.247,12.982,13.903,7.851,7.021,true,false)
 pitch(q,l,-1.187,6.247,13.903,14.882,7.021,7.921,false,false)
 pitch(q,l,-2.627,-1.187,10.252,14.882,2.512,7.921,true,false,true)
 pitch(q,l,-2.627,6.247,14.882,18.388,7.921,4.129,true,false,true)
 edge(q,l,-1.211,6.259,12.982,7.851)
 edge(q,l,-2.646,6.263,14.882,7.921)
 end(f,9.017,13.897,12.982,1.054,2.789,.047,6.928,7.817)
 entranceWall(f,l)
 // The return on the porch side is in full view along the driveway.
 f.b.quad(f.p(10.326,.051,1.047),f.p(10.326,.051,2.508),f.p(10.326,2.548,2.508),f.p(10.326,2.548,1.047),render,M.STUCCO)
 // Side elevations sit just inside the flashing at the eaves.
 f.box(14.285,1.309,.027,7.92,2.531,4.936,render,M.STUCCO,2)
 f.box(14.031,2.098,-.868,8.428,4.19,6.754,render,M.STUCCO,4)
 f.box(10.074,1.828,-3.579,.526,3.578,5.071,render,M.STUCCO,8)
 f.b.quad(f.p(13.897,6.928,1.056),f.p(14.882,7.833,1.056),f.p(14.882,.051,1.056),f.p(13.897,.051,1.056),render,M.STUCCO)
}
/** @param {Frame} f @param {Detail} l */
function laneWing(f,l){
 // A shallow shed roof on the lawn side runs under the two steep
 // north pitches. The front wall of the long wing sits above the walk.
 pitch(f,l,3.249,12.182,-3.482,-1.319,5.938,6.701,true,false,true)
 pitch(f,l,3.249,12.182,-1.319,1.568,6.701,2.982,true,false,true)
 edge(f,l,3.261,12.108,-1.319,6.701)
 const side=f.sub(3.391,0,pi*.5)
 end(side,-3.365,1.452,-1.319,0,5.924,.019,3.079,6.675)
 f.box(7.089,1.542,-.889,7.396,3.073,4.682,render,M.STUCCO,3)
 f.box(7.463,2.915,-3.296,8.157,5.773,.273,render,M.STUCCO,4)
 f.box(6.438,2.954,-3.279,6.094,5.898,.171,render,M.STUCCO,7)
 if(l)f.box(7.201,5.954,-3.367,1.053,.244,.488,cream,M.STUCCO,31)
 f.box(7.201,6.176,-3.366,1.134,.236,.54,trim,M.STUCCO,31)
}
/** @param {Frame} f @param {Detail} l */
function outer(f,l){
 pitch(f,l,9.648,19.657,-9.352,-6.289,5.172,7.933,true,true,true)
 pitch(f,l,9.648,19.657,-6.289,-3.231,7.933,4.895,false,true,true)
 edge(f,l,9.666,19.615,-6.289,7.933)
 end(f.sub(19.471,0,-pi*.5),3.389,9.223,6.289,0,4.971,0,5.221,7.897)
 end(f.sub(9.821,0,pi*.5),-9.223,-3.389,-6.289,0,5.218,0,4.993,7.897)
 f.box(14.647,2.648,-9.071,9.666,5.221,.216,render,M.STUCCO,15)
 f.box(14.749,2.488,-3.456,9.434,4.917,.129,render,M.STUCCO,15)
}
/** @param {Frame} f @param {Detail} l */
function rear(f,l){
 // The courtyard connector falls west towards the beds. On the
 // opposite side the eave is a little over one metre higher.
 const q=f.sub(0,0,-pi*.5)
 pitch(q,l,8.787,22.066,15.573,19.426,3.317,4.106,true,true,true)
 f.box(17.494,1.644,-15.513,3.652,3.264,12.891,render,M.STUCCO,10)
 f.box(18.935,2.039,-15.54,.769,4.052,12.907,render,M.STUCCO,4)
 for(const z of [-9.133,-21.884]){
  f.b.quad(f.p(15.643,2.624,z),f.p(19.322,2.624,z),f.p(19.322,4.042,z),f.p(15.643,3.22,z),render,M.STUCCO)
 }
 // Steep far gable, beyond the single-storey gallery.
 pitch(f,l,13.452,19.581,-26.782,-24.581,3.514,6.331,true,true,true)
 pitch(f,l,13.452,19.581,-24.581,-21.702,6.331,2.707,true,true,true)
 edge(f,l,13.445,19.586,-24.581,6.331)
 end(f.sub(13.581,0,pi*.5),-26.623,-21.831,-24.581,0,3.631,0,2.811,6.251)
 end(f.sub(19.457,0,-pi*.5),21.831,26.623,24.581,0,2.813,0,3.631,6.253)
 f.box(16.516,1.398,-21.937,5.864,2.79,.222,render,M.STUCCO,1)
 f.box(16.518,1.818,-26.526,5.869,3.616,.202,render,M.STUCCO,2)
}
/** @param {Frame} f @param {Detail} l */
export function roof(f,l){
 twin(f,l)
 laneWing(f,l)
 outer(f,l)
 rear(f,l)
}
/** @param {Frame} f @param {Detail} l */
function entranceWall(f,l){
 const left=10.326,right=18.245,z=2.507,n=l===2?20:12
 /** @param {number} x */
 const top=x=>2.548+(4.227-2.548)*(x-left)/(right-left)
 /** @param {number} x */
 const cap=x=>f.p(x,top(x),z)
 f.b.tri(cap(left),cap(right),f.p(14.882,7.867,z),render,M.STUCCO)
 // A real recess behind the plaster reveals the thickness of the wall
 // along the spring line. The same arc fits the inset wooden door.
 for(const [a,b]of [[left,axis-archR],[axis+archR,right]]){
  f.b.quad(f.p(a,.043,z),f.p(b,.043,z),cap(b),cap(a),render,M.STUCCO)
 }
 for(const s of [-1,1]){
  const x=axis+s*archR
  f.b.quad(f.p(x,.04,z),f.p(x,.04,1.898),f.p(x,spring,1.898),f.p(x,spring,z),0xb5aa92,M.STUCCO)
 }
 for(let j=0;j<n;j++){
  const r=j*pi/n,t=(j+1)*pi/n,a=axis-archR*cos(r),b=axis-archR*cos(t)
  const U=spring+archR*sin(r),V=spring+archR*sin(t)
  const A=f.p(a,U,z),B=f.p(b,V,z)
  f.b.quad(A,B,cap(b),cap(a),render,M.STUCCO)
  f.b.quad(f.p(a,U,1.887),f.p(b,V,1.887),B,A,0x9c917c,M.STUCCO)
 }
}
