// @ts-check
import layout from '../geo/stanford/spilker-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {campusSeat} from './campusTables.js'
import {rng} from './palette.js'

const {frame,oak,base,height,spacing}=layout
const [x0,z0,c,s]=frame,scale2=c*c+s*s,site='Spilker Engineering'

/** @param {number} x @param {number} z */
export function spilkerArea(x,z){
 const a=(c*(x-x0)+s*(z-z0))/scale2
 if(a< -195.6||a> -116.4)return
 const b=(c*(z-z0)-s*(x-x0))/scale2
 if(b<181.75||b>211.5)return
 if(b<=193.25||(b<=209.7&&a> -189&&a< -133)||Math.abs(a+142)<2.1)return site
}

/** @param {import('./crowd.js').Crowd} crowd */
export function spilkerVisitors(crowd){
 if(!connected)return
 const previous=crowd.r
 crowd.r=rng(348185)
 for(const [x,z,heading,left,right] of layout.benches){
  const a=Math.sin(heading)*spacing/2,b=Math.cos(heading)*spacing/2
  campusSeat(crowd,site,frame,x+a,z-b,base,height,left,heading)
  campusSeat(crowd,site,frame,x-a,z+b,base,height,right,heading)
 }
 for(const [theta,floor,style] of oak.seats){
  const a=oak.x+oak.radius*Math.cos(theta),b=oak.z+oak.radius*Math.sin(theta)
  campusSeat(crowd,site,frame,a,b,floor,oak.height,style,theta+Math.PI)
 }
 crowd.r=previous
}
