// @ts-check
/** @import {SeatRegistry} from '../types/seating.js' */
import layout from '../geo/stanford/huang-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {atan2,cos,sin,pi,rng} from './palette.js'
import {seated} from './pose.js'
import {campusTables} from './campusTables.js'

const {frame:[x0,z0,c,s],base,terraces}=layout
const scale2=c*c+s*s,site='Huang Engineering Center'

/** @param {number} x @param {number} z */
export function huangArea(x,z){
 // Only label the sunken court, stair and terraces. The next building
 // across the upper path belongs to another part of the quad.
 const a=(c*(x-x0)+s*(z-z0))/scale2
 if(a< -148||a> -105)return
 const b=(c*(z-z0)-s*(x-x0))/scale2
 if(a<terraces.front?b>230&&b<264.5:b>235.4&&b<251.2)return site
}

/** @param {import('./crowd.js').Crowd} crowd */
export function huangVisitors(crowd){
 if(!connected)return
 const previous=crowd.r
 crowd.r=rng(473110)
 campusTables(crowd,layout,()=>site)
 /** @type {SeatRegistry} */
 const nav=crowd.nav
 const seats=nav.seatRows??=[]
 const {front,inset,spacing,rise}=terraces
 const center=atan2(s,c)+pi,u=cos(center),v=sin(center)
 // Sit on the upper edge with shoes on the tier immediately below it.
 for(const [i,[b,style]] of terraces.seats.entries()){
  const a=front+inset+i*spacing
  const x=x0+c*a-s*b,z=z0+s*a+c*b,y=base+i*rise
  if(style){
   const student=crowd.design(seated,style)
   const support={raise:rise/student.s-.465,foot:0,bench:true}
   crowd.static.push({...student,x,z,y,a:center,support})
  }else{
   seats.push({site,x,z,base:y,center,u,v,layer:0,side:1,raise:rise-.465,survey:true})
  }
 }
 crowd.r=previous
}
