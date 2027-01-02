// @ts-check
import layout from '../geo/stanford/packard-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {campusSeat,campusTables} from './campusTables.js'
import {rng} from './palette.js'

const {frame,wall,seats}=layout
const [x0,z0,c,s]=frame,scale2=c*c+s*s,site='Packard Electrical Engineering'

/** @param {number} x @param {number} z */
export function packardArea(x,z){
 const a=(c*(x-x0)+s*(z-z0))/scale2
 if(a< -134||a> -104.1)return
 const b=(c*(z-z0)-s*(x-x0))/scale2
 if(b<88.55||b>139.7)return
 if(b<=118.65||a<=-114.1)return site
}

/** @param {import('./crowd.js').Crowd} crowd */
export function packardVisitors(crowd){
 if(!connected)return
 const previous=crowd.r
 crowd.r=rng(350430)
 campusTables(crowd,layout,()=>site)
 const edge=wall.center+wall.depth/2-wall.inset
 for(const [x,style] of seats)campusSeat(crowd,site,frame,x,edge,wall.base,wall.height,style,Math.PI/2)
 crowd.r=previous
}
