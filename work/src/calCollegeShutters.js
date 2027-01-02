// @ts-check
// College Avenue. The two windows over the open stalls have different
// numbers of tracks. The shutters next door run the full sash height.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,tint} from './palette.js'

/**
 * @param {Frame} p @param {Detail} l @param {number} x @param {number} y
 * @param {number} w @param {number} h @param {number} c
 */
export function shutters(p,l,x,y,w,h,c,sw=.376){
 for(const s of [-1,1]){
  const q=p.sub(x+s*(w/2+sw/2+.061),.037,.073*s,y)
  q.box(0,0,0,sw,h,.053,c,M.PLANK,31)
  if(!l)continue
  for(const t of [-1,1]){
   q.box(t*(sw/2-.022),0,.037,.039,h-.013,.033,tint(c,1.113),M.PLANK,29)
   q.box(0,t*(h/2-.029),.033,sw-.087,.054,.022,tint(c,1.067),M.PLANK,29)
  }
  q.box(0,-.012,.036,sw-.077,.061,.028,tint(c,1.057),M.PLANK)
  if(l<2)continue
  for(let j=0,k=Math.ceil((h-.147)/.068);j<k;j++){
   const v=(h-.147)*((j+.5)/k-.5)
   if(Math.abs(v+.012)>.047)q.box(0,v,.032,sw-.086,.022,.023,tint(c,1.091),M.PLANK,17)
  }
 }
}

/**
 * @param {Frame} p @param {Detail} l @param {number} x @param {number} y
 * @param {number} w @param {number} h @param {number} n @param {number} c
 * @param {number} [shade]
 */
export function tracks(p,l,x,y,w,h,n,c,shade=.226){
 const q=p.sub(x,.024,0,y),pitch=(w-.039)/n,H=h-.094
 q.box(0,0,0,w,h,.067,c,M.METAL,29)
 for(let i=0;i<n;i++){
  const t=pitch*(i+.5-n*.5),u=.047+.008*(i%2)
  const closed=i===0||shade>.88
  const blind=closed?shade:shade*.533
  if(blind<1)q.front(t,-H*blind*.5,u,pitch-.038,H*(1-blind),i%3?0x7b7770:0x7d8581,M.WINDOW)
  if(blind>0)q.front(t,H*(1-blind)/2,u,pitch-.038,H*blind,0xb6b3a5,M.BLINDS)
  if(!l)continue
  if(i)q.box(t-pitch*.5,0,.061,.032,H+.019,.046,tint(c,.95),M.METAL,29)
  if(l===2&&closed&&blind<1)q.box(t,H*(.5-blind),u+.011,pitch-.043,.021,.028,0xb8b8a7,M.METAL,29)
 }
 if(l){
  q.box(0,-h/2-.009,.043,w+.062,.043,.126,tint(c,.919),M.METAL,31)
  q.box(0,h/2-.011,.036,w+.016,.031,.101,c,M.METAL,29)
 }
}
