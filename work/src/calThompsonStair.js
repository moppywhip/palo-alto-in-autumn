// @ts-check
// Paired return flights at the post office and the lane, with a
// continuous landing behind the open steel risers.
/** @import {Frame} from './mesh.js' */
/** @import {Detail,Placement} from '../types/geometry.js' */
/** @import {Obstacles} from './obstacles.js' */
import {M} from './palette.js'
import {wall} from './calAshPlan.js'
import {ends,leg,depth,pitch,half,slab,upper} from './calThompsonPlan.js'

const mint=0x75948c,steel=0x6b7874,zinc=0xb6bfb4,stone=0xc5bba9
const n=10,step=leg/n,up=(upper-slab)/2,rest=slab+up,end=leg+depth

/** @param {Frame} q @param {Detail} l @param {number} s */
function run(q,l,s){
 const z=s*pitch,h=s>0?slab:upper
 for(const a of [-1,1]){
  const v=z+a*(pitch-.032)
  q.beam([0,h-.079,v],[leg,rest-.079,v],.171,.059,steel,M.METAL)
  const w=v+.008*a
  for(const j of l===2?[0,1,2,3,4,5,6]:[0,3,6]){
   const y=.111+j*.146
   q.pipe([-.012,h+y,w],[leg,rest+y,w],j===6?.033:.018,mint,M.METAL)
  }
  for(let j=0;j<=2;j++){
   const x=.046+(leg-.084)*j/2,y=h+s*x/leg*up
   q.box(x,y+.504,w,.048,1.023,.037,mint,M.METAL,31)
  }
 }
 for(let i=0;i<n;i++){
  const u=step*(i+.5),y=h+s*(i+.5)/n*up
  q.box(u,y-.042,z,step-.006,.084,2*pitch-.115,stone,M.CONCRETE)
  if(l===2){
   q.flat(u-.094*s,y+.002,z,.045,2*pitch-.143,i===0||i===n-1?0xe1bb55:0x4e554f,M.MATTE)
   q.box(u-.128*s,y-.042,z,.012,.089,2*pitch-.148,zinc,M.METAL,47)
  }
 }
}
/** @param {Frame} f @param {Detail} l */
export function stairways(f,l){
 for(const {x,z,a} of ends){
  const q=f.sub(x,z,a)
  run(q,l,1)
  run(q,l,-1)
  q.box(leg+depth/2,rest-.071,0,depth-.005,.142,half*2-.008,stone,M.CONCRETE)
  for(const s of [-1,1]){
   const v=s*(half+.032)
   q.box(end-.049,rest/2+.54,v,.062,rest+1.033,.074,mint,M.METAL)
   for(let i=0;i<=6;i++){
    const y=rest+.114+i*.146
    if(l<2&&i%3)continue
    q.pipe([leg+.006,y,v],[end-.044,y,v],i===6?.033:.018,mint,M.METAL)
   }
  }
  for(let i=0;i<=6;i++){
   if(l<2&&i%3)continue
   const y=rest+.112+i*.146
   q.pipe([end-.013,y,-half],[end-.013,y,half],i===6?.033:.018,mint,M.METAL)
  }
  // Railings continue around the opening in the upper deck. The
  // returning side is open only where it meets the top landing.
  for(let [u,v,U,V,m] of [[-.052,-.018,-.052,half,3],[-.057,half+.051,end,half+.051,7],
   [end+.037,half,end+.037,-half,5],[end,-half-.048,leg-.01,-half-.048,3]]){
   for(let j=0;j<=m;j++){
    const t=j/m
    q.pole(u+(U-u)*t,v+(V-v)*t,upper,.993,.028,mint,M.METAL,.028,6,false)
   }
   for(let i=0;i<6;i++){
    if(l<2&&i!==0&&i!==5)continue
    const y=upper+.116+i*.181
    q.pipe([u,y,v],[U,y,V],i===5?.034:.015,mint,M.METAL)
   }
  }
 }
}
/** @param {Placement} f @param {Obstacles} g @param {number} k */
export function stairWalls(f,g,k){
 for(const {x,z,a} of ends){
  const q=f.sub(x,z,a)
  wall(g,q,0,0,leg-.058,0,.032)
  wall(g,q,0,0,0,k?half:-half,.038)
  for(const v of [-half,half])wall(g,q,-.016,v,end,v,.045)
  wall(g,q,end,-half,end,half,.054)
 }
}
