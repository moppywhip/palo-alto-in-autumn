// @ts-check
import layout from '../geo/stanford/huang-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {rng} from './palette.js'
import {campusTables,campusSeat} from './campusTables.js'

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
 const {front,inset,spacing,rise}=terraces
 // Sit on the upper edge with shoes on the tier immediately below it.
 for(const [i,[b,style]] of terraces.seats.entries()){
  const a=front+inset+i*spacing
  campusSeat(crowd,site,layout.frame,a,b,base+i*rise,rise,style,Math.PI)
 }
 crowd.r=previous
}
