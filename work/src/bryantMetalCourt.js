// @ts-check
/** @import {Frame,Batch} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {inside} from './mesh.js'
import {pi,M,rng,tint} from './palette.js'
import {registerYard} from './stoops.js'
import {clipped} from './lincolnDetails.js'
import {bush,gardenTree,tuft} from './garden.js'
import {plaster,trim,iron,grille} from './bryantMetalTrim.js'

export const axis=-2.118,porch=.423,garage=9.128
const gate=7.828,throat=1.066,drive=.136,path=.145,nose=1.253,step=.343
const walkWidth=1.623,landing=2.859,stone=0xc9b99f
// The mouth is offset from the garage. A straight line through the door
// would cross the live oak at the curb. Stop the aggregate at the sidewalk.
const courtEdge=[
 7.318,-.295,11.908,-.282,12.019,1.951,12.186,3.705,12.538,5.816,12.952,7.588,
 12.989,8.494,9.638,8.539,9.589,7.927,9.331,7.281,8.254,5.091,7.568,3.186,7.318,1.73,
]
const borders=[
 [-14.713,7.108,-3.693,7.108,.883,.638,0x485828],
 [-13.877,1.144,-13.944,6.899,1.996,.927,0x41572e],
 [-11.868,1.039,-4.069,1.039,.758,.786,0x3e562a],
 [-3.517,1.728,-3.517,6.581,.506,.49,0x4b612d],
 [-.731,1.879,-.731,6.582,.536,.495,0x465e28],
 [-.545,7.062,8.567,7.062,.695,.674,0x465f2b],
 [.286,1.156,6.844,1.156,.931,.792,0x3e5229],
 [7.049,1.073,7.205,3.038,.85,.493,0x4e5f2e],
 [7.284,3.129,8.715,6.729,.813,.498,0x465a2c],
 [13.737,-10.191,13.691,7.701,2.251,.867,0x3e572d],
]
const olives=[[-10.969,4.615,3.472,1.355],[-5.257,4.321,3.479,1.224],
 [1.116,4.38,3.221,1.274],[5.961,4.594,3.758,1.367]]
const rails=[[-15.15,axis-throat-.24],[axis+throat+.24,9.386],[13.12,13.842]]

/** @template {Batch|null} B @param {Frame<B>} f */
function leaf(f){return f.sub(axis-throat+.204,gate-.11,-1.551).sub(.775,0)}

/** @param {Frame} f @param {Detail} l */
function gatework(f,l){
 for(const [a,b] of rails)grille(f.sub((a+b)/2,gate,0,.123),l,b-a,.816)
 const q=leaf(f)
 grille(q.sub(0,0,0,.166),l,1.544,1.036)
 for(const s of [-1,1]){
  const x=axis+s*throat
  f.box(x,.774,gate,.469,1.336,.474,plaster,M.STUCCO)
  f.box(x,1.468,gate,.524,.078,.529,trim,M.LIMESTONE)
  f.box(x,1.543,gate,.471,.088,.472,plaster,M.LIMESTONE)
  if(l===2){
   f.box(x,1.608,gate,.244,.062,.254,iron,M.METAL)
   f.box(x,1.692,gate,.168,.109,.172,0xffedbf,M.GLOW)
   f.box(x,1.775,gate,.237,.056,.246,iron,M.METAL)
  }
 }
 // The sliding driveway panel is parked inside the fixed railing.
 grille(f.sub(7.473,gate-.186,0,.192),l,3.884,.849)
 if(l!==2)return
 const x=axis-throat
 f.box(x,1.117,gate+.252,.292,.126,.057,iron,M.METAL)
 f.box(x,1.133,gate+.297,.235,.024,.055,0x201d1b,M.METAL)
 q.pipe([.645,.931,-.056],[.645,.931,.087],.029,iron,M.METAL)
 for(const x of [9.445,13.083])f.pole(x,gate,.128,.938,.052,iron,M.METAL)
}

/** @param {Frame} f @param {Detail} l */
export function court(f,l){
 const paving=courtEdge.map((a,i)=>i%2?f.p(courtEdge[i-1],0,a)[2]:f.p(a,0,courtEdge[i+1])[0])
 f.b.poly([paving],drive,0xbfae96,M.AGGREGATE)
 const q=f.sub(axis,0)
 q.box(0,(porch+.084)/2,(nose-1.371)/2,landing,porch-.084,nose+1.371,stone,M.LIMESTONE)
 q.box(0,.182,nose+step/2,landing-.108,.198,step,stone,M.LIMESTONE,61)
 q.flat(0,path,5.111,walkWidth,7.035,0xb7a894,M.AGGREGATE)
 if(l===2){
  for(let j=0;j<9;j++)q.flat(0,path+.0034,nose+step+.401+.761*j,walkWidth-.139,.741,tint(0xd1c2aa,j%2?.973:1.011),M.LIMESTONE)
  for(const [y,z] of [[porch,nose],[.281,nose+step]])q.box(0,y-.021,z+.022,landing-.094,.044,.058,trim,M.LIMESTONE)
 }
 gatework(f,l)
 clipped(f,l,null,borders)
 if(!l)return
 const r=rng(1536)
 for(const [x,z,h,d] of olives){
  gardenTree(f,x,z,h,d,0x758053,Math.floor(r.b(1,100000)),l)
  for(let j=0;j<9;j++){
   const a=j*2*pi/9
   bush(f,x+.713*Math.cos(a),.114,z+.689*Math.sin(a),r.b(.312,.479),r.b(.376,.647),0x586731,r,l)
  }
 }
 // A loose row of fountain grasses follows the curb between the tree wells.
 for(const [a,b] of [[-14.114,-4.331],[-1.926,7.566]]){
  const strip=f.sub((a+b)/2,11.24-(a+b)*.005,-.01)
  strip.flat(0,.115,0,b-a,.917,0x6c533e,M.SOIL)
  for(let x=-.5*(b-a)+.26;x<(b-a)*.5;x+=.596){
   const z=r.b(-.169,.164)
   bush(strip,x,.118,z,.398,r.b(.226,.416),0x637332,r,l)
   if(l===2)for(let k=0;k<6;k++)tuft(strip,x+r.b(-.152,.152),.126,z+r.b(-.111,.111),.399,r.b(.304,.457),k%2?0xa6a551:0x809342,r)
  }
 }
}

/** @param {Frame<null>} f @param {Obstacles} nav */
export function courtWalls(f,nav){
 for(const [a,b] of rails)nav.rect(f,(a+b)/2,gate,b-a,.056,.041)
 for(const s of [-1,1])nav.rect(f,axis+s*throat,gate,.469,.474,.036)
 nav.rect(leaf(f),0,0,1.544,.061,.032)
 nav.rect(f,7.473,gate-.186,3.884,.058,.031)
 clipped(f,0,nav,borders)
 for(const [x,z] of olives)nav.post(f,x,z,.158)
 registerYard(nav,f,[-3.756,-1.375,13.028,8.629],(x,z)=>{
  const d=Math.abs(x-axis)
  if(z<nose&&d<landing/2)return porch
  if(z<nose+step&&d<(landing-.108)/2)return .281
  if(d<walkWidth/2)return path
  if(inside(x,z,courtEdge))return drive
  return null
 })
 if('drives' in nav&&Array.isArray(nav.drives)){
  /** @type {import('../types/approaches.js').DriveSite} */
  const apron={id:66886,f,drive:[11.348,0,3.302],ds:11.847}
  nav.drives.push(apron)
 }
}
