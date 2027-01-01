// @ts-check
/** @import {Batch} from './mesh.js' */
/** @import {Obstacles} from './obstacles.js' */
/** @import {Material,Placement,Detail,PlanPoint,Outline} from '../types/geometry.js' */
// California Avenue between the mouth of Ash and El Camino. The frame
// runs from the centre of Ash along the surveyed avenue towards Caltrain.
// North-side displays face +z. South-side displays face -z.
import {Frame,bounds} from './mesh.js'
import {pi,min,max,M} from './palette.js'
import {pavement,ring,square} from './willowApproachCraft.js'

/** @template {Batch|null} B @param {B} b */
export const ash=b=>new Frame(b,-582.92351731,2510.2928951,-.0885746164359)
export const sidewalk=.139,threshold=.157,deck=.151
/** @template {Batch|null} B @param {Frame<B>} f @param {number} a @param {number} b @param {number} z */
export function frontage(f,a,b,z){
 const q=f.sub((a+b)/2,z,z>0?pi:0)
 return Object.assign(q,{len:b-a})
}
/** @param {number} x @param {number} z @returns {PlanPoint} */
export function atAsh(x,z){
 const f=ash(null),dx=x-f.x,dz=z-f.z
 return [dx*f.u+dz*f.v,dz*f.u-dx*f.v]
}
/**
 * @param {Obstacles} g @param {Placement} f @param {number} x @param {number} z @param {number} X
 * @param {number} Z
 */
export function wall(g,f,x,z,X,Z,pad=.041){
 const [a,,b]=f.p(x,0,z),[u,,v]=f.p(X,0,Z)
 g.wall(a,b,u,v,pad)
}
/** @param {Obstacles} g @param {Placement} f @param {number} x @param {number} z @param {number} r */
export function bollard(g,f,x,z,r){
 const [u,,v]=f.p(x,0,z)
 g.disc(u,v,r)
}
export function apron(){
 const p=pavement(),f=ash(null)
 /**
  * @param {number} a @param {number} b @param {number} z @param {number} Z @param {number} c
  * @param {Material} [m]
  */
 const slab=(a,b,z,Z,c,m=M.CONCRETE,h=threshold)=>p.put(f,square((a+b)/2,(z+Z)/2,b-a,Math.abs(Z-z)),h,c,m)
 return {...p,slab}
}
// Civic roof polygons include arcades and porticos. Supply a separate
// outline for each walkable recess and a common platform for its steps.
/** @param {number} id @param {(f:Frame,l:Detail)=>void} draw @param {(f:Frame<null>,g:Obstacles)=>void} walls @param {ReturnType<typeof apron>} [pave] */
export function site(id,draw,walls,pave){
 const s={id,
  // Some of the commercial parcels are classified as houses in the
  // roof survey. Keep their measured walks, stairs and forecourts as
  // the only approaches, including when reserving parking spaces.
  /** @param {unknown} data @param {unknown[]} rec */
  prepare(data,rec){if(rec[11])rec[11]=null},
  /** @param {Batch} b @param {unknown[]} rec @param {Detail} l */
  draw(b,rec,l){
   if(pave)pave.draw(b)
   draw(ash(b),l)
  },
  /** @param {Obstacles} g */
  walls(g){walls(ash(null),g)}
 }
 if(!pave?.slabs.length)return s
 return {...s,grade:pave.grade,extent:bounds(pave.slabs.flatMap(p=>p.points))}
}
/** @param {Obstacles} g @param {Placement} f @param {[left:number,right:number,near:number,far:number][]} areas */
export function solids(g,f,areas){
 for(const [a,b,z,Z]of areas)g.rect(f,(a+b)/2,(z+Z)/2,max(a,b)-min(a,b),max(z,Z)-min(z,Z),.04)
}
/** @param {Obstacles} g @param {Placement} f @param {Outline} vertices */
export function outline(g,f,vertices){g.poly(ring(f,vertices),.043)}
