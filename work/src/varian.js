// @ts-check
import layout from '../geo/stanford/varian-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {rng} from './palette.js'
import {campusTables} from './campusTables.js'

const [x0,z0,c,s]=layout.frame
const scale2=c*c+s*s,site='Varian courtyard'

/** @param {number} x @param {number} z */
export function varianArea(x,z){
 const a=(c*(x-x0)+s*(z-z0))/scale2
 if(a< -32.4||a>14.5)return
 const b=(c*(z-z0)-s*(x-x0))/scale2
 if(a<=13.4&&b>=175.8&&b<=190.2)return site
 if(a>=8.4&&b>=154&&b<175.8)return site
}

/** @param {import('./crowd.js').Crowd} crowd */
export function varianVisitors(crowd){
 if(!connected)return
 const previous=crowd.r
 crowd.r=rng(382470)
 campusTables(crowd,layout,()=>site)
 crowd.r=previous
}
