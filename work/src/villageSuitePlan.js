// Door locations and navigable parts of the Encina shops, measured along
// the face of the arcade. Local z is negative past the front window.
import {village,arcadeGrade,villageLocal,villageWalls,villagePolygon} from './villagePlan.js'
import {swingPair} from './doors.js'

export const showFloor=arcadeGrade+.012
export const greenRow={
 name:'GreenRow',lo:40.7,hi:53.4,depth:13.62,offset:0,opening:1.862,recess:.865,
 pieces:[
  // The front sitting room looks along the windows, toward the central aisle.
  ['swatches',-5.997,-2.879,.674,5.304],
  ['berry',-4.668,-2.83,1.931,3.085],
  ['coffee',-3.077,-2.302,.738,1.206],
  ['side',-3.318,-3.548,.439,.441],
  ['corner',-5.079,-.681,1.067,1.01],
  ['floral',-3.561,-.704,1.917,1.031],
  ['slipper',-2.084,-4.291,1.191,1.17],
  ['china',-6.024,-7.075,.63,3.111],
  ['oak',-4.045,-6.941,2.376,2.251],
  ['wall',-6.009,-11.016,.657,4.857],
  ['lamps',-3.639,-10.988,2.826,1.537],
  ['desk',-3.055,-13.193,4.463,.793],
  ['cabinet',5.982,-3.495,.705,6.602],
  ['vine',3.517,-.807,3.531,1.143],
  ['daybed',3.112,-3.657,2.632,1.292],
  ['vase',3.159,-6.691,2.527,1.211],
  ['pantry',5.984,-10.113,.7,6.177],
  ['linens',3.571,-10.654,3.142,2.584],
  ['weave',2.809,-13.24,4.934,.657],
  ['mats',-.335,-8.342,.99,2.676]
 ]
}
export const suites=[greenRow]
export const suiteCenter=s=>(s.lo+s.hi)*.5
export const suiteFront=(b,s)=>village(b,showFloor).sub(suiteCenter(s),-3.74)
export function suiteGrid(s){
 const f=suiteFront(null,s)
 const {x,z}=f.sub(s.offset,1.499)
 const n=Math.ceil(Math.hypot((s.hi-s.lo)/2+Math.abs(s.offset),s.depth+1.499)*8)+4
 return [x-n/8,z-n/8,2*n+1,2*n+1,n,n]
}
export function withinSuite(s,x,z){
 const [u,v]=villageLocal(x,z)
 return u>s.lo&&u<s.hi&&v< -3.74&&v> -3.74-s.depth
}
export function encinaSuiteWalls(g){
 const [x,z,X,Z,...rear]=villageWalls[1],p=[x,z]
 for(const s of suites){
  // Keep the side and rear shells continuous for both collision and room labels.
  p.push(s.lo,z,s.lo,z-s.depth,s.hi,z-s.depth,s.hi,z)
  const f=suiteFront(null,s),r=s.opening/2,h=(s.hi-s.lo)/2
  for(const k of [-1,1]){
   const edge=s.offset+k*r
   g.rect(f,(k*h+edge)*.5,-.092,h-k*edge,.318,.033)
   g.rect(f,edge,-s.recess*.5,.14,s.recess+.054,.045)
  }
  swingPair(f.sub(s.offset,-s.recess),0,g,s.opening)
  for(let [,a,b,w,d]of s.pieces)g.rect(f,a,b,w,d,.047)
 }
 g.poly(villagePolygon([...p,X,Z,...rear]),.106)
}
