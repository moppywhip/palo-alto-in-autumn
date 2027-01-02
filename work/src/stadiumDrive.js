// @ts-check
/** @import {Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M} from './palette.js'
import {registerYard} from './stoops.js'
import {stadiumDrive} from '../geo/stadiumDrive.js'

// Metres along the front drive in stadiumFrame. Keep the paint, separator,
// parking and the route checks registered to the same two surveyed sections.
const [start,end]=stadiumDrive.axis
export const churchillCrossings=[-45.294,30.286]
export const laneAngle=Math.atan2(end[2]-start[2],end[0]-start[0])
/** @param {number} u @param {1|2|3} line */
function at(u,line){
 return start[line]+(u-start[0])*(end[line]-start[line])/(end[0]-start[0])
}
/** @param {number} u */
export const cycleCurb=u=>at(u,1)
/** @param {number} u */
export const driveCenter=u=>at(u,2)
/** @param {number} u */
export const parkingEdge=u=>at(u,3)

// The drop-off is a raised surface. Follow the skew of each city curb
// through the short asphalt apron into Churchill rather than leaving a
// full-height step where the two surveys meet.
const [[a,b],[c,d]]=stadiumDrive.mouth
const length=5.24
const dy=.127,grade=.123/length
const lip=(c-a)/(d-b)
const slope=-.0537

/** @param {number} x @param {number} z */
export function apronHeight(x,z){
 const u=(x-a-lip*(z-b))/(1-lip*slope)
 if(u<0||u>length||z<b+u*slope||z>d+u*slope)return null
 return dy-grade*u
}

/** @param {Placement} f @param {Obstacles} [nav] */
export function apron(f,nav){
 if(nav){
  registerYard(nav,f,[a,b+length*slope,c+length,d],apronHeight)
  return
 }
 if(!f.b)return
 const p=f.p(a,dy,b),q=f.p(c,dy,d),r=f.p(c+length,dy-grade*length,d+length*slope),
  s=f.p(a+length,dy-grade*length,b+length*slope)
 f.b.quad(p,q,r,s,0x797671,M.ROAD)
 f.b.quad(p,s,f.p(a+length,0,b+length*slope),f.p(a,0,b),0x5b5954,M.ROAD)
 f.b.quad(q,f.p(c,0,d),f.p(c+length,0,d+length*slope),r,0x5b5954,M.ROAD)
}
