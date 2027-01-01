// @ts-check
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
import {M,pi} from './palette.js'
import {span,facet} from './willowApproachCraft.js'
import {casements} from './lowellIvoryJoinery.js'
import {front,bay,center,plaster,trim,reveal,shadow,metal,stone,glass} from './lowellScarletPlan.js'

// The lower windows of the bay are tall paired casements. Narrow
// painted wood beads make three panes to each sash. Angled jambs
// on the two returns meet the same continuous sill and head moulding.
/** @param {Frame} f @param {Detail} l @param {number} w
 * @param {number} h @param {number} n @param {boolean} upper */
function lights(f,l,w,h,n,upper){
 const bayW=(w-.094)/n,H=h-.116
 f.front(0,0,.021,w,h,shadow,M.MATTE)
 for(let i=0;i<n;i++){
  const x=(i+.5-n/2)*bayW
  f.front(x,0,.039,bayW-.065,H,upper?0xc7c1b0:glass,upper?M.BLINDS:M.WINDOW)
  f.box(x,0,.059,.048,H,.038,trim,M.PLANK,13)
  if(l){
   for(const s of [-1,1])f.box(x,s*H/6,.073,bayW-.067,.038,.027,trim,M.PLANK,49)
   if(upper)for(const s of [-1,1]){
    f.front(x+s*.248*bayW,.368,.052,.28*bayW,.881,0xdad3c2,M.BLINDS)
   }
  }
 }
 for(let i=0;i<=n;i++)f.box(bayW*(i-n/2),0,.057,.106,h,.116,trim,M.PLANK,13)
 for(const s of [-1,1]){
  f.box(0,s*(h/2-.016),.07,w+.038,.096,.154,trim,M.PLANK,61)
  if(l===2)f.box(0,s*(h/2+.051),.072,w+.114,.041,.189,reveal,M.PLANK,61)
 }
}
/** @param {Frame} f @param {Detail} l */
function bow(f,l){
 const line=bay.flat()
 /** @param {number} _ @param {number} z */
 const cap=(_,z)=>4.304-.167*(z-front)
 facet(f,line,cap,metal,M.METAL,.163,trim)
 for(let i=1;i<bay.length;i++){
  const [x,z]=bay[i-1],[X,Z]=bay[i],p=span(f,x,z,X,Z),w=p.len,lip=(i%2)*.002
  p.box(0,2.017,-.061,w,3.911,.121,plaster,M.STUCCO,1)
  lights(p.sub(0,0,0,2.348),l,w-.203,1.985,i===2?3:1,false)
  p.box(0,1.269+lip,.048,w+.048,.104,.197,stone,M.CUT_STONE,61)
  p.box(0,3.836+lip,.019,w+.043,.111,.167,trim,M.PLANK,61)
  if(l){
   for(const s of [-1,1])p.box((w*.5-.054)*s,2.08,.03,.101,3.249,.098,trim,M.PLANK,13)
   p.box(0,3.739+lip,.072,w,.059,.091,reveal,M.PLANK,61)
  }
  f.beam([x,4.198-.167*(z-front),z],[X,4.198-.167*(Z-front),Z],.149,.106,trim,M.PLANK)
 }
}
/** @param {Frame} f @param {Detail} l */
export function sash(f,l){
 bow(f,l)
 f.box(center,6.531,front+.011,7.634,.213,.258,trim,M.PLANK,61)
 f.box(center,6.381,front+.029,7.623,.061,.163,reveal,M.PLANK,61)
 for(const s of [-1,1]){
  const q=f.sub(center+1.094*s,front,0,5.263)
  lights(q,l,1.802,1.942,2,true)
  q.box(0,-1.041,.118,2.004,.089,.221,trim,M.PLANK,61)
  // Raised plaster beneath the central pavilion's full-height cornice.
  f.box(center+3.453*s,5.17,front+.017,.271,2.365,.063,plaster,M.STUCCO,13)
 }
 lights(f.sub(4.407,3.423,0,2.287),l,2.481,1.926,2,false)
 for(const z of [1.582,-2.871]){
  casements(f.sub(z<0?2.821:2.873,z,pi/2,2.358),l,1.744,1.597,2,false,.347)
 }
 for(const z of [-1.89,-4.695]){
  casements(f.sub(2.821,z,pi/2,5.304),l,1.438,1.734,2,false,.581)
 }
 casements(f.sub(16.475,1.281,-pi/2,2.582),l,1.574,1.162,2,false,.311)
 for(const z of [-2.173,-4.36])casements(f.sub(16.512,z,-pi/2,5.366),l,1.552,1.638,2,false,.604)
 for(const y of [2.192,5.131]){
  casements(f.sub(9.06,-12.532,pi,y),l,2.453,1.446,3,false,.441)
  casements(f.sub(12.136,-12.532,pi,y),l,1.674,1.451,2,false,.861)
 }
 if(!l)return
 for(const y of [2.218,5.17]){
  casements(f.sub(6.979,-9.996,pi/2,y),l,1.653,1.318,2,false,.298)
  casements(f.sub(15.268,-9.296,-pi/2,y),l,1.839,1.076,2,false,.48)
 }
 casements(f.sub(16.514,-3.287,-pi/2,2.439),l,1.777,1.382,2,false,.481)
 casements(f.sub(4.076,-6.14,pi,2.311),l,1.437,1.391,2,false,.37)
 const q=f.sub(5.994,-6.144,pi)
 q.front(0,1.651,.009,1.221,2.245,shadow,M.STUCCO)
 q.front(0,1.615,.024,1.065,2.138,reveal,M.PLANK)
 lights(q.sub(0,.025,0,2.128),l,.879,.831,1,false)
 for(const x of [-.568,.568])q.box(x,1.638,.054,.108,2.269,.113,trim,M.PLANK,13)
 q.box(0,2.786,.053,1.32,.124,.189,trim,M.PLANK,61)
 q.pipe([-.427,1.518,.036],[-.427,1.518,.132],.024,metal,M.METAL,.043,7)
}
