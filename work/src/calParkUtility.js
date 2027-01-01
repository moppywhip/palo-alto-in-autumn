// @ts-check
// The block on Park has a pair of long down guys beside the hedge.
// Carry the lines across College to the second crossarm. Both ends use
// the same detail level as the run so the paint and silhouette agree.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement,Point} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M} from './palette.js'
import {conductor} from './caltrainMasts.js'
import {wall} from './calAshPlan.js'

const iron=0x585551,zinc=0x908f88,insulator=0x5f5042,black=0x3e3b37
const a=320.144,b=-150.429,c=322.274,d=-199.041
const taps=[-1.173,-.457,1.176]
const ends=[[321.272,-163.916,10.512],[321.023,-161.539,7.638]]

/** @param {Frame} f @param {Detail} l @param {number} rise */
function upright(f,l,rise){
 f.pole(0,0,.073,11.322+rise,.187,0x675143,M.BARK,.116,12)
 const top=11.06+rise
 f.box(0,top-.151,0,2.794,.178,.197,0x776049,M.PLANK)
 for(const x of taps){
  f.pole(x,0,top-.069,.319,.059,insulator,M.GLAZE,.067,8)
  if(l)for(const v of [0,.089,.179])f.pole(x,0,top+v,.052,.098,insulator,M.GLAZE,.078,9)
 }
 for(const sign of [-1,1]){
  f.pipe([0,top-.902,.053],[sign*.894,top-.139,.059],.028,iron,M.IRON)
  f.pipe([0,top-.903,-.055],[sign*.898,top-.141,-.053],.028,iron,M.IRON)
 }
 f.box(0,7.526+rise,0,.705,.144,.119,0x765a41,M.PLANK)
 for(const x of [-.27,.27])f.pole(x,0,7.553+rise,.207,.083,iron,M.GLAZE,.081,7)
 if(!l)return
 for(const z of [-.082,.038,.13]){
  const x=z>.071?.15:.18
  f.pipe([x,.128,z],[x,5.771+rise,z],.039,z<.01?iron:zinc,M.METAL,.038,7)
 }
 f.box(.187,6.239+rise,.103,.236,.991,.348,zinc,M.METAL)
 f.box(.319,6.388+rise,.101,.032,.541,.259,iron,M.METAL)
 for(const y of [.523,1.372,2.821,3.483,4.367,5.641,6.817,7.558,10.147]){
  const r=.195-y*.0055
  f.pole(0,0,y,.071,r,iron,M.IRON,r,10)
 }
 for(let i=0;i<14;i++){
  const z=i%2?-.197:.197
  f.box(.04,3.165+i*.417,z,.056,.031,.175,iron,M.METAL)
 }
}
/** @param {Frame} f @param {Detail} l */
export function parkUtility(f,l){
 upright(f.sub(a,b),l,0)
 upright(f.sub(c,d),l,.827)
 for(const [off,level,drop,r] of [
  ...taps.map(x=>[x,11.278,.591,.012]),[-.27,7.729,.676,.018],[.27,7.729,.66,.022],
  [.136,6.604,.801,.027],[.259,6.516,.876,.016]
 ]){
  /** @param {number} t */
  const at=t=>f.p(a+(c-a)*t+off,level+.827*t-4*drop*t*(1-t),b+(d-b)*t)
  for(let j=0;j<12;j++)conductor(f.b,at(j/12),at((j+1)/12),r,black)
 }
 for(const [x,z,h] of ends){
  f.pole(x,z,.077,.314,.053,zinc,M.IRON,.048,7)
  for(const s of [-1,1]){
   /** @param {number} t @returns {Point} */
   const pt=t=>[x+(a-x)*t,.287+(h-.287)*t,z+(b-z)*t+s*.082]
   f.pipe(pt(.002),pt(.224),.04,0xedb32b,M.METAL,.038,7)
   conductor(f.b,f.p(...pt(.222)),f.p(...pt(1)),.012,zinc)
   if(l)for(let t of [.026,.197])f.pipe(pt(t),pt(t+.003),.044,iron,M.IRON,.044,7)
  }
 }
}
/** @param {Placement} f @param {Obstacles} g */
export function parkUtilityWalls(f,g){
 for(const [x,z] of [[a,b],[c,d]])g.post(f,x,z,.219)
 for(const [x,z,h] of ends){
  const t=1.588/h
  wall(g,f,x,z,x+(a-x)*t,z+(b-z)*t,.113)
 }
}
