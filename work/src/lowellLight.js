// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M} from './palette.js'

const iron=0x373734
// Matching tapered, braced streetlights on the west side of Middlefield.
// The local +z axis points over the traffic lane.
/** @param {Frame} p @param {Detail} l */
export function middlefieldLight(p,l){
 const zinc=0xaaa69a,base=0x74726d
 p.box(0,.114,0,.581,.062,1.084,0xb7ac99,M.CONCRETE,31)
 p.pole(0,0,.138,.071,.186,base,M.METAL,.179,8)
 p.pole(0,0,.189,.098,.161,base,M.METAL,.114,8)
 p.pole(0,0,.284,6.545,.109,zinc,M.METAL,.073,10)
 p.pipe([0,6.608,0],[0,7.441,.991],.051,zinc,M.METAL,.046,7)
 p.pipe([0,5.815,0],[0,7.419,.993],.035,zinc,M.METAL,.028,6)
 p.pipe([0,7.428,.988],[0,7.966,1.976],.046,zinc,M.METAL,.041,7)
 p.pipe([0,7.961,1.951],[0,8.122,3.166],.042,zinc,M.METAL,.04,7)
 p.box(0,8.121,3.193,.293,.12,.591,base,M.METAL,31)
 p.box(0,8.044,3.241,.245,.064,.404,0xd0cbac,M.MATTE,47)
 if(l){
  for(const x of [-.099,.099])for(const z of [-.111,.111])
   p.pole(x,z,.156,.111,.024,iron,M.METAL,.022,6)
  p.pole(0,0,.794,.227,.111,base,M.METAL,.11,8,false)
  p.pole(0,0,5.754,.122,.095,base,M.METAL,.094,9,false)
  p.pipe([0,6.778,.202],[0,6.381,.353],.021,zinc,M.METAL,.021,6)
 }
}
