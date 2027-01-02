// @ts-check
import {campusTables} from './campusTables.js'
import layout from '../geo/stanford/coda-seats.json' with {type:'json'}
import {connected} from './campusBoundary.js'
import {atan2,pi,rng} from './palette.js'
import {browsing,talk} from './pose.js'

const {frame:[x0,z0,c,s],base}=layout
const angle=atan2(s,c),scale2=c*c+s*s
const cafe='Voyager Craft Coffee',court='CoDa'

// The campus survey includes a small horizontal scale factor. Keep it in
// the point transform and remove it from the direction of the chair.
/** @param {number} x @param {number} z @param {number} y */
export function codaArea(x,z,y){
 if(Math.abs(x-x0)>46||Math.abs(z-z0)>34)return
 const a=(c*(x-x0)+s*(z-z0))/scale2,b=(c*(z-z0)-s*(x-x0))/scale2
 if(b> -14.713&&b< -1.902){
  if(a> -10.66&&a<3.352)return 'The Hive'
  if(a> -22.1&&a<=-10.66)return y<7.68?cafe:court
 }
 if(b> -33.1&&b<=-14.713&&a> -11.8&&a<5.3||
    b>=-1.902&&b<15.1&&a> -13.2&&a<5.3||
    b>=15.1&&b<29&&a> -10.73&&a< -6.62)return court
}

/** @param {import('./crowd.js').Crowd} crowd */
export function codaVisitors(crowd){
 if(!connected)return
 const previous=crowd.r
 crowd.r=rng(389025)
 campusTables(crowd,layout,t=>t<2?cafe:court)
 // Reuse the seven-tap register pose. The local fingertip reaches
 // .473 m forward at the mean key height of 1.08 m before scaling.
 const till=layout.register,scale=till.y/1.08
 const u=till.x-.4755*scale,v=till.z+.13*scale
 crowd.static.push({...crowd.design(browsing,50),x:x0+c*u-s*v,z:z0+s*u+c*v,y:base,
  a:angle,c:0xf0e9d7,s:scale,support:{raise:0,foot:0,station:50}})
 const a=-18.133,b=till.z+.173
 crowd.static.push({...crowd.design(talk,22),x:x0+c*a-s*b,z:z0+s*a+c*b,y:base,
  a:angle+pi+.04,c:0x7a352a})
 crowd.r=previous
}
