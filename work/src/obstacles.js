// @ts-check
// One collision grid per floor. Surface heights, road labels and the
// campus walking mesh are handled by Grounds.
import {bounds,inside} from './mesh.js'
import {clamp,floor,max,min} from './palette.js'
/** @import {Outline,Placement} from '../types/geometry.js' */

/** @typedef {-1|0|1} Level */
/**
 * @typedef {{x:number, z:number, X:number, Z:number, r:number,
 *   dx:number, dz:number, inv:number, level:Level, skirt?:boolean}} Barrier
 * @typedef {{x:number, z:number, X:number, Z:number, p:Outline}} Solid
 */

export const walker=.286
/** @param {number} x @param {number} z */
export const hash=(x,z)=>floor(x/12)*1000+floor(z/12)
/** @type {readonly never[]} */
const empty=[]
/**
 * @template T
 * @param {Map<number,T[]>} map
 * @param {number} l @param {number} t @param {number} r @param {number} b
 * @param {T} rec
 */
export function index(map,l,t,r,b,rec){
 for(let i=floor(l/12);i<=floor(r/12);i++)for(let j=floor(t/12);j<=floor(b/12);j++){
  let key=i*1000+j,arr=map.get(key)
  if(arr)arr.push(rec);else map.set(key,[rec])
 }
}

export class Obstacles{
 constructor(){
  /** @type {Map<number,Barrier[]>} */
  this.caps=new Map()
  /** @type {Map<number,Solid[]>} */
  this.solids=new Map()
  /** @type {Barrier[]} */
  this.barriers=[]
  /** @type {Outline[]} */
  this.footprints=[]
 }
 // A capsule (a disc in the degenerate case). Level is -1 for the cut, +1 for the upper bridge.
 /**
  * @param {number} x @param {number} z @param {number} X @param {number} Z @param {number} [r]
  * @param {Level} [level] @returns {Barrier}
  */
 wall(x,z,X,Z,r=.06,level=0){
  const dx=X-x,dz=Z-z,inv=1/(dx*dx+dz*dz||1)
  const edge={x,z,X,Z,r,dx,dz,inv,level}
  const e=r+1.08
  index(this.caps,min(x,X)-e,min(z,Z)-e,max(x,X)+e,max(z,Z)+e,edge)
  this.barriers.push(edge)
  return edge
 }
 /** @param {number} x @param {number} z @param {number} r @param {Level} [level] */
 disc(x,z,r,level=0,skirt=false){
  const a=this.wall(x,z,x,z,r,level)
  if(skirt&&r<=.637)a.skirt=true
 }
 /** @param {Placement} f @param {number} x @param {number} z @param {number} r */
 post(f,x,z,r){
  let [a,,b]=f.p(x,0,z);this.disc(a,b,r)
 }
 /** @param {Outline} p */
 poly(p,r=.065){
  this.footprints.push(p)
  let [x,z,X,Z]=bounds(p)
  index(this.solids,x,z,X,Z,{x,z,X,Z,p})
  for(let i=0,j=p.length-2;i<p.length;j=i,i+=2)this.wall(p[i],p[i+1],p[j],p[j+1],r)
 }
 /** @param {Placement} f @param {number} x @param {number} z @param {number} w @param {number} d */
 rect(f,x,z,w,d,r=.067){
  const p=[]
  for(let [dx,dz]of [[-1,-1],[-1,1],[1,1],[1,-1]]){
   const [X,,Z]=f.p(x+w*dx/2,0,z+d*dz/2)
   p.push(X,Z)
  }
  this.poly(p,r)
 }
 /** @param {number} x @param {number} z */
 inside(x,z){
  for(let a of this.solids.get(hash(x,z))||empty){
   if(x>=a.x&&x<=a.X&&z>=a.z&&z<=a.Z&&inside(x,z,a.p))return true
  }
  return false
 }
 /** @param {number} x @param {number} z */
 occupied(x,z,pad=walker,lower=false){
  const list=this.caps.get(hash(x,z))||empty
  for(let a of list){
   if(a.level===(lower?1:-1))continue
   const i=clamp(((x-a.x)*a.dx+(z-a.z)*a.dz)*a.inv)
   let X=x-a.x-i*a.dx,Z=z-a.z-i*a.dz
   if(X*X+Z*Z<(pad+a.r)**2)return true
  }
  return false
 }
}
