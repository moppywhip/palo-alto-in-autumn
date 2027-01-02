// @ts-check
// Two intersecting ridges above a shallow porch and a flat rear cover.
// The dark arrays on the newer county flight lie on four different faces.
/** @import {Frame} from './mesh.js' */
/** @import {Detail} from '../types/geometry.js' */
/** @typedef {(x:number,z:number)=>number} Height */
import {M,tint} from './palette.js'
import {facet,skirt,square} from './willowApproachCraft.js'

const clove=0x84604f,copper=0x916753,sand=0xc4b498,rim=0x72685c
const e1=2.669,e2=2.722,peak=4.146,tip=3.862,z=-5.612
const left=-5.949,right=5.882,x=-2.531,west=.841,top=.371,end=-10.183
/** @param {Frame} q @param {Detail} l @param {Height} h
 * @param {number} x @param {number} z @param {number} w @param {number} d
 * @param {number} cols @param {number} rows */
function solar(q,l,h,x,z,w,d,cols,rows){
 const deck=square(x,z,w,d),dx=w/cols,dz=d/rows
 /** @type {Height} */
 const edge=(a,b)=>h(a,b)+.157
 facet(q,deck,edge,0x595859,M.METAL,.099,0x444549)
 skirt(q,deck,edge,.107,0x6e7173,M.METAL)
 if(!l)return
 for(let j=0;j<rows;j++)for(let k=0;k<cols;k++){
  const cx=x+dx*(k+.5-cols/2),cz=z+dz*(j+.5-rows/2)
  facet(q,square(cx,cz,dx-.041,dz-.043),(a,b)=>edge(a,b)+.008,0x313d46,M.GLASS)
  if(l===2)for(let g=-2;g<=2;g++){
   facet(q,square(cx+g*dx/5,cz,.007,dz-.069),(a,b)=>edge(a,b)+.013,0x657076,M.METAL)
  }
 }
}
/** @param {Frame} q @param {Detail} l */
export function crossingHips(q,l){
 /** @type {Height} */
 const street=(u,t)=>e1+(peak-e1)*(top-t)/(top-z)
 /** @type {Height} */
 const tail=(u,t)=>e1+(peak-e1)*(t-end)/(z-end)
 /** @type {Height} */
 const drive=u=>e1+(peak-e1)*(right-u)/(right-1.591)
 /** @type {Height} */
 const slope=u=>e2+(tip-e2)*(u-left)/(x-left)
 /** @type {Height} */
 const garden=u=>e2+(tip-e2)*(west-u)/(west-x)
 const W=1.213,S=-17.389,B=-14.422
 facet(q,[left,top,right,top,1.591,z,-1.514,z],street,clove,M.ROOF,.116,sand)
 facet(q,[right,top,right,end,1.591,z],drive,copper,M.ROOF,.116,sand)
 facet(q,[right,end,left,end,-1.514,z,1.591,z],tail,clove,M.ROOF,.116,sand)
 facet(q,[left,end,left,top,-1.514,z],u=>e1+(peak-e1)*(u-left)/(-1.514-left),clove,M.ROOF,.116,sand)
 facet(q,[left,W,x,W,x,B,left,S],slope,copper,M.ROOF,.108,sand)
 facet(q,[x,W,west,W,west,S,x,B],garden,clove,M.ROOF,.108,sand)
 facet(q,[x,B,west,S,left,S],(u,t)=>e2+(tip-e2)*(t-S)/(B-S),copper,M.ROOF,.108,sand)
 q.box(2.834,e1-.076,top,6.134,.163,.098,rim,M.PLANK)
 q.box(right,e1-.061,(top+end)/2,.089,.137,top-end+.027,rim,M.PLANK)
 q.box(left,e2-.063,(S+W)/2,.1,.146,W-S+.038,rim,M.PLANK)
 q.box(west,e2-.059,(S+W)/2,.078,.152,W-S+.031,rim,M.PLANK)
 q.box((left+west)/2,e2-.071,S,west-left,.157,.081,rim,M.PLANK)
 for(const u of [left,west]){
  q.beam([x,tip-.056,W],[u,e2-.067,W],.182,.129,sand,M.PLANK)
  q.pipe([x,tip+.016,B],[u,e2+.025,S],.045,clove,M.ROOF,.057,7)
 }
 q.box(x,tip+.022,(W+B)/2,.127,.066,W-B+.053,0x9d7662,M.ROOF)
 q.box(.057,peak+.014,z,3.254,.082,.131,0x9d7863,M.ROOF)
 for(const t of [top,end])q.pipe([1.591,peak+.021,z],[right,e1+.014,t],.049,tint(clove,1.227),M.ROOF,.057,8)
 // A lower, almost flat canopy runs out from the kitchen to the yard.
 const p=square(2.63,-11.646,5.896,4.977)
 /** @type {Height} */
 const h=(u,t)=>2.881+.026*(t+11.646)
 facet(q,p,h,0xa19784,M.METAL,.128,sand)
 skirt(q,p,h,.198,0x7e6a58,M.PLANK)
 solar(q,l,drive,4.488,-5.776,1.902,3.695,2,2)
 solar(q,l,slope,-4.508,-7.521,1.778,4.307,2,3)
 solar(q,l,garden,-1.337,-11.692,1.909,3.446,2,2)
 solar(q,l,tail,1.673,-8.226,2.119,1.492,2,1)
 solar(q,l,tail,.111,-7.481,.936,1.702,1,1)
 if(!l)return
 for(const [u,t]of [[-1.655,-3.016],[1.528,-3.873],[2.593,-5.192],[-2.856,-7.938],
  [-3.248,-9.174],[-3.158,-12.868],[-1.518,-15.269]]){
  const H=Math.max(u<west?Math.min(slope(u,t),garden(u,t),e2+(tip-e2)*(t-S)/(B-S)):0,
   Math.min(street(u,t),tail(u,t),drive(u,t)))
  q.pole(u,t,H-.124,.455,.087,0x918576,M.METAL,.075,8)
  q.pole(u,t,H+.323,.057,.132,0xb3a594,M.METAL,.109,8)
 }
 for(const t of [-14.078,-11.373]){
  q.box(2.754,h(0,t)-.237,t,5.811,.143,.148,sand,M.PLANK)
  for(const u of [.726,5.105])q.box(u,1.379,t,.118,2.553,.132,sand,M.PLANK,15)
 }
}
