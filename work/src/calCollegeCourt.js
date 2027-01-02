// @ts-check
// West court, roof valleys and narrow access behind the projecting
// corner of the 1960s apartments at 245 College.
/** @import {Frame} from './mesh.js' */
/** @import {Placement,Detail} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M,pi,tint,rng} from './palette.js'
import {wall} from './calAshPlan.js'
import {facet,square} from './willowApproachCraft.js'
import {service} from './calAshMasonry.js'
import {spout} from './calCollegeTimber.js'
import {bush,pots} from './garden.js'

export const stucco=0xe0d3b9,boards=0xe8dcbf,sand=0xbeae96,bronze=0x514235
const trim=0xe7dec8,steel=0x8d877a,roof=0x756758

/** @param {Frame} q @param {Detail} l @param {number} x @param {number} y @param {number} w
 * @param {number} [h] @param {boolean} [blinds] */
export function slider(q,l,x,y,w,h=1.244,blinds=false){
 const f=q.sub(x,.028,0,y)
 f.box(0,0,.006,w+.117,h+.132,.109,trim,M.PLANK,29)
 f.front(0,0,.066,w,h,steel,M.METAL)
 for(const s of [-1,1]){
  const z=.081+s*.007
  f.front(s*(w-.028)/4,0,z,w/2-.063,h-.073,s>0?0x8a8275:0x706758,blinds?M.BLINDS:M.WINDOW)
  if(l&&(!blinds||s<0))f.front(s*(w/2-.121),0,z+.005,.118,h-.083,0x9c9286,M.BLINDS)
 }
 if(!l)return
 f.box(0,-h/2-.061,.051,w+.165,.051,.182,tint(trim,.936),M.PLANK,31)
 f.box(0,0,.101,.036,h-.027,.062,0xaaaba6,M.METAL,29)
 if(l===2){
  f.box(.031,-.023,.122,.018,.141,.03,steel,M.METAL)
  f.box(0,h/2-.014,.084,w,.028,.054,steel,M.METAL,29)
 }
}
/** @param {Frame} q @param {Detail} l @param {number} left @param {number} right @param {number} [step] */
export function paneling(q,l,left,right,step=.297){
 if(!l)return
 const n=Math.round((right-left)/step),d=(right-left)/n
 for(let i=1;i<n;i++){
  const x=left+i*d
  q.box(x,4.401,.006,.032,2.453,.036,0xdacbb1,M.PLANK,29)
  if(l===2)q.front(x+.021,4.41,.007,.009,2.455,0xbbab92,M.PLANK)
 }
}
/** @param {Frame} f @param {Detail} l @param {number} w @param {number} d
 * @param {number} eave @param {number} tip
 * @param {number} [finish] @param {number} [fascia] @param {number} [gutter]
 */
export function hip(f,l,w,d,eave,tip,finish=roof,fascia=trim,gutter=0xb1a390){
 const X=w/2,Z=d/2,r=X-Z,slope=(tip-eave)/Z
 for(const s of [-1,1]){
  facet(f,[-X,s*Z,X,s*Z,r,0,-r,0],(x,z)=>tip-slope*z*s,finish,M.ROOF,.111,sand)
  facet(f,[s*X,-Z,s*X,Z,s*r,0],x=>tip-(s*x-r)*slope,finish,M.ROOF,.111,sand)
  f.box(0,eave-.054,s*Z,w+.095,.171,.091,fascia,M.PLANK)
  f.box(s*X,eave-.062,0,.082,.144,d-.01,fascia,M.PLANK)
  if(!l)continue
  f.pipe([-X,eave-.073,s*(Z+.08)],[X,eave-.073,s*(Z+.08)],.061,gutter,M.METAL,.063,8)
  for(const t of [-1,1])f.pipe([s*r,tip+.011,0],[s*X,eave+.012,t*Z],.052,tint(finish,1.11),M.ROOF,.047,7)
 }
 if(l)f.box(0,tip+.016,0,r*2,.071,.142,tint(finish,1.093),M.ROOF)
}
/** @param {Frame} q @param {Detail} l */
export function rooflines(q,l){
 // The LiDAR section stays almost level for 19 m along the spine.
 // Its two valleys stop short of the perpendicular roof ridges.
 const x=-1.561,y=7.214,z=-15.524
 hip(q.sub(.058,-4.451),l,12.632,9.774,5.819,7.285)
 hip(q.sub(.642,-26.504),l,13.874,10.857,5.857,7.479)
 for(const side of [-1,1]){
  facet(q,square(x+side*2.317,z,4.634,21.096),u=>y-side*(u-x)*.294,roof,M.ROOF,.09,sand)
  q.box(x+side*4.634,5.776,z,.099,.16,13.081,trim,M.PLANK)
 }
 q.box(x,y+.013,z,.118,.071,21.137,tint(roof,1.093),M.ROOF)
 if(!l)return
 const r=rng(24545)
 for(const [x,z]of [[1,-2.814],[2.026,-3.184],[-.15,-4.951],[-3.164,-12.315],
  [-2.915,-12.862],[-.287,-19.073],[.914,-23.552],[-4.05,-25.664]]){
  const h=z> -6?7.315:z< -22?7.039:7.188
  const v=r.b(.079,.184)
  q.pole(x,z,6.092,h-6.092,v,steel,M.METAL,v,8)
  q.pole(x,z,h-.012,.059,v+.045,0xc5bdb3,M.METAL,v+.049,8)
 }
}
/** @param {Frame} q @param {Detail} l */
export function courtyard(q,l){
 // The centre section opens onto a small paved court. The first
 // floor steps back again beneath the apartment at the far end.
 const side=q.sub(2.618,-8.743,-pi/2),west=q.sub(7.027,-21.438,-pi/2)
 const end=q.sub(0,-21.419),east=q.sub(-5.744,-8.588,pi/2)
 for(const [x,w]of [[1.515,1.694],[5.954,2.478],[10.887,1.882]]){
  slider(side,l,x,4.49,w,1.137,x<5)
  if(x<8)slider(side,l,x,1.788,w,1.112)
 }
 paneling(side,l,.054,12.653)
 for(const x of [3.469,9.217]){
  service(side,l,x,.061,bronze,.969,2.152)
  side.box(x,2.506,.369,1.632,.123,.777,sand,M.PLANK)
  if(l)for(const s of [-1,1])
   side.beam([x+s*.543,2.063,.031],[x+s*.543,2.481,.559],.066,.069,trim,M.PLANK)
 }
 slider(end,l,4.907,4.513,1.79,1.196)
 slider(q.sub(0,-21.756),l,5.217,1.944,1.138,.998,true)
 slider(west,l,1.736,1.893,1.176,1.077)
 slider(west,l,7.518,1.751,1.824,1.181,true)
 slider(west,l,4.728,4.446,2.441,1.193)
 paneling(west,l,.106,9.915)
 for(const x of [-1.696,-5.352,-10.835]){
  slider(east,l,x,4.611,1.556,1.101)
  slider(east,l,x,1.836,1.329,1.145,true)
 }
 const rear=q.sub(0,-31.437,pi)
 for(const x of [-5.053,-2.163,2.352,4.602]){
  slider(rear,l,x,4.537,1.593,1.134,Math.abs(x)<3)
  slider(rear,l,x,1.788,1.558,1.191,Math.abs(x)>3)
 }
 paneling(rear,l,-7.027,5.698)
 for(const x of [-6.855,5.536])spout(rear,l,x,0,5.725,0xb3a183,.512)
 service(rear,l,.065,.009,0x887054,1.079)
 if(!l)return
 const r=rng(2452)
 for(const [x,z]of [[3.077,-10.684],[3.121,-16.746],[3.51,-21.155],[6.497,-21.079]]){
  pots(q,x,z,r,l,r.b(.959,1.08),0xe49663,.163)
 }
 const fence=q.sub(7.975,-11.242,pi/2)
 fence.box(0,1.108,0,18.728,2.002,.07,0x8c7158,M.PLANK,3)
 for(let i=-5;i<=5;i++){
  fence.box(i*1.841,1.141,.004,.087,2.071,.103,trim,M.PLANK)
  const z=-11.241+i*1.841
  bush(q,7.676,.121,z,.423,r.b(1.724,2.291),r.pick([0x5c793e,0x536432,0x818233]),r,l)
  if(i<5)bush(q,7.712,.139,z+.976,.391,r.b(.523,1.181),r.pick([0x587132,0x6d8135]),r,l)
 }
 fence.box(0,2.186,0,18.817,.08,.119,trim,M.PLANK)
 for(let i=0;i<5;i++)q.flat(6.752-i*.078,.167,-2.349-i*2.347,1.968,.018,0x857661,M.MATTE)
}
/** @param {Placement} q @param {Obstacles} g */
export function courtWalls(q,g){
 wall(g,q,7.786,-1.784,7.786,-20.615,.347)
 for(const [x,z]of [[3.077,-10.684],[3.121,-16.746],[3.51,-21.155],[6.497,-21.079]])
  g.post(q,x,z,.336)
}
