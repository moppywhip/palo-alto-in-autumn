// @ts-check
import layout from '../geo/stanford/sequoia-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {campusBenches} from './campusTables.js'
import {rng} from './palette.js'

const [x0,z0,c,s]=layout.frame
const scale2=c*c+s*s,site='Sequoia Hall'

/** @param {number} x @param {number} z */
export function sequoiaArea(x,z){
 const a=(c*(x-x0)+s*(z-z0))/scale2
 if(a< -36||a>18)return
 const b=(c*(z-z0)-s*(x-x0))/scale2
 if(a>=5&&b>=94&&b<=109)return site
 if(a<=-3&&b>=116&&b<=132)return 'Jacaranda Courtyard'
 if(a>=1.8&&b>109&&b<=139.1)return site
}

/** @param {import('./crowd.js').Crowd} crowd */
export function sequoiaVisitors(crowd){
 if(!connected)return
 const previous=crowd.r
 crowd.r=rng(390581)
 campusBenches(crowd,site,layout)
 crowd.r=previous
}
