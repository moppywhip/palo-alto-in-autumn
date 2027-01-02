// @ts-check
import layout from '../geo/stanford/hewlett-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {campusSeat} from './campusTables.js'
import {rng} from './palette.js'

const {frame,base,height,wall,seats}=layout
const [x0,z0,c,s]=frame,scale2=c*c+s*s,site='Hewlett Teaching Center'

/** @param {number} x @param {number} z */
export function hewlettArea(x,z){
 const a=(c*(x-x0)+s*(z-z0))/scale2
 if(a< -94.2||a> -43.85)return
 const b=(c*(z-z0)-s*(x-x0))/scale2
 if(b<88.4||b>139.8)return
 if(a>=wall.start&&b<115)return site
 if(a< -67&&b<129&&Math.hypot(a+62.484,b-129.105)<32.9)return site
 if(b>=129&&a>=-92&&a<=-46)return site
}

/** @param {import('./crowd.js').Crowd} crowd */
export function hewlettVisitors(crowd){
 if(!connected)return
 const previous=crowd.r
 crowd.r=rng(370510)
 const edge=wall.center+wall.depth/2-wall.inset
 for(const [x,style] of seats)campusSeat(crowd,site,frame,x,edge,base,height,style,Math.PI/2)
 crowd.r=previous
}
