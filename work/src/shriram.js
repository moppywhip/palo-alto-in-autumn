// @ts-check
import layout from '../geo/stanford/shriram-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {campusSeat} from './campusTables.js'
import {rng} from './palette.js'

const {frame:[x0,z0,c,s],height,terrace,promenade}=layout
const scale2=c*c+s*s,site='Shriram Center'

/** @param {number} x @param {number} z */
export function shriramArea(x,z){
 const a=(c*(x-x0)+s*(z-z0))/scale2
 if(a< -312||a> -234)return
 const b=(c*(z-z0)-s*(x-x0))/scale2
 if(a< -245.4&&b>182.5&&b<221.8)return site
 if(a> -241.5&&b>208&&b<222)return site
}

/** @param {import('./crowd.js').Crowd} crowd */
export function shriramVisitors(crowd){
 if(!connected)return
 const previous=crowd.r
 crowd.r=rng(471882)
 for(const {base,x,rows,spacing} of [terrace,promenade]){
  for(const [z,left,right] of rows){
   campusSeat(crowd,site,layout.frame,x,z-spacing/2,base,height,left,1)
   campusSeat(crowd,site,layout.frame,x,z+spacing/2,base,height,right,1)
  }
 }
 crowd.r=previous
}
