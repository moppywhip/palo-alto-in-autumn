// @ts-check
import {inside} from './mesh.js'
// The municipal survey has street axes through several traffic filters.
// Keep the bike cuts and the physical end of each drive in the same frame.
/** @param {number} x @param {number} z */
export const terraceCorner=(x,z)=>x< -1153&&x>=-1971&&z>=2147&&z<2626
export const filters=[
 {street:'Cornell', x:-1215.77,z:2158.72,width:10.94,opening:4.3},
 {street:'Princeton', x:-1309.95,z:2165.72,width:11.24,opening:4.4},
 {street:'Columbia', x:-1780.64,z:2205.73,width:11.0,opening:4.54},
 {street:'Bowdoin', x:-1874.67,z:2215.55,width:9.51,opening:4.45},
 {street:'Amherst', x:-1968.77,z:2221.9,width:10.95,opening:4.33},
 {street:'Oberlin', x:-1372.44,z:2553.09,width:10.88,opening:4.4},
 {street:'Harvard', x:-1466.05,z:2568.64,width:10.68,opening:4.34},
 {street:'Hanover', x:-1559.65,z:2580.92,width:9.47,opening:4.54}
]
export const courts={x:-1636.96,z:2497.58,angle:-.0817,width:35.86,length:36.86}
export const play={x:-1650.41,z:2274.68,angle:-.084,width:21.72,length:11.25}
export const parkBounds=[
 {name:'Werry Park',ring:[-1634.55,2306.76,-1638.3,2266.89,-1721.07,2274.93,-1717.14,2314.61]},
 {name:'Weisshaar Park',ring:[-1705.51,2481.07,-1616.86,2470.82,-1610.67,2518.94,-1699.57,2529.51]}
]
/** @param {number} x @param {number} z */
export function dartmouthPark(x,z){
 if(x< -1722||x> -1610||z<2266||z>2530)return
 for(const park of parkBounds)if(inside(x,z,park.ring))return park.name
}
