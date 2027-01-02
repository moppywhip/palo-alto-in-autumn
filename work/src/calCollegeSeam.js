// @ts-check
// The metal roofs at 255 have two high ridges at different offsets.
// Runs of folded sheet continue down the long pitches past the dormers.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @typedef {import('./calCollegeTimber.js').Roof} Roof */
import {M,pi,tint} from './palette.js'
import {facet,square} from './willowApproachCraft.js'
import {window,infill} from './calCollegeTimber.js'

export const trim=0xdedcd1,wood=0x876854,metal=0xa7afb3
export const span={x:.024,y:7.892,left:-4.897,right:4.874,pitch:.967,front:.314,rear:-10.737}
export const extension={x:-1.712,y:8.068,left:-4.922,right:1.843,pitch:.958,front:-8.553,rear:-14.714}
export const porch={x:-2.033,y:6.162,left:-4.984,right:1.059,pitch:.942,front:2.138,rear:-.696}

/**
 * @param {Frame} f @param {Detail} l @param {Roof} r
 * @param {number} [finish] @param {number} [spacing]
 */
export function standing(f,l,r,finish=metal,spacing=.485){
 const {x,y,front,rear,left,right,pitch}=r,depth=front-rear,mid=rear+depth/2
 for(const s of [-1,1]){
  const edge=s===1?right:left,w=Math.abs(edge-x),h=y-w*pitch
  /** @param {number} u */
  const height=u=>y-s*(u-x)*pitch
  // The east wall of the back wing rises through this pitch. Notch
  // the sheet, seams and rake together at the return of the clapboards.
  const end=r===span&&s<0?extension.front-.322:rear
  const join=-4.483
  /** @param {number} z */
  const limit=z=>z<end?join:edge
  const plane=end===rear?square((x+edge)/2,mid,w,depth):
   [x,front,edge,front,edge,end,join,end,join,rear,x,rear]
  facet(f,plane,height,finish,M.METAL,.112,0x786451)
  f.box(edge,h-.073,(end+front)/2,.081,.177,front-end+.067,trim,M.PLANK)
  f.pipe([edge+s*.062,h-.071,front+.012],[edge+s*.062,h-.071,end-.019],.059,0x99968e,M.METAL,.061,8)
  for(const z of [front,rear]){
   const u=limit(z),v=height(u)
   f.beam([x,y-.059,z],[u+s*.024,v-.082,z],.172,.104+s*.003,trim,M.PLANK)
   if(l)f.beam([x,y+.014,z],[u+s*.068,v-.047,z],.032,.145+s*.003,tint(finish,.919),M.METAL)
  }
  const n=Math.round(depth/spacing)
  if(l)for(let i=1;i<n;i++){
   const z=rear+depth*i/n,u=limit(z)
   f.beam([x+s*.026,y-.014,z],[u,height(u)+.021,z],.035,.022,tint(finish,1.097),M.METAL)
  }
 }
 f.box(x,y+.014,mid,.149,.063,depth+.145,tint(finish,.9),M.METAL)
}

/** @param {Frame} q @param {Detail} l */
function dormers(q,l){
 // The second peak is partly lost in the returns over the tree, but the
 // view from the next driveway shows two separate pairs of casements.
 for(const [x,w,y,setback]of [[1.983,1.397,6.462,4.123],[7.302,1.518,6.839,3.771]]){
  const f=q.sub(setback,0,-pi/2)
  const ridge={x,y,left:x-w,right:x+w,front:.418,rear:-2.776,pitch:.712}
  standing(f,l,ridge,0x9da8ae,.394)
  const eave=y-(w-.313)*ridge.pitch-.051
  infill(f,ridge,x-w+.313,x+w-.313,3.543,0,wood,M.CLAP)
  f.box(x,(eave+3.541)/2,-1.165,(w-.313)*2,eave-3.541,2.33,wood,M.CLAP,12)
  window(f,l,x,eave-.784,1.637,1.346,2,trim)
 }
}

/** @param {Frame} q @param {Detail} l */
export function tallRoof(q,l){
 standing(q,l,span)
 standing(q,l,extension,0xaab1b3)
 standing(q,l,porch,0xb6bec3)
 dormers(q,l)
 // Ridge offset creates a short exposed gable above the valley.
 const step=q.sub(0,extension.front-.3)
 infill(step,extension,-4.559,1.508,3.384,0,wood,M.CLAP)
 window(step,l,-2.059,6.263,.762,.848,1,trim,2)
}
