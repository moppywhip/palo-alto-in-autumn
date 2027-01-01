// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Material,Detail} from '../types/geometry.js' */
// Flat structural glass. The street and the interior are lit independently
// in Metal. Coating from 0 to 1 controls the strength of the front reflection.
import {pi,M,round,sin,cos,min,max,tint,rng} from './palette.js'
import {silver,paper,iron} from './millwork.js'
import {sign} from './atlas.js'
/**
 * @param {Frame} q @param {number} x @param {number} w @param {number} b @param {number} t @param {number} [z]
 * @param {number} [coating]
 */
export const glass=(q,x,w,b,t,z=0,coating=.45)=>{
 q.front(x,(b+t)/2,z,w,t-b,round(coating*255)<<16,M.COATED_GLASS,[0,0,1,1])
}
/**
 * @param {Frame} q @param {number} x @param {number} w @param {number} b @param {number} t @param {number} count
 * @param {number} c @param {Detail} lv @param {number} [z] @param {number} [crossbar] @param {number} [thick]
 * @param {number} [strength]
 */
export function glazing(q,x,w,b,t,count,c,lv,z=0,crossbar=0,thick=.046,strength=.45){
 const h=t-b,y=(t+b)*.5
 glass(q,x,w,b,t,z,strength)
 for(let i=0;i<=count;i++){
  let a=x+(i/count-.5)*w,k=i===0||i===count
  let d=k?max(.048,thick*1.24):thick
  q.box(a,y,z,w<.15?.028:d,h+.014,k?.123:.09,c,M.METAL,31)
  if(lv===2&&thick>.03)q.front(a,y,z+(k?.064:.0475),d*.571,h,tint(c,1.147),M.METAL)
 }
 for(let a of [b,t,crossbar])if(a>0)q.box(x,a,z,w+.021,max(thick*1.376,.058),.121,c,M.METAL)
}
/**
 * @param {Frame} q @param {number} x @param {number} z @param {number} w @param {number} h @param {number} c
 * @param {Detail} lv @param {string|number|null} [num] @param {boolean} [double] @param {number} [bar]
 * @param {number} [threshold] @param {boolean} [push]
 */
export function entry(q,x,z,w,h,c,lv,num,double=true,bar=2.436,threshold=.16,push=false){
 let v=q.sub(x,z)
 glazing(v,0,w,threshold,h,double?2:1,c,lv,0,bar,.064)
 // The sill is bedded into the landing. Keep both faces of the
 // kick plate off the transparent pane, even from the inside.
 v.box(0,threshold+.016,.072,w+.121,.044,.243,silver,M.STONE)
 v.box(0,threshold+.119,.034,w,.168,.10,c,M.METAL)
 if(!lv)return
 if(num)sign(v,0,bar+(h-bar)*.484,.061,.709,min(h-bar-.057,.233),String(num),paper,'Sans',585,7)
 v=v.sub(0,0,0,threshold-.16)
 for(let s of double?[-1,1]:[1]){
  let u=s*(double?.138:w/2-.153)
  v.pole(u,.148,.937,push?.646:.514,.023,silver,M.CHROME)
  for(let y of [.976,push?1.525:1.413])v.pipe([u,y,.035],[u,y,.147],.021,silver,M.CHROME)
  if(push)v.pipe([u,1.193,-.095],[u+s*.674,1.193,-.095],.022,silver,M.CHROME)
  if(lv<2)continue
  v.disk(u,.084+threshold,.091,.027,.027,silver,M.CHROME,7)
  v.box(u-s*.065,1.188,.078,.045,.116,.014,iron)
  v.box(u-s*.065,1.189,.086,.039,.101,.009,silver,M.METAL)
  v.box(double?s*(w*.5-.217):-w/2+.218,bar-.087,-.038,.389,.097,.112,c,M.METAL)
 }
}
/**
 * @param {Frame} f @param {number} x @param {number} z @param {number} y @param {number} w @param {number} n
 * @param {Detail} l @param {number} [c]
 */
export function tracklights(f,x,z,y,w,n,l,c=iron){
 f.box(x,y,z,w,.064,.088,c,M.METAL)
 if(!l)return
 for(let i=0;i<n;i++){
  let u=x+w*((i+.5)/n-.5)
  f.pole(u,z,y-.154,.132,.022,c,M.METAL)
  f.pipe([u,y-.083,z],[u,y-.233,z+.093],.064,c,M.METAL,.07,8)
  f.pipe([u,y-.23,z+.093],[u,y-.236,z+.097],.059,0xffd8ab,M.GLOW,.056,9)
 }
}
// Back and sides of a shop viewed through its display. Distances measured
// inward from the facade. Leave the front wall to the storefront model.
/**
 * @param {Frame} f @param {number} w @param {number} t @param {number} d @param {number} wall
 * @param {number} floor @param {number} ceiling @param {number} [b] @param {number} [from]
 * @param {number} [openSide]
 */
export function room(f,w,t,d,wall,floor,ceiling,b=.16,from=0,openSide=0){
 let r=f.sub(0,-from),m=(t+b)*.5
 r.box(0,b-.047,-d/2,w,.094,d,floor,M.STONE)
 r.box(0,t+.066,-d/2,w,.132,d,ceiling,M.STUCCO)
 r.front(0,m,-d,w+.01,t-b,wall,M.STUCCO,null,[.59,.62,.794,.79])
 for(let s of [-1,1]){
  if(s===openSide)continue
  let q=r.sub(s*w/2,-d/2,s*pi/2)
  q.front(0,m,0,d+.01,t-b,wall,M.STUCCO,null,[.612,.623,.799,.817])
  // Stop short of the back wall and bury the bottom in the floor.
  // The top and the street end can be seen from a shallow angle.
  q.box(s*.018,b+.065,.016,d-.052,.142,.033,tint(wall,.614),M.PLA,s>0?21:25)
 }
}
/**
 * @param {Frame} f @param {number} w @param {number} t @param {number} d @param {number} front
 * @param {number} top @param {Material} [mat] @param {number} [y]
 */
export function counter(f,w,t,d,front,top,mat=M.PLANK,y=.16){
 let h=t-y
 f.box(0,y+h*.5,0,w,h-.091,d,front,mat)
 f.box(0,t-.023,0,w+.055,.068,d+.057,top,M.STONE)
 f.box(0,y+.047,0,w-.118,.094,d-.111,tint(front,.461),M.METAL)
}
/**
 * @param {Frame} f @param {number} x @param {number} z @param {number} y @param {Detail} lv
 * @param {number} [mode]
 */
export function tablet(f,x,z,y,lv,mode=0){
 let v=f.sub(x,z),w=mode===1?.15:.319,h=mode===1?.111:.233
 v.box(0,y+.009,0,w*.72,.017,.141,silver,M.METAL)
 v.box(0,y+.083,0,.064,.158,.031,iron,M.METAL)
 v.box(0,y+.09+h/2,0,w,h,.029,iron,M.METAL)
 if(lv===2){
  v.front(0,y+.09+h/2,.015,w-.018,h-.02,mode===2?0xae91bf:0x477583,M.GLOW)
  v.front(0,y+.135+h/2,.016,w-.031,.019,paper)
 }
}
/**
 * @param {Frame} f @param {number} x @param {number} z @param {number} w @param {number} t @param {number} d
 * @param {number} y @param {Detail} lv @param {number} [c]
 */
export function displayCase(f,x,z,w,t,d,y,lv,c=silver){
 let v=f.sub(x,z)
 for(let s of [-1,1])for(let a of [-1,1])v.box(s*(w/2-.017),y+t/2,a*d/2,.036,t,.034,c,M.METAL)
 for(let u of [0,t])v.box(0,y+u,0,w,.041,d+.034,c,M.METAL)
 if(lv===2){
  v.box(0,y+t-.041,d*.373,w-.064,.022,.022,0xffe5c0,M.GLOW)
  v.box(0,y+t*.45,0,w-.03,.012,d-.04,0xc8d0cf,M.METAL)
 }
}
