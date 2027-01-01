// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Point,Detail} from '../types/geometry.js' */
import {M,pi,sin,cos,ceil} from './palette.js'
import {road,slab} from './calThompsonPlan.js'
import {sign} from './atlas.js'

/** @param {Frame} f @param {number} k @param {number} x @param {number} z @param {number} a
 *  @param {number} length @param {number} width @param {number} c @param {number} y */
export function deckMark(f,k,x,z,a,length,width,c,y){
 const dx=cos(a),dz=sin(a)
 /** @param {number} u @param {number} v @returns {Point} */
 function vertex(u,v){
  const X=x+dx*u-dz*v,Z=z+dz*u+dx*v
  return f.p(X,road(k,X,Z)+y,Z)
 }
 // Avoid draping one straight line over the two creases in the deck.
 const n=z> -75||k?ceil(length/.726):1,w=width*.5
 let A=vertex(-length/2,w),D=vertex(-length/2,-w)
 for(let i=1;i<=n;i++){
  const b=length*(i/n-.5),B=vertex(b,w),C=vertex(b,-w)
  f.b.quad(A,B,C,D,c,M.WHITELINE)
  A=B;D=C
 }
}
/** @param {Frame} f @param {Detail} l */
export function charging(f,l){
 for(const z of [-85.489,-79.447]){
  const q=f.sub(223.379,z,pi/2,slab)
  q.box(0,.061,0,.454,.143,.462,0x999589,M.PEBBLE,31)
  q.box(0,.956,0,.258,1.774,.186,0x3b4242,M.METAL)
  q.box(0,1.44,.009,.341,.587,.237,0x454a4c,M.METAL)
  q.front(0,1.483,.134,.268,.169,0x89adc2,M.GLOW)
  if(l===2)sign(q,0,1.486,.14,.231,.108,'EV',0xffffff)
  for(let s of [-1,1]){
   q.box(.148*s,.716,.011,.05,1.107,.198,0xe58b43,M.METAL)
   let p=q.p(s*.146,1.317,.056)
   for(let i=1;i<=14;i++){
    const u=i/14,t=q.p(s*(.146+.246*sin(u*pi)),1.317-.929*sin(u*pi)+.154*u,.056+.076*u)
    q.b.tube(p,t,.017,.017,0x272b2a,M.MATTE,5,false)
    p=t
   }
  }
 }
}
