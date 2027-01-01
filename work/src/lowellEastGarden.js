// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi,rng,tint} from './palette.js'
import {bush,tuft,gardenTree} from './garden.js'
import {hedge} from './calYaleLots.js'
import {cart,fence} from './calYaleEastBlockDetail.js'
import {middlefieldLight} from './lowellLight.js'
import {plot,entry,paths} from './lowellEastPlan.js'

const base=plot(null)
// The left side of the garden follows the arc of the public corner.
// Keep the concrete apron and the door beside it clear of the tall hedge.
const skirts=[
 [10.254,23.834,12.717,22.942,17.46,22.948,20.514,22.141,22.834,21.297,
  24.926,21.288,24.872,23.995,10.227,24.006],
 [19.074,13.852,18.912,7.462,20.775,7.197,20.871,1.336,19.128,-1.48,
  16.092,-2.238,15.284,.801,15.248,-.624,15.052,-1.624,
  15.399,-3.786,19.601,-2.96,21.005,-5.437,23.589,-6.136,24.971,-4.623,
  24.883,11.384,23.495,13.647,21.625,14.647,20.137,14.354],
 [3.482,2.987,1.978,2.662,1.554,1.762,-3.537,1.463,-5.893,-3.013,-5.891,-6.407,
  -4.265,-6.346,-1.44,-1.897,2.998,-1.405,5.137,-2.317,7.887,-4.628,8.918,-5.834,
  9.919,-5.918,10.247,-4.212,11.717,-2.146,13.528,-2.317,13.414,.791,9.987,1.861,3.601,1.926]
]
for(const [i,p] of skirts.entries())paths.put(base,p,.134+i*.0013,0x614d37,M.SOIL,.049)
const borders=[
 [-5.649,-5.843,-5.427,10.393,1.069,2.641],[-5.119,10.728,-4.976,22.632,1.233,1.858],
 [-4.442,23.138,5.428,23.426,1.143,1.435],[8.671,23.173,17.452,23.131,1.192,1.589],
 [-4.758,-2.637,2.887,-1.122,1.573,1.934],[3.101,-1.077,8.627,-1.31,1.034,1.498],
 [10.559,.12,12.749,-.264,.754,.856],[15.972,-.062,18.964,-.56,.916,.922],
 [21.203,-4.87,23.247,-5.276,1.453,2.93],[23.363,-4.944,23.61,-1.193,1.567,3.532],
 [23.655,-.876,23.992,6.474,1.236,1.898],[23.936,6.563,23.975,11.66,1.366,1.76],
 [21.77,13.393,23.678,12.701,1.177,1.03],[20.491,22.084,24.082,21.922,1.137,1.712],
 [12.327,-6.382,12.99,-6.386,.369,.389],[15.717,-6.363,16.322,-6.362,.416,.408]
]
const timber=[
 [-5.954,2.232,-5.925,24.038,1.92],[-5.833,24.166,19.962,24.179,1.847],
 [20.061,24.054,20.111,20.963,1.833],[-5.829,1.054,3.936,1.811,1.918],
 [21.551,7.278,21.54,12.26,1.875],[21.511,12.317,18.962,12.332,1.879]
]
const bins=[[27.134,12.801,0x3c5047,-1.509],[27.241,13.67,0x263d37,-1.632],[27.179,22.421,0x305f89,-1.583]]
// Light through the two thin trunks from the north walk. The public
// tree table owns the larger trees. These lower specimens grow between
// the bay and the side fence.
const understory=[[5.02,-2.017,4.59,1.833,0x606f35],[22.086,3.152,5.019,1.644,0x788740],
 [-2.862,3.957,6.88,2.496,0x4f6c31],[1.232,13.48,5.012,2.309,0xa48b37]]
/** @param {Obstacles} g */
export function gardenWalls(g){
 for(const [x,z,X,Z,w,h] of borders)hedge(base,g,0,x,z,X,Z,w,h,.133)
 for(const [x,z,X,Z,h] of timber)fence(base,0,g,x,z,X,Z,h,0x74513e,.126,.012)
 for(const [x,z,c,a] of bins)cart(base,0,g,x,z,c,a,.119)
 for(const [x,z] of understory)g.post(base,x,z,.128)
 g.post(base,27.038,21.824,.134)
}
/** @param {Frame} f @param {Detail} l */
export function garden(f,l){
 for(const [x,z,X,Z,w,h] of borders)hedge(f,null,l,x,z,X,Z,w,h,.134)
 for(const [x,z,X,Z,h] of timber)fence(f,l,null,x,z,X,Z,h,0x795640,.112,.014)
 for(const [x,z,c,a] of bins)cart(f,l,null,x,z,c,a,.121)
 for(const [x,z,h,r,tone] of understory)gardenTree(f,x,z,h,r,tone,Math.round(x*431+z*28),l)
 middlefieldLight(f.sub(27.038,21.824,-pi*.5+.0022),l)
 const r=rng(1049073)
 for(const [x,z,X,Z] of [[10.46,-1.117,12.95,-1.037],[15.73,-1.34,19.13,-1.763],[8.912,-4.125,8.201,-.994],
  [19.573,-1.786,22.648,-4.521],[21.761,7.105,22.253,11.976],[-1.213,-1.78,-4.181,-5.431]]){
  const n=Math.ceil(Math.hypot(X-x,Z-z)/.433)
  for(let i=0;i<n;i++){
   const a=i/n,b=x+(X-x)*a,d=z+(Z-z)*a,flower=i%4===1?0xf0dfbb:i%5===2?0xb87652:0
   bush(f,b,.126,d,r.b(.351,.603),r.b(.321,.784),r.pick([0x576d3a,0x42572d,0x685d36,0x394f2b]),r,l,flower)
   if(l)tuft(f,b,.134,d-.353,.481,r.b(.351,.571),0x7d8549,r)
  }
 }
 // Brick header and two narrow clipped beds beside the path.
 for(const sign of [-1,1]){
  const x=entry+sign*1.021
  f.box(x,.199,-5.777,.613,.174,.968,0x995b48,M.BRICK,31)
  f.flat(x,.291,-5.777,.491,.838,0x493d27,M.SOIL)
  for(let j=0;j<3;j++)bush(f,x,.265,-6.06+j*.292,.296,.284,0x57612d,r,l,j===1?0xffebcf:0)
  if(l)for(let j=0;j<9;j++)tuft(f,x+r.b(-.158,.158),.292,r.b(-6.135,-5.463),.189,.533,r.pick([0x8c9851,0x658452]),r)
 }
 if(!l)return
 for(let j=0;j<38;j++){
  const a=r.b(-.1,3.5)
  const x=19.261+1.326*Math.cos(a),z=-2.039-2.107*Math.sin(a)
  tuft(f,x,.138,z,.316,r.b(.234,.472),tint(0x729246,r.b(.776,1.13)),r)
 }
}
