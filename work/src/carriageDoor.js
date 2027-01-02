// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,tint} from './palette.js'

const metal=0x716f61
/**
 * @param {Frame} p @param {Detail} l @param {number} width
 * @param {number} finish @param {number} panels
 */
export function carriageDoor(p,l,width,finish,panels){
 p.b.observeGarage?.(p,width)
 const trim=tint(finish,1.187)
 p.box(0,1.213,.031,width+.194,2.264,.131,trim,M.PLANK,29)
 p.front(0,1.191,.102,width+.038,2.069,0x4f493f,M.MATTE)
 p.front(0,1.193,.114,width,2.027,finish,M.PLANK)
 if(!l)return
 for(let j=-1;j<=1;j++)p.front(0,1.19+j*.501,.128,width,.016,0x72685a,M.MATTE)
 const dx=width/panels
 for(let j=0;j<panels;j++){
  const x=(j-(panels-1)/2)*dx
  p.box(x,1.921,.137,dx-.135,.318,.033,tint(finish,.85),M.PLANK,29)
  p.front(x,1.937,.16,dx-.203,.236,0x696f67,M.WINDOW)
  if(l===2)for(let k=0;k<3;k++){
   p.box(x,.442+.496*k,.132,dx-.114,.355,.026,tint(finish,.812),M.PLANK,31)
   p.front(x,.447+.496*k,.151,dx-.181,.287,tint(finish,1.024),M.PLANK)
  }
 }
 p.box(0,.859,.164,.211,.066,.068,metal,M.METAL)
 p.box(0,.181,.158,width,.051,.032,0x393a34,M.IRON)
}
