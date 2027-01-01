// @ts-check
// Measurements are in each facade's frame. The roofs on College have
// unequal runs, with shorter, lower ridges stepping off the main one.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Material} from '../types/geometry.js' */
/** @typedef {{x:number,y:number,left:number,right:number,front:number,rear:number,pitch:number}} Roof */
import {M,tint} from './palette.js'
import {facet,square} from './willowApproachCraft.js'
import {sash} from './carpentry.js'
import {sign} from './atlas.js'

const flashing=0xa59c8f,shadow=0x4f493e
/**
 * @param {Frame} q @param {Detail} l @param {Roof} r
 * @param {number} roofing @param {number} trim
 */
export function cover(q,l,r,roofing,trim){
 const {x,y,left,right,pitch,front,rear}=r
 const mid=(front+rear)/2,len=front-rear
 for(const s of [-1,1]){
  const edge=s<0?left:right
  /** @param {number} u */
  const level=u=>y-s*pitch*(u-x)
  const side=level(edge)
  facet(q,square((x+edge)/2,mid,Math.abs(x-edge),len),level,roofing,M.ROOF,.094,tint(trim,.794))
  q.box(edge,side-.064,mid,.093,.164,len+.017,trim,M.PLANK)
  for(const z of [front,rear]){
   q.beam([edge+s*.048,side-.092,z],[x+s*.031,y-.066,z],.163,.081,trim,M.PLANK)
   if(l===2)q.beam([edge+s*.085,side-.012,z+.004],[x+s*.021,y+.006,z+.004],.029,.098,flashing,M.METAL)
  }
 }
 if(l)q.box(x,y+.021,mid,.129,.055,len+.063,tint(roofing,1.11),M.ROOF)
}
/**
 * @param {Frame} q @param {Roof} r @param {number} a @param {number} b
 * @param {number} base @param {number} z @param {number} c @param {Material} [m]
 */
export function infill(q,r,a,b,base,z,c,m=M.STUCCO){
 const top=/** @param {number} u */ u=>r.y-Math.abs(u-r.x)*r.pitch-.057
 for(const [x,t] of [[a,Math.min(b,r.x)],[Math.max(r.x,a),b]])if(t>x)
  q.b.quad(q.p(x,base,z),q.p(t,base,z),q.p(t,top(t),z),q.p(x,top(x),z),c,m)
}
/**
 * @param {Frame} q @param {Detail} l @param {number} x @param {number} y
 * @param {number} w @param {number} h @param {number} n @param {number} c @param {number} panes
 */
export function window(q,l,x,y,w,h,n,c,panes=1){
 sash(q,x,y,.012,w,h,n,c,l,panes,0x79827f,false)
 q.box(x,y-h*.5-.063,.073,w+.176,.048,.181,c,M.PLANK,31)
 if(l===2){
  q.box(x,y-h*.5-.128,.042,w+.108,.078,.065,tint(c,.916),M.PLANK,29)
  q.box(x,y+h*.5+.091,.054,w+.165,.044,.142,c,M.PLANK,31)
 }
}
/** @param {Frame} q @param {Detail} l @param {number} x @param {number} [y] */
export function vent(q,l,x,y=.348){
 q.front(x,y,.011,.537,.243,shadow,M.IRON)
 if(!l)return
 for(let s of [-1,1]){
  q.box(x,y+s*.122,.021,.587,.027,.044,0xa59c88,M.STUCCO,31)
  q.box(x+s*.272,y,.026,.031,.225,.041,0x877e70,M.IRON,29)
 }
 if(l===2)for(let j=-3;j<=3;j++)q.front(x,y+j*.029,.023,.507,.012,0x817768,M.METAL)
}
/**
 * @param {Frame} q @param {Detail} l @param {number} x @param {number} y
 * @param {number} z @param {string} text @param {number} [c]
 */
export function number(q,l,x,y,z,text,c=0x392e26){
 if(!l)return
 sign(q,x+.007,y-.009,z+.012,.446,.184,text,0x987b5d,'Serif',660,3)
 sign(q,x,y,z+.018,.446,.184,text,c,'Serif',660,3)
}
/**
 * @param {Frame} f @param {Detail} l @param {number} x @param {number} z
 * @param {number} y @param {number} c
 */
export function spout(f,l,x,z,y,c){
 if(!l)return
 const p=f.sub(x,z)
 p.pipe([0,.431,.041],[0,y-.289,.041],.039,c,M.METAL,.039,7)
 p.pipe([0,y-.291,.041],[0,y-.086,.309],.039,c,M.METAL,.039,7)
 p.pipe([0,.438,.041],[0,.233,.281],.039,c,M.METAL,.039,7)
 for(const h of [.661,y-.426])p.box(0,h,.048,.124,.05,.106,tint(c,.78),M.METAL)
}
